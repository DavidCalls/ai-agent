/* Independent offline rules engine. Does not execute the recovered game bundle. */
(function(root){'use strict';
const A=typeof module==='object'?require('./original-algorithms.js'):root.SheepOriginalAlgorithms;
const copy=x=>JSON.parse(JSON.stringify(x));
function rng(seed){let n=Number(seed)>>>0||0x9e3779b9;return()=>{n^=n<<13;n^=n>>>17;n^=n<<5;return(n>>>0)/4294967296;};}
function overlaps(a,b){return Math.abs(a.x-b.x)<1&&Math.abs(a.y-b.y)<1;}
function available(s,id){return s.status==='playing'&&(s.buffer.some((t,i)=>t.id===id&&!s.buffer.slice(i+1).some(u=>u.bufferColumn===t.bufferColumn))||s.board.some(t=>t.id===id&&!s.board.some(u=>u.z>t.z&&overlaps(t,u))));}
function generate(seed,mode='challenge'){
 const random=rng(seed),tiles=[];const layers=mode==='tutorial'?1:mode==='practice'?3:4;
 const w=mode==='tutorial'?6:6,h=mode==='tutorial'?3:6;
 for(let z=0;z<layers;z++)for(let y=0;y<h;y++)for(let x=0;x<w;x++)tiles.push({id:String(tiles.length),type:0,x:x+(z%2)*.44,y:y+(z%2)*.44,z});
 let pending=tiles.slice(),order=[];
 while(pending.length){const choices=pending.filter(t=>!pending.some(u=>u.z>t.z&&overlaps(t,u)));const t=choices[Math.floor(random()*choices.length)];order.push(t);pending=pending.filter(u=>u!==t);}
 let last=-1,type=0;order.forEach((t,i)=>{if(i%3===0){do{type=Math.floor(random()*(mode==='tutorial'?5:16));}while(type===last);last=type;}t.type=type;t.order=i;});
 return tiles;
}
function solution(board){return board.slice().sort((a,b)=>a.order-b.order).map(t=>t.id);}
function create(board,meta={}){return{version:1,board:copy(board),tray:[],buffer:[],history:[],props:{undo:1,remove:1,shuffle:1},status:'playing',matched:0,moves:0,total:board.length,revived:false,seed:meta.seed||1,mode:meta.mode||'practice',level:meta.level||1,day:meta.day||'',rewarded:false,startedAt:Date.now()};}
function snapshot(s){const x=copy(s);x.history=[];return x;}
function pick(state,id){if(!available(state,id))return state;const s=copy(state),before=snapshot(s);let i=s.board.findIndex(t=>t.id===id),t;
 if(i>=0)[t]=s.board.splice(i,1);else{ i=s.buffer.findIndex(t=>t.id===id);[t]=s.buffer.splice(i,1);}
 let at=-1;for(let j=0;j<s.tray.length;j++)if(s.tray[j].type===t.type)at=j;
 s.tray.splice(at<0?s.tray.length:at+1,0,t);s.moves++;
 const types=s.tray.filter(u=>u.type===t.type);if(types.length>=3){const ids=new Set(types.slice(0,3).map(u=>u.id));s.tray=s.tray.filter(u=>!ids.has(u.id));s.matched+=3;s.history=[];}else{s.history.push(before);s.history=s.history.slice(-3);}
 if(!s.board.length&&!s.buffer.length&&!s.tray.length)s.status='won';else if(s.tray.length>=7)s.status='lost';return s;
}
function prop(state,kind){const s=copy(state);if(kind==='revive'){if(s.status!=='lost'||s.revived)throw Error('每局只能复活一次');s.buffer.push(...s.tray.splice(0,3).map((t,i)=>({...t,bufferColumn:i+1})));s.revived=true;s.status='playing';s.history=[];return s;}
 if(s.status!=='playing')throw Error('请先开始或继续游戏');if(!s.props[kind])throw Error('本局道具已用完');
 if(kind==='shuffle'&&s.rulesVersion===2&&s.stage===0&&s.stageMapIds.length>1)throw Error('原版第一关不支持洗牌');
 if(kind==='undo'){if(!s.history.length)throw Error('消除之后不能撤回，请先选择一张牌');const prev=s.history.pop(),history=s.history,props={...s.props,undo:s.props.undo-1};return{...prev,history,props,revived:s.revived};}
 if(kind==='remove'){if(!s.tray.length)throw Error('槽位里还没有牌');s.buffer.push(...s.tray.splice(0,3).map((t,i)=>({...t,bufferColumn:i+1})));}
 else if(kind==='shuffle'){if(s.board.length<2)throw Error('棋盘上没有足够的牌');const order=s.rulesVersion===2?s.board.slice().sort((a,b)=>a.z-b.z||a.row-b.row||a.col-b.col):s.board;const types=order.map(t=>t.type);if(s.rulesVersion===2){const r=A.XorShift.restore(s.originalRng);A.shuffle(types,r);s.originalRng=r.export();order.forEach((t,i)=>t.type=types[i]);s.props.shuffle--;s.history=[];return s;}const random=rng(s.seed+s.moves*7919+s.props.shuffle*104729);for(let i=types.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[types[i],types[j]]=[types[j],types[i]];}s.board.forEach((t,i)=>t.type=types[i]);}
 else throw Error('未知道具');s.props[kind]--;s.history=[];return s;
}
function hint(s){const free=[...s.board,...s.buffer].filter(t=>available(s,t.id));const counts={};s.tray.forEach(t=>counts[t.type]=(counts[t.type]||0)+1);const seen={};free.forEach(t=>seen[t.type]=(seen[t.type]||0)+1);free.sort((a,b)=>((counts[b.type]||0)*10+Math.min(3,seen[b.type]))-((counts[a.type]||0)*10+Math.min(3,seen[a.type]))||a.order-b.order);return free[0]?.id;}
function restore(data){const s=copy(data);function valid(t){return t&&typeof t.id==='string'&&t.id.length<80&&Number.isInteger(t.type)&&t.type>=0&&t.type<16&&['x','y','z'].every(k=>Number.isFinite(t[k])&&t[k]>=0&&t[k]<=500);}
 if(!s||s.version!==1||!['board','tray','buffer','history'].every(k=>Array.isArray(s[k]))||s.board.length>300||s.tray.length>7||s.buffer.length>6||s.history.length>3)throw Error('存档结构无效');
 if(typeof s.rewarded!=='boolean'||(s.lastReward!==undefined&&(!Number.isInteger(s.lastReward)||s.lastReward<0||s.lastReward>120))||(s.elapsed!==undefined&&(!Number.isFinite(s.elapsed)||s.elapsed<0||s.elapsed>1e9)))throw Error('存档显示数据无效');
 const all=[...s.board,...s.tray,...s.buffer];if(!all.every(valid)||new Set(all.map(t=>t.id)).size!==all.length)throw Error('存档牌数据无效');
 if(!['playing','lost','won'].includes(s.status)||!Number.isInteger(s.total)||s.total<1||s.total>300||!Number.isInteger(s.matched)||s.matched<0||s.matched%3!==0||all.length+s.matched!==s.total||!Number.isInteger(s.moves)||s.moves<0||s.moves>100000)throw Error('存档进度无效');
 if(!s.props||!['undo','remove','shuffle'].every(k=>Number.isInteger(s.props[k])&&s.props[k]>=0&&s.props[k]<=3)||typeof s.revived!=='boolean'||!Number.isFinite(s.seed)||!Number.isInteger(s.level)||s.level<1||s.level>100000||!['tutorial','practice','daily','campaign'].includes(s.mode)||typeof s.day!=='string'||s.day.length>20)throw Error('存档设置无效');
 if((s.status==='won'&&all.length)||(s.status==='playing'&&s.tray.length>=7)||(s.status==='lost'&&s.tray.length!==7))throw Error('存档状态无效');
 if(s.rulesVersion===2){if(![80001,90021].includes(s.mapId)||![0,1].includes(s.stage)||!Array.isArray(s.stageMapIds)||!s.stageMapIds.every(n=>[80001,90021].includes(n))||!Array.isArray(s.originalSeed)||s.originalSeed.length!==4||!s.originalSeed.every(Number.isFinite)||!s.originalRng||!Array.isArray(s.originalRng.words)||s.originalRng.words.length!==4||!s.originalRng.words.every(Number.isFinite)||!Number.isInteger(s.originalRng.calls)||!Number.isFinite(s.mapWidth)||s.mapWidth<1||s.mapWidth>20||!Number.isFinite(s.mapHeight)||s.mapHeight<1||s.mapHeight>30)throw Error('原版关卡存档无效');}
 for(let i=0;i<s.buffer.length;i++){const t=s.buffer[i];t.bufferColumn??=i%3+1;if(![1,2,3].includes(t.bufferColumn))throw Error('暂存区列无效');}
 for(const old of s.history){if(old.history?.length)throw Error('嵌套存档无效');restore(old);}return s;
}
const api={rng,available,generate,solution,create,pick,prop,hint,restore};if(typeof module==='object')module.exports=api;root.SheepEngine=api;
})(typeof globalThis==='object'?globalThis:this);
