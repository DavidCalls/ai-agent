(() => {
  // Validate the fast board model against the real engine.
  const E = window.SheepEngine;
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;

  const board = g.board.map(t => ({ id: t.id, type: t.type, x: t.x, y: t.y, z: t.z }));
  const coveredBy = new Map();
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board.length; j++) {
      const a = board[i], b = board[j];
      if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) {
        if (!coveredBy.has(a.id)) coveredBy.set(a.id, []);
        coveredBy.get(a.id).push(b.id);
      }
    }
  }

  // Build a fake engine state from a set of removed ids, and compare
  // availability predictions for every tile.
  function engineStateWithRemoved(removedIds) {
    const removed = new Set(removedIds);
    const s = JSON.parse(JSON.stringify(g));
    s.board = s.board.filter(t => !removed.has(t.id));
    return s;
  }

  // Walk a random sequence of picks through the real engine and through the
  // fast model, comparing availability at each step.
  const rng = (() => { let s = 12345; return () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; })();

  let mismatches = 0, steps = 0;
  let engineState = JSON.parse(JSON.stringify(g));
  const removed = new Set();

  for (let step = 0; step < 120; step++) {
    // engine's available set
    const engAvail = new Set();
    for (const t of [...engineState.board, ...engineState.buffer]) {
      if (E.available(engineState, t.id)) engAvail.add(t.id);
    }
    // model's available set
    const modelAvail = new Set();
    for (const t of board) {
      if (removed.has(t.id)) continue;
      const cov = coveredBy.get(t.id) || [];
      if (cov.every(c => removed.has(c))) modelAvail.add(t.id);
    }
    for (const b of engineState.buffer) {
      // buffer tiles: engine says available if topmost of its column
      modelAvail.add(b.id);
    }

    // compare only board tiles that are still present
    for (const t of engineState.board) {
      steps++;
      if (engAvail.has(t.id) !== modelAvail.has(t.id)) {
        mismatches++;
        if (mismatches <= 5) {
          console.log('MISMATCH', t.id, 'engine=', engAvail.has(t.id), 'model=', modelAvail.has(t.id), 'z=', t.z);
        }
      }
    }

    const avail = [...engAvail];
    if (!avail.length) break;
    const pickId = avail[Math.floor(rng() * avail.length)];
    const next = E.pick(engineState, pickId);
    if (next === engineState) break;
    engineState = next;
    removed.add(pickId);
  }

  return { steps, mismatches, engineStatus: engineState.status, matched: engineState.matched };
})()
