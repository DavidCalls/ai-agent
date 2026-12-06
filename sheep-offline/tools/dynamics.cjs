#!/usr/bin/env node
/* Understand frontier dynamics: how does removing a tile change the free set?
 * Also: for each type, are the 3+ tiles of that type mutually reachable?
 */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

const covering = Array.from({ length: N }, () => []);
const tilesAbove = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (i === j) continue;
    const a = tiles[i], b = tiles[j];
    if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) {
      covering[i].push(j);
      tilesAbove[j].push(i);
    }
  }
}

// For each tile: how many tiles does it directly unlock?
const unlocks = tilesAbove.map(a => a.length);
const unlocksHist = {};
for (const u of unlocks) unlocksHist[u] = (unlocksHist[u] || 0) + 1;
console.log('unlocks-per-tile histogram:', JSON.stringify(unlocksHist));

// Tiles that unlock nothing are "leaf" removals (no progress).
const leaves = unlocks.filter(u => u === 0).length;
console.log('leaf tiles (unlock nothing):', leaves, '/', N);

// Types: are there types where 3 tiles are all mutually "cheap"?
// Group tiles by type and report the min total cost of getting 3 of them.
const byType = new Map();
for (let i = 0; i < N; i++) {
  if (!byType.has(tiles[i].type)) byType.set(tiles[i].type, []);
  byType.get(tiles[i].type).push(i);
}
console.log('\nper type: count, free-at-start, cost of the 3 cheapest (sum of covering counts):');
for (const [ty, idxs] of [...byType.entries()].sort((a, b) => a[0] - b[0])) {
  const costs = idxs.map(i => covering[i].length).sort((a, b) => a - b);
  const free0 = idxs.filter(i => covering[i].length === 0).length;
  console.log(`  type ${ty}: n=${idxs.length} free0=${free0} cheapest3=[${costs.slice(0, 3).join(',')}] sum=${costs.slice(0, 3).reduce((a, b) => a + b, 0)}`);
}

// Layer footprint: does layer z+1 sit exactly on top of layer z?
console.log('\nlayer footprint overlap: for each z, how many of its cells are covered by layer z+1');
const byZ = new Map();
for (const t of tiles) { if (!byZ.has(t.z)) byZ.set(t.z, []); byZ.get(t.z).push(t); }
const zs = [...byZ.keys()].sort((a, b) => a - b);
for (let k = 0; k < zs.length - 1; k++) {
  const cur = byZ.get(zs[k]), up = byZ.get(zs[k + 1]);
  let cov = 0;
  for (const c of cur) for (const u of up) if (Math.abs(c.x - u.x) < 1 && Math.abs(c.y - u.y) < 1) { cov++; break; }
  console.log(`  z=${zs[k]} -> z=${zs[k + 1]}: ${cov}/${cur.length} cells covered`);
}
