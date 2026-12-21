/* 颜选 GPT 审计可读源码 · 07-seo-meta part 1/1
 * 来源: gpt-batch1-2026-12-21/work/index.html 第8个<script>块（原 1125 字符/10 行）
 * 内容: SEO_META / seoUpdateMeta
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */

var SEO_META={"ko": ["얀선 · 한국 뷰티 화장품 | 올리브영 인기·성분 분석·가격 비교", "한국·중국·일본·국제 브랜드 화장품 랭킹, 성분 분석, 가격 비교, 매장 정보, 뷰티 뉴스와 지식."], "zh": ["颜选 · 美容化妆品 | 韩国品牌排行·成分分析·比价", "韩国、中国、日本与国际品牌化妆品排行，成分分析、四国比价、线下门店、美容资讯与知识."], "en": ["Yanxuan · Beauty & Cosmetics | K-Beauty Rankings, Ingredients, Price Comparison", "Korean, Chinese, Japanese and international beauty brands: rankings, ingredient analysis, price comparison, stores, news and guides."], "ja": ["ヤンソン · 美容コスメ | 韓国ブランドランキング・成分分析・価格比較", "韓国・中国・日本・国際ブランドのコスメランキング、成分分析、価格比較、店舗情報、美容ニュースと知識."]};
function seoUpdateMeta(){try{var m=SEO_META[lang]||SEO_META.ko;document.title=m[0];
var set=function(sel,attr,val){var e=document.querySelector(sel);if(e)e.setAttribute(attr,val);};
set('meta[name="description"]','content',m[1]);set('meta[property="og:title"]','content',m[0]);
set('meta[property="og:description"]','content',m[1]);set('meta[name="twitter:title"]','content',m[0]);
set('meta[name="twitter:description"]','content',m[1]);
set('link[rel="canonical"]','href','https://meizhuang-luoxia.pages.dev/?lang='+lang);
document.documentElement.lang=lang;}catch(e){}}
seoUpdateMeta();
