/* 颜选 GPT 审计可读源码 · 09-image-clarity-guard part 1/1
 * 来源: gpt-batch1-2026-12-21/work/index.html 第10个<script>块（原 251 字符/6 行）
 * 内容: image-clarity override guard：prodImg 防重复覆盖/示意图徽章
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */
/* image-clarity override guard (duplicate blocks) */
(function(){var _p=prodImg,_f=window.imgFallback,_z=window.zoomImg;
prodImg=function(p,cls,zoom){return _p(p,cls,zoom);};
window.imgFallback=_f;window.zoomImg=_z;
try{render(true);}catch(e){}})();
