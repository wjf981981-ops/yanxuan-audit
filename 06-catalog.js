/* 颜选 GPT 审计可读源码 · 06-catalog part 1/1
 * 来源: gpt-batch1-2026-12-21/work/index.html 第7个<script>块（原 8908 字符/99 行）
 * 内容: 云端目录 IIFE：搜索/分类/详情/署名，CATALOG_API
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */

/* 云端目录 OBF 39484：搜索/分类/详情/署名。CATALOG_API 部署后生效，本地 ?catalog_api= 覆盖验证 */
(function(){
var CATALOG_API=(location.search.match(/[?&]catalog_api=([^&]+)/)||[])[1]?decodeURIComponent((location.search.match(/[?&]catalog_api=([^&]+)/)||[])[1]):"https://yanxuan-catalog-api.wjf981981.workers.dev";
var L4={catalog:["클라우드 카탈로그","云端目录","Cloud Catalog","クラウド目録"],needsImage:["이미지 준비 중","待补图","Image pending","画像準備中"],
grade:["등급","等级","Grade","等級"],attribution:["데이터 출처","数据署名","Attribution","データ出典"],loading:["불러오는 중","加载中","Loading","読み込み中"],
noPrice:["가격 정보 없음","暂无价格","No price yet","価格情報なし"],ingredients:["성분","成分","Ingredients","成分"],
ungraded:["미분류","未分级","Ungraded","未分類"],source:["출처","来源","Source","出典"],all:["전체","全部","All","すべて"],
include:["포함 성분","含成分","Include","含む成分"],exclude:["제외 성분","排除成分","Exclude","除く成分"],apply:["적용","应用","Apply","適用"]};
function lang(){try{return state.lang||"ko"}catch(e){return "ko"}}
function li(k){var i={ko:0,zh:1,en:2,ja:3}[lang()]||0;return L4[k][i]}
function esc2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
window.catalogImgErr=function(el){el.style.display="none";var d=document.createElement("div");d.textContent=el.alt;d.style.cssText="width:100%;aspect-ratio:1;border-radius:14px;background:#fdf0f2;display:flex;align-items:center;justify-content:center;color:#b95f7d";el.parentNode.insertBefore(d,el);};
function card(p){
 var img=p.imageUrl?'<img src="'+esc2(p.imageUrl)+'" loading="lazy" onerror="catalogImgErr(this)" alt="'+li("needsImage")+'" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px">'
  :'<div style="width:100%;aspect-ratio:1;border-radius:14px;background:#fdf0f2;display:flex;align-items:center;justify-content:center;color:#b95f7d;font-size:14px">'+li("needsImage")+'</div>';
 return '<button data-catalog-id="'+p.id+'" style="text-align:left;background:#fff;border:1px solid #f3d7de;border-radius:18px;padding:10px;cursor:pointer">'+img
 +'<div style="font-size:12px;color:#b95f7d;margin-top:8px">'+esc2(p.brand&&p.brand.name||"")+'</div>'
 +'<div style="font-size:14px;color:#3a2430;line-height:1.35;min-height:38px">'+esc2(p.name||"")+'</div>'
 +'<div style="font-size:12px;color:#8a6a74">'+li("grade")+" "+esc2(p.qualityGrade)+(p.detail&&p.detail.quantity?" · "+esc2(p.detail.quantity):"")+" · "+li("noPrice")+'</div></button>';
}
function grid(items){return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px">'+items.map(card).join("")+'</div>'}
function fetchJson(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function fillSearch(){
 var app=document.getElementById("app"); if(!app||document.getElementById("catalog-results"))return;
 var q=""; try{q=state.query||""}catch(e){}
 if(!q)return;
 var sec=document.createElement("section"); sec.id="catalog-results"; sec.style.marginTop="22px";
 sec.innerHTML='<div class="sec-head"><h2>'+li("catalog")+'</h2></div><p class="note">'+li("loading")+'</p>';
 app.appendChild(sec);
 fetchJson(CATALOG_API+"/api/catalog/products?q="+encodeURIComponent(q)+"&lang="+lang()+"&pageSize=30&withTotal=1")
 .then(function(d){sec.innerHTML='<div class="sec-head"><h2>'+li("catalog")+" ("+(d.total!=null?d.total:d.items.length)+')</h2></div>'
   +(d.items.length?grid(d.items):'<p class="note">—</p>')
   +'<p style="margin-top:10px"><a href="?view=attribution&lang='+lang()+'">'+li("attribution")+'</a></p>';})
 .catch(function(){sec.innerHTML='<div class="sec-head"><h2>'+li("catalog")+'</h2></div><p class="note">—</p>';});
}
var catState={category:"",include:"",exclude:""};
function renderCatalog(){
 var app=document.getElementById("app");
 app.innerHTML='<h1 class="page-title">'+li("catalog")+'</h1><div id="cat-chips" style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0"></div>'
 +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><input id="cat-inc" placeholder="'+li("include")+' (niacinamide)" value="'+esc2(catState.include)+'" style="flex:1;min-width:140px;padding:10px;border:1px solid #f3d7de;border-radius:12px">'
 +'<input id="cat-exc" placeholder="'+li("exclude")+' (retinol)" value="'+esc2(catState.exclude)+'" style="flex:1;min-width:140px;padding:10px;border:1px solid #f3d7de;border-radius:12px">'
 +'<button id="cat-apply" class="chip">'+li("apply")+'</button></div><div id="cat-list"><p class="note">'+li("loading")+'</p></div>'
 +'<p style="margin-top:14px"><a href="?view=attribution&lang='+lang()+'">'+li("attribution")+'</a></p>';
 document.getElementById("cat-apply").onclick=function(){catState.include=document.getElementById("cat-inc").value.trim();catState.exclude=document.getElementById("cat-exc").value.trim();loadCat();};
 fetchJson(CATALOG_API+"/api/catalog/categories").then(function(d){
  var chips=document.getElementById("cat-chips"); if(!chips)return;
  chips.innerHTML='<button class="chip" data-cat="">'+li("all")+'</button>'+d.items.filter(function(c){return c.productCount>0}).map(function(c){
   return '<button class="chip" data-cat="'+c.id+'">'+esc2(c.names[lang()]||c.names.en||c.id)+" "+c.productCount+'</button>';}).join("");
  chips.querySelectorAll("[data-cat]").forEach(function(b){b.onclick=function(){catState.category=b.getAttribute("data-cat");loadCat();};});
 }).catch(function(){});
 loadCat();
}
function loadCat(){
 var el=document.getElementById("cat-list"); if(!el)return; el.innerHTML='<p class="note">'+li("loading")+'</p>';
 var u=CATALOG_API+"/api/catalog/products?lang="+lang()+"&pageSize=30&withTotal=1&sort=popular"
  +(catState.category?"&category="+encodeURIComponent(catState.category):"")
  +(catState.include?"&includeIngredients="+encodeURIComponent(catState.include):"")
  +(catState.exclude?"&excludeIngredients="+encodeURIComponent(catState.exclude):"");
 fetchJson(u).then(function(d){el.innerHTML='<p class="note">'+(d.total!=null?d.total:d.items.length)+'</p>'+grid(d.items);})
 .catch(function(){el.innerHTML='<p class="note">—</p>';});
}
function renderAttribution(){
 document.getElementById("app").innerHTML='<h1 class="page-title">'+li("attribution")+'</h1><section style="line-height:1.8;color:#3a2430">'
 +'<p>Product data from <a href="https://world.openbeautyfacts.org/data" target="_blank" rel="noopener">Open Beauty Facts</a>, available under the Open Database License (ODbL 1.0); database contents under DbCL; product images under CC BY-SA 3.0.</p>'
 +'<p>데이터 출처: Open Beauty Facts · 데이터베이스 ODbL 1.0 · 이미지 CC BY-SA 3.0</p>'
 +'<p>数据来源：Open Beauty Facts · 数据库 ODbL 1.0 · 图片 CC BY-SA 3.0</p>'
 +'<p>データ出典：Open Beauty Facts · データベース ODbL 1.0 · 画像 CC BY-SA 3.0</p></section>';
}
function detail(id){
 fetchJson(CATALOG_API+"/api/catalog/products/"+id+"?lang="+lang()).then(function(p){
  var ings=(p.ingredients||[]).map(function(i){
   var lv=i.riskLevel, col=lv==null?"#999":lv<=2?"#2e9e5b":lv<=5?"#e0a800":"#d64545";
   return '<span style="display:inline-block;margin:3px;padding:4px 9px;border-radius:999px;border:1px solid '+col+';color:'+col+';font-size:12px">'
    +esc2((i.names&&(i.names[lang()]||i.names.en))||i.inciName||i.slug)+" · "+(lv==null?li("ungraded"):lv)+'</span>';}).join("");
  document.getElementById("app").innerHTML='<button class="chip" onclick="history.back()">←</button>'
   +'<h1 class="page-title">'+esc2(p.name||"")+'</h1><p class="note">'+esc2(p.brand&&p.brand.name||"")+" · "+li("grade")+" "+esc2(p.qualityGrade)
   +(p.detail&&p.detail.quantity?" · "+esc2(p.detail.quantity):"")+" · "+li("noPrice")+'</p>'
   +(p.imageUrl?'<img src="'+esc2(p.imageUrl)+'" style="max-width:420px;width:100%;border-radius:18px">'
     :'<div style="max-width:420px;aspect-ratio:1;border-radius:18px;background:#fdf0f2;display:flex;align-items:center;justify-content:center;color:#b95f7d">'+li("needsImage")+'</div>')
   +'<h2 style="margin-top:18px">'+li("ingredients")+'</h2><div>'+(ings||"—")+'</div>'
   +'<p class="note" style="margin-top:14px">'+li("source")+': <a href="'+esc2(p.sourceUrl||"https://world.openbeautyfacts.org")+'" target="_blank" rel="noopener">Open Beauty Facts</a>'
   +(p.imageAttribution?" · "+esc2(p.imageAttribution):"")+'</p>';
  window.scrollTo(0,0);
 }).catch(function(){});
}
document.addEventListener("click",function(ev){
 var el=ev.target.closest("[data-catalog-id]"); if(el){detail(el.getAttribute("data-catalog-id"));}
});
var _q=(location.search.match(/[?&]q=([^&]+)/)||[])[1]; if(_q){try{state.query=decodeURIComponent(_q);state.view="search";render(true);}catch(e){}}
var view=(location.search.match(/[?&]view=([a-z]+)/)||[])[1];
if(view==="catalog"){setTimeout(renderCatalog,50);}
else if(view==="attribution"){setTimeout(renderAttribution,50);}
else{
 var obs=new MutationObserver(function(){try{if(state.view==="search")fillSearch();}catch(e){}});
 obs.observe(document.getElementById("app"),{childList:true}); setTimeout(fillSearch,300);
}
})();
