#!/usr/bin/env python3
"""Play a solved tile-pick sequence through the real game UI via browse.

One `browse execute` call: navigate -> get into the board -> click each tile
of the solved sequence through the real DOM.

Usage: play.py <seq.json>
seq.json: JSON array of tile ids, or {"mode":..., "seq":[...], "url":...}
"""
import json
import subprocess
import sys

BROWSE = "/Users/longjianwei/.local/bin/browse"


def execute(code, timeout_ms=300000):
    payload = json.dumps({"code": code, "timeoutMs": timeout_ms})
    p = subprocess.run([BROWSE, "execute", "--json", payload],
                       capture_output=True, text=True, timeout=timeout_ms / 1000 + 60)
    return (p.stdout or "").strip() or (p.stderr or "").strip()


MAIN_JS = r"""
const URL = __URL__;
const SEQ = __SEQ__;
const sleep = ms => new Promise(r => setTimeout(r, ms));

await page.goto(URL, { waitUntil: 'domcontentloaded' });
await sleep(700);

// --- get into the board --------------------------------------------------
const entered = await page.evaluate(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const hasBoard = () => document.querySelectorAll('button.tile').length > 0;
  const modalOpen = () => {
    const m = document.querySelector('#modal');
    return !!(m && m.open);
  };
  const clickAction = (action) => {
    const b = [...document.querySelectorAll('button[data-action="' + action + '"]')]
      .find(x => !x.disabled);
    if (!b) return false;
    b.click();
    return true;
  };

  if (hasBoard()) return { ok: true, how: 'already-in-board' };

  // 1) resume an in-progress round if the lobby offers it
  if (clickAction('resume')) {
    for (let i = 0; i < 40; i++) { if (hasBoard()) return { ok: true, how: 'resume' }; await sleep(100); }
  }

  // 2) otherwise start a new round (may raise a confirm dialog)
  if (clickAction('start')) {
    for (let i = 0; i < 30; i++) {
      if (hasBoard()) return { ok: true, how: 'start' };
      if (modalOpen()) {
        const ok = [...document.querySelectorAll('#dialog-body button')]
          .find(b => b.dataset.action === 'new-confirm');
        if (ok) { ok.click(); }
      }
      await sleep(100);
    }
  }
  return { ok: false, how: 'failed', tiles: document.querySelectorAll('button.tile').length };
});
if (!entered.ok) return { error: 'could not enter board', entered };

// --- play ----------------------------------------------------------------
const played = await page.evaluate(async (seq) => {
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
    game: g && { status: g.status, matched: g.matched, total: g.total, moves: g.moves, tray: g.tray.length },
    dialogOpen: !!(m && m.open),
    dialogText: ((document.querySelector('#dialog-body') || {}).textContent || '').trim().slice(0, 400),
    tilesLeft: document.querySelectorAll('button.tile').length
  };
}, SEQ);

return { entered, log: played.log, game: played.game, dialogOpen: played.dialogOpen,
         dialogText: played.dialogText, tilesLeft: played.tilesLeft };
"""


def main():
    spec = json.load(open(sys.argv[1]))
    url = "http://127.0.0.1:8123/index.html"
    if isinstance(spec, list):
        seq = spec
    else:
        seq = spec["seq"]
        url = spec.get("url", url)

    code = MAIN_JS.replace("__URL__", json.dumps(url)).replace("__SEQ__", json.dumps(seq))
    print(execute(code)[:8000])


if __name__ == "__main__":
    main()
