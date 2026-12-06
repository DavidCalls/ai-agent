#!/usr/bin/env python3
"""Run a JS expression file inside the game page (MAIN world) and print the result.

The expression file must be an IIFE like:  (() => { ... })()
It is injected as a <script> tag so it executes in the page's own world where
SheepEngine etc. live, and the returned value is read back from window.__RESULT.

Usage: run_expr.py <expr-file.js>
"""
import json
import subprocess
import sys

BROWSE = "/Users/longjianwei/.local/bin/browse"

CODE = """
const sleep = ms => new Promise(r => setTimeout(r, ms));
await page.goto('http://127.0.0.1:8123/index.html', { waitUntil: 'domcontentloaded' });
await sleep(700);

const entered = await page.evaluate(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const hasBoard = () => document.querySelectorAll('button.tile').length > 0;
  const modalOpen = () => { const m = document.querySelector('#modal'); return !!(m && m.open); };
  const clickAction = (a) => {
    const b = [...document.querySelectorAll('button[data-action="' + a + '"]')].find(x => !x.disabled);
    if (!b) return false; b.click(); return true;
  };
  if (hasBoard()) return { ok: true, how: 'board' };
  if (clickAction('resume')) { for (let i=0;i<40;i++){ if (hasBoard()) return {ok:true,how:'resume'}; await sleep(100);} }
  if (clickAction('start')) {
    for (let i=0;i<30;i++){
      if (hasBoard()) return {ok:true,how:'start'};
      if (modalOpen()) { const ok=[...document.querySelectorAll('#dialog-body button')].find(b=>b.dataset.action==='new-confirm'); if (ok) ok.click(); }
      await sleep(100);
    }
  }
  return { ok:false, how:'failed' };
});
if (!entered.ok) return { error: 'no board', entered };

// Run the expression in the page's MAIN world via a script tag.
const out = await page.evaluate(async (src) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  delete window.__RESULT;
  const s = document.createElement('script');
  s.textContent = src;
  document.documentElement.appendChild(s);
  s.remove();
  for (let i = 0; i < 600; i++) {
    if (window.__RESULT !== undefined) break;
    await sleep(100);
  }
  return { value: window.__RESULT, done: window.__RESULT !== undefined };
}, __SRC__);
return { entered, out };
"""


def main():
    src = open(sys.argv[1]).read().strip()
    # wrap the IIFE so its return value lands on window.__RESULT
    wrapped = "window.__RESULT = (" + src + ");"
    code = CODE.replace("__SRC__", json.dumps(wrapped))
    payload = json.dumps({"code": code, "timeoutMs": 900000})
    p = subprocess.run([BROWSE, "execute", "--json", payload],
                       capture_output=True, text=True, timeout=960)
    print((p.stdout or p.stderr)[:20000])


if __name__ == "__main__":
    main()
