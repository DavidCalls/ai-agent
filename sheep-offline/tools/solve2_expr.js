(() => {
  const E = window.SheepEngine;
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;

  const T0 = performance.now();

  // ==========================================================================
  // Board model
  // ==========================================================================
  const board = g.board.map(t => ({ id: t.id, type: t.type, x: t.x, y: t.y, z: t.z }));
  const N = board.length;

  // covering[t] = list of tiles that sit on top of t (higher z, overlapping cell)
  const covering = new Map();
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      if (i === j) continue;
      const a = board[i], b = board[j];
      if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) {
        if (!covering.has(a.id)) covering.set(a.id, []);
        covering.get(a.id).push(b.id);
      }
    }
  }
  // below[t] = tiles directly under t (so removing t can unlock them)
  const below = new Map();
  for (const [tid, list] of covering) {
    for (const c of list) {
      if (!below.has(c)) below.set(c, []);
      below.get(c).push(tid);
    }
  }

  // ==========================================================================
  // State: which tiles are gone, tray contents.
  // ==========================================================================
  function initial() {
    return { gone: new Set(), tray: [], matched: 0 };
  }

  function isFree(st, i) {
    if (st.gone.has(board[i].id)) return false;
    const cov = covering.get(board[i].id);
    if (!cov) return true;
    for (const c of cov) if (!st.gone.has(c)) return false;
    return true;
  }

  function freeIndices(st) {
    const out = [];
    for (let i = 0; i < N; i++) if (isFree(st, i)) out.push(i);
    return out;
  }

  function remainingByType(st) {
    const r = new Array(16).fill(0);
    for (let i = 0; i < N; i++) if (!st.gone.has(board[i].id)) r[board[i].type]++;
    return r;
  }

  function applyPick(st, i) {
    const ns = {
      gone: new Set(st.gone),
      tray: st.tray.slice(),
      matched: st.matched
    };
    ns.gone.add(board[i].id);
    const ty = board[i].type;
    let at = -1;
    for (let j = 0; j < ns.tray.length; j++) if (ns.tray[j] === ty) at = j;
    ns.tray.splice(at < 0 ? ns.tray.length : at + 1, 0, ty);
    let seen = 0;
    ns.tray = ns.tray.filter(t => {
      if (t === ty && seen < 3) { seen++; return false; }
      return true;
    });
    if (seen === 3) ns.matched += 3;
    return ns;
  }

  // ==========================================================================
  // KEY IDEA: a layered greedy with backtracking on the TRAY only.
  //
  // For this puzzle type, the board is a "layer cake": to clear a type you
  // must peel layers. The search that scales is:
  //   - pick a target type
  //   - walk the tiles of that type from the topmost free one down
  //   - because same-type tiles are grouped, we rarely need deep backtracking
  //
  // We use a DFS but with strong ordering + a memo of "dead" (gone-set) states.
  // The gone-set is what determines the board, so we key on it.
  // ==========================================================================
  const failed = new Set();
  let nodes = 0;
  let NODE_LIMIT = 3000000;

  function key(st) {
    // gone set is the board state; tray must be included
    return st.gone.size + '|' + st.tray.join(',');
  }

  // count of free tiles per type
  function freeCounts(st) {
    const c = new Array(16).fill(0);
    for (let i = 0; i < N; i++) if (isFree(st, i)) c[board[i].type]++;
    return c;
  }

  function order(st, maxTray) {
    const tc = new Array(16).fill(0);
    for (const t of st.tray) tc[t]++;
    const rem = remainingByType(st);
    const fc = freeCounts(st);

    const out = [];
    for (let i = 0; i < N; i++) {
      if (!isFree(st, i)) continue;
      const ty = board[i].type;
      let s = 0;
      if (tc[ty] === 2) s += 1000000;                 // complete a triple
      else if (tc[ty] === 1) s += 300000;            // pair in tray
      else if (rem[ty] === 2) s += 200000;           // last two of a type
      else if (rem[ty] === 3) s += 150000;
      else if (rem[ty] === 4) s += 100000;
      else if (fc[ty] === 0) s -= 500000;            // type not currently reachable
      s += board[i].z * 100;                          // prefer top layers
      s += (rem[ty] === fc[ty] ? 5000 : 0);           // prefer finishing reachable types
      out.push({ i, s });
    }
    out.sort((a, b) => b.s - a.s);
    return out;
  }

  function dfs(st, path, maxTray) {
    if (nodes++ > NODE_LIMIT) return null;
    if (st.matched >= g.total) return path;
    if (st.tray.length >= maxTray) return null;

    const k = key(st);
    if (failed.has(k)) return null;

    for (const { i } of order(st, maxTray)) {
      const ns = applyPick(st, i);
      if (ns.tray.length >= maxTray && ns.tray.filter(x => x === board[i].type).length < 3) continue;
      path.push(board[i].id);
      const r = dfs(ns, path, maxTray);
      if (r) return r;
      path.pop();
    }
    failed.add(k);
    return null;
  }

  const tried = [];
  let result = null;
  for (const mt of [6, 5, 4]) {
    nodes = 0; failed.clear();
    const r = dfs(initial(), [], mt);
    tried.push({ maxTray: mt, found: !!r, nodes, failedStates: failed.size });
    if (r) { result = { maxTray: mt, seq: r, len: r.length }; break; }
  }

  return {
    mapId: g.mapId, total: g.total, tiles: N,
    types: board.reduce((a, t) => (a[t.type] = (a[t.type] || 0) + 1, a), {}),
    found: !!result, result, tried,
    ms: Math.round(performance.now() - T0)
  };
})()
