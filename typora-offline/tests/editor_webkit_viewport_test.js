(async function () {
 const result={ok:true,cases:[]};
 try {
  const markdown=['## 3. RAG','','前文。','','```mermaid','graph TD',...Array.from({length:16},(_,i)=>`N${i}[步骤 ${i}] --> N${i+1}[步骤 ${i+1}]`),'```','','## 4. 函数调用','','第四节正文。','',...Array.from({length:12},(_,i)=>`后续正文 ${i}。\n`)].join('\n');
  for(const key of ['Enter','Backspace']){
   mojian.load({markdown});
   for(let i=0;i<200&&(!document.querySelector('#doc .mermaid svg')||document.querySelector('#doc .mermaid').mojianRendering);i++)await new Promise(r=>setTimeout(r,25));
   const graph=document.querySelector('#doc .mermaid svg');
   if(!graph)throw new Error('Mermaid did not render');
   const el=key==='Enter'?document.querySelectorAll('#doc h2')[1]:[...document.querySelectorAll('#doc p')].find(p=>p.textContent==='第四节正文。');
   el.focus();const range=document.createRange();range.selectNodeContents(el);range.collapse(key==='Backspace');getSelection().removeAllRanges();getSelection().addRange(range);
   el.scrollIntoView({block:'center'});
   const before=document.querySelectorAll('#doc h2')[1].getBoundingClientRect().top;
   el.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
   await new Promise(r=>setTimeout(r,100));
   const active=document.activeElement;
   const shift=document.querySelectorAll('#doc h2')[1].getBoundingClientRect().top-before;
   const pass=graph===document.querySelector('#doc .mermaid svg')&&Math.abs(shift)<100&&active.getBoundingClientRect().top>=0&&active.getBoundingClientRect().top<740&&active.contains(getSelection().anchorNode)&&active.tagName===(key==='Enter'?'P':'H2');
   result.cases.push({key,pass,headingShift:shift,activeTag:active.tagName,activeTop:active.getBoundingClientRect().top});
   if(!pass)result.ok=false;
  }
 }catch(e){result.ok=false;result.error=String(e.stack||e);}
 window.__viewportTestResult=result;
})();
void 0;
