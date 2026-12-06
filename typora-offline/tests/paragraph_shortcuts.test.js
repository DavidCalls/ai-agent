const assert=require('node:assert/strict'),path=require('node:path');const {pathToFileURL}=require('node:url');const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});try{const p=await b.newPage();await p.goto(process.env.EDITOR_URL||pathToFileURL(path.resolve(__dirname,'../Resources/Editor/index.html')).href);
 const definitions=await p.evaluate(()=>window.MojianShortcuts||[]);assert.equal(definitions.length,26,'all paragraph functions need shortcuts');assert.equal(new Set(definitions.map(x=>[x.code,x.alt,x.shift].join())).size,26);
 const expected={headingUp:/^###### /,headingDown:/^#### /,paragraph:/^目标文字$/,quote:/^> /,ol:/^1\. /,ul:/^- /,task:/^- \[ \] /,toggleTask:/^- \[x\] /,indent:/^  目标/,outdent:/^目标/,table:/\| 列 1 \|/,codeFence:/```/,mathBlock:/\$\$/,footnote:/\[\^1\]/,linkRef:/\[ref\]:/,yaml:/^---\ntitle:/,hr:/^---$/,toc:/^\[TOC\]$/};
 for(const [host,modifier] of [['windows','Control'],['mac','Meta']]){
  for(const shortcut of definitions){
   const fixture=shortcut.command==='paragraph'?'# 目标文字':shortcut.command==='headingDown'?'### 目标文字':shortcut.command==='toggleTask'?'- [ ] 目标文字':shortcut.command==='outdent'?'  目标文字':'目标文字';
   await p.evaluate(({host,fixture})=>{document.documentElement.dataset.host=host;mojian.load({markdown:fixture});const field=document.querySelector('#doc [contenteditable="true"]');field.focus();const r=document.createRange();r.selectNodeContents(field);r.collapse(false);getSelection().removeAllRanges();getSelection().addRange(r);},{host,fixture});
   const combo=[modifier,shortcut.alt?'Alt':null,shortcut.shift?'Shift':null,shortcut.code].filter(Boolean).join('+');await p.keyboard.press(combo);
   if(shortcut.command.startsWith('insert')){assert.equal(await p.locator('#doc .block').count(),2,combo);const index=await p.evaluate(()=>document.activeElement.closest('.block').dataset.index);assert.equal(index,shortcut.command==='insertBefore'?'0':'1');}
   else {const text=await p.evaluate(()=>mojian.markdown());assert.match(text,/^h[1-6]$/.test(shortcut.command)?new RegExp('^'+'#'.repeat(Number(shortcut.command[1]))+' '):expected[shortcut.command],host+' '+shortcut.command+' '+text);}
  }
  console.log('ok',host,'all 26 paragraph shortcuts execute their functions');
 }
 assert.equal(await p.locator('#paragraph-menu [data-command]').count(),26);
 assert.equal(await p.locator('#paragraph-menu kbd').count(),26);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
