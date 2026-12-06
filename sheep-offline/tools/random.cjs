#!/usr/bin/env node
/* Randomized-restart DFS (like a monte-carlo solver).
 *
 * The beam converges to the same dead ends because its score is too
 * myopic. Randomised restarts explore diverse orders and keep the best.
 * Each attempt is a DFS with a *randomised* candidate order and a
 * randomised chance to explore a non-greedy branch, which breaks out of the
 * dead ends the pure greedy falls into.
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

const ancCache = new Array(N);
const computeAnc = (i) => {
  if (ancCache[i]) return ancCache[i];
  const s = new Set();
  for (const c of covering[i]) { s.add(c); for (const a of computeAnc(c)) s.add(a); }
  ancCache[i] = s;
  return s;
};
const tCost = new Int32Array(16);
{
  const byType = new Map();
  for (let i = 0; i < N; i++) {
    if (!byType.has(tiles[i].type)) byType.set(tiles[i].type, []);
    byType.get(tiles[i].type).push(i);
  }
  for (const [ty, idxs] of byType) {
    const cs = idxs.map(i => computeAnc(i).size).sort((a, b) => a - b);
    tCost[ty] = cs.slice(0, 3).reduce((a, b) => a + b, 0);
  }
}

const MAX_TRAY = 6;
const TRIES = Number(process.env.TRIES || 200);
const NOISE = Number(process.env.NOISE || 0.25);

let seed = Number(process.env.SEED || 12345);
function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }

function attempt() {
  const gone = new Uint8Array(N);
  const count = Int32Array.from(baseCount);
  const tray = [];
  const seq = [];
  let matched = 0;

  for (let step = 0; step < N * 2; step++) {
    if (matched >= N) return { ok: true, seq, matched };
    if (tray.length >= MAX_TRAY + 1) break;

    const tc = new Int32Array(16);
    for (const t of tray) tc[t]++;
    const rem = new Int32Array(16);
    const freeByType = new Int32Array(16);
    for (let i = 0; i < N; i++) {
      if (gone[i]) continue;
      rem[tiles[i].type]++;
      if (count[i] === 0) freeByType[tiles[i].type]++;
    }

    // candidates: free tiles
    const cands = [];
    for (let i = 0; i < N; i++) {
      if (gone[i] || count[i] !== 0) continue;
      const ty = tiles[i].type;
      const need = 3 - tc[ty];
      let base;
      if (need <= 0) base = -50000;
      else if (freeByType[ty] >= need) base = 60000;
      else if (tc[ty] > 0) base = 25000;
      else base = 8000;
      base -= tCost[ty] * 1500;
      base -= tiles[i].z * 8;
      base += rnd() * NOISE * 40000;   // randomness
      cands.push([base, i]);
    }
    if (!cands.length) break;
    cands.sort((a, b) => b[0] - a[0]);
    // pick among the top few
    const pickIdx = Math.min(cands.length - 1, Math.floor(rnd() * rnd() * 4));
    const i = cands[pickIdx][1];

    const ty = tiles[i].type;
    gone[i] = 1;
    for (const k of tilesAbove[i]) count[k]--;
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
    seq.push(tiles[i].id);
  }
  return { ok: false, seq, matched };
}

let best = { matched: -1 };
const t0 = Date.now();
for (let t = 0; t < TRIES; t++) {
  const r = attempt();
  if (r.matched > best.matched) {
    best = r;
    console.error(`try ${t}: matched ${r.matched}/${N} (${Date.now() - t0}ms)`);
    if (r.ok) break;
  }
}

console.log('best matched', best.matched, '/', N, 'in', Date.now() - t0, 'ms');
if (best.ok) {
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(best.seq));
  console.log('SOLVED -> /tmp/seq90021.json');
} else {
  require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(best.seq));
}
