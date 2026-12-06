#!/usr/bin/env node
/* Local analysis of the cached map 90021 geometry. */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const id = process.argv[2] || '90021';
const m = maps[id];
const level = m.levelData;

// Flatten the level data: levelData[layer][i] = tile
const tiles = [];
for (const layer of Object.keys(level)) {
  for (const t of level[layer]) {
    tiles.push({
      id: t.id, type: t.type, layer: t.layerNum,
      rol: t.rolNum, row: t.rowNum,
      x: t.rolNum / 16 * (m.widthNum / 2) * 2 / 2,  // placeholder; see buildLevel
      y: 0, z: t.layerNum, moldType: t.moldType
    });
  }
}

// Use the real buildLevel to get x/y/z as the game does.
const built = A.buildLevel(m, A.defaultSeed);
const b = built.tiles || built;

console.log('map', id, 'width', m.widthNum, 'height', m.heightNum, 'tiles', b.length);
const byZ = new Map();
for (const t of b) {
  if (!byZ.has(t.z)) byZ.set(t.z, []);
  byZ.get(t.z).push(t);
}
const zs = [...byZ.keys()].sort((a, c) => a - c);
console.log('layers:', zs.length, 'z range', zs[0], zs[Math.min(zs.length-1, zs.length-1)]);

console.log('\nper-layer summary (z, tiles, cells, distinct types):');
for (const z of zs) {
  const ts = byZ.get(z);
  const cells = new Set(ts.map(t => t.x + ',' + t.y));
  const types = new Set(ts.map(t => t.type));
  console.log(`  z=${z}: tiles=${ts.length} cells=${cells.size} types=${[...types].sort((a,c)=>a-c).join(',')}`);
}

// type -> layers it appears on
const typeLayers = new Map();
for (const t of b) {
  if (!typeLayers.has(t.type)) typeLayers.set(t.type, []);
  typeLayers.get(t.type).push(t.z);
}
console.log('\ntype bands:');
for (const [ty, ls] of [...typeLayers.entries()].sort((a,c)=>a[0]-c[0])) {
  const uniq = [...new Set(ls)].sort((a,c)=>a-c);
  const counts = {};
  for (const t of b) if (t.type === ty) counts[t.z] = (counts[t.z]||0)+1;
  console.log(`  type ${ty}: ${b.filter(t=>t.type===ty).length} tiles, z=[${uniq.join(',')}] counts=${JSON.stringify(counts)}`);
}
