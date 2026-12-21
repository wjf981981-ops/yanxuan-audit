# 颜选 Yanxuan · GPT 审计可读源码包（2026-12-21）

> 用途：供 GPT 在 GitHub 网页端直接逐文件阅读审计。此前仓库里的
> `yanxuan-main-site-source.zip`（24MB）网页端无法展开阅读，本包把主站
> `index.html` 的全部 `<script>` / `<style>` 块拆成独立 `.js` / `.css` 文件，
> 超长数据行展开为一行一条，每文件 ≤ 约 420KB。
> 仓库：https://github.com/wjf981981-ops/yanxuan-audit （公开，脱敏，无密钥/令牌/用户数据）

## 现站与规模（2026-12-21 晚实测口径）

- 主站：https://meizhuang-luoxia.pages.dev/ （Cloudflare Pages `meizhuang-luoxia`，单文件静态站）
- 精选库（内嵌 index.html）：818 品牌 / 8,142 产品；资讯 160 条十类；美容知识 78 篇；检测报告 29 条
- 云端目录：静态分片 80,847 条（Pages `yanxuan-catalog-data` v3 + Worker `yanxuan-catalog-api`，
  health 实测 total=80847 / brands=8944 / ingredients=42099）；与精选库去重后总量约 87,348，距十万差约 12,652
- 四专区：女士 7,494 / 男士 669 / 学生儿童合并 1,426 / 敏感肌 681（`?view=sensitive`，GPT 第一批新增）
- 实价：141 款有商家实价（L4 口径，见 docs/grading.md）；其余为参考估算，界面有标注，不冒充实价
- 四国同款对照页：`?view=global&id=<产品id>`，只展示真实核价行，无价地区标暂无（GPT 第一批新增）
- 数据分级 L0–L5 徽章已上卡片/详情/对照页（口径见 docs/grading.md）
- 账号：Worker `yanxuan-api` v2 + D1 `yanxuan-db`（注册/登录/好友/私信/邀请/拉黑举报/限流）；
  密钥为 Worker Secret，不在本包内；账号 Worker 源码未随包（只有表清单，见 docs/database-er.md）
- 支付：未接通，界面标「即将开通」，不假装扣款
- 四语：中文 / English / 한국어 / 日本語，默认韩文；货币与比价商家随语言地区切换

## 本包结构

```
README.md                      本文件
src/
  00-shell.html                index.html 静态壳（head/meta/挂载点，script/style 正文已拆出留占位注释）
  00-structured-data.json      JSON-LD 结构化数据
  01-main.part01..06.js        主块（原第2个script，1.82M字符）：数据/四语/全部view/render/专区/工具
  02-language-purity.js        语言纯净度层 IIFE
  03-account-cloud.js          账号云端对接 + 邀请/专业/社区 view
  04-batch1-p0.js              成分风险分级/含排除搜索/排行筛选/评价模板/埋点 IIFE
  05-reports.js                检测报告 IIFE
  06-catalog.js                云端目录搜索/分类/详情 IIFE
  07-seo-meta.js               SEO meta
  08-home-news-gptbatch1.js    首页定版+资讯160+GPT第一批（分级徽章/四国对照/敏感肌/实价141）
  09-image-clarity-guard.js    图片清晰度 override guard
  10-head-ingredients.js       头部产品核心成分四语
  styles-00..09.css            全部 <style> 块（按原顺序）
worker/
  catalog-worker-static-v3.js  云端目录 Worker v3（现行线上版，health total=80847）
docs/
  code-map.md                  代码结构勘察：生效层/死代码/路由/四语机制/已知坑（审计先读这个）
  database-er.md               数据库/ER 说明（已更新到目录 v3 口径）
  catalog-schema.sql           目录 D1 原型表结构（闲置未供数，现行走静态分片）
  grading.md                   数据分级 L0–L5 口径与覆盖率
  head-prices.md               头部实价/成分核查记录
  reports.json                 检测报告数据（29 条，带来源链接）
  directory-tree.txt           主站整包与本包目录树
SHA256SUMS.txt                 本包全部文件校验和
```

## 阅读须知（重要）

1. **拆分仅为阅读**：`src/*.js` 按文件名顺序拼接即原 `index.html` 中 script 的执行顺序；
   分片不是独立模块，不能单独运行。拼接后已用 `node --check` 验证语法通过。
2. **无框架、无模块系统**：全局变量 + 字符串拼 HTML + `innerHTML`；同名函数多处定义、
   后者覆盖前者，中间层用 `var _old=foo; foo=function(){...}` 包裹。判断哪层生效先看
   `docs/code-map.md`，不要改死代码层。
3. **数据即代码**：`PRODUCT_RAW`（8,142 款）、`BRAND_RAW`（818 品牌）、`NEWS`、`PRICE_SYNC`
   等内嵌在 01-main 分片里，已展开一行一条。产品 `id` = 数组下标，深链/收藏/实价全靠它，不能重排。
4. **图片不在本包**：主站整包含 `assets/p/` 2,852 张产品图 + 5 个高清图站
   （yanxuan-images-1..5.pages.dev）；共用图产品详情有「示意图」徽章标注，不冒充逐款对版。
5. **目录数据不在本包**：80,847 条分片 JSON 在 Pages `yanxuan-catalog-data`
   （`data/meta.json` 可公开查看）；本包只含其 Worker 源码与 schema 原型。
6. **脱敏**：已扫 GitHub/OpenAI/AWS 令牌、私钥、JWT_SECRET/password 赋值模式，零命中；
   无邮箱、无用户数据。API 地址均为公开 workers.dev / pages.dev 域名。

## 请 GPT 审计的重点

按你定的四轮来：结构 → 数据 → 功能运行 → 优化回归；问题分 S0–S4 + 建议项，
每条给文件路径、证据、影响、修复建议、验收标准。特别请看：

- 单文件补丁层叠的维护风险与拆分路线（不改变现站行为前提下）
- 四国同款唯一商品 ID / 规格版本映射（实价目前以韩国为主，CNY 行 0）
- 成分库从 155 条分级词典扩到 2,000–5,000 的数据模型
- 评价信任机制（真实用户/外部摘要/编辑评测三层，防假评价）
- 目录 80,847 → 100,000 → 1,000,000 的分片/索引扩展性（Worker v3 + schema 原型）
- XSS 转义覆盖（innerHTML 多处、esc() 约 987 处）、token 存 localStorage 的取舍
- 四语纯净度与货币/商家随语言切换的一致性

## 版本基准

- 源码来源：`gpt-batch1-2026-12-21/work/index.html`（GPT 第一批，已部署生产验证：
  首页四专区、敏感肌 681、四国对照、实价 141）
- 目录 Worker：v3（2026-12-21 部署，health total=80847）
- 本包生成：2026-12-21；文件校验见 SHA256SUMS.txt
