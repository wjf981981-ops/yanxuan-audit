// 颜选云端产品目录搜索 API · Worker + Pages 静态 JSON 分片（替代 D1 导入）
// 数据站：yanxuan-catalog-data.pages.dev/data/*.json（80847 条，catalog-static-v3-2026-12-21）
// v3 变化：搜索/成分倒排为 delta 编码（meta.postingsEncoding="delta-v1"，无损差分），
// 本 Worker 解码；与旧数据包（无该标记）兼容，但旧 Worker 不能读 v3 数据包，须同批替换。
// Worker 按需 fetch 分片并在 isolate 内缓存：core 柱状索引常驻内存筛选/排序，
// 搜索/成分倒排、产品记录、详情分片按需加载。接口与 D1 版 catalog-worker.js
// 完全同路径同参数同返回结构，前端 CATALOG_API 不变。
// 可选环境变量 CATALOG_DATA_BASE 覆盖数据站地址（本地验证用）。

const ALLOWED_ORIGIN = "https://meizhuang-luoxia.pages.dev";
const API_VERSION = "catalog-static-v3-2026-12-21";
const DEFAULT_DATA_BASE = "https://yanxuan-catalog-data.pages.dev/data";

let allowedOrigin = ALLOWED_ORIGIN; // env CATALOG_ALLOWED_ORIGIN 可覆盖（本地验证）
const corsHeaders = () => ({
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Methods": "GET,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  Vary: "Origin",
});
function json(obj, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(), ...extraHeaders },
  });
}
function badRequest(message) {
  return json({ error: message, code: "bad_request" }, 400);
}

// ── 限流：每 IP 每分钟 120 次（内存滑动窗口，实例级）─────────────────────
const RATE_LIMIT = 120;
const RATE_WINDOW_MS = 60_000;
const rateHits = new Map();
function rateLimited(req) {
  const ip = req.headers.get("CF-Connecting-IP") || "unknown";
  const now = Date.now();
  const arr = (rateHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  rateHits.set(ip, arr);
  if (rateHits.size > 10000) rateHits.clear();
  return arr.length > RATE_LIMIT;
}

// ── 参数校验（与 D1 版一致）──────────────────────────────────────────────
const LANGS = ["ko", "zh", "en", "ja"];
const ZONES = ["women", "men", "kids", "student"];
const MARKETS = ["kr", "cn", "jp", "global"];
const ROOT_CATEGORIES = new Set(["skincare", "makeup", "body-hair", "fragrance", "baby", "other"]);
const GRADES = ["A", "B", "C"];
const SORTS = ["relevance", "popular", "rating", "price_asc", "price_desc", "newest"];
const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,59}$/;
const ZONE_BIT = { women: 1, men: 2, kids: 4, student: 8 };
const MKT_BIT = { kr: 1, cn: 2, jp: 4, global: 8 };

function parseIntParam(raw, def, min, max) {
  if (raw === null || raw === "") return def;
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return n >= min && n <= max ? n : null;
}
function parseIngredientSlugs(raw) {
  if (!raw) return [];
  const parts = raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (parts.length > 5) return null;
  if (parts.some((s) => !SLUG_RE.test(s))) return null;
  return [...new Set(parts)];
}

// ── 分片加载与缓存 ───────────────────────────────────────────────────────
const shardCache = new Map(); // path -> Promise<obj>
let dataBase = DEFAULT_DATA_BASE;
function loadShard(path) {
  let p = shardCache.get(path);
  if (!p) {
    p = fetch(`${dataBase}/${path}`, { cf: { cacheTtl: 86400, cacheEverything: true } })
      .then((r) => {
        if (!r.ok) throw new Error(`shard ${path} ${r.status}`);
        return r.json();
      })
      .catch((e) => { shardCache.delete(path); throw e; });
    shardCache.set(path, p);
  }
  return p;
}
// md5 前 8 位 % n —— 与 build_static.py shard_of 一致（纯 JS md5 太重，改用
// 构建时同算法的等价实现：见下方 md5hex，仅用于短字符串分片定位）
function shardOf(key, n) {
  return parseInt(md5hex(key).slice(0, 8), 16) % n;
}

// ── 搜索词 → 倒排 token（与 build_static.py 索引口径一致）────────────────
// 拉丁词：整词前缀（扫分片内词表）；CJK 串：bigram 交集（2 字词精确，
// 长串为 bigram AND 近似短语）；单 CJK 字：unigram。
const CJK_RE = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;
function queryTokens(q) {
  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean).slice(0, 5);
  const groups = []; // 每组 = {type:'latin',word} | {type:'cjk',bigrams:[..]} | {type:'cjk1',ch}
  for (const term of terms) {
    let latin = "", cjk = "";
    const flushLatin = () => { if (latin) { groups.push({ type: "latin", word: latin }); latin = ""; } };
    const flushCjk = () => {
      if (!cjk) return;
      if (cjk.length === 1) groups.push({ type: "cjk1", ch: cjk });
      else {
        const bg = [];
        for (let i = 0; i < cjk.length - 1; i++) bg.push(cjk.slice(i, i + 2));
        groups.push({ type: "cjk", bigrams: bg });
      }
      cjk = "";
    };
    for (const ch of term) {
      if (CJK_RE.test(ch)) { flushLatin(); cjk += ch; }
      else if (/[a-z0-9]/.test(ch)) { flushCjk(); latin += ch; }
      else { flushLatin(); flushCjk(); }
    }
    flushLatin(); flushCjk();
  }
  // 单字母拉丁词拒绝（与 D1 版一致：前缀命中面过大）
  if (groups.some((g) => g.type === "latin" && g.word.length < 2)) return null;
  return groups.length ? groups : null;
}

// 倒排解码：delta-v1 时数组为升序 id 的差分；无标记时为原始 id 数组（旧包兼容）
function decodeIds(arr, meta) {
  if (!arr) return [];
  if (!meta || meta.postingsEncoding !== "delta-v1") return arr;
  let cur = 0;
  return arr.map((d) => (cur += d));
}

async function searchIds(q, meta) {
  const groups = queryTokens(q);
  if (!groups) return null;
  let result = null;
  const intersect = (ids) => {
    const s = ids instanceof Set ? ids : new Set(ids);
    result = result === null ? s : new Set([...result].filter((id) => s.has(id)));
  };
  for (const g of groups) {
    if (g.type === "latin") {
      // 前缀：词表按 token 哈希分片，前缀词散布各片，需扫全部搜索分片词表。
      // 分片 isolate 缓存后只扫内存；冷启动并行 fetch 32 片。
      const shards = await Promise.all(
        Array.from({ length: meta.searchShards }, (_, i) => loadShard(`search/${i}.json`)));
      const hits = new Set();
      for (const sh of shards)
        for (const tok in sh)
          if (tok.startsWith(g.word)) for (const id of decodeIds(sh[tok], meta)) hits.add(id);
      intersect(hits);
    } else {
      const toks = g.type === "cjk1" ? [g.ch] : g.bigrams;
      for (const tok of toks) {
        const sh = await loadShard(`search/${shardOf(tok, meta.searchShards)}.json`);
        intersect(decodeIds(sh[tok], meta));
        if (result.size === 0) return result;
      }
    }
    if (result.size === 0) return result;
  }
  return result;
}

async function ingredientIds(slug, meta) {
  const sh = await loadShard(`ing/${shardOf(slug, meta.ingShards)}.json`);
  return new Set(decodeIds(sh[slug], meta));
}

// ── 产品记录组装（返回结构与 D1 版 shapeProduct 一致）─────────────────────
function shapeRecord(rec, lang) {
  const pick = (obj) => (obj ? obj[lang] || obj.ko || obj.zh || obj.en || obj.ja || null : null);
  return {
    id: rec.id, barcode: rec.barcode, familyKey: rec.familyKey,
    name: pick(rec.names), names: rec.names,
    brand: rec.brand
      ? { id: rec.brand.id, slug: rec.brand.slug, name: pick(rec.brand.names), names: rec.brand.names }
      : null,
    shade: rec.shade, volumeMl: rec.volumeMl, volumeG: rec.volumeG,
    categoryId: rec.categoryId, categoryRootId: rec.categoryRootId,
    countryOrigin: rec.countryOrigin, market: rec.market, markets: rec.markets,
    zones: rec.zones, imageUrl: rec.imageUrl, imageAttribution: rec.imageAttribution,
    qualityGrade: rec.qualityGrade, source: rec.source, sourceUrl: rec.sourceUrl,
    ratingAvg: rec.ratingAvg, ratingCount: rec.ratingCount,
    priceMinKrw: rec.priceMinKrw, priceMinCnyFen: rec.priceMinCnyFen,
    priceUpdatedAt: rec.priceUpdatedAt, detail: rec.detail, needsImage: rec.needsImage,
  };
}
async function fetchRecords(ids, meta) {
  const byShard = new Map();
  for (const id of ids) {
    const s = Math.min(meta.productShards - 1, Math.floor((id - 1) / meta.perShard));
    if (!byShard.has(s)) byShard.set(s, []);
    byShard.get(s).push(id);
  }
  const out = new Map();
  await Promise.all([...byShard.keys()].map(async (s) => {
    const sh = await loadShard(`products/${s}.json`);
    for (const id of byShard.get(s)) if (sh[id]) out.set(id, sh[id]);
  }));
  return out;
}

// ── 产品列表 ─────────────────────────────────────────────────────────────
async function listProducts(url) {
  const sp = url.searchParams;
  const lang = sp.get("lang") || "ko";
  if (!LANGS.includes(lang)) return badRequest("lang 必须是 ko/zh/en/ja");
  const page = parseIntParam(sp.get("page"), 1, 1, 10000);
  const pageSize = parseIntParam(sp.get("pageSize"), 30, 1, 60);
  if (page === null || pageSize === null) return badRequest("page 须 1-10000，pageSize 须 1-60");
  const sort = sp.get("sort") || (sp.get("q") ? "relevance" : "popular");
  if (!SORTS.includes(sort)) return badRequest("sort 不在白名单内");
  const zone = sp.get("zone");
  if (zone && !ZONES.includes(zone)) return badRequest("zone 必须是 women/men/kids/student");
  const market = sp.get("market");
  if (market && !MARKETS.includes(market)) return badRequest("market 必须是 kr/cn/jp/global");
  const grade = sp.get("grade");
  if (grade && !GRADES.includes(grade)) return badRequest("grade 必须是 A/B/C");
  const category = sp.get("category");
  if (category && !SLUG_RE.test(category)) return badRequest("category 格式不对");
  const brandSlug = sp.get("brand");
  if (brandSlug && !SLUG_RE.test(brandSlug)) return badRequest("brand 格式不对");
  const brandId = parseIntParam(sp.get("brandId"), null, 1, 2_000_000_000);
  if (sp.get("brandId") && brandId === null) return badRequest("brandId 格式不对");
  const country = sp.get("country");
  if (country && !/^[A-Z]{2}$/.test(country)) return badRequest("country 须 ISO 两字母大写，如 KR");
  const include = parseIngredientSlugs(sp.get("includeIngredients"));
  const exclude = parseIngredientSlugs(sp.get("excludeIngredients"));
  if (include === null || exclude === null)
    return badRequest("成分参数须为逗号分隔 slug，各最多 5 个（用 /ingredients 接口取 slug）");
  if (include.some((s) => exclude.includes(s))) return badRequest("同一成分不能既含又排除");
  const q = (sp.get("q") || "").trim();
  if (q.length > 60) return badRequest("q 最长 60 字");
  if (q && !queryTokens(q)) return badRequest("q 无有效搜索词（拉丁词至少 2 字母）");
  const withTotal = sp.get("withTotal") === "1";

  const [meta, core] = await Promise.all([loadShard("meta.json"), loadShard("core.json")]);

  // 候选集：q / 含成分走倒排，其余走 core 柱状扫描
  let candidates = null;
  if (q) candidates = await searchIds(q, meta);
  for (const slug of include) {
    const ids = await ingredientIds(slug, meta);
    candidates = candidates === null ? ids : new Set([...candidates].filter((id) => ids.has(id)));
  }
  let excludeSet = null;
  if (exclude.length) {
    excludeSet = new Set();
    for (const slug of exclude)
      for (const id of await ingredientIds(slug, meta)) excludeSet.add(id);
  }
  let wantBrandId = brandId;
  if (brandSlug) {
    const brands = await loadShard("brands.json");
    const b = brands.items.find((x) => x.slug === brandSlug);
    wantBrandId = b ? b.id : -1;
  }
  const catIdxWanted = category ? core.catIds.indexOf(category) : -2;
  const isRoot = category ? ROOT_CATEGORIES.has(category) : false;

  const rows = []; // core 行号
  for (let i = 0; i < core.ids.length; i++) {
    const id = core.ids[i];
    if (candidates && !candidates.has(id)) continue;
    if (excludeSet && excludeSet.has(id)) continue;
    if (category) {
      if (catIdxWanted < 0) continue;
      if ((isRoot ? core.root[i] : core.cat[i]) !== catIdxWanted) continue;
    }
    if (wantBrandId && core.brand[i] !== wantBrandId) continue;
    if (zone && !(core.zones[i] & ZONE_BIT[zone])) continue;
    if (market && !(core.markets[i] & MKT_BIT[market])) continue;
    if (country && core.country[i] !== country) continue;
    if (grade && core.grade[i] !== grade) continue;
    if ((sort === "price_asc" || sort === "price_desc") && core.priceKrw[i] == null) continue;
    rows.push(i);
  }
  const byIdDesc = (a, b) => core.ids[b] - core.ids[a];
  const sorters = {
    relevance: (a, b) => core.pop[b] - core.pop[a] || byIdDesc(a, b),
    popular: (a, b) => core.pop[b] - core.pop[a] || byIdDesc(a, b),
    rating: (a, b) =>
      (core.rating[b] ?? -1) - (core.rating[a] ?? -1) ||
      core.ratingCount[b] - core.ratingCount[a] || byIdDesc(a, b),
    price_asc: (a, b) => core.priceKrw[a] - core.priceKrw[b] || byIdDesc(a, b),
    price_desc: (a, b) => core.priceKrw[b] - core.priceKrw[a] || byIdDesc(a, b),
    newest: (a, b) => core.created[b] - core.created[a] || byIdDesc(a, b),
  };
  rows.sort(sorters[sort]);

  const total = withTotal ? rows.length : null;
  const offset = (page - 1) * pageSize;
  const pageRows = rows.slice(offset, offset + pageSize);
  const hasMore = offset + pageSize < rows.length;
  const records = await fetchRecords(pageRows.map((i) => core.ids[i]), meta);
  const items = pageRows
    .map((i) => records.get(core.ids[i]))
    .filter(Boolean)
    .map((r) => shapeRecord(r, lang));
  return json({ items, page, pageSize, hasMore, nextCursor: hasMore ? offset + pageSize : null, total }, 200,
    { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600" });
}

async function productDetail(idRaw, url) {
  const lang = url.searchParams.get("lang") || "ko";
  if (!LANGS.includes(lang)) return badRequest("lang 必须是 ko/zh/en/ja");
  const [meta, core] = await Promise.all([loadShard("meta.json"), loadShard("core.json")]);
  let id = null;
  if (/^\d{8,14}$/.test(idRaw) && url.searchParams.get("by") === "barcode") {
    const idx = core.barcode.indexOf(idRaw);
    if (idx >= 0) id = core.ids[idx];
  } else if (/^\d+$/.test(idRaw)) {
    id = Number(idRaw);
  } else {
    return badRequest("id 格式不对");
  }
  if (!id || !core.ids.includes(id))
    return json({ error: "产品不存在", code: "not_found" }, 404);
  const s = Math.min(meta.productShards - 1, Math.floor((id - 1) / meta.perShard));
  const [recShard, detShard] = await Promise.all([
    loadShard(`products/${s}.json`), loadShard(`detail/${s}.json`)]);
  const rec = recShard[id], det = detShard[id] || { ingredientsRaw: null, ingredients: [], offers: [] };
  if (!rec) return json({ error: "产品不存在", code: "not_found" }, 404);

  const slugList = det.ingredients || [];
  const metaShardsNeeded = [...new Set(slugList.map(([slug]) => shardOf(slug, meta.ingShards)))];
  const metaShards = await Promise.all(metaShardsNeeded.map((i) => loadShard(`ingmeta/${i}.json`)));
  const ingMeta = {};
  for (const sh of metaShards) Object.assign(ingMeta, sh);

  const item = shapeRecord(rec, lang);
  item.ingredientsRaw = det.ingredientsRaw;
  item.ingredients = slugList.map(([slug, position]) => {
    const m = ingMeta[slug] || {};
    // ingmeta 瘦身数组：[inciName, ko, zh, ja, riskLevel, isCaution20, isAllergen, productCount]
    return {
      slug, inciName: m[0] || slug,
      names: { ko: m[1] || null, zh: m[2] || null, en: m[0] || slug, ja: m[3] || null },
      riskLevel: m[4] ?? null, isCaution20: !!m[5], isAllergen: !!m[6], position,
    };
  });
  item.offers = det.offers || [];
  return json(item, 200, { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600" });
}

async function listBrands(url) {
  const sp = url.searchParams;
  const page = parseIntParam(sp.get("page"), 1, 1, 10000);
  const pageSize = parseIntParam(sp.get("pageSize"), 60, 1, 200);
  if (page === null || pageSize === null) return badRequest("page 须 1-10000，pageSize 须 1-200");
  const q = (sp.get("q") || "").trim().toLowerCase();
  if (q.length > 40) return badRequest("q 最长 40 字");
  const brands = await loadShard("brands.json");
  let items = brands.items.filter((b) => !q || b.slug.startsWith(q));
  items.sort((a, b) => b.productCount - a.productCount || a.id - b.id);
  const offset = (page - 1) * pageSize;
  const pageItems = items.slice(offset, offset + pageSize);
  return json({ items: pageItems, page, pageSize, hasMore: offset + pageSize < items.length }, 200,
    { "Cache-Control": "public, max-age=300, s-maxage=3600" });
}

async function listCategories() {
  const data = await loadShard("categories.json");
  return json(data, 200, { "Cache-Control": "public, max-age=3600, s-maxage=86400" });
}

async function listIngredients(url) {
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  if (q.length > 40) return badRequest("q 最长 40 字");
  const pageSize = parseIntParam(url.searchParams.get("pageSize"), 20, 1, 50);
  if (pageSize === null) return badRequest("pageSize 须 1-50");
  const idx = await loadShard("ingredients-index.json");
  // 柱状：slug[], inci[], ko[], zh[], ja[], risk[], count[]（已按 count 降序）
  const items = [];
  for (let i = 0; i < idx.slug.length && items.length < pageSize; i++) {
    if (q && !(idx.slug[i].startsWith(q) ||
               (idx.ko[i] && idx.ko[i].startsWith(q)) ||
               (idx.zh[i] && idx.zh[i].startsWith(q)))) continue;
    items.push({
      slug: idx.slug[i], inciName: idx.inci[i],
      names: { ko: idx.ko[i], zh: idx.zh[i], en: idx.inci[i], ja: idx.ja[i] },
      riskLevel: idx.risk[i], productCount: idx.count[i],
    });
  }
  return json({ items }, 200, { "Cache-Control": "public, max-age=300, s-maxage=3600" });
}

async function priceSpread(url) {
  // 静态目录暂无报价（offers 为空）：单品返回空价差，榜单返回空列表，结构同 D1 版
  const sp = url.searchParams;
  const barcode = sp.get("barcode");
  const productId = parseIntParam(sp.get("productId"), null, 1, 2_000_000_000);
  if (barcode || productId) {
    if (barcode && !/^\d{8,14}$/.test(barcode)) return badRequest("barcode 须 8-14 位数字");
    const core = await loadShard("core.json");
    let idx = -1;
    if (barcode) idx = core.barcode.indexOf(barcode);
    else idx = core.ids.indexOf(productId);
    if (idx < 0) return json({ error: "产品不存在", code: "not_found" }, 404);
    const markets = Object.keys(MKT_BIT).filter((m) => core.markets[idx] & MKT_BIT[m]);
    return json({ productId: core.ids[idx], barcode: core.barcode[idx] || null,
                  markets, prices: {}, spread: null }, 200,
      { "Cache-Control": "public, max-age=300, s-maxage=3600" });
  }
  const minSpreadRaw = sp.get("minSpread") || "20";
  if (!/^\d+(\.\d+)?$/.test(minSpreadRaw)) return badRequest("minSpread 须为数字（百分比）");
  const page = parseIntParam(sp.get("page"), 1, 1, 10000);
  const pageSize = parseIntParam(sp.get("pageSize"), 30, 1, 60);
  if (page === null || pageSize === null) return badRequest("page 须 1-10000，pageSize 须 1-60");
  const lang = sp.get("lang") || "ko";
  if (!LANGS.includes(lang)) return badRequest("lang 必须是 ko/zh/en/ja");
  return json({ items: [], page, pageSize, hasMore: false }, 200,
    { "Cache-Control": "public, max-age=300, s-maxage=3600" });
}

async function listReviews(productIdRaw, url) {
  if (!/^\d+$/.test(productIdRaw)) return badRequest("id 格式不对");
  const lang = url.searchParams.get("lang") || "ko";
  if (!LANGS.includes(lang)) return badRequest("lang 必须是 ko/zh/en/ja");
  const page = parseIntParam(url.searchParams.get("page"), 1, 1, 10000);
  const pageSize = parseIntParam(url.searchParams.get("pageSize"), 20, 1, 50);
  if (page === null || pageSize === null) return badRequest("page 须 1-10000，pageSize 须 1-50");
  const sort = url.searchParams.get("sort") || "newest";
  if (!["newest", "helpful"].includes(sort)) return badRequest("sort 必须是 newest/helpful");
  return json({ items: [], page, pageSize, hasMore: false }, 200,
    { "Cache-Control": "public, max-age=60, s-maxage=300" });
}

export default {
  async fetch(req, env, ctx) {
    if (env && env.CATALOG_DATA_BASE) dataBase = env.CATALOG_DATA_BASE.replace(/\/+$/, "");
    if (env && env.CATALOG_ALLOWED_ORIGIN) allowedOrigin = env.CATALOG_ALLOWED_ORIGIN;
    const origin = req.headers.get("Origin") || "";
    if (origin && origin !== allowedOrigin)
      return json({ error: "origin not allowed", code: "forbidden_origin" }, 403);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders() });
    if (req.method !== "GET") return json({ error: "只支持 GET", code: "method_not_allowed" }, 405);
    if (rateLimited(req))
      return json({ error: "请求太频繁，请稍后再试", code: "rate_limited" }, 429, { "Retry-After": "60" });

    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    const cache = typeof caches !== "undefined" ? caches.default : null;
    const cacheKey = new Request(url.toString(), { method: "GET" });
    if (cache && path !== "/api/catalog/health") {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }

    let res;
    try {
      if (path === "/api/catalog/health") {
        const meta = await loadShard("meta.json");
        res = json({ ok: true, version: API_VERSION, total: meta.total,
                     brands: meta.brands, ingredients: meta.ingredients, source: "static-shards" });
      } else if (path === "/api/catalog/products") {
        res = await listProducts(url);
      } else if (path === "/api/catalog/price-spread") {
        res = await priceSpread(url);
      } else if (/^\/api\/catalog\/products\/\d+\/reviews$/.test(path)) {
        res = await listReviews(path.split("/")[4], url);
      } else if (path.startsWith("/api/catalog/products/")) {
        res = await productDetail(decodeURIComponent(path.slice("/api/catalog/products/".length)), url);
      } else if (path === "/api/catalog/brands") {
        res = await listBrands(url);
      } else if (path === "/api/catalog/categories") {
        res = await listCategories();
      } else if (path === "/api/catalog/ingredients") {
        res = await listIngredients(url);
      } else {
        res = json({ error: "接口不存在", code: "not_found" }, 404);
      }
    } catch (err) {
      console.error("catalog api error", path, err && err.message);
      return json({ error: "服务暂时不可用", code: "internal" }, 500);
    }

    if (cache && res.status === 200 && path !== "/api/catalog/health" && ctx) {
      ctx.waitUntil(cache.put(cacheKey, res.clone()));
    }
    return res;
  },
};

// ── MD5（短字符串分片定位，与 Python hashlib.md5 一致）────────────────────
function md5hex(input) {
  const bytes = new TextEncoder().encode(input);
  const S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
             5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
             4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
             6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K = [];
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
  const origLen = bytes.length;
  const paddedLen = (((origLen + 8) >> 6) + 1) << 6;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[origLen] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(paddedLen - 8, (origLen << 3) >>> 0, true);
  dv.setUint32(paddedLen - 4, Math.floor(origLen / 536870912), true);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const leftRotate = (x, c) => (x << c) | (x >>> (32 - c));
  for (let chunk = 0; chunk < paddedLen; chunk += 64) {
    const M = [];
    for (let i = 0; i < 16; i++) M[i] = dv.getUint32(chunk + i * 4, true);
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F, g;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = (F + A + K[i] + M[g]) >>> 0;
      A = D; D = C; C = B;
      B = (B + leftRotate(F, S[i])) >>> 0;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  return [a0, b0, c0, d0]
    .map((x) => [0, 8, 16, 24].map((s) => ((x >>> s) & 0xff).toString(16).padStart(2, "0")).join(""))
    .join("");
}
