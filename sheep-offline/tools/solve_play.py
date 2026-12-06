#!/usr/bin/env python3
"""Solve the currently-loaded offline round and play it through the real UI.

Steps (all on one pinned tab so localStorage is shared):
  1. ensure a round is loaded (mode given, or resume)
  2. inject the solver into the page's MAIN world (runs async, may take a while)
  3. poll until the solver reports a sequence
  4. replay the sequence through real DOM clicks

Usage: solve_play.py [daily|practice|campaign|tutorial]
"""
import json
import os
import subprocess
import sys
import time

BROWSE = "/Users/longjianwei/.local/bin/browse"
TAB_FILE = "/tmp/sheep_job_tab"
URL = "http://127.0.0.1:8123/index.html"


def execute(code, timeout_ms=25000, new_tab=False):
    payload = {"code": code, "timeoutMs": timeout_ms}
    if not new_tab and os.path.exists(TAB_FILE):
        try:
            payload["tab"] = int(open(TAB_FILE).read().strip())
        except (ValueError, OSError):
            pass
    p = subprocess.run([BROWSE, "execute", "--json", json.dumps(payload)],
                       capture_output=True, text=True, timeout=timeout_ms / 1000 + 60)
    out = (p.stdout or "").strip() or (p.stderr or "").strip()
    for line in out.splitlines():
        if line.startswith("tab: "):
            with open(TAB_FILE, "w") as f:
                f.write(line[5:].strip())
    return out


def jout(raw):
    """Extract the JSON body from browse execute output."""
    for line in raw.splitlines():
        line = line.strip()
        if line.startswith("{") or line.startswith("["):
            try:
                return json.loads(line)
            except json.JSONDecodeError:
                continue
    return None


def ensure_round(mode):
    """Start (or resume) a round on the pinned tab. Returns the game summary."""
    code = """
const sleep = ms => new Promise(r => setTimeout(r, ms));
await page.goto('__URL__', { waitUntil: 'domcontentloaded' });
await sleep(600);
const res = await page.evaluate(async (mode) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const modalOpen = () => { const m = document.querySelector('#modal'); return !!(m && m.open); };
  const hasBoard = () => document.querySelectorAll('button.tile').length > 0;
  const clickAction = (a, sel) => {
    const b = [...document.querySelectorAll(sel || 'button[data-action="' + a + '"]')].find(x => !x.disabled);
    if (!b) return false; b.click(); return true;
  };
  const d0 = JSON.parse(localStorage.getItem('sheep-offline-v1') || 'null');
  const g0 = d0 && d0.game;

  // If the saved round already is the requested mode and still fresh, resume it.
  if (g0 && g0.status === 'playing' && g0.moves === 0 && (mode === 'any' || g0.mode === mode)) {
    if (clickAction('resume')) {
      for (let i = 0; i < 40; i++) { if (hasBoard()) break; await sleep(100); }
    }
  }
  if (!hasBoard()) {
    // open the mode picker
    if (!clickAction('modes')) {
      // lobby "开始游戏" path
      clickAction('start');
    }
    await sleep(250);
    const pick = [...document.querySelectorAll('#dialog-body button')]
      .find(b => b.dataset.action === 'new-confirm' && b.dataset.mode === mode);
    if (pick) pick.click();
    for (let i = 0; i < 40; i++) {
      if (hasBoard()) break;
      if (modalOpen()) {
        const ok = [...document.querySelectorAll('#dialog-body button')]
          .find(b => b.dataset.action === 'new-confirm');
        if (ok) ok.click();
      }
      await sleep(100);
    }
  }
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;
  return {
    status: g.status, total: g.total, matched: g.matched, moves: g.moves,
    mode: g.mode, mapId: g.mapId, stage: g.stage, boardLen: g.board.length,
    tilesInDom: document.querySelectorAll('button.tile').length,
    props: g.props, rulesVersion: g.rulesVersion
  };
}, __MODE__);
return res;
""".replace("__URL__", json.dumps(URL)).replace("__MODE__", json.dumps(mode))
    return jout(execute(code, timeout_ms=60000))


SOLVER_SRC = open(os.path.join(os.path.dirname(__file__), "solver_expr.js")).read()


def inject_solver():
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
""" % SOLVER_SRC
    code = """
const ok = await page.evaluate((src) => {
  const s = document.createElement('script');
  s.textContent = src;
  document.documentElement.appendChild(s);
  s.remove();
  return true;
}, %s);
return { injected: ok };
""" % json.dumps(wrapped)
    return jout(execute(code))


def poll():
    code = """
const r = await page.evaluate(() => ({
  progress: localStorage.getItem('__job_progress'),
  error: localStorage.getItem('__job_error'),
  result: localStorage.getItem('__job_result')
}));
return r;
"""
    return jout(execute(code))


def play(seq):
    code = """
const SEQ = %s;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const res = await page.evaluate(async (seq) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const log = [];
  for (const id of seq) {
    for (let i = 0; i < 200; i++) {
      if (document.body.dataset.animating !== 'true') break;
      await sleep(50);
    }
    const esc = (window.CSS && CSS.escape) ? CSS.escape(id) : id;
    const el = document.querySelector('.tile[data-id="' + esc + '"]');
    if (!el) { log.push({ id, ok: false, reason: 'missing' }); break; }
    if (el.disabled) { log.push({ id, ok: false, reason: 'disabled' }); break; }
    el.click();
    await sleep(90);
    log.push({ id, ok: true });
  }
  for (let i = 0; i < 400; i++) {
    if (document.body.dataset.animating !== 'true') break;
    await sleep(50);
  }
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;
  const m = document.querySelector('#modal');
  return {
    log,
    game: { status: g.status, matched: g.matched, total: g.total, moves: g.moves, tray: g.tray.length },
    dialogOpen: !!(m && m.open),
    dialogText: ((document.querySelector('#dialog-body') || {}).textContent || '').trim().slice(0, 300)
  };
}, SEQ);
return res;
""" % json.dumps(seq)
    return jout(execute(code, timeout_ms=600000))


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "practice"
    if os.path.exists(TAB_FILE):
        os.remove(TAB_FILE)

    print("round:", json.dumps(ensure_round(mode), ensure_ascii=False))
    print("inject:", json.dumps(inject_solver(), ensure_ascii=False))

    deadline = time.time() + 900
    result = None
    while time.time() < deadline:
        p = poll()
        if not p:
            time.sleep(2)
            continue
        if p.get("progress") == "done":
            result = json.loads(p["result"])
            break
        if p.get("progress") == "error":
            print("solver error:", p.get("error"))
            return 1
        time.sleep(3)

    if result is None:
        print("solver timed out")
        return 1

    print("solver:", json.dumps({k: v for k, v in result.items() if k != "result"}, ensure_ascii=False))
    seq = (result.get("result") or {}).get("seq")
    if not seq:
        print("no solution found")
        return 1
    print("sequence length:", len(seq))

    out = play(seq)
    print("play:", json.dumps(out, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
