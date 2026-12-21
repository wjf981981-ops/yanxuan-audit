/* 颜选 GPT 审计可读源码 · 03-account-cloud part 1/1
 * 来源: gpt-batch1-2026-12-21/work/index.html 第4个<script>块（原 11503 字符/162 行）
 * 内容: 账号云端对接：ACCOUNT_API/支付方式/邀请/专业/社区 view，包裹 render
 * 说明: 仅为审计阅读拆分，超长数据行已展开为一行一条；按文件名顺序拼接即原脚本顺序。
 *       分片文件不是独立模块，不能单独运行；同名函数后定义覆盖先定义，见 docs/code-map.md。
 */

/* ===== 账号云端对接（Cloudflare Workers + D1 免费方案）=====
   前端接口约定（Worker 部署后把 ACCOUNT_API 填为 https://<worker域名> 即可真接通）：
   POST /api/register {email,password,nick} -> {token,user}
   POST /api/login {email,password} -> {token,user}
   GET  /api/me (Authorization: Bearer token) -> {user}
   POST /api/friends/request {toId} / GET /api/friends / POST /api/friends/accept {fromId}
   POST /api/messages {toId,text} / GET /api/messages?with=<userId>
   Worker 参考实现见部署包同目录 yanxuan-api-worker.js（D1 建表 SQL 在文件头）。
   ACCOUNT_API 已开通：注册/登录/好友/私信走云端接口。 */
var ACCOUNT_API="https://yanxuan-api.wjf981981.workers.dev";
var PAY_METHODS=[
 {id:"kakaopay",name:["韩国聊天支付","KakaoPay","카카오페이","KakaoPay"],st:"soon"},
 {id:"naverpay",name:["韩国门户支付","Naver Pay","네이버페이","Naver Pay"],st:"soon"},
 {id:"toss",name:["托斯支付","Toss","토스페이","Toss"],st:"soon"},
 {id:"paypal",name:["贝宝","PayPal","페이팔","PayPal"],st:"soon"},
 {id:"stripe",name:["国际银行卡","International card (Stripe)","해외 카드","国際カード"],st:"soon"},
 {id:"wechat",name:["微信支付","WeChat Pay","위챗페이","WeChat Pay"],st:"soon",zhOnly:1},
 {id:"alipay",name:["支付宝","Alipay","알리페이","Alipay"],st:"soon",zhOnly:1}];
var T11={
 payTitle:["支付方式","Payment methods","결제 수단","支払い方法"],
 paySoon:["即将开通","Coming soon","곧 오픈","近日開始"],
 payNote:["现在会员免费开通，不扣款。支付方式开通后可在此直接付款。","Membership is free now; nothing is charged. Pay here once a method is enabled.","지금은 멤버십이 무료이며 결제되지 않습니다. 결제 수단이 오픈되면 여기서 바로 결제할 수 있습니다.","現在会員は無料で、課金されません。支払い方法が開始したらここで支払えます。"],
 payNotYet:["该支付方式尚未开通，现在不会扣款，会员可免费开通","This payment method is not enabled yet; nothing will be charged. Membership is free to activate now.","이 결제 수단은 아직 오픈되지 않았고 결제되지 않습니다. 멤버십은 지금 무료로 개통할 수 있습니다.","この支払い方法はまだ開始しておらず、課金されません。会員は現在無料で開始できます。"],
 affiliate:["部分购买链接为联盟链接，你付的价格不变。","Some buying links are affiliate links; your price is unchanged.","일부 구매 링크는 제휴 링크이며 가격은 같습니다.","一部の購入リンクはアフィリエイトリンクで、価格は変わりません。"],
 accTitle:["账号","Account","계정","アカウント"],
 accCloudSoon:["注册登录后换手机不丢，好友私信跨手机同步。","Register / log in to keep your account across phones; friends and messages sync.","가입·로그인하면 휴대폰을 바꿔도 유지되고 친구·메시지가 동기화됩니다.","登録・ログインで機種変更でも保持、友だちとメッセージが同期します。"],
 cloudFriends:["我的好友","My friends","내 친구","私の友だち"],
 myId:["我的ID","My ID","내 ID","私のID"],
 friendIdPh:["输入对方ID","Enter their ID","상대 ID 입력","相手のIDを入力"],
 addFriendCloud:["发送好友申请","Send friend request","친구 신청 보내기","友だち申請を送る"],
 acceptFriend:["接受该ID的好友申请","Accept request from this ID","이 ID의 신청 수락","このIDの申請を承認"],
 refresh:["刷新","Refresh","새로고침","更新"],
 pending:["待对方接受","Pending","수락 대기","承認待ち"],
 friendOk:["好友","Friend","친구","友だち"],
 dmTitle:["私信","Messages","메시지","メッセージ"],
 dmPh:["输入私信内容","Type a message","메시지 입력","メッセージを入力"],
 send:["发送","Send","보내기","送信"],
 noCloudFriends:["暂无好友，输入对方ID发送申请","No friends yet — enter an ID to send a request","친구가 없어요. ID를 입력해 신청하세요","クラウドの友だちはまだいません。IDを入力して申請してください"],
 reqSent:["好友申请已发送","Friend request sent","친구 신청을 보냈어요","友達申請を送りました"],
 accepted:["已接受好友申请","Friend request accepted","친구 신청을 수락했어요","友達申請を承認しました"],
 selectFriend:["点好友的「私信」开始聊天","Tap Message on a friend to chat","친구의 메시지 버튼을 눌러 채팅하세요","友だちのメッセージをタップしてチャット"],
 dmBtn:["私信","Message","메시지","メッセージ"],
 fillFriendId:["请先输入对方ID","Enter their ID first","상대 ID를 먼저 입력하세요","相手のIDを先に入力してください"],
 accEmail:["邮箱","Email","이메일","メール"],accPw:["密码（至少8位）","Password (8+ chars)","비밀번호(8자 이상)","パスワード（8文字以上）"],
 accNick:["昵称","Nickname","닉네임","ニックネーム"],
 accRegister:["注册","Register","가입","登録"],accLogin:["登录","Log in","로그인","ログイン"],
 accLogout:["退出登录","Log out","로그아웃","ログアウト"],
 accLoggedIn:["已登录","Logged in","로그인됨","ログイン中"],
 accFill:["请填邮箱和至少8位密码","Enter email and an 8+ character password","이메일과 8자 이상 비밀번호를 입력하세요","メールと8文字以上のパスワードを入力してください"],
 accFail:["账号服务暂不可用，请稍后再试","Account service unavailable, try again later","계정 서비스를 사용할 수 없습니다. 나중에 다시 시도하세요","アカウントサービスを利用できません。後でお試しください"]};
function t11(k){return L4(T11[k]||[k,k,k,k]);}
function paymentPanelHtml(){
 var rows=PAY_METHODS.filter(function(m){return !m.zhOnly||state.lang==="zh";}).map(function(m){
  return '<button class="chip" data-action="payMethod" data-id="'+m.id+'" style="margin:0 8px 8px 0">'
   +esc(L4(m.name))+' · '+esc(t11("paySoon"))+'</button>';}).join("");
 return '<div class="panel"><h3>'+esc(t11("payTitle"))+'</h3><div>'+rows+'</div>'
  +'<p class="note">'+esc(t11("payNote"))+'</p>'
  +'<p class="note">'+esc(t11("affiliate"))+'</p></div>';}
function accountUser(){try{return JSON.parse(localStorage.getItem("yanxuan-account")||"null");}catch(e){return null;}}
var CLOUD={friends:[],withId:"",withNick:"",messages:[]};
function accFetch(path,opts){
 var u=accountUser();opts=opts||{};
 var headers={"Content-Type":"application/json"};
 if(u&&u.token)headers["Authorization"]="Bearer "+u.token;
 return fetch(ACCOUNT_API+path,{method:opts.method||"GET",headers:headers,
  body:opts.body?JSON.stringify(opts.body):undefined}).then(function(r){return r.json();});}
function cloudFriendsHtml(){
 if(!CLOUD.friends.length)return '<p class="note">'+esc(t11("noCloudFriends"))+'</p>';
 return CLOUD.friends.map(function(f){
  return '<div class="fr-row" style="display:flex;align-items:center;gap:10px;padding:8px 0">'
   +'<div style="flex:1;min-width:0"><b>'+esc(f.nick||f.id)+'</b> <span class="tag">'+esc(f.status==="ok"?t11("friendOk"):t11("pending"))+'</span>'
   +'<div class="note" style="margin:2px 0 0">ID '+esc(f.id)+'</div></div>'
   +'<button class="chip" data-action="accDmOpen" data-id="'+esc(f.id)+'" data-nick="'+esc(f.nick||f.id)+'">'+esc(t11("dmBtn"))+'</button></div>';}).join("");}
function cloudDmHtml(){
 if(!CLOUD.withId)return '<p class="note">'+esc(t11("selectFriend"))+'</p>';
 var msgs=CLOUD.messages.map(function(m){
  var me=accountUser();var mine=me&&m.from_id===me.id;
  return '<div style="display:flex;justify-content:'+(mine?"flex-end":"flex-start")+';margin:6px 0">'
   +'<span style="max-width:78%;padding:9px 13px;border-radius:16px;line-height:1.55;word-break:break-word;'
   +(mine?"background:linear-gradient(120deg,#f6a8bc,#ef7d9b);color:#fff":"background:#fff;border:1px solid #f3d9d2;color:#5f423a")
   +'">'+esc(m.text)+'</span></div>';}).join("");
 return '<p style="margin:4px 0"><b>'+esc(CLOUD.withNick||CLOUD.withId)+'</b></p>'+(msgs||"")
  +'<div style="display:flex;gap:8px;margin-top:10px"><input id="cloud-dm-text" maxlength="1000" style="flex:1" placeholder="'+esc(t11("dmPh"))+'">'
  +'<button class="buy-btn" data-action="accDmSend">'+esc(t11("send"))+'</button></div>';}
function paintCloud(){
 var f=document.getElementById("cloud-friends");if(f)f.innerHTML=cloudFriendsHtml();
 var d=document.getElementById("cloud-dm");if(d)d.innerHTML=cloudDmHtml();}
function loadCloud(){
 if(!accountUser())return;
 accFetch("/api/me").then(function(d){
  if(d&&d.user){var u=accountUser();u.id=d.user.id;u.nick=d.user.nick||u.nick;u.email=d.user.email||u.email;
   localStorage.setItem("yanxuan-account",JSON.stringify(u));
   var idEl=document.getElementById("cloud-my-id");if(idEl)idEl.textContent=u.id;}}).catch(function(){});
 accFetch("/api/friends").then(function(d){CLOUD.friends=(d&&d.friends)||[];paintCloud();}).catch(function(){});
 if(CLOUD.withId)loadCloudDm();}
function loadCloudDm(){
 if(!CLOUD.withId)return;
 accFetch("/api/messages?with="+encodeURIComponent(CLOUD.withId))
  .then(function(d){CLOUD.messages=(d&&d.messages)||[];paintCloud();}).catch(function(){});}
function accountPanelHtml(){
 var u=accountUser();
 if(u)setTimeout(loadCloud,0);
 var body=u?'<p><b>'+esc(u.nick||u.email||"")+'</b> <span class="tag gold">'+esc(t11("accLoggedIn"))+'</span></p>'
   +'<p class="note" style="margin:4px 0 10px">'+esc(t11("myId"))+' <b id="cloud-my-id">'+esc(u.id||"")+'</b></p>'
   +'<button class="big-fav" data-action="accLogout">'+esc(t11("accLogout"))+'</button>'
   +'<h4 style="margin:18px 0 8px">'+esc(t11("cloudFriends"))+'</h4>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="cloud-friend-id" style="flex:1;min-width:160px" placeholder="'+esc(t11("friendIdPh"))+'">'
   +'<button class="buy-btn" data-action="accFriendReq">'+esc(t11("addFriendCloud"))+'</button>'
   +'<button class="big-fav" data-action="accFriendAccept">'+esc(t11("acceptFriend"))+'</button>'
   +'<button class="chip" data-action="accCloudRefresh">'+esc(t11("refresh"))+'</button></div>'
   +'<div id="cloud-friends">'+cloudFriendsHtml()+'</div>'
   +'<h4 style="margin:18px 0 8px">'+esc(t11("dmTitle"))+'</h4><div id="cloud-dm">'+cloudDmHtml()+'</div>'
  :'<div class="rev-form-grid">'
   +'<input id="acc-email" type="email" autocomplete="email" placeholder="'+esc(t11("accEmail"))+'">'
   +'<input id="acc-pw" type="password" autocomplete="current-password" placeholder="'+esc(t11("accPw"))+'">'
   +'<input id="acc-nick" maxlength="20" placeholder="'+esc(t11("accNick"))+'"></div>'
   +'<div class="btn-row" style="margin-top:12px"><button class="buy-btn" data-action="accRegister">'+esc(t11("accRegister"))+'</button>'
   +'<button class="big-fav" data-action="accLogin">'+esc(t11("accLogin"))+'</button></div>';
 return '<div class="panel"><h3>'+esc(t11("accTitle"))+'</h3>'+body+'</div>';}
function accSubmit(kind){
 var email=(document.getElementById("acc-email")||{}).value||"";
 var pw=(document.getElementById("acc-pw")||{}).value||"";
 var nick=(document.getElementById("acc-nick")||{}).value||"";
 if(email.indexOf("@")<1||pw.length<8){toast(t11("accFill"));return;}
 fetch(ACCOUNT_API+"/api/"+kind,{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({email:email,password:pw,nick:nick})})
 .then(function(r){return r.json();}).then(function(d){
   if(!d||!d.token){toast((d&&d.error)||t11("accFail"));return;}
   localStorage.setItem("yanxuan-account",JSON.stringify({token:d.token,email:email,
    id:(d.user&&d.user.id)||"",nick:(d.user&&d.user.nick)||nick}));
   CLOUD={friends:[],withId:"",withNick:"",messages:[]};
   if(typeof render==="function")render(true);})
 .catch(function(){toast(t11("accFail"));});}
document.addEventListener("click",function(ev){
 var el=ev.target.closest("[data-action]");if(!el)return;
 var a=el.getAttribute("data-action");
 if(a==="payMethod")toast(t11("payNotYet"));
 else if(a==="accRegister")accSubmit("register");
 else if(a==="accLogin")accSubmit("login");
 else if(a==="accLogout"){localStorage.removeItem("yanxuan-account");
  CLOUD={friends:[],withId:"",withNick:"",messages:[]};
  if(typeof render==="function")render(true);}
 else if(a==="accCloudRefresh")loadCloud();
 else if(a==="accFriendReq"||a==="accFriendAccept"){
  var fid=((document.getElementById("cloud-friend-id")||{}).value||"").trim();
  if(!fid){toast(t11("fillFriendId"));return;}
  var path=a==="accFriendReq"?"/api/friends/request":"/api/friends/accept";
  var payload=a==="accFriendReq"?{toId:fid}:{fromId:fid};
  accFetch(path,{method:"POST",body:payload}).then(function(d){
   if(d&&d.ok){toast(t11(a==="accFriendReq"?"reqSent":"accepted"));loadCloud();}
   else toast((d&&d.error)||t11("accFail"));}).catch(function(){toast(t11("accFail"));});}
 else if(a==="accDmOpen"){CLOUD.withId=el.getAttribute("data-id")||"";
  CLOUD.withNick=el.getAttribute("data-nick")||CLOUD.withId;CLOUD.messages=[];paintCloud();loadCloudDm();}
 else if(a==="accDmSend"){
  var txt=((document.getElementById("cloud-dm-text")||{}).value||"").trim();
  if(!CLOUD.withId||!txt)return;
  accFetch("/api/messages",{method:"POST",body:{toId:CLOUD.withId,text:txt}}).then(function(d){
   if(d&&d.ok)loadCloudDm();else toast((d&&d.error)||t11("accFail"));})
  .catch(function(){toast(t11("accFail"));});}
});
