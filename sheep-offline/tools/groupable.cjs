#!/usr/bin/env node
/* How groupable are triples within a layer? */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;

// group by (type, layer)
const groups = new Map();
for (const t of tiles) {
  const k = t.type + '@' + t.z;
  groups.set(k, (groups.get(k) || 0) + 1);
}
const byType = new Map();
for (const t of tiles) {
  if (!byType.has(t.type)) byType.set(t.type, []);
  byType.get(t.type).push(t);
}

console.log('type: layers and how many tiles per layer');
for (const [ty, ts] of [...byType.entries()].sort((a, b) => a[0] - b[0])) {
  const per = {};
  for (const t of ts) per[t.z] = (per[t.z] || 0) + 1;
  const counts = Object.values(per);
  const best = Math.max(...counts);
  // max number of same-layer triples: sum floor(c/3)
  let triples = 0;
  for (const c of counts) triples += Math.floor(c / 3);
  console.log(`  type ${ty}: n=${ts.length} perLayer=${JSON.stringify(per)} maxSameLayer=${best} sameLayerTriples=${triples}`);
}

console.log('\nTotals: tiles', tiles.length, '= 3 *', tiles.length / 3);
