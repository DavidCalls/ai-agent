#!/usr/bin/env node
/* Diagnose where greedy stalls: dump the free frontier and tray at the stall. */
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
let matched = 0, step = 0;
const history = [];

function score({ i }) {
  const tc = new Int32Array(16);
  for (const t of tray) tc[t]++;
  const ty = tiles[i].type;
  let freeOfType = 0;
  for (let j = 0; j < N; j++) if (!gone[j] && countAbove[j] === 0 && tiles[j].type === ty) freeOfType++;
  let s = 0;
  if (tc[ty] === 2) s += 1e8;
  else if (tc[ty] === 1) s += 1e7;
  else {
    const openTypes = new Set(tray).size;
    s -= (openTypes === 0 ? 0 : 2e6 * openTypes);
  }
  s += freeOfType * 1000;
  s += tiles[i].z * 100;
  return s;
}

for (; step < N; step++) {
  const cands = [];
  for (let i = 0; i < N; i++) if (!gone[i] && countAbove[i] === 0) cands.push([score({ i }), i]);
  if (!cands.length) break;
  cands.sort((a, b) => b[0] - a[0]);
  const i = cands[0][1];
  const ty = tiles[i].type;
  gone[i] = 1;
  for (const k of tilesAbove[i]) countAbove[k]--;
  let at = -1;
  for (let j = 0; j < tray.length; j++) if (tray[j] === ty) at = j;
  tray.splice(at < 0 ? tray.length : at + 1, 0, ty);
  const same = tray.filter(t => t === ty).length;
  if (same >= 3) {
    let seen = 0;
    const f = tray.filter(t => { if (t === ty && seen < 3) { seen++; return false; } return true; });
    matched += 3;
    tray.length = 0; tray.push(...f);
  }
  history.push({ step, id: tiles[i].id, ty, trayLen: tray.length });
  if (tray.length >= 7) break;
}

console.log('stalled at step', step, 'matched', matched, '/', N);
console.log('\ntray types:', JSON.stringify(tray));
const tc = {};
for (const t of tray) tc[t] = (tc[t] || 0) + 1;
console.log('tray counts:', JSON.stringify(tc));

console.log('\nfree frontier (type -> count, z):');
const freeByType = {};
for (let i = 0; i < N; i++) {
  if (!gone[i] && countAbove[i] === 0) {
    const ty = tiles[i].type;
    if (!freeByType[ty]) freeByType[ty] = { n: 0, zs: [] };
    freeByType[ty].n++;
    freeByType[ty].zs.push(tiles[i].z);
  }
}
for (const [ty, v] of Object.entries(freeByType).sort((a, b) => b[1].n - a[1].n)) {
  const need = 3 - (tc[Number(ty)] || 0);
  console.log(`  type ${ty}: free=${v.n} zs=[${v.zs.join(',')}] inTray=${tc[ty] || 0} need=${need}`);
}

console.log('\nremaining by type (total left / free now):');
const remByType = {};
for (let i = 0; i < N; i++) if (!gone[i]) remByType[tiles[i].type] = (remByType[tiles[i].type] || 0) + 1;
for (const [ty, v] of Object.entries(remByType).sort((a, b) => a[0] - b[0])) {
  console.log(`  type ${ty}: left=${v} free=${(freeByType[ty] || {}).n || 0}`);
}

console.log('\nlast 20 picks:');
for (const h of history.slice(-20)) console.log(' ', JSON.stringify(h));
