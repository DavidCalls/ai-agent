(function(root){'use strict';
const A=typeof module==='object'?require('./original-algorithms.js'):root.SheepOriginalAlgorithms,E=typeof module==='object'?require('./engine.js'):root.SheepEngine,maps=typeof module==='object'?require('./original-map-data.js'):root.SheepOriginalMaps;
function start(options={}){const stage=options.stage??0,mode=options.mode||'daily',ids=mode==='tutorial'?[80001]:[80001,90021];if(!ids[stage])throw Error('没有已恢复的后续原版地图');const seed=options.seed||A.defaultSeed,b=A.buildLevel(maps[ids[stage]],seed);const s=E.create(b.tiles,{seed:seed[0],mode,level:stage+1,day:options.day||''});Object.assign(s,{rulesVersion:2,mapId:b.mapId,mapWidth:b.width,mapHeight:b.height,stage,stageMapIds:ids,originalSeed:seed.slice(),originalRng:b.rng,seedOrigin:'original-runtime-default-not-server-session',elapsed:0});return s;}
function canAdvance(s){return s.rulesVersion===2&&s.stage+1<s.stageMapIds.length;}
function advance(s){if(s.status!=='won'||!canAdvance(s))throw Error('当前关卡尚未完成或没有后续缓存图');const n=start({mode:s.mode,stage:s.stage+1,seed:s.originalSeed,day:s.day});n.props={...s.props};n.revived=s.revived;n.elapsed=s.elapsed;n.roundMoves=(s.roundMoves||0)+s.moves;return n;}
const api={start,advance,canAdvance};if(typeof module==='object')module.exports=api;root.SheepRound=api;
})(globalThis);
