const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
 try{
 const page=await browser.newPage();page.setDefaultTimeout(2500);
 await page.goto(process.env.EDITOR_URL||pathToFileURL(path.resolve(__dirname,'../Resources/Editor/index.html')).href);
 async function prepare(host){await page.evaluate(host=>{
  mojian.load({markdown:'只改这里，保留后文。'});document.documentElement.dataset.host=host;
  window.__requests=[];window.webkit={messageHandlers:{mojian:{postMessage(body){if(body.name==='polish')window.__requests.push(body.data);}}}};
  const p=document.querySelector('#doc p');p.focus();const r=document.createRange();r.setStart(p.firstChild,0);r.setEnd(p.firstChild,4);getSelection().removeAllRanges();getSelection().addRange(r);
 },host);}
 const failures=[];
 async function check(name,fn){try{await fn();console.log('ok',name);}catch(e){failures.push(name+': '+e.message);}}
 await check('Windows menu is named AIGC',async()=>{
  assert.equal(await page.locator('#winbar .menu > button').filter({hasText:/^AIGC$/}).count(),1);
 });
 for(const [host,modifier] of [['windows','Control'],['mac','Meta']]){
  await check(host+' A+I opens polish once and sends the full document',async()=>{
   await prepare(host);await page.keyboard.down(modifier);await page.keyboard.press('a');await page.keyboard.press('i');await page.keyboard.up(modifier);
   const requests=await page.evaluate(()=>window.__requests);
   assert.equal(requests.length,1);
   assert.ok(requests[0].messages.at(-1).content.endsWith('只改这里，保留后文。'));
  });
  await check(host+' releasing modifier cancels the shortcut',async()=>{
   await prepare(host);await page.keyboard.press(modifier+'+a');await page.keyboard.press(modifier+'+i');
   assert.equal(await page.evaluate(()=>window.__requests.length),0);
  });
 }
 await check('native menu keyboard routing supports the chord',async()=>{
  await prepare('mac');await page.evaluate(()=>{mojian.command('aigcA');mojian.command('aigcI');});
  const requests=await page.evaluate(()=>window.__requests);
  assert.equal(requests.length,1);assert.ok(requests[0].messages.at(-1).content.endsWith('只改这里，保留后文。'));
 });
 if(failures.length)throw new Error(failures.join('\n'));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
