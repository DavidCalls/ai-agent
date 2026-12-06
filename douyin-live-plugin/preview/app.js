const engine = new LiveStage.StageEngine();
const renderer = new StageVisual.StageRenderer(document.getElementById('stageCanvas'));
const $ = id => document.getElementById(id);
let toastTimer, previousKey = '';
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2000);}
for(const button of document.querySelectorAll('[data-effect]'))button.addEventListener('click',()=>{engine.preview(button.dataset.effect);toast('手动试播已安排 · 不计入真实直播数据');});
$('clear').addEventListener('click',()=>{engine.clear();toast('当前效果与待播队列已停止');});
$('threshold').addEventListener('input',e=>{engine.configure({threshold:Number(e.target.value)});$('threshold-value').textContent=e.target.value+' 赞';$('saved').textContent='✓ 点赞门槛已更新 · 当前会话生效';});
$('duration').addEventListener('change',e=>{engine.configure({duration:Number(e.target.value)});$('saved').textContent='✓ 新时长将用于下一次触发的效果';toast('播放时长已更新');});
$('fullscreen').addEventListener('click',()=>{window.open('output.html','stage-on-output');});
function row(tag,className,text){const el=document.createElement(tag);el.className=className;el.textContent=text;return el;}
function update(){
  const state=engine.state,current=state.current;
  const key=JSON.stringify([current&&current.startedAt,state.queue,state.history]);
  if(key===previousKey)return;previousKey=key;
  $('current-source').textContent=current?'MANUAL PREVIEW / 手动试播':'STANDBY / 待机';
  $('current-title').textContent=current?LiveStage.EFFECTS[current.kind].title:'等一个心动的瞬间';
  $('queue-count').textContent=state.queue.length+' QUEUED';
  $('queue-list').replaceChildren();
  if(!state.queue.length){const empty=row('div','empty','');empty.append(row('span','','≋'),row('strong','',current?'让这一刻完整绽放':'舞台准备就绪'),row('small','','连续试播不同效果，节目会依次登场。'));$('queue-list').append(empty);}
  state.queue.slice(0,4).forEach((item,i)=>{const el=row('div','queue-row','');const content=document.createElement('div');content.append(row('strong','',LiveStage.EFFECTS[item.kind].title),row('small','','手动试播'+(item.repeats>1?' · 合并 '+item.repeats+' 次':'')));el.append(row('span','queue-num','0'+(i+1)),content,row('span','',item.duration/1000+'s'));$('queue-list').append(el);});
  $('history').replaceChildren();
  if(!state.history.length)$('history').append(row('div','history-empty','你的下一次点击，就是开场信号。'));
  state.history.slice(0,3).forEach(item=>{const el=row('div','history-row','');el.append(row('i','','↗'),row('strong','',LiveStage.EFFECTS[item.kind].title),row('span','','手动试播'),row('small','',new Date(item.time).toLocaleTimeString('zh-CN',{hour12:false})));$('history').append(el);});
}
let lastFrame=0;
function frame(time){if(time-lastFrame>=32){const now=Date.now();engine.tick(now);renderer.render(now,engine.state,engine.config);update();lastFrame=time;}requestAnimationFrame(frame);}
requestAnimationFrame(frame);
function updateVoices(){
  const voices=typeof speechSynthesis==='undefined'?[]:speechSynthesis.getVoices();
  const voice=voices.find(v=>v.localService&&/^zh/i.test(v.lang));
  $('voice-status').textContent=voice?'本地中文音色已就绪 · '+voice.name:'未发现本地中文音色；将只显示欢迎文字，不发送昵称到云服务。';
  return voice;
}
if(typeof speechSynthesis!=='undefined')speechSynthesis.addEventListener('voiceschanged',updateVoices);
updateVoices();
$('welcome-test').addEventListener('click',()=>{
  const welcome=engine.enter({userId:'manual-'+Date.now(),nickname:$('welcome-name').value},'preview');
  toast(welcome.text+' · 手动试听');
  const voice=updateVoices();
  if(voice){const speech=new SpeechSynthesisUtterance(welcome.text);speech.voice=voice;speech.lang=voice.lang;speech.rate=1;speechSynthesis.speak(speech);}
});

const outputChannel=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('stage-on-preview'):null;
function sendOutput(data){if(outputChannel)outputChannel.postMessage(data);}
for(const button of document.querySelectorAll('[data-effect]'))button.addEventListener('click',()=>sendOutput({action:'preview',kind:button.dataset.effect}));
$('clear').addEventListener('click',()=>sendOutput({action:'clear'}));
$('threshold').addEventListener('input',e=>sendOutput({action:'configure',options:{threshold:Number(e.target.value)}}));
$('duration').addEventListener('change',e=>sendOutput({action:'configure',options:{duration:Number(e.target.value)}}));
$('welcome-test').addEventListener('click',()=>sendOutput({action:'welcome',nickname:$('welcome-name').value}));
