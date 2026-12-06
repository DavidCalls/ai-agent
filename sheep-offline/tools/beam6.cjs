#!/usr/bin/env node
/* Beam search with a "completable types" score.
 *
 * The decisive question at any point is not "how many tiles are free" but
 * "how many types can I still complete, and how soon". So the score counts
 * types that are completable given the current free set, weighted by how
 * close they are to completion.
 *
 * This is a stronger signal than the free-tile count, and it is what keeps
 * the beam from stranding types in the tray.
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

const MAX_TRAY = 6;
const BEAM = Number(process.env.BEAM || 6000);
const PER_BUCKET = Number(process.env.PER_BUCKET || 80);
const CAND = Number(process.env.CAND || 20);
const LOOKAHEAD = Number(process.env.LOOKAHEAD || 2);

const bit = i => 1n << BigInt(i);
const hasBit = (m, i) => (m >> BigInt(i)) & 1n;

function countsFor(mask) {
  const c = Int32Array.from(baseCount);
  for (let i = 0; i < N; i++) if (hasBit(mask, i)) for (const k of tilesAbove[i]) c[k]--;
  return c;
}

/* For a state, compute:
 *   freeByType, remByType, tc
 *   completable: number of types for which need <= free (can clear now)
 *   soon:        number of types for which need <= free + (tiles that would
 *                become free after one more removal)
 */
function analyse(mask, count) {
  const freeByType = new Int32Array(16);
  const remByType = new Int32Array(16);
  const free = [];
  for (let i = 0; i < N; i++) {
    if (hasBit(mask, i)) continue;
    remByType[tiles[i].type]++;
    if (count[i] === 0) { free.push(i); freeByType[tiles[i].type]++; }
  }
  return { freeByType, remByType, free };
}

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

/* number of types completable now */
function completableCount(a, tray) {
  const tc = new Int32Array(16);
  for (const t of tray) tc[t]++;
  let n = 0;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) continue;
    if (a.freeByType[ty] >= need) n++;
  }
  return n;
}

/* how many tiles would become free if we removed each free tile */
function unlockCounts(a, count) {
  // tilesAbove[i] = tiles that i covers
  const unlock = new Int32Array(N);
  for (let i = 0; i < N; i++) unlock[i] = tilesAbove[i].length;
  return unlock;
}

function scoreState(st, count, a) {
  const tc = new Int32Array(16);
  for (const t of st.tray) tc[t]++;
  let sc = st.matched * 100000;
  sc -= st.tray.length * 20000;
  sc += completableCount(a, st.tray) * 30000;   // the key term
  sc += a.free.length * 100;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) { sc -= 300000; continue; }
    if (a.freeByType[ty] > 0) sc += 8000;
    // types in the tray with no free partner are the danger
    if (tc[ty] > 0 && a.freeByType[ty] === 0) sc -= 12000;
  }
  return sc;
}

function candidateOrder(st, count, a) {
  const tc = new Int32Array(16);
  for (const t of st.tray) tc[t]++;
  const scored = a.free.map(i => {
    const ty = tiles[i].type;
    const need = 3 - tc[ty];
    let p = 0;
    if (need <= 0) p -= 20000;
    else if (a.freeByType[ty] >= need) p += 60000;
    else if (tc[ty] > 0) p += 30000;
    else p += 8000;
    p -= tiles[i].z * 10;
    return [p, i];
  }).sort((x, y) => y[0] - x[0]);
  return scored;
}

let beam = [makeState(0n, [], 0, null, -1)];
let best = null, bestMatched = 0;

for (let depth = 0; depth < 600; depth++) {
  const next = [];
  for (const st of beam) {
    if (st.matched >= N) { best = st; break; }
    const count = countsFor(st.mask);
    const a = analyse(st.mask, count);
    if (!a.free.length) continue;
    const ordered = candidateOrder(st, count, a);
    for (const [, i] of ordered.slice(0, CAND)) {
      const ns = applyPick(st, i);
      if (ns.tray.length > MAX_TRAY) continue;
      next.push(ns);
    }
  }
  if (best) break;
  if (!next.length) { console.error('exhausted at depth', depth); break; }

  const scoredAll = next.map(st => {
    const count = countsFor(st.mask);
    const a = analyse(st.mask, count);
    return [scoreState(st, count, a), st];
  });
  scoredAll.sort((a, b) => b[0] - a[0]);

  const buckets = new Map();
  const selected = [];
  const seen = new Set();
  const sig = st => st.mask.toString(16) + '|' + st.tray.join(',');
  for (const [, st] of scoredAll) {
    const k = sig(st);
    if (seen.has(k)) continue;
    seen.add(k);
    const b = [...new Set(st.tray)].sort((x, y) => x - y).join(',');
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
  console.error(`depth ${depth} matched=${beam[0].matched} best=${bestMatched} tray=${beam[0].tray.length} beam=${beam.length}`);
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
