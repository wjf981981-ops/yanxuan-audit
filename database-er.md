# 颜选数据库结构 / ER 说明（GPT 审计包，2026-12-21 更新到目录 v3）

## 总体架构
- 主站：静态单页（index.html 内嵌精选库 818 品牌 / 8,142 产品 + 资讯160 + 知识78 + 检测报告29），
  Cloudflare Pages `meizhuang-luoxia`，https://meizhuang-luoxia.pages.dev/
- 云端目录：静态分片 JSON 80,847 条，托管于 Pages `yanxuan-catalog-data`（v3，2026-12-21 部署，
  meta: total=80847, brands=8944, ingredients=42099, productShards=16, perShard=5053,
  searchShards=32, ingShards=16），Worker `yanxuan-catalog-api`（worker/catalog-worker-static-v3.js）
  按需 fetch 分片提供搜索/分类/成分/详情 API，isolate 缓存。无数据库依赖。
  与精选库 8,142 去重后总量约 87,348，距十万差约 12,652。
- 账号库：Cloudflare D1 `yanxuan-db` + Worker `yanxuan-api` v2（注册/登录/好友/私信/邀请/拉黑举报/限流）。
  密钥为 Worker Secret，不在本包内；账号 Worker 源码未随包。
- 目录 D1 原型：`yanxuan-catalog-db` 已建表但未供数（闲置），表结构见 catalog-schema.sql；
  现行供数走静态分片。D1 免费单库 500MB 约撑 23 万款，是冲百万时要评估的点。

## 目录数据分片（yanxuan-catalog-data v3）
- data/meta.json：total=80847, brands=8944, ingredients=42099
- data/core.json：柱状索引（id/品牌/分类/专区/等级等并行数组）
- data/brands.json / categories.json：品牌与品类字典
- data/detail/0..15.json：产品记录/详情分片（perShard=5053）
- data/search/*（32片）：搜索倒排；data/ing/*（16片）：成分倒排+成分字典
- 来源：Open Beauty Facts 清洗（ODbL/CC BY-SA 署名页 ?view=attribution）+ OBF/OPF 再扫
  + 品牌官网目录扩量（229 品牌）；一条码一 SKU，family_key 归组色号/容量，不充数。
- 已知：CJK 长串搜索为 bigram 交集近似短语；relevance 用 popularity 无 bm25；
  price-spread/reviews 无报价无评价返回空不编造；数据一年 immutable，大更新换数据站名后缀。

## ER 关系（catalog-schema.sql 原型）
brands 1─N products N─1 categories（两级 parent_id 自引用，产品冗余 category_id + category_root_id）
products N─N ingredients（product_ingredients 关联表，含/排除成分搜索）
products 1─N prices（四国商家价：market/merchant/price/currency/checked_at）
products 1─N reviews（真实用户评价，rating_avg/rating_count 缓存聚合回填 products）
products.family_key 同族归组；sku_key 唯一去重（bc:条码 或 品牌|型号|规格|色号）

## 账号库表（yanxuan-db，Worker v2）
users, auth_tokens, friends, friend_events, messages, blocks, reports,
invite_codes, invites, invite_rewards, invite_milestones, user_points, points_ledger,
login_locks, reg_signals, user_signals, backup_log
密码 PBKDF2，token HMAC（JWT_SECRET 为 Worker Secret，未随包提供）。
功能：私信好友校验/拉黑举报/登录限流锁定/找回注销/邮箱验证/年龄门槛（14岁以下需监护人同意、
16岁以下关好友私信）/审核队列/备份导出/邀请积分里程碑。
未配置（界面如实标未开通）：邮件发送、管理员、R2 备份、Turnstile。

## 精选库内嵌数据模型（index.html，见 src/01-main.*）
- BRAND_RAW：818 品牌，`中文名|英文名|韩文名|日文名|国家|集团|定位|主打品类`
- PRODUCT_RAW：8,142 产品，`品牌|中文名|原文名|品类|参考价(元)|评分|肤质|功效键|成分键|规格[|use]`；
  id=数组下标不可重排
- PRICE_SYNC：141 款实价（L4 口径），同规格行 r[] / 规格不同行 d[]，币种以 KRW 为主、CNY 行 0
- NEWS 160 条 / ARTICLES 知识 78 篇 / REPORTS 检测报告 29 条，均带日期与来源链接

## 脱敏说明
本包不含任何密钥/令牌/密码/用户数据；已扫令牌/私钥/JWT_SECRET/password 赋值模式零命中；
API 地址为公开 workers.dev / pages.dev 域名。
