# 颜选代码结构勘察（子任务C，2026-12-21）

只读勘察，未改任何源文件、未部署。行号以 **image-clarity 版**为主（见 §0），锚点文本可直接 grep 定位，不依赖行号。

## 0. 两版关系：以 image-clarity 为基线

| 文件 | 行数 | 字节 | mtime |
|---|---|---|---|
| `home-news-2026-12-21/work/index.html` | 9,147 | 2,895,146 | 12-21 03:37 UTC |
| `image-clarity-2026-12-21/work/index.html` | 9,193 | 2,903,055 | 12-21 11:00 UTC |

`diff` 只有 9 个 hunk，全部是图片清晰度改动（`prodImg` srcset/示意图徽章、`rankRow`/`fsImg`/画廊图、首页排行加 `prodRid(p.id)===p.id` 过滤、末尾 override guard）。**其余结构完全相同**，后续改动应落在 image-clarity 版（或其后继），否则会丢图片改动。

行号换算（HOME → IMG）：L3550 前相同；`prodImg` 3557→3571；`productCard` 3565→3586；`homeZonesHtml` 5193→5214；`.sh-zones` CSS 8975→9014；最终 `viewHome` 9068→9107。

## 1. 总体架构：单文件 + 补丁层叠

`index.html` 是 2.9MB 单文件：`<style>`×多块（L37–1105）+ 静态壳（L1112–1118：`#hbar` / `main#app` / `#foot` / `#bnav` / `#modal-root` / `#toast`）+ 8 个 `<script>` 块。**没有框架、没有模块系统**，全是全局变量 + 字符串拼 HTML + `innerHTML`。

| script 块 | 范围 | 作用域 | 内容 |
|---|---|---|---|
| 主块 | L1119–7083 | 全局 | 数据、四语、全部 view、render、点击分发、专区、工具 |
| 语言纯净度层 | L7084–8107 | IIFE | 产品名本地化、词库清洗、包裹 `render`/`channels`/`brandCard`/`productName` |
| 账号云端 | L8109–8270 | 全局 | `ACCOUNT_API`、支付方式、邀请/专业/社区 view、包裹 `render` |
| YX_BATCH1 | L8271–8758 | IIFE | 成分风险分级 `DICT/BYID/INGMAP/TX/tx/ingPanel/INGSEL/RANKF`、包裹 `viewProduct/viewProducts/viewSearch/viewRank` |
| YX_REPORTS | L8759–8869 | IIFE | `REPORTS/RT/rt/viewReports`、包裹 `viewProduct/viewTools/render` |
| 云端目录 OBF | L8870–8968 | IIFE | `renderCatalog/detail`、自有 `L4/li(k)`（顺序不同，见 §5） |
| SEO meta | L8969–8978 | 全局 | `SEO_META/seoUpdateMeta`（有 bug，见 §9） |
| 首页定版 | L9058–9184 | 全局 | 包裹 `renderChrome`、**整段重定义 `viewHome/viewNews/newsCard/renderModal`**、`HX/HX_NEWS_CATS` |
| 图片 guard | L9185–9191 | IIFE | `.shared-badge` CSS + `prodImg` 防重复覆盖 |

关键后果：**同名函数多处定义，后者胜**。主块内靠函数声明提升（hoisting），同一 script 内最后一个 `function foo(){}` 对全块生效，前面的是死代码；跨 script 块靠执行顺序覆盖；中间层多用 `var _old=foo; foo=function(){ var html=_old(); ...字符串插入... }` 包裹。改任何 view 前必须先确认哪一层是最终生效的（下文逐个标注）。

## 2. 数据模型（主块头部）

锚点：`var PRODUCT_RAW =` L1132（单行 865KB）、`var BRAND_RAW =` L1130、`var PROD_RID=` L1127。

- `BRAND_RAW`：818 品牌，`中文名|英文名|韩文名|日文名|国家|集团|定位|主打品类`；国家分布 KR 340 / INTL 179 / CN 159 / JP 140。解析 L1413–1415 → `BRANDS[]`、`brandByZh`。
- `PRODUCT_RAW`：8,142 产品，`品牌|中文名|原文名|品类|参考价(元)|评分|肤质|功效键|成分键|规格[|use]`。解析 L1416–1419 → `PRODUCTS[]`，字段 `{id,brand,nameZh,nameOrig,cat,price,rating,skin[],effects[],ing[],size,use}`。`id` = 数组下标，深链/收藏/PRICE_SYNC 全靠它，**不能重排**。
- 品类 19 种，但 `CAT_ORDER`（L1146）只有 17 种——`shave`(21)/`perfume`(20) 后来在 L6453–6456 补进 `CAT` 却没进 `CAT_ORDER`，首页分类宫格和产品页筛选里看不到这两类。
- `state` L1424–1426：`{lang:"ko",view:"home",brandId,productId,newsIdx,fCountry,fCat,fUse,prodLimit:60,sort,brandCountry,rankMode,rankCat,rankCountry,newsCat,query,favs}`，后续补丁往上挂字段（`state.homeZone/tool/youthAge/reportId/...`），无集中定义。
- 价格基准是人民币 `p.price`；`PRICE_SYNC` 同步款在 L1542–1544 被改写：`p.sync=sy; if(sy.size)p.size=sy.size; if(sy.b){p.priceKrw=sy.b;p.price=sy.b/199.73}`。

### PRICE_SYNC（比价实价数据）

锚点：`var PRICE_SYNC_DATE="2026-12-19"` L1459、`var PRICE_SYNC={` L1460（单行 31KB）。

```js
PRICE_SYNC = { "<productId>": {
  intl?: 1,            // 11 款有，决定 channels() 是否补海外商家占位行
  size?: "60ml",       // 仅 1 款，覆盖 p.size
  b: 12000,            // 最低韩元实价，135 款全有
  r: [ [merchant, amount, cur, ship, flags[], url], ... ],          // 同规格行，160 行
  d: [ [merchant, amount, cur, ship, flags[], url, diffKey, qty, unit], ... ] // 规格不同行，30 行/25 款
}}
```

实测分布：135 款（全是 KR 品牌）、`r` 160 行 + `d` 30 行；币种 KRW 182 / USD 6 / JPY 2 / **CNY 0**；商家以 olive 74、ssg 42、coupang 24 为主，JP 只有 rakuten 2 行，INTL 只有 sephora 1 / oliveUS 4 / iherb 1。**即：现有实价几乎全是韩国站，四国对照的数据地基只有韩国一国**（方案见 §10.1）。
`ship` 码：`free/incl/na/unk/paid<韩元>/cond<韩元>`（`psShip` L1534）；`flags`：`promo/coupon/gift/src2/soldout/regular/renewal/calc` 等，文案在 `PS_T` L1461–1526。

## 3. 产品详情渲染

### 3.1 生效链（由内到外）

| 层 | 锚点 | 做什么 |
|---|---|---|
| 死代码 | `function viewProduct()` L1884 | 主块内被 L3052 提升覆盖，永不执行，勿改 |
| **基底** | `function viewProduct(){var p=PRODUCTS[state.productId]` **L3052–3146** | 详情主体 + 比价表 |
| 分享/评价 | `var _vp=viewProduct;` L6027 | 插入分享按钮 + `reviewPanel`，锚 `html.lastIndexOf("<section>")` |
| 画廊 | `var _vpGal=viewProduct;` L6417 | 正则替换 `<div class="detail-ph imgph">…</div>` 为 `galHtml`，正文插质地图/同类图 |
| 专区安全 | `var _vpZone=viewProduct;` L6849 | 儿童/男士产品插年龄安全面板 |
| 字段清单 | `var _vpField=viewProduct;` L6921 | `prodFieldPanel(p)`（L6877）插字段完整性面板 |
| 成分分级 | `var _vp1=viewProduct;` L8340（IIFE 内） | `ingPanel(p)` 插到 `<div class="panel rev-panel"` 前 |
| 检测报告 | `var _vpR=viewProduct;` L8824（IIFE 内） | `prodReports(p)` 面板插到 rev-panel 前（最外层） |

基底 L3052 结构：返回按钮 → `.detail-hero`（`prodImg(p,"pimg",1)` L3100 + 国家/品类 tag + 标题 + `descTpl` 模板描述 + 价格 `fmtPrice(p.price)` + `unitPrice(p)` 每 ml/g + 评分 + 收藏/复制/品牌按钮 + kv 面板：适合肤质/功效/成分/规格/集团）→ `productRichHtml(p)` → 评测面板（分项分）→ 性价比面板（`cheaperAlternatives`）→ 成分功效/慎用/用法/搭配 → 儿童面板 → 负面报道 `negHtml` → **比价面板 L3142–3144** → 同类高分 `related`。

注意基底价格行 L3108 用 `fmtPrice(p.price)` + `t("refPrice")`，没用 `fmtPriceP/priceSrcTag`（死代码 L1908 反而用了）——同步款详情页头价仍标"参考价"，与卡片口径不一致，分级徽章正好补这里。

### 3.2 比价板块（现有）

三部分，都在基底内算好字符串：

1. **主表 rows** L3064–3082：`chs=channels(p)` 逐行渲染商家名/价格/规格 `p.size`/购买链接。实价行（`ch.real`）显示原生币 `ch.native` + 异币时 `≈` 换算价 + 运费/flags/核价日 meta + 最低价行 `lowest-badge` 和"比最高省"；无价行显示 `psT("none")` 暂无；估算行只显示 `fmtPrice(ch.price)`。
2. **规格不同表 diffHtml** L3083–3093：`syncDiffRows(p)`，含每单位价 `psNative(r[1]/r[7])+"/"+r[8]`、差异类型 `psT(r[6])`（refillSet/scentDiff/vol…）。
3. **线下行 offlineRows(p)** L4428：仅非 sync 款，按语言给 3 个线下渠道类型行（价格 `channelPrice` 亦为系数估算）。

表头 L3143 只有 渠道/价格/规格/（空）四列；表尾 L3144 `t("priceNote") + fxNote()`。`priceNote` 文案写"实价 123 款"已过期（实际 135 款，L4 口径 120 款，见 grading.md），改版时须同步。

### 3.3 channels(p)：商家与价格来源

锚点 `function channels(p){` L1597–1675，外加语言纯净层包裹 L8073–8084（商家名本地化 MAPS）。

- 商家模板表 `M` L1606–1633：每家 `{name, f:价格系数, url:搜索页URL}`，按语言地区选 3–4 家（L1635–1653）：zh→天猫/京东/唯品/丝芙兰中国等，ko→Olive Young/Coupang/Naver/SSG 等，ja→乐天/Amazon.co.jp/@cosme/松本清等，en→Amazon/Sephora/Ulta 等；品牌国家 CN 时 ko/ja/en 改跨境店。
- **非 sync 款（8,007 款）价格是编的**：L1674–1675 `price=Math.max(9,Math.round(p.price*m.f))`，系数 0.85–1.12，链接是搜索页不是商品页。界面只靠 `priceNote` 一句交代，行内无"估算"标记——四国对照页**绝不能**把这类行当四国实价展示（§10.1 红线）。
- sync 款 L1654–1673：只用真实 `r` 行 + 按 `check` 清单补"暂无"占位行（韩国 7 家，`intl` 款再加 10 家海外，含 tmall/jd/rakuten/amazonJP/sephora/ulta——占位行商家名/搜索链接现成，缺的只是真实价格数据）；按人民币价升序、无价沉底。
- 辅助函数：`syncRows/syncDiffRows` L1555–1556、`syncLowHigh` L1557（排除 soldout/src2 算最低最高）、`psCny` L1528、`psNative` L1529、`fmtUnitPrice` L1565、`unitPrice(p)` L2428（正则 `([\d.]+)\s*(ml|g)` 解析 `p.sizeRaw||p.size`，只认 ml/g）、`priceSrcTag(p)` L1548（实价·商家·日期 / 参考估算 / 参考价）、`fmtPriceP(p)` L1545。

工具中心另有 `viewToolCompare` L4896（自选 2–4 款横向对比表），与"同款四国比价"无关，勿混。

## 4. 首页结构（最终生效版）

锚点 `function viewHome(){` **L9107–9153**（首页定版块整段重定义；主块 L1767、L4343 两版及 L6045/L6838 两个包裹层全部被覆盖成死代码——包括旧首页的 `homeHeroHtml/homeZonesHtml/homeDealsHtml` 特价/分区/轮播，**现在首页上没有这些**，但函数和点击处理器还在）。

最终首页 `.simple-home` 五段：

1. 分类宫格 `.hx-cats`（`CAT_ORDER` 17 类 + 计数，`data-action="cat"`）+ **三专区 `.sh-zones`** L9111–9114：女士 `women` / 男士 `men` / 学生儿童 `youth`，各带 `womenPool()/menPool()/kidsPool()+stuPool()` 计数，`data-action="nav"`。
2. 韩国排行 Top5：分类 tabs（`data-hx="rankCat"`，处理器 L9100–9106）+ `sh-rank` 行（`prodImg(p,"sh-thumb")`、星级、价格）。只取 KR 且 `prodRid(p.id)===p.id` 的产品。
3. 成分入口 `.hx-ings`：10 个成分按钮 `data-hx="ing"` → 跳搜索。
4. 资讯：十类计数 chips（`HX_NEWS_CATS` L9081）+ 最新 5 条。
5. 知识：`ARTICLES` 前 3 条。

CSS 在 L8980–9057：`.sh-zones{display:grid;grid-template-columns:1fr 1fr 1fr}` L9014，`.zw/.zm/.zs` 三色 L9018–9020。敏感肌入口加在这里（§10.3）。
顶栏/底栏由 `renderChrome` 基底 L1739 + 包裹 L6085（加社交 tab）+ 包裹 L9061（语言改单按钮下拉、底栏只留 home/brands/rank/social/member 五项）。

## 5. 四语机制

**主顺序 `[zh, en, ko, ja]`**：`var LANGS=["zh","en","ko","ja"]` L1134；`li()` L1434 返回下标；`L(dict,k)` L1435 取 `dict[k][li()]`。所有数组型词库都按此序：`CAT/USE/COUNTRY/SKIN/EFFECT/ING/GROUP/TIER` L1135–1255、`PS_T` L1461、`T5–T12`、成分 `DICT` 的 `n` 数组等。

并行存在的取词函数（新代码选一套即可，推荐数组型 + `L4(a)`）：

| 函数 | 锚点 | 词库形态 |
|---|---|---|
| `t(k)` | L1433 | `T={zh:{},en:{},ko:{},ja:{}}` L1256–1409，按语言分对象 |
| `t2/t3/t4(k)` | L2322 / L3633 / L2816 | `XT/XT2/XT4` 同上形态 |
| `L(dict,k)` | L1435 | `{key:[zh,en,ko,ja]}` |
| `L4(a)` | L4451 | 直接传 `[zh,en,ko,ja]` 数组；`t5–t8,t10,t12` 都是它的包装（L4512/4757/5176/5458/5265/6498） |
| `t9/t11(k)` | L5658 / L8160 | `{key:[zh,en,ko,ja]}` 经 `li()`/`L4` |
| `psT(k)` | L1527 | `PS_T` 商家/价格词 |
| `tx(k)` | L8322（IIFE 内） | `TX` 成分/排行词，**块外不可见** |
| `rt(k)` | L8779（IIFE 内） | `RT` 检测报告词，块外不可见 |
| 对象直取 | `HX` L9095、`SHARED_BADGE` L3559、`fxNote()` L1570 | `{zh:..,en:..,ko:..,ja:..}[state.lang]` |

⚠️ **顺序陷阱**：云端目录 IIFE 内的 `var L4={catalog:["클라우드 카탈로그","云端目录",...]}` L8874 + `function li(k)` L8880 是**另一套**，顺序 `[ko,zh,en,ja]`，且与全局 `L4(a)/li()` 同名——靠 IIFE 作用域隔离。新代码在块外用全局版，顺序 zh/en/ko/ja，写反了四语全错位。

语言状态：默认 `ko`；初始化 L1427–1429 `localStorage["yanxuan-lang"]` 优先，其次 `?lang=xx`；切换走 `data-action="lang"` 处理器 L2015（设 `state.lang/storeCountry`、`persist()`、`render(true)`，**当前 view 不变**——新 view 只要挂在 render 分发里，切换语言自动重渲染）。货币/地区随语言：`CUR_BY_LANG` L1444（zh CNY/en USD/ko KRW/ja JPY）、`LANG_REGION` L1445（zh CN/en INTL/ko KR/ja JP）、`fmtMoney/fmtPrice` L1448–1454。
产品名：`productName(p)` 基底 L1437（zh 用 nameZh、其余 nameOrig），被语言纯净层 L7924 覆盖为 `p.nameL[state.lang]`（逐词本地化）；`brandName(b)` L1436 取 `b[state.lang]`。`p.size` 会被纯净层 render 包裹 L8097–8100 按语言改写单位（ml→毫升/밀리리터…），原始规格在 `p.sizeRaw`（L7922 赋值）——**算每 ml 必须用 sizeRaw**。
纯净层还在 L8032–8038 用 `walk()` 批量清洗既有词库（专有名词替换）；**新加的词库不在清洗名单里，必须自己写纯四语**（中文版不许留 Olive Young 之类未本地化词，参照 PS_T 写法）。

## 6. 路由 / view 参数

无 hash、无 history API（全文 0 处），纯 `state.view` 字符串 + 全局点击委托 `data-action`。

- 基底分发 `function render(keepScroll)` L1985–2009：`home/brands/brand/products/product/rank/news/fav/search/knowledge/article/ai/stores/store`，未知 view 落回 `viewHome()`。写 `#app.innerHTML` 后 `renderModal()`、绑排序下拉、滚动处理。
- 包裹层按顺序拦截各自 view，其余透传：L5053 `member/mentor/tools/student` → L6057 `social/chat/friend` → L7051 `women/men/youth`（kids/student 先归一到 youth）→ L8087 语言纯净（不拦截，做 size/标题本地化后透传）→ L8640 `invite/pro/community`（+埋点 track）→ L8842 `reports/report`（最外层）。**注意**：被外层拦截的 view 不会经过内层包裹——如 reports 页不走纯净层 size 本地化和 track。新 view 若用"再包一层 render"的方式加，会重蹈此问题（语言切换时 size/标题不更新）；推荐挂基底分发（§10.0）。
- 通用导航：`data-action="nav" data-id="<view>"` 处理器 L2016 直接 `state.view=id;render()`，**新 view 不需要新处理器**，入口按钮写 nav 即可；`data-action="product" data-id="<id>"` L2026 进详情。另有 17 个 document click 监听各管自己的 action 前缀（`x-`/`yx-`/`data-hx`/`data-catalog-id`…），新 action 用新前缀避免撞车。
- 深链参数（各块各自正则解析 `location.search`，无统一路由表）：

| 参数 | 锚点 | 说明 |
|---|---|---|
| `?lang=ko\|zh\|en\|ja` | L1428 | 仅无 localStorage 时生效 |
| `?view=women\|men\|youth\|kids\|student\|rank\|brands\|knowledge\|stores\|ai` | L7035 | 白名单 |
| `?view=product&id=<n>` | L7037 | 详情深链 |
| `?product=<n>` | L8729 | 详情深链（另一套） |
| `?view=home\|rank\|women\|men\|youth\|kids\|student\|products\|brands\|knowledge\|news\|stores\|member\|social\|invite\|pro\|community` | L8728–8731 | 白名单（较全） |
| `?view=reports` / `?report=<id>` | L8862–8865 | 检测报告 |
| `?view=catalog\|attribution`、`?q=<词>`、`?catalog_api=` | L8959–8962、L8873 | 云端目录 |
| `?invite=<码>` | L8726 | 邀请码落地 |

⚠️ 所有 `view` 正则都是 `[?&]view=([a-z]+)`——**只认小写字母**，`view=compare4` 会被截成 `compare`。新 view 名要么纯字母（如 `compare` 已被工具中心 `state.tool="compare"` 占用语义但 view 层未占用，仍易混；建议 `global`/`sensitive` 纯字母名），要么自己写 `[a-z0-9]+` 解析。

## 7. 敏感肌现有筛选（盘点）

数据：`SKIN.sensitive` L1153；产品 `skin[]` 含 `sensitive` 的 **1,041 款**（其中儿童品类 360、非儿童 681、KR 品牌 472）；含 `all` 的 4,566 款。成分侧：`ingPanel` 风险分级（IIFE 内）、`INGSEL` 含/排除成分筛选 L8350（IIFE 内，产品页/搜索页 `ingBar()` L8362，含"排除注意成分/过敏原"开关）。

现有入口/筛选，**没有一个在当前首页上可见**：

| 位置 | 锚点 | 口径 | 状态 |
|---|---|---|---|
| 旧首页分区 tab | `homeZonesHtml()` L5214，`sensitiveZone` 文案 L5167，过滤 L5222 | KR 品牌 + `fsGood` + skin 含 sensitive，取前 4 | 首页被 L9107 覆盖，**已不可见**；`homeZone/fsZone` 处理器 L5408/L5425 还在但无入口触发 |
| 旧首页图标入口 | `homeHeroHtml` 内 L5323 `data-action="fsZone" data-id="sensitive"` | 同上 | 同上，不可见 |
| AI 助手 | `skinMap` L4312，池 L4317 | skin 含 sensitive **或 all**（5,486 款，太宽） | 可用，问"敏感肌"触发 |
| 排行筛选 | `RANKF` L8402，`rankFilterBar` L8403 | 按**评价者**肤质聚合真实评价，无评价不编 | 可用（排行页），与产品 skin 无关 |
| 肤质测试工具 | `viewToolSkin` L4797，推荐 L4807 | KR + skin 含测出肤质或 all | 可用（工具中心） |
| 详情 FAQ | L2968 | skin 含 sensitive 且无 harsh 成分 → 温和话术 | 可用 |
| 知识文章 | L3417 敏感肌修护专题等 | 内容 | 可用 |

结论：敏感肌专区要新建 view + 首页入口；筛选口径建议收紧为"skin 明确含 sensitive 且非儿童品类"（681 款），不要学 AI 池把 `all` 算进来（会稀释到 5,486 款、名不副实），儿童敏感肌已有学生儿童专区承接。

## 8. prodImg 图片逻辑

锚点（IMG 版）：`prodRid` L3550、`HD_RANGES/hdPack/prodHdSrc` L3551–3553、`isSharedImg` L3558、`prodSrcset` L3561、`imgFallback` L3562、`prodImg(p,cls,zoom)` L3571–3579、`zoomImg` L3580。

- 图片 id 映射：`PROD_RID[productId]=rid`，同 rid = 共用同一张图（8,142 款只有 2,852 个唯一 rid；`rid===id` 2,253 款；`isSharedImg` = rid≠id 且被多款共用，5,553 款）。
- 高清源：`https://yanxuan-images-<1..5>.pages.dev/p/<rid>.webp`，分包按 rid 区间 `HD_RANGES=[641,1376,2197,5208,9002]`。
- `prodImg` 输出 `<img data-prod data-shared? src=HD srcset="本地assets/p/<rid>.webp <800|224>w, HD 1080w" sizes loading=eager|lazy fetchpriority onerror=imgFallback>`；`zoom=1` 时加 `data-action="zoomImg"` 且共用图叠 `.shared-badge`"示意图"四语徽章（`SHARED_BADGE` L3559，CSS L9185）。eager 条件：`zoom` 或 cls 含 `eager`。
- 降级链 `imgFallback`：HD 失败 → 本地 `assets/p/<rid>.webp` → `assets/hero.jpg`（`IMG_HERO`），用 `data-fallback` 防循环。
- HOME 版差异：无 srcset、无共用徽章、恒 `loading="eager"`（L3557–3560 旧版）——再次说明基线用 IMG 版。
- 其他图片入口：`fsImg` L5273（首屏/专区卡）、画廊 `galHtml/galProductItems` L6283 起、`rankRow` L1798 自带 `<img>` 不走 prodImg、首页排行走 `prodImg(p,"sh-thumb")`。新页面统一用 `prodImg` 即可自动获得 srcset/降级/示意图标记。
- `productCard` 最终版 L3586–3596（L1709 为死代码）：图 + 品类 tag + 收藏 + TOP 徽章 + 品牌·国家 + 名 + 功效·规格 + `fmtPriceP + priceSrcTag` + 星级。分级徽章挂这里可覆盖绝大多数列表（专区卡 `kidsCard` L6668、`dealCard` L5185、首页 `sh-rank` 是自有卡片，不自动覆盖）。

## 9. 已知坑（改版时避开）

1. **死代码遍地**：`viewProduct` L1884、`viewHome` L1767/L4343、`productCard` L1709、`viewRank` L1932、`viewSearch` L1867、`viewBrand` L1824、`newsCard` L1728/L4440 等均被后定义覆盖。改错层 = 改了没效果。锚点认准本文标注的生效层。
2. **IIFE 隔离**：`tx/INGSEL/RANKF/ingPanel`（YX_BATCH1）、`rt/REPORTS`（YX_REPORTS）、目录 `li(k)` 块外不可见；新代码要复用成分排除筛选，要么把代码插进该 IIFE，要么在 IIFE 内暴露 `window` 钩子（注意 `INGSEL` 在 L8675 会被整体重赋值，钩子要用 getter 或函数）。
3. **汇率不一致**：`FX.JPY=100/4.1495` L1443 与 `psCny` 的 `4.1427/100` L1528 不一致；`FX_DATE=2026-12-18`、`PRICE_SYNC_DATE=2026-12-19`、注释里汇率日 12-17，三处日期不统一。`fxNote()` L1570 文案写死数字。四国对照上线前须统一并只改一处。
4. **`seoUpdateMeta` bug**：L8971 用裸变量 `lang`（全局不存在，目录 IIFE 的 `lang()` 不外泄），抛 ReferenceError 被 try 吞掉，SEO meta 实际不更新。顺手修：`SEO_META[state.lang]`。
5. `priceNote` 四语写"实价 123 款"已过期；详情头价标"参考价"与卡片 `priceSrcTag` 口径不一（§3.1）。
6. `CAT_ORDER` 缺 shave/perfume（§2）；`state` 字段无集中定义；`view` 深链正则不认数字（§6）。

## 10. 最小改动方案

### 10.0 总原则

沿用现有补丁风格，但新 view **挂基底 render 分发**（不新包一层 render），保证语言纯净层（size 本地化/标题）、埋点、语言切换重渲染全部自动生效。改动 = 4 处小编辑 + 1 个文末追加块（新词库/新 view/深链/CSS），不动数据、不动现有 view 主体。

| # | 位置 | 改动 |
|---|---|---|
| E1 | 基底 render L1989–2003 | 加 2 行分发（带 typeof 守卫，见下） |
| E2 | `priceSrcTag` 后 L1554 附近 | 新增 `T13` 词库 + `dataGrade(p)/gradeBadge(p)`（全局，主块内） |
| E3 | `productCard` L3595 价格行 | 价格旁插入 `gradeBadge(p)` |
| E4 | 基底详情比价面板 L3142 | 标题行加"四国同款对照"入口按钮 `data-action="nav" data-id="global"`；头价行 L3108 补 `gradeBadge(p)` |
| E5 | 首页三专区 L9111–9114 + CSS L9014 | 加第四个敏感肌按钮，网格改 2×2（桌面 4 列） |
| A1 | 文末追加 `<style>+<script>`（guard 块之后、`</body>` 前） | `viewGlobal()` 四国对照页、`viewSensitive()` 敏感肌专区、商家→国家映射、深链解析、末尾 `render()` |

E1 守卫原因：主块 L7082 就执行 `render()`，那时文末块还没解析，`viewGlobal` 未定义；深链直达时基底分发会先被调用。写 `else if(v==="global"&&typeof viewGlobal==="function")html=viewGlobal();`，文末块解析完再 `render()` 一次即可（现有块都是这个套路，如 L9183）。

新 view 名用纯字母：四国对照 `global`、敏感肌 `sensitive`，现有 `[a-z]+` 深链正则天然兼容，只需在文末块补白名单解析（现有白名单不含这两个，不补则深链落回首页；站内 nav 跳转不受影响）。

### 10.1 四国同款对照页 `viewGlobal()`

入口：详情比价面板按钮（E4）；深链 `?view=global&id=<productId>`（文末块解析，复用 `state.productId`，与 `?view=product&id=` 一致）。返回按钮 `data-action="nav" data-id="product"`（productId 未被 nav 清除，可直接回详情）。

页面结构（全部复用现成件）：

```
返回 | prodImg(p,"pimg",1) 品牌·产品名 gradeBadge 规格 sizeRaw 评分
汇率行 fxNote() + 核价日 PRICE_SYNC_DATE
[韩国 KR] 表: 商家 | 原生价 | ≈当前语言币 | 每ml/g | 规格 | 运费/活动/核价日 | 去购买
[中国 CN] 同上 / 无实价 → "该地区暂无核价" + 官方/搜索入口(无价)
[日本 JP] 同上
[国际 INTL] 同上
规格/构成不同（d 行）单独一节，沿用 diffTitle 口径
priceNote（更新款数后）
```

数据组装（新代码约 60 行，无新数据文件）：

- 行来源只用真实行：`syncRows(p)`（同规格）+ `syncDiffRows(p)`（规格不同，单独节）。**不用 `channels()` 的系数估算行充数**——非 sync 款四国全是"暂无核价 + 搜索入口"，页面如实呈现，靠后续数据填充 PRICE_SYNC 逐国点亮。这与现有注释口径一致（L1455–1458"查不到的商家标暂无，不估价"）。
- 商家→国家映射（新表 `MERCHANT_REGION`，键用 PS_T/channels 的 merchant key）：KR=`naver/naverBrand/olive/coupang/ssg/lotteDept/shilla/gmarket/musinsa/gs/ssgtv/enuriLotte/ssgdfs/tenbyten/st11/eland/shinsegaeV/official`；CN=`tmall/jd/vip/sephoraCN/watsonsCN`；JP=`rakuten/amazonJP/cosme/matsukiyo/donki`；INTL=`amazon/sephora/ulta/oliveUS/iherb`。兜底按币种：KRW→KR、CNY→CN、JPY→JP、USD→INTL。国家名用 `L(COUNTRY,code)` 现成四语。
- 每 ml/g：新 helper `parseQty(sizeRaw)` 正则 `([\d.]+)\s*(ml|g|片|枚)`（扩 `unitPrice` 的 ml/g 两类）；行单价 = `fmtUnitPrice(psCny(amount,cur)/qty)`，d 行用自带 `r[7]/r[8]`。规格列显示 `p.size`（已本地化），计算用 `p.sizeRaw`。
- 最低价高亮复用 `syncLowHigh(p)` 判定（排除 soldout/src2），跨国比的是人民币换算价，表头/注脚须写明含运费与否（ship 码现成 `psShip`）。
- 无价国家的搜索入口：照 `channels` 的 `M` 模板拼各国搜索 URL（qZh/qKo/qJa/qEn 拼法 L1602–1605 可抄），文案标"搜索入口"不标价格；或只给 `officialUrl(p)` 品牌官网入口（L1578）。二选一，前者更实用。
- **数据填充路径**（后续批次，非本次代码）：往 `PRICE_SYNC` 的 `r` 数组加 CN/JP/INTL 商家行即可，schema 不变（`[merchant,amount,cur,ship,flags,url]`，PS_T 已有 tmall/jd/rakuten/amazonJP/sephora/ulta 文案）；逐行核价日如需，约定 `r[6]` 可选日期、缺省 `PRICE_SYNC_DATE`（d 行用 `r[9]`），向后兼容。`intl` 标记可逐步废弃（对照页按实际行分组，不看 intl）。
- 决策点：第四国是"国际 INTL"（与 `COUNTRY/LANG_REGION` 现有口径一致，USD 商家归此）还是单列"美国"？建议先 INTL，不改现有国家体系。

### 10.2 数据分级徽章 `gradeBadge(p)`

口径与子任务A `grading.md` 对齐（L0–L5 累积 + 独立达成），不在前端另发明 A/B/C：

- `dataGrade(p)`（E2，放在 `priceSrcTag` 旁，全局可用）：按 grading 口径算累积等级——L1 品牌/名称/品类齐（恒真）；L2 严格 = 有意义规格（数值+单位且非"1件"占位）+ rid 独占（`ridCounts()[prodRid(p.id)]===1`，IMG 版现成 L3557）；L3 严格需全成分表/来源，现有数据恒假 → 累积封顶 L2。另算独立标记：`hasRealPrice` = sync 有 `b` 且 ≥1 条有效 r 行（L4 独立达成，120 款）。
- 徽章文案（T13 四语）：`数据 L2` / `数据 L1` + 实价款追加 `· 实价`；`title` 属性放口径说明（规格/图片/价格来源），避免只给字母没解释。样式复用 `.tag` 或新增 `.grade-badge`（文末 CSS），颜色 L2 深、L1 浅，实价段用现有 `--good` 绿。
- 挂载点：`productCard` 价格行（E3，覆盖列表/专区/搜索/排行卡片）、详情头价行（E4）、对照页标题（A1）。自有卡片（kidsCard/dealCard/sh-rank）二期再补，不阻塞。
- 注意 `ridCounts/isSharedImg` 在主块 L3557 定义、`dataGrade` 在 L1554 引用——同 script 函数声明提升，可用；但若基线退回 HOME 版则无此函数（又一理由用 IMG 版）。
- L5（检测报告挂载）在 IIFE 内，前端徽章一期不含；要含需在 YX_REPORTS 块暴露 `window.__yxProdReports=prodReports` 一行。

### 10.3 敏感肌专区入口 + `viewSensitive()`

- 入口（E5）：首页 `.sh-zones` 加第四钮 `<button class="zsen" data-action="nav" data-id="sensitive"><b>敏感肌专区</b><span>681</span></button>`，计数用新 helper `sensitivePool().length` 动态算（勿写死）；文案复用现成 `t7("sensitiveZone")` L5167 四语（敏感肌专区/Sensitive skin/민감성 존/敏感肌ゾーン），零新翻译。CSS：`.sh-zones{grid-template-columns:1fr 1fr}` + `@media(min-width:640px){.sh-zones{grid-template-columns:repeat(4,1fr)}}` + `.zsen` 配色（建议薄荷/浅绿，与 zw 粉/zm 蓝/zs 黄区分）；改 L9014 原行或文末 CSS 覆盖均可，后者零编辑更稳。
- 专区页 `viewSensitive()`（A1）：池 = `PRODUCTS.filter(p=>p.skin.indexOf("sensitive")>=0 && p.cat!=="kids")`（681 款）；顶部品类 chips（全部/洁面/化妆水/精华/乳液面霜/防晒/面膜，`L(CAT,c)` 现成）+ "避开视黄醇/酸类"开关（`p.ing` 含 retinol/aha/bha 的 23 款，默认开=排除）；列表 `byRating` + `productCard` 网格 + 60 条分页（仿 `viewProducts` L1861–1864 的 prodLimit 套路，状态挂 `state.sensCat/sensLimit/sensHarsh`）；页首一句口径说明（T13 四语：明确标注敏感肌适用、非儿童、耳后测试，复用 footer2 语气）。新 action 前缀 `sens-`（`sens-cat/sens-more/sens-harsh`），文末块自带一个 click 监听。
- 成分级排除（注意成分/过敏原）在一期不接（INGSEL 在 IIFE 内，§9.2）；二期在 YX_BATCH1 块内暴露钩子后，专区页可直接复用 `ingBar()` 同款开关。
- 深链 `?view=sensitive` 文末块白名单补上。

### 10.4 文案清单（T13，数组序 zh/en/ko/ja，自己写纯四语）

新增约 12 条：对照页标题（四国同款对照）、暂无核价、搜索入口、每 ml/g 表头、规格表头（可复用 `t("size")`）、商家表头（复用 `t("channel")`）、购买（复用 `t("buy")`）、分级徽章口径说明、敏感肌专区口径说明、避开视黄醇/酸类。能复用的不新写：国家名 `L(COUNTRY)`、商家名 `psT`、运费/活动 `psShip/psT`、核价 `psT("checkedOn")`、汇率 `fxNote()`、敏感肌专区名 `t7("sensitiveZone")`、最低价 `t("lowest")`。

### 10.5 验证清单（改完自查）

1. 四语各切一遍：对照页/专区/徽章无串语（尤其 T13 顺序 zh/en/ko/ja 没写反）、商家名本地化、size 单位随语言。
2. 深链直达 `?view=global&id=0`、`?view=sensitive`、`?view=product&id=0` 不白屏（E1 守卫 + 文末 render）。
3. 非 sync 款对照页四国全"暂无核价"且无估算价冒充；sync 款（如 id=0/2）韩国行真实价、最低高亮、每 ml 换算手算核对。
4. 首页四专区按钮计数与实际池一致、点进专区品类筛选/分页/开关都真生效；详情入口按钮能进对照页、返回能回详情。
5. 徽章：抽查 L2 款（独占图+有规格）、L1 款（共用图）、实价款（sync）三类显示正确；列表滚动性能无明显退化（gradeBadge 每卡算 ridCounts 有缓存，勿每卡全表扫描）。
6. 回归：首页排行/资讯、产品列表、详情画廊/成分/报告面板、语言切换停留在对照页/专区页不跳回首页。
