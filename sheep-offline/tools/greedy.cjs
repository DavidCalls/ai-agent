#!/usr/bin/env node
/* Greedy-only simulation: how far does the simple greedy get, and where does
 * it stall? This tells us whether backtracking is needed at all.
 *
 * Usage: node greedy.cjs [mapId]
 */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const mapId = process.argv[2] || '90021';
const built = A.buildLevel(maps[mapId], A.defaultSeed);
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
const log = [];

function remainingCounts() {
  const r = new Int32Array(16);
  for (let i = 0; i < N; i++) if (!gone[i]) r[tiles[i].type]++;
  return r;
}
function trayCounts() {
  const c = new Int32Array(16);
  for (const t of tray) c[t]++;
  return c;
}

for (let step = 0; step < N; step++) {
  const tc = trayCounts();
  const rem = remainingCounts();
  const cands = [];
  for (let i = 0; i < N; i++) {
    if (gone[i] || countAbove[i] !== 0) continue;
    const ty = tiles[i].type;
    let s = 0;
    if (tc[ty] === 2) s += 1e7;
    else if (tc[ty] === 1) s += 3e6;
    else if (rem[ty] === 2) s += 2.5e6;
    else if (rem[ty] === 3) s += 2e6;
    else if (rem[ty] === 4) s += 1.5e6;
    else if (rem[ty] === 5) s += 1e6;
    else if (rem[ty] === 6) s += 6e5;
    s += tiles[i].z * 1000;
    cands.push([s, i]);
  }
  if (!cands.length) { log.push({ step, reason: 'no free tiles', matched, tray: tray.slice() }); break; }
  cands.sort((a, b) => b[0] - a[0]);
  const i = cands[0][1];
  const ty = tiles[i].type;
  gone[i] = 1;
  for (const k of tilesAbove[i]) countAbove[k]--;
  let at = -1;
  for (let j = 0; j < tray.length; j++) if (tray[j] === ty) at = j;
  tray.splice(at < 0 ? tray.length : at + 1, 0, ty);
  let seen = 0;
  const sameType = tray.filter(t => t === ty).length;
  if (sameType >= 3) {
    const filtered = tray.filter(t => { if (t === ty && seen < 3) { seen++; return false; } return true; });
    matched += 3;
    tray.length = 0; tray.push(...filtered);
  }
  if (tray.length >= 7) { log.push({ step, reason: 'tray full', matched, type: ty }); break; }
  log.push({ step, id: tiles[i].id, type: ty, z: tiles[i].z, tray: tray.length, matched, cleared: seen === 3 });
}

console.log('matched', matched, '/', N, ' tray', tray.length, ' free left',
  [...Array(N).keys()].filter(i => !gone[i] && countAbove[i] === 0).length);
console.log('remaining tiles by type:');
const rem = remainingCounts();
for (const [ty, c] of [...rem.entries()]) if (c) console.log('  type', ty, c);
console.log('\nlast steps:');
for (const l of log.slice(-25)) console.log(' ', JSON.stringify(l));
