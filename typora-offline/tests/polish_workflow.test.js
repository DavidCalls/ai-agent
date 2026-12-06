const assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url');const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});try{
 const p=await b.newPage();await p.goto(process.env.EDITOR_URL||pathToFileURL(path.resolve(__dirname,'../Resources/Editor/index.html')).href);
 const errors=[];async function check(name,fn){try{await fn();console.log('ok',name)}catch(e){errors.push(name+': '+e.message)}}
 async function prepare(source=false){await p.evaluate(source=>{mojian.load({markdown:'# 全文标题\n\n第一段完整内容。\n\n最后一段也需要润色。'});window.__requests=[];window.webkit={messageHandlers:{mojian:{postMessage(body){if(body.name==='polish')__requests.push(body.data)}}}};if(document.body.classList.contains('source-mode')!==source)mojian.command('source');if(source){const s=document.querySelector('#source');s.focus();s.setSelectionRange(0,4)}else{const el=document.querySelector('#doc p');el.focus();const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r)}},source)}
 for(const source of [false,true])await check((source?'source':'rich')+' selection still sends the whole document immediately',async()=>{
  await prepare(source);const requests=await p.evaluate(()=>{mojian.command('polish');return __requests});
  assert.equal(requests.length,1);assert.match(requests[0].messages.at(-1).content,/# 全文标题[\s\S]*最后一段也需要润色/);
 });
 await check('TLS failure marks both header and turn as errors and leaves document intact',async()=>{
  await prepare();await p.evaluate(()=>{mojian.command('polish');mojian.polishResult({id:__requests[0].id,error:'TLS 握手失败，原文没有改动。'})});
  assert.equal(await p.locator('#polish-status').getAttribute('role'),'alert');
  assert.match(await p.locator('#polish-status').getAttribute('class'),/error/);
  assert.equal(await p.locator('#polish-status').innerText(),await p.locator('.turn-error').innerText());
  assert.match(await p.evaluate(()=>mojian.markdown()),/最后一段也需要润色/);
 });
 await check('connection and first-output waiting stages are visible',async()=>{
  await prepare();await p.evaluate(()=>mojian.command('polish'));assert.match(await p.locator('#polish-status').innerText(),/正在连接.*0 秒/);
  await p.evaluate(()=>mojian.polishProgress({id:__requests[0].id,phase:'waiting'}));assert.match(await p.locator('#polish-status').innerText(),/等待模型输出/);
  await p.evaluate(()=>mojian.polishChunk({id:__requests[0].id,chunk:'<<<MARKDOWN>>>\n完整正文'}));assert.match(await p.locator('#polish-status').innerText(),/已收到/);
 });
 if(errors.length)throw new Error(errors.join('\n'));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
