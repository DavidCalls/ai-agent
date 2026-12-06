const assert=require('node:assert/strict'),path=require('node:path');const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});try{
 const p=await b.newPage({viewport:{width:1100,height:780}});p.setDefaultTimeout(2500);
 await p.goto(process.env.EDITOR_URL||pathToFileURL(path.resolve(__dirname,'../Resources/Editor/index.html')).href);
 const errors=[];async function check(name,fn){try{await fn();console.log('ok',name)}catch(e){errors.push(name+': '+e.message)}}
 await check('code language can be chosen and a whole code block can be deleted and undone',async()=>{
  await p.evaluate(()=>mojian.load({markdown:'前文\n\n```java\npublic class Main {}\n```\n\n后文'}));
  assert.equal(await p.locator('[data-code-language]').count(),1);
  await p.locator('#doc pre.code code').click({button:'right'});await p.locator('[data-code-language]').fill('rust');await p.locator('[data-code-language]').press('Enter');
  assert.match(await p.evaluate(()=>mojian.markdown()),/```rust\npublic class Main/);
  await p.locator('#doc pre.code code').click({button:'right'});await p.locator('[data-code-delete]').click();assert.equal(await p.locator('#doc pre.code').count(),0);
  assert.match(await p.evaluate(()=>mojian.markdown()),/前文\n\n后文/);
  await p.evaluate(()=>mojian.command('undo'));assert.equal(await p.locator('#doc pre.code').count(),1);
 });
 await check('Backspace removes an empty code block frame',async()=>{
  await p.evaluate(()=>mojian.load({markdown:'前文\n\n```\n\n```\n\n后文'}));
  await p.locator('#doc pre.code code').click();await p.keyboard.press('Backspace');
  assert.equal(await p.locator('#doc pre.code').count(),0);
 });
 await check('arbitrary code languages round-trip without executing the code',async()=>{
  await p.evaluate(()=>mojian.load({markdown:'```python\nprint("hello")\n```'}));
  assert.equal(await p.locator('[data-code-language]').count(),1);
  await p.locator('#doc pre.code code').click({button:'right'});await p.locator('[data-code-language]').fill('custom-lang');await p.locator('[data-code-language]').press('Enter');
  assert.match(await p.evaluate(()=>mojian.markdown()),/```custom-lang/);
 });
 await check('large streaming chunks print progressively and the viewport follows the final character',async()=>{
  const text=Array.from({length:55},(_,i)=>`第 ${i} 行，逐字显示 😀。`).join('\n');
  await p.evaluate(()=>{mojian.load({markdown:'原文'});window.__id=0;window.webkit={messageHandlers:{mojian:{postMessage(body){if(body.name==='polish')window.__id=body.data.id}}}};mojian.command('polish')});
  await p.evaluate(text=>mojian.polishChunk({id:__id,chunk:'<<<MARKDOWN>>>\n'+text}),text);
  assert.equal(await p.locator('.turn-live-text').count(),1);
  const immediate=(await p.locator('.turn-live-text').innerText()).length;assert.ok(immediate<text.length);
  await p.waitForFunction(()=>document.querySelector('.turn-live-text')?.textContent.includes('第 40 行'),null,{timeout:10000});
  const view=await p.evaluate(()=>{const c=document.querySelector('.ink-caret').getBoundingClientRect(),t=document.querySelector('#polish-thread').getBoundingClientRect();return {top:c.top,bottom:c.bottom,viewTop:t.top,viewBottom:t.bottom}});
  assert.ok(view.top>=view.viewTop&&view.bottom<=view.viewBottom,JSON.stringify(view));
  await p.evaluate(text=>mojian.polishResult({id:__id,text:'<<<MARKDOWN>>>\n'+text+'\n<<<NOTES>>>\n- 已完成'}),text);
  await p.waitForFunction(()=>mojian.debugState().polish.done,{},{timeout:10000});
  assert.match(await p.locator('.turn-preview').innerText(),/第 54 行/);
 });
 if(errors.length)throw new Error(errors.join('\n'));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
