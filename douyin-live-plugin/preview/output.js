const canvas=document.getElementById('output');
const engine=new LiveStage.StageEngine();
const renderer=new StageVisual.StageRenderer(canvas);
function resize(){const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);}
resize();window.addEventListener('resize',resize);
let channel=null;
if(typeof BroadcastChannel!=='undefined'){
  channel=new BroadcastChannel('stage-on-preview');
  channel.onmessage=({data})=>{
    if(!data||typeof data!=='object')return;
    if(data.action==='preview')engine.preview(data.kind);
    else if(data.action==='clear')engine.clear();
    else if(data.action==='configure'){try{engine.configure(data.options);}catch(_){}}
    else if(data.action==='welcome')engine.enter({userId:'manual-'+Date.now(),nickname:data.nickname},'preview');
  };
}
document.addEventListener('keydown',event=>{
  if(event.target.tagName==='INPUT')return;
  if(event.code==='Space'){event.preventDefault();engine.preview('dance');}
  if(event.key.toLowerCase()==='f')engine.preview('funny');
  if(event.key.toLowerCase()==='g')engine.preview('gift');
  if(event.key==='Escape')engine.clear();
});
const loading=new Set();
let clips={};
fetch('../assets/clips.json').then(r=>r.ok?r.json():{}).then(data=>{clips=data;}).catch(()=>{});
function loadClip(kind){
  const clip=clips[kind];if(!clip||loading.has(kind))return;loading.add(kind);
  Promise.all(clip.frames.map(src=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;})))
    .then(images=>renderer.setFrames(kind,images,clip.fps||12)).catch(()=>{});
}
let last=0;
function frame(time){if(time-last>32){const now=Date.now();engine.tick(now);if(engine.state.current)loadClip(engine.state.current.kind);renderer.render(now,engine.state,engine.config);last=time;}requestAnimationFrame(frame);}
requestAnimationFrame(frame);
