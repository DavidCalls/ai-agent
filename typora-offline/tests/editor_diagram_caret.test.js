const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
 try{
 const page=await browser.newPage({viewport:{width:1100,height:780}});
 await page.goto(process.env.EDITOR_URL||pathToFileURL(path.resolve(__dirname,'../Resources/Editor/index.html')).href);
 const markdown=['## 3. RAG：开卷考试，答案更靠谱','', '上一节正文。','', '```mermaid','graph TD', ...Array.from({length:16},(_,i)=>`N${i}[步骤 ${i}] --> N${i+1}[步骤 ${i+1}]`),'```','','## 4. 函数调用：让模型学会“动手”','','第四节正文。','','接下来的正文。','',...Array.from({length:12},(_,i)=>`后续段落 ${i}。\n`)].join('\n');
 const failures=[];
 for(const key of ['Enter','Backspace']){
  try{
   await page.evaluate(markdown=>mojian.load({markdown}),markdown);
   await page.waitForFunction(()=>document.querySelector('#doc .mermaid svg')&&!document.querySelector('#doc .mermaid').mojianRendering);
   await page.evaluate(key=>{
    const el=key==='Enter'?document.querySelectorAll('#doc h2')[1]:[...document.querySelectorAll('#doc p')].find(p=>p.textContent==='第四节正文。');
    el.focus();const r=document.createRange();r.selectNodeContents(el);r.collapse(key==='Backspace');getSelection().removeAllRanges();getSelection().addRange(r);
    el.scrollIntoView({block:'center'});
    window.__diagramBefore=document.querySelector('#doc .mermaid');
    window.__svgBefore=document.querySelector('#doc .mermaid svg');
    window.__beforeTop=el.getBoundingClientRect().top;
    window.__beforeTarget=document.querySelectorAll('#doc h2')[1].getBoundingClientRect().top;
   },key);
   await page.keyboard.press(key);
   await page.waitForFunction(()=>!document.querySelector('#doc .mermaid:not([data-processed])'));
   const result=await page.evaluate(()=>({
    sameDiagram:window.__diagramBefore===document.querySelector('#doc .mermaid'),
    sameSVG:window.__svgBefore===document.querySelector('#doc .mermaid svg'),
    headingShift:document.querySelectorAll('#doc h2')[1].getBoundingClientRect().top-window.__beforeTarget,
    activeTag:document.activeElement.tagName,
    activeTop:document.activeElement.getBoundingClientRect().top,
    anchorInActive:document.activeElement.contains(getSelection().anchorNode),
    previousText:document.activeElement.closest('.block').previousElementSibling?.textContent
   }));
   assert.equal(result.sameDiagram,true,`${key}: unchanged diagram was destroyed`);
   assert.equal(result.sameSVG,true,`${key}: unchanged SVG was regenerated`);
   assert.ok(Math.abs(result.headingShift)<100,JSON.stringify(result));
   assert.ok(result.activeTop>=0&&result.activeTop<740,JSON.stringify(result));
   assert.equal(result.anchorInActive,true);
   if(key==='Enter'){
    assert.equal(result.activeTag,'P');assert.match(result.previousText,/4\. 函数调用/);
    await page.keyboard.type('这里继续');
    assert.ok((await page.evaluate(()=>mojian.markdown())).includes('## 4. 函数调用：让模型学会“动手”\n\n这里继续\n\n第四节正文。'));
   }else{
    assert.equal(result.activeTag,'H2');await page.keyboard.type('X');
    assert.ok((await page.evaluate(()=>mojian.markdown())).includes('“动手”X第四节正文。'));
   }
   console.log('ok',key,'after a tall Mermaid diagram preserves focus, viewport and SVG');
  }catch(e){failures.push(key+': '+e.message);}
 }
 if(failures.length)throw new Error(failures.join('\n'));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
