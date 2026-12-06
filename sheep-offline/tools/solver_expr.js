(() => {
  const E = window.SheepEngine;
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;
  if (!g) return { error: 'no game in localStorage' };

  const T0 = performance.now();

  // ==========================================================================
  // Model
  // ==========================================================================
  const tiles = g.board.map(t => ({ id: t.id, type: t.type, x: t.x, y: t.y, z: t.z }));
  const N = tiles.length;

  // covering[t.id] = ids of tiles above t that overlap it
  const covering = new Map();
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      if (i === j) continue;
      const a = tiles[i], b = tiles[j];
      if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) {
        if (!covering.has(a.id)) covering.set(a.id, []);
        covering.get(a.id).push(b.id);
      }
    }
  }

  // ==========================================================================
  // State
  // ==========================================================================
  // gone: Set of tile ids taken from the board
  // tray: array of types
  function fresh() { return { gone: new Set(), tray: [], matched: 0 }; }

  function isFree(st, t) {
    if (st.gone.has(t.id)) return false;
    const cov = covering.get(t.id);
    if (!cov) return true;
    for (const c of cov) if (!st.gone.has(c)) return false;
    return true;
  }

  function applyPick(st, t) {
    const ns = { gone: new Set(st.gone), tray: st.tray.slice(), matched: st.matched };
    ns.gone.add(t.id);
    let at = -1;
    for (let j = 0; j < ns.tray.length; j++) if (ns.tray[j] === t.type) at = j;
    ns.tray.splice(at < 0 ? ns.tray.length : at + 1, 0, t.type);
    let seen = 0;
    ns.tray = ns.tray.filter(x => { if (x === t.type && seen < 3) { seen++; return false; } return true; });
    if (seen === 3) ns.matched += 3;
    return ns;
  }

  // ==========================================================================
  // Search
  //
  // The board is a stack of layers. A tile is free when nothing above it
  // overlaps. Because we remove 3 of a type at a time, the useful plan is:
  //   pick a type, take 3 of its free tiles.
  //
  // A plain DFS over full states is too slow for 237 tiles, so we use:
  //   - deterministic candidate ordering (complete triples first)
  //   - memoized dead states
  //   - a "type-directed" heuristic: only branch over which TYPE to pursue
  //     when the tray is empty, otherwise commit to the greedy choice.
  // ==========================================================================
  const MAX_TRAY = 6; // stay under 7
  let nodes = 0;
  const NODE_LIMIT = 3000000;
  const dead = new Set();

  function stateKey(st) {
    // The gone set defines the board; the tray matters too.
    return st.gone.size + '|' + st.tray.join(',');
  }

  function remaining(st) {
    const r = new Array(16).fill(0);
    for (const t of tiles) if (!st.gone.has(t.id)) r[t.type]++;
    return r;
  }

  function trayCounts(st) {
    const c = new Array(16).fill(0);
    for (const ty of st.tray) c[ty]++;
    return c;
  }

  function candidates(st) {
    const tc = trayCounts(st);
    const rem = remaining(st);
    const out = [];
    for (const t of tiles) {
      if (!isFree(st, t)) continue;
      let s = 0;
      if (tc[t.type] === 2) s += 10000000;
      else if (tc[t.type] === 1) s += 3000000;
      else if (rem[t.type] === 2) s += 2500000;
      else if (rem[t.type] === 3) s += 2000000;
      else if (rem[t.type] === 4) s += 1500000;
      else if (rem[t.type] === 5) s += 1000000;
      s += t.z * 1000;
      out.push({ t, s });
    }
    out.sort((a, b) => b.s - a.s);
    return out;
  }

  function dfs(st, path) {
    if (nodes++ > NODE_LIMIT) return null;
    if (st.matched >= g.total) return path;
    if (st.tray.length >= MAX_TRAY) return null;

    const k = stateKey(st);
    if (dead.has(k)) return null;

    const cands = candidates(st);
    // Limit branching: only the top few candidates are worth exploring.
    const LIMIT = st.tray.length === 0 ? 24 : 8;
    let explored = 0;
    for (const { t } of cands) {
      if (explored++ >= LIMIT) break;
      const ns = applyPick(st, t);
      // if the pick would overflow the tray without completing a triple, skip
      if (ns.tray.length >= MAX_TRAY && ns.tray.filter(x => x === t.type).length < 3) continue;
      path.push(t.id);
      const r = dfs(ns, path);
      if (r) return r;
      path.pop();
    }
    dead.add(k);
    return null;
  }

  const res = dfs(fresh(), []);

  return {
    mapId: g.mapId, total: g.total, tiles: N,
    found: !!res,
    seq: res,
    len: res ? res.length : 0,
    nodes,
    deadStates: dead.size,
    ms: Math.round(performance.now() - T0)
  };
})()
