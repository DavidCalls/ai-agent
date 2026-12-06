#!/usr/bin/env node
/* Build the coverage DAG for a map and report peeling structure. */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const id = process.argv[2] || '90021';
const built = A.buildLevel(maps[id], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

// covering[i] = list of j covering i (z higher, overlapping)
const covering = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (i === j) continue;
    const a = tiles[i], b = tiles[j];
    if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) covering[i].push(j);
  }
}

// How many tiles are initially free?
let free = 0;
for (let i = 0; i < N; i++) if (covering[i].length === 0) free++;
console.log('tiles', N, 'initially free', free);

// Layer -> how many of its tiles are blocked by higher layers
console.log('\nlayer blocking (z, tiles, blocked, free, types of free):');
const byZ = new Map();
for (const t of tiles) { if (!byZ.has(t.z)) byZ.set(t.z, []); byZ.get(t.z).push(t); }
const zs = [...byZ.keys()].sort((a, b) => a - b);
for (const z of zs) {
  const idxs = byZ.get(z).map(t => tiles.indexOf(t));
  const blocked = idxs.filter(i => covering[i].length > 0).length;
  const freeTypes = idxs.filter(i => covering[i].length === 0).map(i => tiles[i].type);
  console.log(`  z=${z}: tiles=${idxs.length} blocked=${blocked} free=${idxs.length-blocked} freeTypes=[${freeTypes.join(',')}]`);
}

// Coverage depth stats
const depths = tiles.map((t, i) => covering[i].length);
console.log('\ncovering-count histogram:');
const hist = {};
for (const d of depths) hist[d] = (hist[d] || 0) + 1;
console.log(' ', JSON.stringify(hist));

// Longest chain: repeatedly peel the deepest chains
console.log('\nmax chain length (free tile -> ... -> blocked-by chain):');
let maxChain = 0;
for (let i = 0; i < N; i++) {
  // chain length = number of tiles covering this one, transitively
  const seen = new Set([i]);
  let frontier = covering[i].slice();
  while (frontier.length) {
    const next = [];
    for (const j of frontier) {
      if (seen.has(j)) continue;
      seen.add(j);
      next.push(...covering[j]);
    }
    frontier = next;
  }
  if (seen.size - 1 > maxChain) maxChain = seen.size - 1;
}
console.log(' ', maxChain);
