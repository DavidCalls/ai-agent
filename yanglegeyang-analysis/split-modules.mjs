import fs from 'node:fs';import path from 'node:path';
import {parse} from '/Users/longjianwei/.npm/_npx/da7caeae9db9c589/node_modules/@babel/parser/lib/index.js';
const root='/Users/longjianwei/Desktop/ai-agent/yanglegeyang-analysis';
const input=root+'/extracted/_subpackages_script-bundle_/subpackages/script-bundle/game.js';
const s=fs.readFileSync(input,'utf8');const ast=parse(s,{sourceType:'unambiguous'});const out=root+'/modules';fs.mkdirSync(out,{recursive:true});const modules=[];
const todo=[ast];while(todo.length){const n=todo.pop();if(!n||typeof n!=='object')continue;
 if(n.type==='ObjectProperty'&&n.value?.type==='ArrayExpression'&&n.value.elements[0]?.type==='FunctionExpression'){
 const name=n.key.name??n.key.value;const f=n.value.elements[0];if(typeof name==='string'&&/^[A-Za-z0-9_-]+$/.test(name)){
 fs.writeFileSync(path.join(out,name+'.js'),'// Static factory extracted from packaged bundle; never executed.\nmodule.exports = '+s.slice(f.start,f.end)+';\n');modules.push({name,start:f.start,end:f.end,bytes:f.end-f.start,source:input});
 }}
 for(const [k,v]of Object.entries(n)){if(k==='loc'||k==='tokens'||k==='comments')continue;if(Array.isArray(v))todo.push(...v);else if(v&&typeof v==='object')todo.push(v);}
}
fs.writeFileSync(root+'/module-index.json',JSON.stringify(modules,null,2));console.log('Extracted factories:',modules.length);console.log(modules.filter(m=>/chessboard|crushArea|game_play_model|blockPrefab|gameLayer|GameManager/.test(m.name)));
