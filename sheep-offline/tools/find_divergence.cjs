#!/usr/bin/env node
/* Find the exact step where the fast model diverges from SheepEngine. */
'use strict';
const E = require('../engine.js');
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

const covering = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (i === j) continue;
    const a = tiles[i], b = tiles[j];
    if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) covering[i].push(j);
  }
}

let s = E.create(tiles, { seed: 1, mode: 'practice', level: 2 });
s.rulesVersion = 2; s.mapId = 90021; s.mapWidth = 8; s.mapHeight = 10;
s.stage = 1; s.stageMapIds = [80001, 90021];

const idxOf = new Map(tiles.map((t, i) => [t.id, i]));
const removed = new Set();
let seed = 42;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

for (let step = 0; step < 400; step++) {
  const engAvail = new Set();
  for (const t of s.board) if (E.available(s, t.id)) engAvail.add(t.id);

  const modelAvail = new Set();
  for (let i = 0; i < N; i++) {
    if (removed.has(tiles[i].id)) continue;
    let ok = true;
    for (const c of covering[i]) if (!removed.has(tiles[c].id)) { ok = false; break; }
    if (ok) modelAvail.add(tiles[i].id);
  }

  let firstBad = null;
  for (const t of s.board) {
    if (engAvail.has(t.id) !== modelAvail.has(t.id)) {
      firstBad = t.id;
      break;
    }
  }

  if (firstBad) {
    console.log('DIVERGED at step', step, 'tile', firstBad);
    const self = s.board.find(x => x.id === firstBad);
    console.log('  engine available:', engAvail.has(firstBad), ' model available:', modelAvail.has(firstBad));
    const i = idxOf.get(firstBad);
    console.log('  covering set of tile (from original map):');
    for (const c of covering[i]) {
      console.log('    ', tiles[c].id, 'z=' + tiles[c].z, 'removed?', removed.has(tiles[c].id),
        'stillOnEngineBoard?', s.board.some(b => b.id === tiles[c].id));
    }
    // engine's own covering set
    const engCovers = s.board.filter(u => u.z > self.z && Math.abs(self.x - u.x) < 1 && Math.abs(self.y - u.y) < 1);
    console.log('  engine covers:', JSON.stringify(engCovers.map(t => t.id)));
    console.log('  engine board size:', s.board.length, 'removed set size:', removed.size);
    console.log('  in tray:', JSON.stringify(s.tray.map(t => t.id + ':' + t.type)));
    console.log('  in buffer:', JSON.stringify(s.buffer.map(t => t.id + ':' + t.type)));
    break;
  }

  const avail = [...engAvail];
  if (!avail.length) break;
  const pickId = avail[Math.floor(rnd() * avail.length)];
  const next = E.pick(s, pickId);
  if (next === s) break;
  s = next;
  removed.add(pickId);
  // NOTE: triples removed from the tray were already picked, so removed is fine
}
