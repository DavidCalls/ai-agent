const el=id=>document.getElementById(id);
let user=null,mode="login",timer,pendingAvatar=null;
function toast(text){
  clearTimeout(timer);el("notice").textContent=text;el("notice").hidden=false;
  timer=setTimeout(()=>el("notice").hidden=true,4200);
}
async function api(path,data){
  const res=await fetch(path,data?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}:{});
  const result=await res.json();
  if (!res.ok) throw Error(({LOGIN_FAILED:"账号或密码不正确",NAME_TAKEN:"用户名已被注册",ADMIN_RESERVED:"admin 是系统账号，不能注册",KEY_LIMIT:"最多同时保留 5 把密钥",RATE_LIMITED:"操作频繁，请稍后再试",INVALID_ACCOUNT_OR_PASSWORD:"请检查用户名格式和密码长度",LOGIN_REQUIRED:"请先登录",FORBIDDEN:"需要管理员账号",BAD_COUNT:"数量要在 1 到 50 之间",NICKNAME_INVALID:"昵称用 1–24 个字，至少包含一个字母或数字",IMAGE_TOO_LARGE:"图片太大，请裁剪后再传",IMAGE_TYPE_NOT_ALLOWED:"只支持 PNG 或 JPEG",IMAGE_BROKEN:"图片读取失败，重新选一张",IMAGE_HOST_NOT_ALLOWED:"图片地址不在允许的范围内",IMAGE_UPLOAD_FAILED:"图片上传失败，请重试",IMAGE_SERVICE_NOT_CONFIGURED:"图片服务暂不可用",PAYMENT_GATEWAY_CREATE:"支付服务暂不可用，请稍后查看原订单"})[result.error]||result.error);
  return result;
}
function action(button,fn){
  button.onclick=async()=>{button.disabled=true;try{await fn()}catch(e){toast(e.message)}finally{button.disabled=false}};
}
async function releases(){
  const meta=await api("/downloads/latest.json");
  const base="/downloads/"+meta.file,url=location.origin+base;
  el("platform").textContent="v"+meta.version+" · macOS / Linux / Windows · Python 3.9+";
  el("download").href=base;el("download").download=meta.file;el("download").textContent="下载客户端 ↓";
  el("checksum").textContent="SHA-256  "+meta.sha256;el("sig").href=base+".sig";
  const dir="kaigong-"+meta.version;
  showCode("get",["cd ~","curl -fSLO "+url,"curl -fSLO "+url+".sha256","shasum -a 256 -c "+meta.file+".sha256","rm -rf "+dir,"mkdir "+dir,"tar -xzf "+meta.file+" -C "+dir,"bash ~/"+dir+"/install.sh --agents"].join("\n"));
  showCode("agents-again","bash ~/"+dir+"/install.sh --agents");
}
const SHELL_WORD=/^(cd|curl|shasum|rm|mkdir|tar|bash|export|echo|kaigong|login|status|register|inspect|plan|apply|check|update)$/;
function shellParts(line){
  const parts=[];let i=0;
  while(i<line.length){
    const ch=line[i];
    if(ch===" "||ch==="\t"){let j=i;while(j<line.length&&(line[j]===" "||line[j]==="\t"))j++;parts.push(["",line.slice(i,j)]);i=j;continue}
    if(ch==="#"){parts.push(["c",line.slice(i)]);break}
    if(ch==="'"||ch==='"'){const q=ch;let j=i+1;while(j<line.length&&line[j]!==q){if(line[j]==="\\")j++;j++}if(j<line.length)j++;parts.push(["s",line.slice(i,j)]);i=j;continue}
    let j=i;while(j<line.length&&line[j]!==" "&&line[j]!=="\t"&&line[j]!=="'"&&line[j]!=='"')j++;
    const word=line.slice(i,j);let kind="";
    if(/^https?:\/\//.test(word))kind="u";
    else if(/^--?[A-Za-z0-9]/.test(word))kind="f";
    else if(SHELL_WORD.test(word))kind="k";
    else if(/^[A-Za-z_][A-Za-z0-9_]*=/.test(word))kind="v";
    parts.push([kind,word]);i=j;
  }
  return parts;
}
function paint(node){
  if(!node)return;
  const lines=node.textContent.split("\n"),frag=document.createDocumentFragment();
  lines.forEach((line,n)=>{
    if(n)frag.append("\n");
    for(const [kind,value] of shellParts(line)){
      if(!kind){frag.append(value);continue}
      const span=document.createElement("span");span.className=kind;span.textContent=value;frag.append(span);
    }
  });
  node.replaceChildren(frag);
}
function showCode(id,text){const node=el(id);node.textContent=text;paint(node)}
function modal(next){
  mode=next;el("error").textContent="";
  el("title").textContent=mode==="login"?"登录开工云":"注册开工云";
  el("password").autocomplete=mode==="login"?"current-password":"new-password";
  el("switch").textContent=mode==="login"?"注册新账号":"已有账号，去登录";
  el("submit").textContent=mode==="login"?"登录":"注册";
  if(!el("auth").open) el("auth").showModal();
}
el("close").onclick=()=>el("auth").close();
el("auth").onclose=()=>el("password").value="";
el("switch").onclick=()=>modal(mode==="login"?"register":"login");
el("signin").onsubmit=async e=>{
  e.preventDefault();el("submit").disabled=true;
  try{
    await api("/portal/session",{name:el("name").value,password:el("password").value,action:mode});
    el("auth").close();await refresh();
  }catch(err){el("error").textContent=err.message}finally{el("submit").disabled=false}
};
function row(parent,text,detail,label,fn){
  const div=document.createElement("div");div.className="row";
  for(const s of [text,detail]){const span=document.createElement("span");span.textContent=s;div.append(span)}
  if(label){const b=document.createElement("button");b.textContent=label;b.className="light";action(b,fn);div.append(b)}
  el(parent).append(div);
}
const date=t=>new Date(t*1000).toLocaleString("zh-CN",{hour12:false});
const initial=name=>(name||"?").trim().charAt(0).toUpperCase();
function paintAvatar(node, person){
  if(!node||!person)return;
  const label=person.display||person.nickname||person.name||"?";
  node.replaceChildren();
  const url=person.avatar||"";
  if(!url){node.textContent=initial(label);return}
  const img=document.createElement("img");
  img.alt="";img.src=url;
  img.onerror=()=>{node.textContent=initial(label)};
  node.append(img);
}
function shrink(file,max){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(Error("读取图片失败"));
    reader.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(Error("图片无法解析"));
      img.onload=()=>{
        const limit=max||512,scale=Math.min(1,limit/Math.max(img.width,img.height));
        const canvas=document.createElement("canvas");
        canvas.width=Math.max(1,Math.round(img.width*scale));
        canvas.height=Math.max(1,Math.round(img.height*scale));
        canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
        resolve(canvas.toDataURL("image/jpeg",.86));
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}
async function chosenAvatar(){
  if(pendingAvatar==null)return user.avatar||"";
  if(String(pendingAvatar).startsWith("data:")){
    const data=await api("/portal/profile/upload",{image:pendingAvatar});
    if(!data.url)throw Error("图片上传失败，请重试");
    pendingAvatar=data.url;
  }
  return pendingAvatar;
}
function codeState(item){
  if(item.used||item.user)return "已使用";
  if(item.expires*1000<=Date.now())return "已过期";
  return "未使用";
}
async function refresh(){
  try{user=await api("/portal/me")}catch{user=null}
  document.querySelectorAll(".guest").forEach(n=>n.hidden=!!user);
  document.querySelectorAll(".signed").forEach(n=>n.hidden=!user);
  el("admin").hidden=!(user&&user.role==="admin");
  el("account").textContent=user?"退出":"登录 / 注册";
  el("buy").textContent=!user?"登录后开通":user.plan==="Pro"?"续订 30 天":"开通 Pro";
  for(const id of ["keylist","orders","jobs","codes"])el(id).replaceChildren();
  if(!user){hideKey();el("fresh").hidden=true;el("fresh-codes").textContent="";pendingAvatar=null;return}
  const shown=user.display||user.name;
  paintAvatar(el("nav-avatar"),user);
  el("nav-name").textContent=shown;
  el("who").setAttribute("aria-label",shown);
  if(document.activeElement!==el("nickname"))el("nickname").value=user.nickname||"";
  if(pendingAvatar==null)paintAvatar(el("avatar-preview"),user);
  const entitled=user.plan==="Pro"?"　有效至 "+date(user.until):"　·　未开通 Pro";
  el("profile").textContent=user.role==="admin"?"登录名 "+user.name+"　·　管理员":"登录名 "+user.name+"　·　"+user.plan+entitled;
  el("plan").textContent=shown+(user.role==="admin"?"　·　超级权限":"　·　"+user.plan+entitled);
  if(user.role==="admin"){
    for(const item of user.codes||[])row("codes",item.code+"　·　"+codeState(item),(item.user||"尚未使用")+(item.used?"　"+date(item.used):""));
    if(!(user.codes||[]).length)el("codes").textContent="还没有发放记录";
  }
  for(const k of user.keys)row("keylist",k.label+"　kg_"+k.id+"…",date(k.expires)+" 到期","撤销",async()=>{
    if(confirm("撤销后使用这把密钥的客户端将失去授权。继续吗？")){
      await api("/portal/revoke",{id:k.id});hideKey();await refresh()
    }
  });
  for(const o of user.orders)row("orders",o.id+" · ¥"+o.price/100,o.paid?"已开通":"未确认",o.paid?null:"查看订单",async()=>{
    const data=await api("/portal/order",{id:o.id});if(data.checkout)location.assign(data.checkout);else await refresh();
  });
  for(const j of user.jobs)row("jobs",j.domain+" · "+date(j.created),j.state);
  if(!user.keys.length)el("keylist").textContent="还没有密钥。使用浏览器配对时无需创建。";
  if(!user.orders.length)el("orders").textContent="还没有付款记录";
  if(!user.jobs.length)el("jobs").textContent="还没有发布记录";
}
function hideKey(){el("key").textContent="";el("once").hidden=true}
el("dismiss").onclick=hideKey;
el("issue").onsubmit=async e=>{
  e.preventDefault();const b=e.submitter;b.disabled=true;
  try{
    const data=await api("/portal/codes",{count:Number(el("count").value)});
    showCode("fresh-codes",data.codes.map(item=>item.code+"\nkaigong login --secret '"+item.secret+"'\n"+location.origin+"/activate").join("\n\n"));
    el("fresh").hidden=false;await refresh();
  }catch(err){toast(err.message)}finally{b.disabled=false}
};
el("makekey").onsubmit=async e=>{
  e.preventDefault();const b=e.submitter;b.disabled=true;
  try{
    const data=await api("/portal/keys",{label:el("label").value});showCode("key","KAIGONG_API_KEY='"+data.key+"' kaigong login --key");el("once").hidden=false;el("label").value="";await refresh()}
  catch(err){toast(err.message)}finally{b.disabled=false}
};
el("who").onclick=()=>{if(!user)return;if(pendingAvatar==null)paintAvatar(el("avatar-preview"),user);el("nickname").value=user.nickname||"";el("profile-dialog").showModal()};
el("profile-close").onclick=()=>el("profile-dialog").close();
document.querySelector(".avatar-edit").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();el("avatar-file").click()}};
el("avatar-file").onchange=async e=>{
  const file=e.target.files&&e.target.files[0];
  e.target.value="";
  if(!file)return;
  if(!/^image\/(png|jpeg)$/.test(file.type)){toast("只支持 PNG 或 JPEG");return}
  if(file.size>12*1024*1024){toast("图片太大，请先裁剪");return}
  try{
    pendingAvatar=await shrink(file,512);
    const img=document.createElement("img");img.alt="";img.src=pendingAvatar;
    el("avatar-preview").replaceChildren(img);
  }catch(err){toast(err.message)}
};
el("profile-form").onsubmit=async e=>{
  e.preventDefault();const b=e.submitter;b.disabled=true;
  try{
    const avatar=await chosenAvatar();
    await api("/portal/profile",{nickname:el("nickname").value,avatar});
    pendingAvatar=null;el("profile-dialog").close();await refresh();toast("资料已保存");
  }catch(err){toast(err.message)}finally{b.disabled=false}
};
action(el("avatar-clear"),async()=>{
  await api("/portal/profile",{avatar:""});
  pendingAvatar=null;await refresh();toast("头像已移除");
});
action(el("account"),async()=>{if(!user)return modal("login");await api("/portal/logout",{});await refresh()});
action(el("refresh"),refresh);
action(el("buy"),async()=>{
  if(!user)return modal("login");
  if(!confirm("创建 49 元的 Pro 待支付订单？需自行使用支付宝扫码，不自动续费。"))return;
  const order=await api("/portal/checkout",{sku:"pro_30",key:crypto.randomUUID()});
  if(order.checkout)location.assign(order.checkout);else{toast("请稍后查看原订单");await refresh()}
});
document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>modal(b.dataset.open));
document.querySelectorAll("[data-copy]").forEach(b=>action(b,async()=>{await navigator.clipboard.writeText(el(b.dataset.copy).textContent);toast("已复制")}));
window.addEventListener("pagehide",hideKey);
window.addEventListener("pageshow",()=>refresh());
addEventListener("scroll",()=>{document.querySelector("header").classList.toggle("scrolled",scrollY>8)},{passive:true});
document.querySelectorAll(".snippet pre").forEach(paint);
releases().catch(()=>{showCode("get","暂时无法获取安装包，请稍后刷新。");el("download").hidden=true});
