/* 生态页 · 反馈流、截图、回复 */
const el=id=>document.getElementById(id);
let user=null,mode="login",timer,pendingAvatar=null;
const eco={kind:"issue",image:null,posts:[]};
function toast(text){
  clearTimeout(timer);el("notice").textContent=text;el("notice").hidden=false;
  timer=setTimeout(()=>el("notice").hidden=true,4200);
}
async function api(path,data){
  const res=await fetch(path,data?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}:{});
  const result=await res.json().catch(()=>({}));
  if(res.ok)return result;
  const known={LOGIN_FAILED:"账号或密码不正确",NAME_TAKEN:"用户名已被注册",ADMIN_RESERVED:"admin 是系统账号，不能注册",RATE_LIMITED:"操作频繁，请稍后再试",INVALID_ACCOUNT_OR_PASSWORD:"请检查用户名格式和密码长度",LOGIN_REQUIRED:"请先登录",NICKNAME_INVALID:"昵称用 1–24 个字，至少包含一个字母或数字",TITLE_TOO_LONG:"标题太长了",BODY_TOO_LONG:"内容太长了",IMAGE_TOO_LARGE:"图片太大，请裁剪后再传",IMAGE_TYPE_NOT_ALLOWED:"只支持 PNG 或 JPEG 截图",IMAGE_BROKEN:"图片读取失败，重新选一张",IMAGE_HOST_NOT_ALLOWED:"图片地址不在允许的范围内",IMAGE_UPLOAD_FAILED:"图片上传失败，请重试",IMAGE_SERVICE_NOT_CONFIGURED:"图片服务暂不可用",POST_NOT_FOUND:"这条反馈已不存在",UNKNOWN_KIND:"未知的反馈类型"};
  throw Error(known[result.error]||result.error||"操作失败");
}
function action(button,fn){
  button.onclick=async()=>{button.disabled=true;try{await fn()}catch(e){toast(e.message)}finally{button.disabled=false}};
}
const ago=t=>{
  const d=Math.floor((Date.now()-t*1000)/60000);
  if(d<1)return"刚刚";
  if(d<60)return d+" 分钟前";
  if(d<1440)return Math.floor(d/60)+" 小时前";
  if(d<43200)return Math.floor(d/1440)+" 天前";
  return new Date(t*1000).toLocaleDateString("zh-CN");
};
const initial=name=>(name||"?").trim().charAt(0).toUpperCase();
function paintAvatar(node, person){
  if(!node||!person)return;
  const label=person.display||person.nickname||person.author||person.name||"?";
  node.replaceChildren();
  const url=person.avatar||"";
  if(!url){node.textContent=initial(label);return}
  const img=document.createElement("img");
  img.alt="";img.src=url;
  img.onerror=()=>{node.textContent=initial(label)};
  node.append(img);
}
function shownName(person){return person.display||person.nickname||person.author||person.name||"?"}
function segmented(){
  const bar=el("ecosystem")||document.querySelector(".eco");
  const dot=document.querySelector(".seg-dot"),on=document.querySelector(".segmented .is-on");
  if(!dot||!on)return;
  dot.style.width=on.offsetWidth+"px";
  dot.style.transform="translateX("+(on.offsetLeft-dot.offsetLeft)+"px)";
}
function commentNode(item){
  const row=document.createElement("div");row.className="comment";
  const av=document.createElement("div");av.className="avatar";paintAvatar(av,item);
  const box=document.createElement("div");box.className="comment-body";
  const head=document.createElement("div");
  const name=document.createElement("b");name.textContent=shownName(item);
  if(item.author&&item.author!==name.textContent)name.title="登录名 "+item.author;
  const time=document.createElement("time");time.textContent=ago(item.created);
  head.append(name,time);
  const text=document.createElement("p");text.textContent=item.body;
  box.append(head,text);row.append(av,box);
  return row;
}
function postNode(post){
  const card=document.createElement("article");card.className="post";card.dataset.post=post.id;
  const head=document.createElement("div");head.className="post-head";
  const av=document.createElement("div");av.className="avatar";paintAvatar(av,post);
  const who=document.createElement("div");
  const name=document.createElement("b");name.textContent=shownName(post);
  if(post.author&&post.author!==name.textContent)name.title="登录名 "+post.author;
  const meta=document.createElement("span");meta.textContent=ago(post.created)+" · "+post.comments+" 条回复";
  who.append(name,meta);
  const tag=document.createElement("span");tag.className="tag "+post.kind+(post.status==="done"?" done":"");tag.textContent=post.kind_label;
  head.append(av,who,tag);
  const title=document.createElement("h3");title.textContent=post.title;
  const text=document.createElement("p");text.className="post-body";text.textContent=post.body;
  card.append(head,title,text);
  if(post.image){
    const img=document.createElement("img");
    img.className="post-shot";img.loading="lazy";img.alt="反馈截图";img.src=post.image;
    img.onclick=()=>{el("lightbox-img").src=post.image;el("lightbox").showModal()};
    img.onerror=()=>{const miss=document.createElement("p");miss.className="shot-miss";miss.textContent="这张截图暂时打不开";img.replaceWith(miss)};
    card.append(img);
  }
  const foot=document.createElement("div");foot.className="post-foot";
  const toggle=document.createElement("button");toggle.className="link";
  toggle.textContent=post.comments?"展开回复 ("+post.comments+")":"回复";
  const share=document.createElement("button");share.className="link";share.textContent="复制链接";
  foot.append(toggle,share);
  const comments=document.createElement("div");comments.className="comments";
  const inner=document.createElement("div");
  const list=document.createElement("div");
  const reply=document.createElement("form");reply.className="reply";
  const input=document.createElement("input");input.maxLength=1200;input.placeholder="写下你的回复或补充信息";
  const send=document.createElement("button");send.type="submit";send.textContent="发送";
  reply.append(input,send);inner.append(list,reply);comments.append(inner);
  card.append(foot,comments);
  toggle.onclick=async()=>{
    comments.classList.toggle("open");
    if(!comments.dataset.loaded&&comments.classList.contains("open")){
      try{
        const data=await api("/portal/community/"+post.id+"/comments");
        list.replaceChildren();
        for(const item of data.comments)list.append(commentNode(item));
        comments.dataset.loaded="1";
      }catch(e){toast(e.message)}
    }
    if(comments.classList.contains("open"))input.focus();
  };
  share.onclick=()=>{navigator.clipboard.writeText(location.origin+"/ecosystem#post-"+post.id);toast("链接已复制")};
  reply.onsubmit=async e=>{
    e.preventDefault();send.disabled=true;
    try{
      await api("/portal/community/comment",{post:post.id,body:input.value});
      input.value="";comments.dataset.loaded="";
      await loadCommunity();
    }catch(err){toast(err.message)}finally{send.disabled=false}
  };
  return card;
}
function renderFeed(){
  const feed=el("feed");
  feed.replaceChildren();
  eco.posts.forEach((post,index)=>{
    const card=postNode(post);
    card.style.animationDelay=(Math.min(index,8)*45)+"ms";
    feed.append(card);
  });
  el("feed-empty").hidden=eco.posts.length>0;
  const people=new Set(eco.posts.map(p=>p.author));
  const replies=eco.posts.reduce((n,p)=>n+p.comments,0);
  el("stat-posts").textContent=eco.posts.length;
  el("stat-comments").textContent=replies;
  el("stat-people").textContent=people.size;
  focusPost();
}
function focusPost(){
  const hash=location.hash;
  if(!hash.startsWith("#post-"))return;
  const card=document.querySelector('[data-post="'+hash.slice(6)+'"]');
  if(!card)return;
  card.scrollIntoView({behavior:"smooth",block:"center"});
  const toggle=card.querySelector(".post-foot .link");
  if(toggle)toggle.click();
}
async function loadCommunity(){
  try{
    const data=await api("/portal/community");
    eco.posts=data.posts;
    renderFeed();
  }catch(e){
    if(!/LOGIN_REQUIRED/.test(e.message))toast(e.message);
  }
}
function shrink(file,max){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(Error("读取图片失败"));
    reader.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(Error("图片无法解析"));
      img.onload=()=>{
        const limit=max||1600,scale=Math.min(1,limit/Math.max(img.width,img.height));
        const canvas=document.createElement("canvas");
        canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
        canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
        resolve(canvas.toDataURL("image/jpeg",.86));
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}
async function pickShot(file){
  if(!file)return;
  if(!/^image\/(png|jpeg)$/.test(file.type)){toast("只支持 PNG 或 JPEG");return}
  if(file.size>12*1024*1024){toast("图片太大，请先裁剪");return}
  eco.image=await shrink(file);
  el("shot-img").src=eco.image;el("shot-preview").hidden=false;
  el("composer-hint").textContent="截图会压缩后上传到 img.mrtecn.com";
}
el("shot").onchange=async e=>{try{await pickShot(e.target.files[0])}catch(err){toast(err.message)}};
el("shot-drop").onclick=()=>{
  eco.image=null;el("shot").value="";el("shot-preview").hidden=true;
  el("composer-hint").textContent="PNG 或 JPEG，压缩后上传";
};
document.querySelectorAll(".segmented button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".segmented button").forEach(x=>{x.classList.remove("is-on");x.setAttribute("aria-selected","false")});
  b.classList.add("is-on");b.setAttribute("aria-selected","true");
  eco.kind=b.dataset.kind;segmented();
});
addEventListener("resize",segmented);
el("composer").onsubmit=async e=>{
  e.preventDefault();const b=el("post-submit");b.disabled=true;
  el("composer-hint").textContent="正在发布…";
  try{
    let image=null;
    if(eco.image){
      const data=await api("/portal/community/upload",{image:eco.image});
      image=data.url;eco.image=null;el("shot").value="";el("shot-preview").hidden=true;
    }
    await api("/portal/community/post",{title:el("post-title").value,body:el("post-body").value,kind:eco.kind,image});
    el("post-title").value="";el("post-body").value="";
    el("composer-hint").textContent="PNG 或 JPEG，压缩后上传";
    await loadCommunity();toast("已发布，谢谢反馈");
  }catch(err){toast(err.message);el("composer-hint").textContent="发布失败，可以重试"}
  finally{b.disabled=false}
};
el("lightbox-close").onclick=()=>el("lightbox").close();
el("lightbox").addEventListener("click",e=>{if(e.target===el("lightbox"))el("lightbox").close()});
addEventListener("scroll",()=>{document.querySelector("header").classList.toggle("scrolled",scrollY>8)},{passive:true});

/* 登录 */
function modal(next){
  mode=next;el("error").textContent="";
  el("title").textContent=mode==="login"?"登录开工云":"注册开工云";
  el("password").autocomplete=mode==="login"?"current-password":"new-password";
  el("switch").textContent=mode==="login"?"注册新账号":"已有账号，去登录";
  el("submit").textContent=mode==="login"?"登录":"注册";
  if(!el("auth").open)el("auth").showModal();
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
document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>modal(b.dataset.open));
async function refresh(){
  try{user=await api("/portal/me")}catch{user=null}
  document.querySelectorAll(".guest").forEach(n=>n.hidden=!!user);
  document.querySelectorAll(".signed").forEach(n=>n.hidden=!user);
  el("account").textContent=user?"退出":"登录 / 注册";
  if(!user)pendingAvatar=null;
  else{
    paintAvatar(el("nav-avatar"),user);
    el("nav-name").textContent=user.display||user.name;
    el("who").setAttribute("aria-label",user.display||user.name);
    if(document.activeElement!==el("nickname"))el("nickname").value=user.nickname||"";
    if(pendingAvatar==null)paintAvatar(el("avatar-preview"),user);
    el("profile-meta").textContent="登录名 "+user.name+"　·　昵称和头像会显示在反馈里";
  }
  await loadCommunity();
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
el("who").onclick=()=>{
  if(!user)return;
  if(document.activeElement!==el("nickname"))el("nickname").value=user.nickname||"";
  if(pendingAvatar==null)paintAvatar(el("avatar-preview"),user);
  el("profile-dialog").showModal();
};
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
segmented();
refresh();
addEventListener("load",segmented);
