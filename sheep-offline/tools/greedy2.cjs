#!/usr/bin/env node
/* Greedy variants for the sheep game. Tests different scoring heuristics
 * to find one that clears the whole board, or where it stalls.
 *
 * Usage: node greedy2.cjs [mapId]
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
const baseCount = new Int32Array(N);
for (let i = 0; i < N; i++) baseCount[i] = covering[i].length;

function runScoring(name, scoreFn) {
  const countAbove = Int32Array.from(baseCount);
  const gone = new Uint8Array(N);
  const tray = [];
  let matched = 0, steps = 0;
  let stuck = null;

  for (; steps < N; steps++) {
    const cands = [];
    for (let i = 0; i < N; i++) {
      if (gone[i] || countAbove[i] !== 0) continue;
      cands.push([scoreFn({ gone, tray, countAbove, i }), i]);
    }
    if (!cands.length) { stuck = 'no free tiles'; break; }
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
    if (tray.length >= 7) { stuck = 'tray full'; break; }
  }
  console.log(`${name.padEnd(34)} matched ${String(matched).padStart(3)}/${N}  steps ${String(steps).padStart(3)}  tray ${tray.length}  ${stuck || 'ok'}`);
  return { matched, stuck, steps };
}

function counts(gone, tray) {
  const tc = new Int32Array(16);
  for (const t of tray) tc[t]++;
  const rem = new Int32Array(16);
  for (let i = 0; i < N; i++) if (!gone[i]) rem[tiles[i].type]++;
  return { tc, rem };
}

// --- variant A: complete triples first, then pairs, then high z
runScoring('A: triple > pair > z', ({ gone, tray, i }) => {
  const { tc } = counts(gone, tray);
  const ty = tiles[i].type;
  let s = 0;
  if (tc[ty] === 2) s += 1e7;
  else if (tc[ty] === 1) s += 3e6;
  s += tiles[i].z * 1000;
  return s;
});

// --- variant B: like A but penalise opening a brand-new type when the tray is roomy
runScoring('B: A + penalise new types', ({ gone, tray, i }) => {
  const { tc } = counts(gone, tray);
  const ty = tiles[i].type;
  let s = 0;
  if (tc[ty] === 2) s += 1e7;
  else if (tc[ty] === 1) s += 3e6;
  else s -= 5e5 * (7 - tray.length);   // costly to open a new type when tray is roomy
  s += tiles[i].z * 1000;
  return s;
});

// --- variant C: stickiness - strongly prefer continuing the type already in tray
runScoring('C: stickiness', ({ gone, tray, i }) => {
  const { tc } = counts(gone, tray);
  const ty = tiles[i].type;
  let s = 0;
  if (tc[ty] === 2) s += 1e8;
  else if (tc[ty] === 1) s += 1e7;
  else {
    // new type: only if few distinct types are open
    const openTypes = new Set(tray).size;
    s -= (openTypes === 0 ? 0 : 1e6 * openTypes);
  }
  s += tiles[i].z * 100;
  return s;
});

// --- variant D: prefer types whose remaining count is a multiple of 3
runScoring('D: remaining%3 aware', ({ gone, tray, i }) => {
  const { tc, rem } = counts(gone, tray);
  const ty = tiles[i].type;
  let s = 0;
  if (tc[ty] === 2) s += 1e8;
  else if (tc[ty] === 1) s += 1e7;
  else {
    const r = rem[ty];
    if (r % 3 === 0) s += 4e6;
    else if (r % 3 === 1) s += 1e6;
  }
  s += tiles[i].z * 100;
  return s;
});

// --- variant E: like C but also weight how many free tiles of that type exist
runScoring('E: stickiness + free-count', ({ gone, tray, countAbove, i }) => {
  const { tc } = counts(gone, tray);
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
});
