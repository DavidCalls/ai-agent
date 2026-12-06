/* Offline solver: plans a winning pick sequence using SheepEngine rules.
   Loaded into the page by the agent; not part of the shipped game. */
(function(root){
  'use strict';
  const E = root.SheepEngine;

  // Greedy + DFS search over pick orders. Returns array of tile ids, or null.
  function solve(state, opts = {}) {
    const maxTray = opts.maxTray ?? 6;          // keep tray below 7 (fail at >=7)
    const limit = opts.limit ?? 400000;

    // Snapshot only what we need; engine pick() returns a fresh state each time.
    const key = s => s.board.map(t=>t.id).sort().join(',') + '|' + s.tray.map(t=>t.type).join(',') + '|' + s.buffer.map(t=>t.id).sort().join(',');

    let nodes = 0;
    const seen = new Set();

    function dfs(s, path, depth) {
      if (nodes++ > limit) return null;
      if (s.status === 'won') return path;
      if (s.status !== 'playing') return null;
      if (s.tray.length >= maxTray) return null;

      const k = key(s);
      if (seen.has(k)) return null;
      seen.add(k);

      // Candidate tiles: available ones, preferring ones that match tray types.
      const trayCounts = {};
      s.tray.forEach(t => trayCounts[t.type] = (trayCounts[t.type]||0)+1);
      const all = [...s.board, ...s.buffer];
      const cands = all.filter(t => E.available(s, t.id)).map(t => {
        const c = trayCounts[t.type] || 0;
        // prefer completing a triple
        const score = (c === 2 ? 100 : c === 1 ? 50 : 0) + (s.buffer.some(b=>b.id===t.id) ? 10 : 0);
        return { t, score };
      }).sort((a,b)=> b.score - a.score);

      for (const { t } of cands) {
        const next = E.pick(s, t.id);
        if (next === s) continue;
        path.push(t.id);
        const res = dfs(next, path, depth+1);
        if (res) return res;
        path.pop();
      }
      return null;
    }

    // First try plain greedy DFS (no visited-set pruning) to keep it simple & fast.
    nodes = 0; seen.clear();
    function dfsFresh(s, path) {
      if (nodes++ > limit) return null;
      if (s.status === 'won') return path;
      if (s.status !== 'playing') return null;
      if (s.tray.length >= maxTray) return null;
      const trayCounts = {};
      s.tray.forEach(t => trayCounts[t.type] = (trayCounts[t.type]||0)+1);
      const all = [...s.board, ...s.buffer];
      const cands = all.filter(t => E.available(s, t.id)).map(t => ({
        t, score: (trayCounts[t.type]===2?100:trayCounts[t.type]===1?50:0)
      })).sort((a,b)=> b.score - a.score);
      for (const { t } of cands) {
        const next = E.pick(s, t.id);
        if (next === s) continue;
        path.push(t.id);
        const res = dfsFresh(next, path);
        if (res) return res;
        path.pop();
      }
      return null;
    }
    const res = dfsFresh(state, []);
    return { sequence: res, nodes };
  }

  root.SheepSolver = { solve };
})(globalThis);
