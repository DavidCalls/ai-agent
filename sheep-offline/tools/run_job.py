#!/usr/bin/env python3
"""Run a long JS job inside the game page (MAIN world) with a poll-based handoff.

  inject <expr-file.js>   -- inject the script; it writes window.__RESULT
  poll                   -- read window.__RESULT (and window.__PROGRESS)

The expression file must be an IIFE returning a value, e.g. (() => {...})().
Because the job may run long, we inject it with a script tag (main world) and
poll for the result in separate browse calls, so no single call blocks >30s.

Usage: run_job.py inject <file> | run_job.py poll | run_job.py status
"""
import json
import os
import subprocess
import sys

BROWSE = "/Users/longjianwei/.local/bin/browse"

NAV = """
await page.goto('http://127.0.0.1:8123/index.html', { waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 600));
"""

ENTER = """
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
"""


TAB_FILE = "/tmp/sheep_job_tab"


def execute(code, timeout_ms=25000):
    args = ["execute", "--json", json.dumps({"code": code, "timeoutMs": timeout_ms})]
    if os.path.exists(TAB_FILE):
        try:
            tab = open(TAB_FILE).read().strip()
            if tab:
                args[-1] = json.dumps({"code": code, "timeoutMs": timeout_ms, "tab": int(tab)})
        except (ValueError, OSError):
            pass
    p = subprocess.run([BROWSE, "execute", "--json", args[-1]],
                       capture_output=True, text=True, timeout=timeout_ms / 1000 + 60)
    out = (p.stdout or "").strip() or (p.stderr or "").strip()
    # remember the tab id for later calls
    for line in out.splitlines():
        if line.startswith("tab: "):
            with open(TAB_FILE, "w") as f:
                f.write(line[5:].strip())
    return out


def inject(path):
    src = open(path).read().strip()
    # The script tag runs in the page's MAIN world; page.evaluate runs in an
    # isolated world. localStorage is shared between them, so use it as the
    # handoff channel.
    wrapped = """
try {
  localStorage.setItem('__job_progress', 'running');
  localStorage.removeItem('__job_result');
  localStorage.removeItem('__job_error');
  Promise.resolve((%s)).then(v => {
    localStorage.setItem('__job_result', JSON.stringify(v));
    localStorage.setItem('__job_progress', 'done');
  }, e => {
    localStorage.setItem('__job_error', String(e && e.stack || e));
    localStorage.setItem('__job_progress', 'error');
  });
} catch (e) {
  localStorage.setItem('__job_error', String(e && e.stack || e));
  localStorage.setItem('__job_progress', 'error');
}
""" % src
    code = NAV + ENTER + """
const ok = await page.evaluate((src) => {
  const s = document.createElement('script');
  s.textContent = src;
  document.documentElement.appendChild(s);
  s.remove();
  return true;
}, %s);
return { injected: ok };
""" % json.dumps(wrapped)
    print(execute(code))


def poll():
    # NOTE: no page.goto here -- navigating would destroy the running job.
    code = """
const r = await page.evaluate(() => ({
  progress: localStorage.getItem('__job_progress'),
  error: localStorage.getItem('__job_error'),
  result: localStorage.getItem('__job_result')
}));
return r;
"""
    print(execute(code))


def status():
    code = """
const r = await page.evaluate(() => {
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1') || 'null');
  const g = d && d.game;
  return {
    progress: localStorage.getItem('__job_progress'),
    error: localStorage.getItem('__job_error'),
    hasResult: !!localStorage.getItem('__job_result'),
    resultLen: (localStorage.getItem('__job_result') || '').length,
    game: g && { status: g.status, matched: g.matched, total: g.total, moves: g.moves, mapId: g.mapId, tray: g.tray.length }
  };
});
return r;
"""
    print(execute(code))


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "inject":
        inject(sys.argv[2])
    elif cmd == "poll":
        poll()
    else:
        status()
