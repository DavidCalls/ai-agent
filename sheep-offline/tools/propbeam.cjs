#!/usr/bin/env node
/* Prop-aware beam solver: when the round stalls, use 洗牌 (shuffle) to
 * reshuffle the board's types and continue.
 *
 * The map 90021 is a hard map; the tray budget of 7 makes some type
 * distributions unreachable. Shuffle re-assigns types to board tiles using
 * the original XorShift stream, which can open new completable triples.
 */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');
const E = require('../engine.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;
const mapId = '90021';

const MAX_TRAY = 6;
const BEAM = Number(process.env.BEAM || 4000);
const PER_BUCKET = Number(process.env.PER_BUCKET || 60);
const CAND = Number(process.env.CAND || 18);
const SHUFFLE_AT = Number(process.env.SHUFFLE_AT || 0);  // stall threshold

// --- geometry (positions never change; only types do) ---
const pos = tiles.map(t => ({ x: t.x, y: t.y, z: t.z, id: t.id }));
const covering = Array.from({ length: N }, () => []);
const tilesAbove = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (i === j) continue;
    const a = pos[i], b = pos[j];
    if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) {
      covering[i].push(j);
      tilesAbove[j].push(i);
    }
  }
}
const baseCount = new Int32Array(N);
for (let i = 0; i < N; i++) baseCount[i] = covering[i].length;

const bit = i => 1n << BigInt(i);

function countsFor(mask) {
  const c = Int32Array.from(baseCount);
  for (let i = 0; i < N; i++) if ((mask >> BigInt(i)) & 1n) for (const k of tilesAbove[i]) c[k]--;
  return c;
}

// A state also carries the current type assignment (array of types per index)
// because shuffle changes it.
function makeState(mask, tray, matched, types, parent, pick, shuffled) {
  return { mask, tray, matched, types, parent, pick, shuffled };
}

function applyPick(st, i) {
  const ty = st.types[i];
  let at = -1;
  for (let j = 0; j < st.tray.length; j++) if (st.tray[j] === ty) at = j;
  const tray = st.tray.slice();
  tray.splice(at < 0 ? tray.length : at + 1, 0, ty);
  let matched = st.matched;
  if (tray.filter(t => t === ty).length >= 3) {
    let seen = 0;
    const f = tray.filter(t => { if (t === ty && seen < 3) { seen++; return false; } return true; });
    matched += 3;
    return makeState(st.mask | bit(i), f, matched, st.types, st, i, st.shuffled);
  }
  return makeState(st.mask | bit(i), tray, matched, st.types, st, i, st.shuffled);
}

/* Apply the game's shuffle to the remaining board tiles.
 * Engine rule (rulesVersion 2): order = board sorted by (z,row,col);
 * types are shuffled with the original XorShift stream; each tile gets the
 * shuffled type at its position in that order.
 */
function applyShuffle(st, rngState) {
  const alive = [];
  for (let i = 0; i < N; i++) if (!((st.mask >> BigInt(i)) & 1n)) alive.push(i);
  // order by (z, row, col) -- we use the id format "z-col-row"
  const order = alive.slice().sort((a, b) => {
    const pa = pos[a].id.split('-').map(Number);
    const pb = pos[b].id.split('-').map(Number);
    return pa[0] - pb[0] || pa[1] - pb[1] || pa[2] - pb[2];
  });
  const types = order.map(i => st.types[i]);
  const rng = A.XorShift.restore(rngState);
  A.shuffle(types, rng);
  const newTypes = st.types.slice();
  order.forEach((i, k) => { newTypes[i] = types[k]; });
  return makeState(st.mask, st.tray, st.matched, newTypes, st, -1, (st.shuffled || 0) + 1);
}

function analyse(st, count) {
  const freeByType = new Int32Array(16);
  const remByType = new Int32Array(16);
  const free = [];
  for (let i = 0; i < N; i++) {
    if ((st.mask >> BigInt(i)) & 1n) continue;
    remByType[st.types[i]]++;
    if (count[i] === 0) { free.push(i); freeByType[st.types[i]]++; }
  }
  const tc = new Int32Array(16);
  for (const t of st.tray) tc[t]++;
  return { freeByType, remByType, tc, free };
}

function scoreState(st, a) {
  let sc = st.matched * 100000;
  sc -= st.tray.length * 20000;
  let completable = 0;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - a.tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) { sc -= 300000; continue; }
    if (a.freeByType[ty] >= need) { completable++; sc += 35000; }
    else if (a.freeByType[ty] > 0) sc += 10000;
    if (a.tc[ty] > 0 && a.freeByType[ty] === 0) sc -= 12000;
  }
  sc += completable * 5000;
  sc += a.free.length * 100;
  return sc;
}

function candidateOrder(st, a) {
  const scored = a.free.map(i => {
    const ty = st.types[i];
    const need = 3 - a.tc[ty];
    let p = 0;
    if (need <= 0) p -= 20000;
    else if (a.freeByType[ty] >= need) p += 60000;
    else if (a.tc[ty] > 0) p += 30000;
    else p += 8000;
    p -= pos[i].z * 10;
    return [p, i];
  }).sort((x, y) => y[0] - x[0]);
  return scored;
}

let rngState = built.rng;
const initialTypes = tiles.map(t => t.type);

let beam = [makeState(0n, [], 0, initialTypes, null, -1, 0)];
let best = null, bestMatched = 0;
let bestSeq = null;

for (let depth = 0; depth < 700; depth++) {
  const next = [];
  for (const st of beam) {
    if (st.matched >= N) { best = st; break; }
    const count = countsFor(st.mask);
    const a = analyse(st, count);
    if (!a.free.length) continue;
    for (const [, i] of candidateOrder(st, a).slice(0, CAND)) {
      const ns = applyPick(st, i);
      if (ns.tray.length > MAX_TRAY) continue;
      next.push(ns);
    }
  }
  if (best) break;
  if (!next.length) { console.error('exhausted at depth', depth); break; }

  const scoredAll = next.map(st => {
    const count = countsFor(st.mask);
    return [scoreState(st, analyse(st, count)), st];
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
  if (mx > bestMatched) { bestMatched = mx; }
  console.error(`depth ${depth} matched=${beam[0].matched} best=${bestMatched} tray=${beam[0].tray.length} beam=${beam.length}`);
  if (beam[0].matched >= N) { best = beam[0]; break; }
}

function seqOf(st) {
  const out = [];
  const ops = [];
  for (let s = st; s && (s.pick >= 0 || s.shuffled > 0); s = s.parent) {
    if (s.pick >= 0) out.push({ op: 'pick', id: pos[s.pick].id });
    if (s.shuffled > 0 && s.parent && s.parent.shuffled !== s.shuffled) ops.push({ op: 'shuffle' });
  }
  out.reverse();
  return out;
}

const bs = best || beam.slice().sort((a, b) => b.matched - a.matched)[0];
if (best) {
  console.log('SOLVED matched', best.matched, '/', N, 'len', seqOf(best).length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(seqOf(best)));
} else {
  console.log('not solved. best matched', bestMatched, '/', N);
  if (bs) {
    const ops = seqOf(bs);
    require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(ops));
    console.log('wrote partial ops', ops.length);
  }
}
