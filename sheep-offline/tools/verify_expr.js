(() => {
  const E = window.SheepEngine;
  const d = JSON.parse(localStorage.getItem('sheep-offline-v1'));
  const g = d.game;
  const SEQ = ["2-16-36","1-16-32","2-40-36","1-40-32","2-40-49","1-40-48","2-28-36","2-16-20","1-16-16","1-28-32","2-16-49","1-16-48","2-28-20","1-28-16","2-40-20","2-28-49","1-40-16","1-28-48"];

  let s = g;
  const trace = [];
  for (const id of SEQ) {
    const before = { tray: s.tray.length, status: s.status, matched: s.matched };
    const next = E.pick(s, id);
    if (next === s) return { error: 'pick rejected', id, before };
    s = next;
    trace.push({ id, trayBefore: before.tray, trayAfter: s.tray.length, matched: s.matched, status: s.status });
  }
  return {
    finalStatus: s.status,
    matched: s.matched,
    total: s.total,
    moves: s.moves,
    maxTray: Math.max(...trace.map(t => t.trayAfter)),
    trace
  };
})()
