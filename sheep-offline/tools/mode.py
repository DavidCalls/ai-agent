#!/usr/bin/env python3
"""Start a specific offline mode and report the resulting board.

Usage: mode.py <daily|practice|campaign|tutorial> [tab]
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


CODE = r"""
const MODE = __MODE__;
const sleep = ms => new Promise(r => setTimeout(r, ms));
await page.goto('http://127.0.0.1:8123/index.html', { waitUntil: 'domcontentloaded' });
await sleep(700);

const res = await page.evaluate(async (mode) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const modalOpen = () => { const m = document.querySelector('#modal'); return !!(m && m.open); };
  const hasBoard = () => document.querySelectorAll('button.tile').length > 0;
  const clickIn = (sel, action) => {
    const b = [...document.querySelectorAll(sel)].find(x => x.dataset.action === action && !x.disabled);
    if (!b) return false; b.click(); return true;
  };

  // Open the mode picker, then pick the requested mode.
  if (!hasBoard()) {
    clickIn('#dialog-body button', 'modes') || clickIn('button', 'modes');
    await sleep(200);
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
    mapId: g.mapId, stage: g.stage, boardLen: g.board.length, tray: g.tray.length,
    tilesInDom: document.querySelectorAll('button.tile').length,
    props: g.props, rulesVersion: g.rulesVersion,
    typeCounts: g.board.reduce((a, t) => (a[t.type] = (a[t.type] || 0) + 1, a), {}),
    layers: [...new Set(g.board.map(t => t.z))].sort((a, b) => a - b)
  };
}, MODE);
return res;
"""

if __name__ == "__main__":
    mode = sys.argv[1]
    print(execute(CODE.replace("__MODE__", json.dumps(mode)))[:4000])
