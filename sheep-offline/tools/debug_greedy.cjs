#!/usr/bin/env node
/* Debug the greedy step by step. */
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
const countAbove = new Int32Array(N);
for (let i = 0; i < N; i++) countAbove[i] = covering[i].length;

const gone = new Uint8Array(N);
const tray = [];
let matched = 0;

for (let step = 0; step < 20; step++) {
  const tc = new Int32Array(16);
  for (const t of tray) tc[t]++;
  const rem = new Int32Array(16);
  for (let i = 0; i < N; i++) if (!gone[i]) rem[tiles[i].type]++;

  const cands = [];
  for (let i = 0; i < N; i++) {
    if (gone[i] || countAbove[i] !== 0) continue;
    const ty = tiles[i].type;
    let s = 0;
    if (tc[ty] === 2) s += 1e7;
    else if (tc[ty] === 1) s += 3e6;
    else if (rem[ty] === 2) s += 2.5e6;
    else if (rem[ty] === 3) s += 2e6;
    s += tiles[i].z * 1000;
    cands.push([s, i, ty]);
  }
  cands.sort((a, b) => b[0] - a[0]);
  const [sc, i, ty] = cands[0];

  gone[i] = 1;
  for (const k of tilesAbove[i]) countAbove[k]--;

  let at = -1;
  for (let j = 0; j < tray.length; j++) if (tray[j] === ty) at = j;
  tray.splice(at < 0 ? tray.length : at + 1, 0, ty);

  const sameType = tray.filter(t => t === ty).length;
  let removedCount = 0;
  if (sameType >= 3) {
    // Remove exactly the first 3 tiles of this type (engine behaviour).
    const filtered = tray.filter(t => {
      if (t === ty && removedCount < 3) { removedCount++; return false; }
      return true;
    });
    matched += 3;
    tray.length = 0;
    tray.push(...filtered);
  }

  console.log(`step ${step} type=${ty} score=${sc} trayAfter=[${tray.join(',')}] removed=${removedCount} matched=${matched}`);
}
