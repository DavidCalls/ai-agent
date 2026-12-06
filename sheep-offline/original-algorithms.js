/* Inspected original XorShift128+, CcJsFunc.shuffle and chessboard map allocation.
 * Only pure arithmetic/data transformations; does not execute the original game bundle. */
(function(root){'use strict';
class XorShift{
 constructor(seed){this.setSeed(seed);}
 setSeed(seed){if(!Array.isArray(seed)||seed.length!==4||!seed.every(Number.isFinite))throw new TypeError('seed must be an array with 4 numbers');[this.u0,this.l0,this.u1,this.l1]=seed.map(x=>x|0);this.randTimes=0;}
 randomint(){let u=this.u0,l=this.l0,nu=this.u1,nl=this.l1;const sum=(nl>>>0)+(l>>>0),upper=(nu+u+(sum/2>>>31))>>>0,lower=sum>>>0;this.u0=nu;this.l0=nl;let ru=u<<23|(-512&l)>>>9,rl=l<<23;u^=ru;l^=rl;ru=u^nu;rl=l^nl;ru^=u>>>18;rl^=l>>>18|(262143&u)<<14;ru^=nu>>>5;rl^=nl>>>5|(31&nu)<<27;this.u1=ru;this.l1=rl;return[upper,lower];}
 random(){this.randTimes++;const x=this.randomint();return 2.3283064365386963e-10*x[0]+2220446049250313e-31*(x[1]>>>12);}
 export(){return{words:[this.u0,this.l0,this.u1,this.l1],calls:this.randTimes};}
 static restore(s){const r=new XorShift(s.words);r.randTimes=s.calls;return r;}
}
function shuffle(array,rng,count){for(let i=array.length-1;i>=0;i--){if(count!==undefined&&count--<=0)return array;const j=Math.floor(rng.random()*(i+1));[array[j],array[i]]=[array[i],array[j]];}return array;}
function buildLevel(map,seed){const rng=new XorShift(seed);rng.random();const pool=[];Object.keys(map.blockTypeData).map(k=>({type:parseInt(k),count:parseInt(map.blockTypeData[k])})).sort((a,b)=>a.type-b.type).forEach(v=>{for(let i=0;i<v.count*3;i++)pool.push(v.type);});shuffle(pool,rng);const tiles=[];
 for(const layer of Object.keys(map.levelData).sort((a,b)=>a-b))for(const raw of map.levelData[layer]){const type=raw.type===0?pool.pop():raw.type;if(!Number.isInteger(type)||type<1||type>16)throw Error('Unsupported original card type or incomplete map pool');tiles.push({id:raw.id,type:type-1,originalType:raw.type,x:raw.rolNum/8,y:raw.rowNum/8,z:raw.layerNum,col:raw.rolNum,row:raw.rowNum,moldType:raw.moldType,metaType:raw.metaType,metaData:raw.metaData,cardId:tiles.length});}
 if(pool.length)throw Error('Original map contains unused random types');return{tiles,rng:rng.export(),width:map.widthNum,height:map.heightNum,mapId:map.levelKey};
}
const api={XorShift,shuffle,buildLevel,defaultSeed:[589667220,4047304004,62666966,3333988324]};if(typeof module==='object')module.exports=api;root.SheepOriginalAlgorithms=api;
})(globalThis);
