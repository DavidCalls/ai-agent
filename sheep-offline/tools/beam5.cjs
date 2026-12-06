#!/usr/bin/env node
/* Diverse beam search with compact states.
 *
 * State representation:
 *   gone: BigInt bitmask (237 bits) -- cheap to copy and to hash
 *   count: Int32Array of covering counts (must be recomputed or copied)
 *
 * To keep memory sane we store the removed mask + tray + matched, and
 * recompute the covering counts from the mask when needed (cheap enough:
 * O(N) per state, and we only do it for the states we actually expand).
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
const MAX_TYPES = Number(process.env.MAX_TYPES || 3);
const BEAM = Number(process.env.BEAM || 8000);
const PER_BUCKET = Number(process.env.PER_BUCKET || 100);
const CAND = Number(process.env.CAND || 18);

// bit helpers
const bit = i => 1n << BigInt(i);
const hasBit = (m, i) => (m >> BigInt(i)) & 1n;

/* Recompute covering counts for a removed-mask (O(N * avgCover)). */
function countsFor(mask) {
  const c = Int32Array.from(baseCount);
  for (let i = 0; i < N; i++) {
    if (hasBit(mask, i)) {
      for (const k of tilesAbove[i]) c[k]--;
    }
  }
  return c;
}

/* state: { mask: BigInt, tray: number[], matched: number, parent: state|null, pick: index } */
function makeState(mask, tray, matched, parent, pick) {
  return { mask, tray, matched, parent, pick };
}

function applyPick(st, i) {
  const ty = tiles[i].type;
  let at = -1;
  for (let j = 0; j < st.tray.length; j++) if (st.tray[j] === ty) at = j;
  const tray = st.tray.slice();
  tray.splice(at < 0 ? tray.length : at + 1, 0, ty);
  let matched = st.matched;
  if (tray.filter(t => t === ty).length >= 3) {
    let seen = 0;
    const f = tray.filter(t => { if (t === ty && seen < 3) { seen++; return false; } return true; });
    matched += 3;
    return makeState(st.mask | bit(i), f, matched, st, i);
  }
  return makeState(st.mask | bit(i), tray, matched, st, i);
}

function freeTiles(mask, count) {
  const out = [];
  for (let i = 0; i < N; i++) if (!hasBit(mask, i) && count[i] === 0) out.push(i);
  return out;
}

function score(st, count) {
  const freeByType = new Int32Array(16);
  const remByType = new Int32Array(16);
  let free = 0;
  for (let i = 0; i < N; i++) {
    if (hasBit(st.mask, i)) continue;
    remByType[tiles[i].type]++;
    if (count[i] === 0) { free++; freeByType[tiles[i].type]++; }
  }
  const tc = new Int32Array(16);
  for (const t of st.tray) tc[t]++;
  let sc = st.matched * 100000;
  sc -= st.tray.length * 15000;
  sc += free * 300;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - tc[ty];
    if (need <= 0) continue;
    if (remByType[ty] < need) { sc -= 400000; continue; }
    if (freeByType[ty] >= need) sc += 35000;
    else if (freeByType[ty] > 0) sc += 12000;
    sc -= tCost[ty] * 1200;
    if (tc[ty] > 0 && freeByType[ty] === 0) sc -= 6000;
  }
  return sc;
}

function bucket(st) {
  return [...new Set(st.tray)].sort((a, b) => a - b).join(',');
}

let beam = [makeState(0n, [], 0, null, -1)];
let best = null, bestMatched = 0;

for (let depth = 0; depth < 600; depth++) {
  const next = [];
  for (const st of beam) {
    if (st.matched >= N) { best = st; break; }
    const count = countsFor(st.mask);
    const free = freeTiles(st.mask, count);
    if (!free.length) continue;

    const tc = new Int32Array(16);
    for (const t of st.tray) tc[t]++;
    const freeByType = new Int32Array(16);
    for (const i of free) freeByType[tiles[i].type]++;

    const scored = free.map(i => {
      const ty = tiles[i].type;
      const need = 3 - tc[ty];
      let p = 0;
      if (need <= 0) p -= 25000;
      else if (freeByType[ty] >= need) p += 55000;
      else if (tc[ty] > 0) p += 28000;
      else p += 9000;
      p -= tCost[ty] * 1800;
      p -= tiles[i].z * 10;
      return [p, i];
    }).sort((x, y) => y[0] - x[0]);

    for (const [, i] of scored.slice(0, CAND)) {
      const ns = applyPick(st, i);
      if (ns.tray.length > MAX_TRAY) continue;
      // Hard constraint: never hold more than MAX_TYPES distinct types in the
      // tray. Holding many distinct types is what strands the round: each one
      // needs partners, and the tray runs out of slots before they arrive.
      if (new Set(ns.tray).size > MAX_TYPES) continue;
      next.push(ns);
    }
  }
  if (best) break;
  if (!next.length) { console.error('exhausted at depth', depth); break; }

  // score all
  const scoredAll = next.map(st => [score(st, countsFor(st.mask)), st]);
  scoredAll.sort((a, b) => b[0] - a[0]);

  // diverse selection
  const buckets = new Map();
  const selected = [];
  const seen = new Set();
  const sig = st => st.mask.toString(16) + '|' + st.tray.join(',');
  for (const [, st] of scoredAll) {
    const k = sig(st);
    if (seen.has(k)) continue;
    seen.add(k);
    const b = bucket(st);
    if (!buckets.has(b)) buckets.set(b, []);
    const arr = buckets.get(b);
    if (arr.length < PER_BUCKET) { arr.push(st); selected.push(st); }
    if (selected.length >= BEAM) break;
  }
  if (selected.length < BEAM) {
    for (const [, st] of scoredAll) {
      if (selected.length >= BEAM) break;
      const k = sig(st);
      if (seen.has(k)) continue;
      seen.add(k);
      selected.push(st);
    }
  }
  beam = selected;

  const mx = Math.max(...beam.map(s => s.matched));
  if (mx > bestMatched) bestMatched = mx;
  console.error(`depth ${depth} matched=${beam[0].matched} best=${bestMatched} tray=${beam[0].tray.length} beam=${beam.length} buckets=${buckets.size}`);
  if (beam[0].matched >= N) { best = beam[0]; break; }
}

function seqOf(st) {
  const out = [];
  for (let s = st; s && s.pick >= 0; s = s.parent) out.push(tiles[s.pick].id);
  return out.reverse();
}

const bs = best || beam.slice().sort((a, b) => b.matched - a.matched)[0];
if (best) {
  console.log('SOLVED matched', best.matched, '/', N, 'len', seqOf(best).length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(seqOf(best)));
} else {
  console.log('not solved. best matched', bestMatched, '/', N);
  if (bs) require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(seqOf(bs)));
}
