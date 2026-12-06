(() => {
  const E = window.SheepEngine;
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;
  if (!g) return { error: 'no game in localStorage' };

  // Board facts for the solver.
  const info = {
    status: g.status, total: g.total, matched: g.matched, moves: g.moves,
    mapId: g.mapId, stage: g.stage, boardLen: g.board.length, trayLen: g.tray.length,
    rulesVersion: g.rulesVersion, props: g.props
  };

  // --- search ---------------------------------------------------------------
  // Rule: tray must stay < 7 (fail at >=7). We target maxTray = 6.
  // Strategy: DFS with memo on (board+buffer+tray) and candidate ordering that
  // prefers completing triples. Big maps need a smarter search, so we also try a
  // "layer sweep" heuristic: clear the topmost layers first.
  const seen = new Map(); // key -> depth tried
  let nodes = 0;

  const key = s => s.board.map(t => t.id).join(',') + '|' + s.tray.map(t => t.type).join(',') + '|' + s.buffer.map(t => t.id).join(',');

  function orderCandidates(s) {
    const tc = {};
    s.tray.forEach(t => tc[t.type] = (tc[t.type] || 0) + 1);
    const all = [...s.board, ...s.buffer];
    return all
      .filter(t => E.available(s, t.id))
      .map(t => {
        const c = tc[t.type] || 0;
        // completing a triple is best; a type already in tray next; then highest layer
        const score = (c === 2 ? 1000 : c === 1 ? 500 : 0) + (s.buffer.some(b => b.id === t.id) ? 200 : 0) + t.z;
        return { t, score };
      })
      .sort((a, b) => b.score - a.score);
  }

  function dfs(s, path, maxTray) {
    if (nodes++ > 2000000) return null;
    if (s.status === 'won') return path;
    if (s.status !== 'playing') return null;
    if (s.tray.length >= maxTray) return null;
    const k = key(s);
    if (seen.has(k)) return null;
    seen.set(k, true);
    for (const { t } of orderCandidates(s)) {
      const next = E.pick(s, t.id);
      if (next === s) continue;
      path.push(t.id);
      const res = dfs(next, path, maxTray);
      if (res) return res;
      path.pop();
    }
    return null;
  }

  const t0 = performance.now();
  let result = null;
  for (const mt of [6, 5, 4]) {
    nodes = 0; seen.clear();
    const r = dfs(g, [], mt);
    if (r) { result = { maxTray: mt, seq: r, len: r.length, nodes }; break; }
  }
  const t1 = performance.now();

  return {
    info,
    found: !!result,
    result,
    ms: Math.round(t1 - t0),
    nodes
  };
})()
