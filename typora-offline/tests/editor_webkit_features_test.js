(async function(){
 const result={ok:true,cases:[]};function check(name,pass,detail){result.cases.push({name,pass,detail});if(!pass)result.ok=false}
 try{
  mojian.load({markdown:'前文\n\n```java\nclass Main {}\n```\n\n后文'});
  function codeMenu(){document.querySelector('#doc pre.code code').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:150,clientY:150}));}
  codeMenu();
  const language=document.querySelector('[data-code-language]');language.value='rust';language.dispatchEvent(new Event('change'));
  check('change code language',mojian.markdown().includes('```rust'));
  codeMenu();document.querySelector('[data-code-delete]').click();check('delete whole code block',!document.querySelector('#doc pre.code')&&mojian.markdown().includes('后文'));
  mojian.command('undo');check('undo code deletion',!!document.querySelector('#doc pre.code'));
  mojian.load({markdown:'```javascript\n\n```'});
  const editable=document.querySelector('#doc pre.code code');editable.focus();const codeRange=document.createRange();codeRange.selectNodeContents(editable);codeRange.collapse(false);getSelection().removeAllRanges();getSelection().addRange(codeRange);const inserted=document.execCommand('insertText',false,'const x = "str";');await new Promise(r=>setTimeout(r,50));
  check('live code highlighting',!!editable.querySelector('.token.keyword')&&!!editable.querySelector('.token.string'),{inserted,html:editable.innerHTML,active:document.activeElement.tagName});
  editable.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));document.execCommand('insertText',false,'console.log(42);');await new Promise(r=>setTimeout(r,50));
  check('code newline and caret preservation',mojian.markdown()==='```javascript\nconst x = "str";\nconsole.log(42);\n```',{markdown:mojian.markdown()});
  mojian.load({markdown:'原文'});mojian.command('polish');const id=mojian.debugState().polish.job;
  const text=Array.from({length:55},(_,i)=>`第 ${i} 行，逐字显示 😀。`).join('\n');
  mojian.polishChunk({id,chunk:'<<<MARKDOWN>>>\n'+text});
  check('progressive output',document.querySelector('.turn-live-text').textContent.length<text.length);
  for(let i=0;i<200&&!document.querySelector('.turn-live-text').textContent.includes('第 40 行');i++)await new Promise(r=>setTimeout(r,20));
  const caret=document.querySelector('.ink-caret').getBoundingClientRect(),view=document.querySelector('#polish-thread').getBoundingClientRect();
  check('follow final printed character',caret.top>=view.top&&caret.bottom<=view.bottom,{caretTop:caret.top,caretBottom:caret.bottom,viewTop:view.top,viewBottom:view.bottom});
  mojian.polishResult({id,text:'<<<MARKDOWN>>>\n'+text+'\n<<<NOTES>>>\n- 已完成'});
  for(let i=0;i<200&&!mojian.debugState().polish.done;i++)await new Promise(r=>setTimeout(r,20));
  check('finish without losing text',mojian.debugState().polish.done&&document.querySelector('.turn-preview').textContent.includes('第 54 行'));
 }catch(e){result.ok=false;result.error=String(e.stack||e)}window.__viewportTestResult=result;
})();void 0;
