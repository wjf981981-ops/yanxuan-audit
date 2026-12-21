-- 颜选云端产品目录 · D1 表结构（原型，未部署）
-- 目标库：新建独立 D1（建议名 yanxuan-catalog-db），不要与现有账号库 yanxuan-db 混用：
--   账号库是用户数据（备份/权限口径不同），目录库可整库重建、整库导出，混在一起会互相拖累。
-- 计数口径：一个条码 = 一个 SKU（色号/容量不同条码不同才分开计），同族靠 family_key 归组展示。
-- D1 = SQLite 方言；本文件同时可在本地 sqlite3 直接执行（bench 即如此验证）。
-- 注意：D1 免费版单库 500MB、总 5GB、读 500 万行/日、写 10 万行/日（2026-11 核实口径，部署前复核）。
--       因此所有列表查询必须走索引：禁止 LIKE '%词%' 全表扫（10 万行扫一次 = 吃掉当日读额度的 2%）。

PRAGMA foreign_keys = ON;

-- ─────────────────────────────────────────────
-- 品牌
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS brands (
  id           INTEGER PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,            -- 归一键：小写、去空格标点，如 'innisfree'
  name_ko      TEXT,
  name_zh      TEXT,
  name_en      TEXT,
  name_ja      TEXT,
  country      TEXT,                            -- ISO 3166-1 alpha-2，如 KR/CN/JP/FR
  logo_url     TEXT,
  product_count INTEGER NOT NULL DEFAULT 0,     -- 导入管线回填的缓存计数，列表页免 COUNT
  status       TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','hidden')),
  created_at   INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at   INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS idx_brands_count ON brands(status, product_count DESC, id);

-- ─────────────────────────────────────────────
-- 品类（两级：一级 category_root / 二级叶子；产品两列都存，筛选免递归）
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id        TEXT PRIMARY KEY,                   -- slug，如 'skincare' / 'skincare-serum'
  parent_id TEXT REFERENCES categories(id),
  name_ko   TEXT NOT NULL,
  name_zh   TEXT NOT NULL,
  name_en   TEXT NOT NULL,
  name_ja   TEXT NOT NULL,
  sort      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_categories_parent ON categories(parent_id, sort);

-- ─────────────────────────────────────────────
-- 产品目录（目录级字段；A 级完整详情仍在现站静态数据，逐步迁入 detail_json）
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id              INTEGER PRIMARY KEY,
  barcode         TEXT,                         -- EAN/UPC；无条码为 NULL（部分唯一索引见下）
  sku_key         TEXT NOT NULL UNIQUE,         -- 去重键：有条码='bc:'||barcode；无='品牌slug|型号归一|规格|色号'
  family_key      TEXT,                         -- 同款不同色号/容量归组键（页面选色号用）
  brand_id        INTEGER REFERENCES brands(id),
  name_ko         TEXT,
  name_zh         TEXT,
  name_ja         TEXT,
  name_en         TEXT,
  shade           TEXT,                         -- 色号名/号，如 '21N1'（四语差异大时放 detail_json）
  volume_ml       REAL,                         -- 容量（ml），算每 ml 单价用
  volume_g        REAL,                         -- 重量（g）
  category_id     TEXT REFERENCES categories(id),        -- 叶子品类
  category_root_id TEXT REFERENCES categories(id),       -- 一级品类（冗余，筛选走索引）
  country_origin  TEXT,                         -- 产地/品牌国 ISO alpha-2
  market          TEXT NOT NULL DEFAULT 'global'
                  CHECK (market IN ('kr','cn','jp','global')),  -- 主市场（首发/主销市场，四国联动口径）
  markets_csv     TEXT NOT NULL DEFAULT 'global',-- 在售市场集合冗余串，如 'kr,cn,jp'；筛选走 product_markets，此列供展示免关联
  image_url       TEXT,                         -- 外链原站图或 R2 自有图；不存 BLOB
  image_source    TEXT,                         -- 'obf' / 'affiliate' / 'own' / 'brand'
  image_license   TEXT,                         -- 如 'CC BY-SA 3.0'；自有图为 'own'
  image_attribution TEXT,                       -- 署名文本（OBF 图片 CC BY-SA 必须）
  ingredients_raw TEXT,                         -- 原始成分表文本（展示/复核用，筛选走关联表）
  quality_grade   TEXT NOT NULL DEFAULT 'C' CHECK (quality_grade IN ('A','B','C')),
                                                -- A=完整详情 B=目录级(图+成分+价) C=仅目录(名+品牌+分类)
  source          TEXT NOT NULL,                -- 'yanxuan' / 'obf' / 'affiliate:coupang' / 'user' ...
  source_id       TEXT,                         -- 源内 ID（OBF code、联盟商品 ID）
  source_url      TEXT,
  status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','hidden','pending')),
  -- 缓存聚合（管线/定时任务回填，列表查询不实时聚合）
  rating_avg      REAL,                         -- 0-5，无评价 NULL（不编分）
  rating_count    INTEGER NOT NULL DEFAULT 0,
  popularity      REAL NOT NULL DEFAULT 0,      -- 排序分：评价量/点击/编辑精选加权，管线算
  price_min_krw   INTEGER,                      -- 价格预留：韩元最低价缓存（整数韩元），无价 NULL 不显示
  price_min_cny_fen INTEGER,                    -- 人民币最低价缓存（分）
  price_updated_at INTEGER,                     -- 价格缓存更新时间（unix 秒），页面须标注日期
  search_text     TEXT NOT NULL DEFAULT '',     -- FTS 源文本：品牌四语+品名四语，CJK 逐字加空格（见文末说明）
  detail_json     TEXT,                         -- A 级扩展（介绍/功效/用法等），目录级为 NULL
  created_at      INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at      INTEGER NOT NULL DEFAULT (unixepoch())
);
-- 条码部分唯一：有条码必唯一，无条码不互相冲突
CREATE UNIQUE INDEX IF NOT EXISTS idx_products_barcode ON products(barcode) WHERE barcode IS NOT NULL;
-- 列表主路径：品类/品牌/一级品类 × 热度排序（keyset/offset 分页都走这里）
CREATE INDEX IF NOT EXISTS idx_products_category ON products(status, category_id, popularity DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_products_category_root ON products(status, category_root_id, popularity DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(status, brand_id, popularity DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_products_popular ON products(status, popularity DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_products_newest ON products(status, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_products_family ON products(family_key, id) WHERE family_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_products_country ON products(status, country_origin, popularity DESC, id DESC);
-- 价格排序（部分索引：只有有价产品进索引）
CREATE INDEX IF NOT EXISTS idx_products_price_krw ON products(status, price_min_krw, id) WHERE price_min_krw IS NOT NULL;

-- ─────────────────────────────────────────────
-- 专区（多对多：一款可同时属 女+学生；儿童带年龄档）
-- zone: women / men / kids / student
-- popularity 冗余进关联表：专区列表按热度排序时索引直接有序，免回表排序全专区。
-- 代价：popularity 批量更新时需同步刷新本表与 product_ingredients（管线一条 UPDATE 完成）。
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS product_zones (
  zone       TEXT NOT NULL CHECK (zone IN ('women','men','kids','student')),
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  age_min    INTEGER,                           -- 儿童专区分龄：如 0/3/7/13；其余专区 NULL
  age_max    INTEGER,                           -- 儿童上限 16（颜选口径：16 岁以下）
  popularity REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (zone, product_id)
);
CREATE INDEX IF NOT EXISTS idx_product_zones_list ON product_zones(zone, popularity DESC, product_id DESC);
CREATE INDEX IF NOT EXISTS idx_product_zones_product ON product_zones(product_id, zone);

-- ─────────────────────────────────────────────
-- 四国联动：在售市场（多对多）
-- 同一条码一款产品，四国共用一条 products 记录；哪个市场在售记在这里，
-- 价格按市场记在 product_offers.market，评价四语共享记在 reviews。
-- market: kr 韩国 / cn 中国 / jp 日本 / global 全球（欧美等其余市场归 global）
-- 专区与市场正交：zone=men&market=kr 即「韩国市场男士专区」，四国同分类体系同步筛选。
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS product_markets (
  market     TEXT NOT NULL CHECK (market IN ('kr','cn','jp','global')),
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  popularity REAL NOT NULL DEFAULT 0,           -- 冗余排序分，同 product_zones
  listed_at  INTEGER,                           -- 该市场首次上架时间（unix 秒）
  PRIMARY KEY (market, product_id)
);
CREATE INDEX IF NOT EXISTS idx_product_markets_list ON product_markets(market, popularity DESC, product_id DESC);
CREATE INDEX IF NOT EXISTS idx_product_markets_product ON product_markets(product_id, market);
CREATE INDEX IF NOT EXISTS idx_products_market ON products(status, market, popularity DESC, id DESC);

-- ─────────────────────────────────────────────
-- 成分字典 + 产品-成分关联（「含/排除成分」筛选的核心）
-- 为什么用关联表不用 FTS：
--   1) 成分是受控词表（INCI 名归一后是精确实体），含/排除要的是精确集合运算，
--      FTS 分词会把 'sodium hyaluronate' 拆词、'alcohol denat.' 与 'cetyl alcohol' 混淆，
--      排除「酒精」时误杀鲸蜡醇是安全口径错误，不能接受。
--   2) 关联表 (ingredient_id, popularity, product_id) 索引使「含 X」直接有序取前 30 行，
--      D1 rows-read ≈ 返回行数；FTS 排除（NOT）则要扫全集求差，读额度爆炸。
--   3) 成分分级/过敏原/注意成分标记挂在字典表上，一处维护、处处生效（P0 成分分级功能）。
-- FTS 只用于品名/品牌关键词搜索（见文末 products_fts）。
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ingredients (
  id            INTEGER PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,           -- INCI 归一键：小写、空格→'-'，如 'niacinamide'、'sodium-hyaluronate'
  inci_name     TEXT NOT NULL,                  -- INCI 标准名
  name_ko       TEXT,
  name_zh       TEXT,
  name_ja       TEXT,
  risk_level    INTEGER,                        -- 风险分级 1-10（自建口径，NULL=未分级，不冒充已分级）
  is_caution20  INTEGER NOT NULL DEFAULT 0,     -- 是否属「注意 20 成分」类标记（口径自建并注明来源）
  is_allergen   INTEGER NOT NULL DEFAULT 0,     -- 是否属标示过敏原
  product_count INTEGER NOT NULL DEFAULT 0,     -- 缓存计数（成分选择器按热度排）
  created_at    INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS idx_ingredients_count ON ingredients(product_count DESC, id);
-- 成分选择器韩/中文名前缀补全
CREATE INDEX IF NOT EXISTS idx_ingredients_name_ko ON ingredients(name_ko);
CREATE INDEX IF NOT EXISTS idx_ingredients_name_zh ON ingredients(name_zh);

CREATE TABLE IF NOT EXISTS product_ingredients (
  product_id    INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
  position      INTEGER NOT NULL DEFAULT 0,     -- 成分表顺序（含量递减，详情页按序展示）
  popularity    REAL NOT NULL DEFAULT 0,        -- 冗余排序分，同 product_zones
  PRIMARY KEY (product_id, ingredient_id)
);
CREATE INDEX IF NOT EXISTS idx_product_ingredients_ing
  ON product_ingredients(ingredient_id, popularity DESC, product_id DESC);

-- ─────────────────────────────────────────────
-- 四国价格表（同条码四国价：联盟 feed / Naver / 各国比价接入后填；现阶段预留，接口返回 offers:[]）
-- 一行 = 一款产品在一个市场的一个商家报价；market 与 currency 对应：kr→KRW cn→CNY jp→JPY global→USD。
-- price_minor 为最小货币单位整数（韩元=元、日元=元、人民币=分、美元=分），禁止浮点存钱。
-- checked_at 为核价日（YYYY-MM-DD）：页面必须标注，过期价降级/隐藏口径见 README。
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS product_offers (
  id           INTEGER PRIMARY KEY,
  product_id   INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  market       TEXT NOT NULL CHECK (market IN ('kr','cn','jp','global')),
  merchant     TEXT NOT NULL,                   -- 'oliveyoung' / 'coupang' / 'naver:...' / 'tmall' ...
  country      TEXT NOT NULL,                   -- 销售国 ISO alpha-2（global 市场填实际销售国）
  currency     TEXT NOT NULL,                   -- KRW/CNY/JPY/USD
  price_minor  INTEGER NOT NULL CHECK (price_minor >= 0),
  list_price_minor INTEGER,                     -- 划线价（同单位），无则 NULL
  shipping_minor INTEGER,                       -- 运费（同单位），未知 NULL（不写 0 冒充包邮）
  url          TEXT NOT NULL,                   -- 联盟跳转链接（条款内使用）
  in_stock     INTEGER,                         -- 1/0/NULL未知
  checked_at   TEXT NOT NULL,                   -- 核价日 YYYY-MM-DD（价格采集/复核日期）
  source       TEXT,                            -- 'affiliate:coupang' / 'naver-api' / 'manual' ...
  updated_at   INTEGER NOT NULL DEFAULT (unixepoch()),
  UNIQUE (product_id, market, merchant)
);
CREATE INDEX IF NOT EXISTS idx_offers_product ON product_offers(product_id, market, price_minor);
CREATE INDEX IF NOT EXISTS idx_offers_market ON product_offers(market, checked_at);

-- 汇率（价差换算用；管线每日更新，as_of 标注日期，页面展示换算价时须注汇率日）
CREATE TABLE IF NOT EXISTS fx_rates (
  currency    TEXT PRIMARY KEY,                 -- KRW/CNY/JPY/USD
  rate_to_krw REAL NOT NULL,                    -- 1 单位该货币 = ? 韩元（KRW 自身为 1）
  as_of       TEXT NOT NULL                     -- YYYY-MM-DD
);
INSERT OR IGNORE INTO fx_rates(currency, rate_to_krw, as_of) VALUES ('KRW', 1, '1970-01-01');

-- 跨国价差缓存（管线按 product_offers 各市场最低价 + fx_rates 换算后回填）
-- 用途：价差榜 / 「四国价差>20%」提醒 / 旅行比价清单，列表查询免实时聚合四国报价。
CREATE TABLE IF NOT EXISTS product_price_spread (
  product_id   INTEGER PRIMARY KEY REFERENCES products(id) ON DELETE CASCADE,
  markets_count INTEGER NOT NULL,               -- 有价市场数（>=2 才有价差）
  min_market   TEXT NOT NULL,                   -- 换算后最便宜市场
  max_market   TEXT NOT NULL,
  min_price_krw INTEGER NOT NULL,               -- 各市场最低价换算韩元后的最小/最大值
  max_price_krw INTEGER NOT NULL,
  spread_pct   REAL NOT NULL,                   -- (max-min)/min*100
  checked_at   TEXT NOT NULL,                   -- 参与计算报价中最旧核价日（木桶口径，防旧价冒充新价差）
  updated_at   INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS idx_spread_pct ON product_price_spread(spread_pct DESC, product_id);

-- ─────────────────────────────────────────────
-- 评价池（四语共享：四国用户评价进同一池，原文保留 + 译文缓存）
-- 一款产品一条评价流，不按市场分池：韩国评价中国用户也能看（译文），反之亦然。
-- 译文为机器翻译缓存（body_ko/zh/en/ja 按需生成后回填），前端必须标注「机翻」并可看原文。
-- 写入走账号 Worker（需登录+审核），本目录 Worker 只读；user_ref 为账号系统不透明 ID，
-- 目录库不存邮箱等个人数据。肤质/年龄/性别标签与优缺点模板为 P0 评价结构。
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reviews (
  id            INTEGER PRIMARY KEY,
  product_id    INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_ref      TEXT NOT NULL,                  -- 账号系统用户 ID（不透明引用）
  market        TEXT CHECK (market IN ('kr','cn','jp','global')),  -- 评价者所在市场（展示来源国用）
  lang_original TEXT NOT NULL CHECK (lang_original IN ('ko','zh','en','ja')),
  body_original TEXT NOT NULL,
  body_ko       TEXT,                           -- 译文缓存：NULL=尚未翻译（接口回退原文并标未译）
  body_zh       TEXT,
  body_en       TEXT,
  body_ja       TEXT,
  translated_at INTEGER,
  rating        INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  skin_type     TEXT,                           -- dry/oily/combination/sensitive/normal
  age_band      TEXT,                           -- '10s'/'20s'/'30s'/'40s'/'50s+'
  gender        TEXT,                           -- 'female'/'male'（自愿填）
  pros          TEXT,                           -- 优点（模板段）
  cons          TEXT,                           -- 缺点（模板段）
  tips          TEXT,                           -- 使用技巧（模板段）
  verified_purchase INTEGER NOT NULL DEFAULT 0, -- 实购标注（订单/联盟回传核验后置 1）
  helpful_count INTEGER NOT NULL DEFAULT 0,
  status        TEXT NOT NULL DEFAULT 'visible' CHECK (status IN ('visible','pending','hidden')),
  created_at    INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id, status, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_product_helpful ON reviews(product_id, status, helpful_count DESC, id DESC);

-- ─────────────────────────────────────────────
-- 关键词搜索 FTS5（外部内容表，触发器同步）
-- 分词策略：unicode61 + 导入时把 CJK 逐字加空格写入 search_text
--   例：「수분크림」→ '수 분 크 림'；查询端同样变换后用短语匹配 '"수 분"'
--       → 任意位置子串命中、2 字韩/中文词可搜（trigram 分词器搜不了 2 字词，故不用）。
--   拉丁词整词 + 前缀：查询 'cream' → '"cream"*'（creamy 也命中，符合购物搜索习惯）。
-- 代价：search_text 体积约翻倍（CJK 加空格），FTS 影子表另占空间；10 万级实测见 bench/REPORT.md。
-- 同步：触发器维护；批量导入时可先 DROP 触发器、导入后 INSERT INTO products_fts(products_fts)
--       VALUES('rebuild') 一次重建，比逐行触发快得多（D1 写额度也省）。
-- ─────────────────────────────────────────────
CREATE VIRTUAL TABLE IF NOT EXISTS products_fts USING fts5(
  search_text,
  content='products',
  content_rowid='id',
  tokenize='unicode61 remove_diacritics 2'
);
CREATE TRIGGER IF NOT EXISTS trg_products_fts_ai AFTER INSERT ON products BEGIN
  INSERT INTO products_fts(rowid, search_text) VALUES (new.id, new.search_text);
END;
CREATE TRIGGER IF NOT EXISTS trg_products_fts_ad AFTER DELETE ON products BEGIN
  INSERT INTO products_fts(products_fts, rowid, search_text) VALUES ('delete', old.id, old.search_text);
END;
CREATE TRIGGER IF NOT EXISTS trg_products_fts_au AFTER UPDATE OF search_text ON products BEGIN
  INSERT INTO products_fts(products_fts, rowid, search_text) VALUES ('delete', old.id, old.search_text);
  INSERT INTO products_fts(rowid, search_text) VALUES (new.id, new.search_text);
END;

-- ─────────────────────────────────────────────
-- 品类种子（与现站分类对齐的起步集；导入管线按此映射，扩品类只加行不改表）
-- ─────────────────────────────────────────────
INSERT OR IGNORE INTO categories(id,parent_id,name_ko,name_zh,name_en,name_ja,sort) VALUES
 ('skincare',NULL,'스킨케어','护肤','Skincare','スキンケア',10),
 ('skincare-toner','skincare','토너/스킨','爽肤水','Toner','化粧水',11),
 ('skincare-serum','skincare','세럼/앰플','精华','Serum','美容液',12),
 ('skincare-cream','skincare','크림','面霜','Cream','クリーム',13),
 ('skincare-lotion','skincare','로션/에멀전','乳液','Lotion','乳液',14),
 ('skincare-mask','skincare','마스크팩','面膜','Mask','マスク',15),
 ('skincare-sunscreen','skincare','선케어','防晒','Sunscreen','日焼け止め',16),
 ('skincare-cleanser','skincare','클렌징','洁面','Cleanser','洗顔',17),
 ('makeup',NULL,'메이크업','彩妆','Makeup','メイク',20),
 ('makeup-base','makeup','베이스메이크업','底妆','Base Makeup','ベースメイク',21),
 ('makeup-lip','makeup','립메이크업','唇妆','Lip','リップ',22),
 ('makeup-eye','makeup','아이메이크업','眼妆','Eye','アイメイク',23),
 ('body-hair',NULL,'바디/헤어','身体头发','Body & Hair','ボディ/ヘア',30),
 ('body-hair-body','body-hair','바디케어','身体护理','Body Care','ボディケア',31),
 ('body-hair-hair','body-hair','헤어케어','头发护理','Hair Care','ヘアケア',32),
 ('fragrance',NULL,'향수','香水','Fragrance','フレグランス',40),
 ('other',NULL,'기타','其他','Other','その他',90);
