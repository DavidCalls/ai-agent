const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
 const browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_PATH});
 try {
  const page = await browser.newPage();
  await page.goto(process.env.EDITOR_URL || pathToFileURL(path.resolve(__dirname,'../Resources/Editor/index.html')).href);
  page.setDefaultTimeout(2000);
  const failures=[];
  async function check(name, test) { try { await test(); console.log('ok',name); } catch(e) { failures.push(name+': '+e.message); } }
  async function caret(markdown, selector, index, offset) {
   await page.evaluate(({markdown,selector,index,offset})=>{
    mojian.load({markdown}); const el=document.querySelectorAll(selector)[index]; el.focus();
    const r=document.createRange(); r.setStart(el.firstChild,offset);r.collapse(true);
    getSelection().removeAllRanges();getSelection().addRange(r);
   },{markdown,selector,index,offset});
  }
  await check('Backspace keeps the caret at the paragraph join',async()=>{
   await caret('甲\n\n乙','#doc p',1,0); await page.keyboard.press('Backspace');await page.keyboard.type('X');
   assert.equal(await page.evaluate(()=>mojian.markdown()),'甲X乙');
  });
  await check('Delete merges the next paragraph without moving the caret',async()=>{
   await caret('甲\n\n乙','#doc p',0,1);await page.keyboard.press('Delete');await page.keyboard.type('X');
   assert.equal(await page.evaluate(()=>mojian.markdown()),'甲X乙');
  });
  await check('Enter then Backspace preserves the split position after emoji',async()=>{
   await caret('甲😀乙','#doc p',0,3);await page.keyboard.press('Enter');await page.keyboard.press('Backspace');await page.keyboard.type('X');
   assert.equal(await page.evaluate(()=>mojian.markdown()),'甲😀X乙');
  });
  await check('Backspace in a list joins adjacent items without touching the heading',async()=>{
   await caret('# 标题\n\n- 甲\n- 乙\n- 丙','#doc li',1,0);await page.keyboard.press('Backspace');await page.keyboard.type('X');
   assert.equal(await page.evaluate(()=>mojian.markdown()),'# 标题\n\n- 甲X乙\n- 丙');
  });
  await check('Enter in a middle paragraph stays in the new paragraph',async()=>{
   await caret('前文\n\n甲乙丙丁\n\n后文','#doc p',1,2);await page.keyboard.press('Enter');await page.keyboard.type('X');
   assert.equal(await page.evaluate(()=>mojian.markdown()),'前文\n\n甲乙\n\nX丙丁\n\n后文');
  });
  await check('opening model settings shows saved configuration and model name',async()=>{
   await page.evaluate(()=>{
    window.webkit={messageHandlers:{mojian:{postMessage(body){if(body.name==='aiConfig') mojian.setAI({base:'https://example.test/chat/completions',model:'saved-model',hasKey:true});}}}};
    mojian.command('aiSettings');
   });
   assert.equal(await page.locator('#ai-model').inputValue(),'saved-model');
   assert.match(await page.locator('#polish-model').innerText(),/saved-model/);
   await page.locator('#ai-model').fill('draft-model');
   assert.match(await page.locator('#polish-model').innerText(),/saved-model/);
  });
  await check('connection test shows the model that was tested even if the form changes',async()=>{
   await page.evaluate(()=>{window.__testRequest=null;window.webkit.messageHandlers.mojian.postMessage=body=>{if(body.name==='testAI')window.__testRequest=body.data;};});
   await page.locator('#polish-config').evaluate(el=>el.hidden=false);
   await page.locator('#ai-test').click();
   assert.equal(await page.evaluate(()=>window.__testRequest.model),'draft-model');
   await page.locator('#ai-model').fill('another-model');
   await page.evaluate(()=>mojian.aiTestResult({ok:true,model:'draft-model',message:'连接正常。模型回答：你好'}));
   assert.match(await page.locator('#ai-test-result').innerText(),/draft-model/);
   assert.doesNotMatch(await page.locator('#ai-test-result').innerText(),/another-model/);
  });
  if(failures.length)throw new Error(failures.join('\n'));
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
