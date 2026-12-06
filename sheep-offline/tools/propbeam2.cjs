#!/usr/bin/env node
/* Beam search where 洗牌 (shuffle) is an explicit operator.
 *
 * The 90021 map deadlocks: the tray fills with types whose partners are
 * unreachable. The game allows one shuffle per round, which re-assigns types
 * to the remaining board tiles using the original XorShift stream. We model
 * that as a search action, applied when the state has no completable type.
 */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

const MAX_TRAY = 6;
const BEAM = Number(process.env.BEAM || 3000);
const PER_BUCKET = Number(process.env.PER_BUCKET || 60);
const CAND = Number(process.env.CAND || 16);
const MAX_SHUFFLES = Number(process.env.MAX_SHUFFLES || 1);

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

let rngState = built.rng;   // XorShift state after the original distribution

function makeState(mask, tray, matched, types, parent, pick, shuffles) {
  return { mask, tray, matched, types, parent, pick, shuffles, rng: null };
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
    return makeState(st.mask | bit(i), f, matched, st.types, st, i, st.shuffles);
  }
  return makeState(st.mask | bit(i), tray, matched, st.types, st, i, st.shuffles);
}

/* Engine shuffle for rulesVersion 2:
 *   order = board sorted by (z,row,col); types shuffled with the original
 *   XorShift stream; assigned back in that order.
 */
function applyShuffle(st) {
  const alive = [];
  for (let i = 0; i < N; i++) if (!((st.mask >> BigInt(i)) & 1n)) alive.push(i);
  const order = alive.slice().sort((a, b) => {
    const pa = pos[a].id.split('-').map(Number);
    const pb = pos[b].id.split('-').map(Number);
    return pa[0] - pb[0] || pa[1] - pb[1] || pa[2] - pb[2];
  });
  const types = order.map(i => st.types[i]);
  const rng = A.XorShift.restore(st.rng);
  A.shuffle(types, rng);
  const newTypes = st.types.slice();
  order.forEach((i, k) => { newTypes[i] = types[k]; });
  const ns = makeState(st.mask, st.tray, st.matched, newTypes, st, -1, st.shuffles + 1);
  ns.rng = rng.export();
  return ns;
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

function completable(st, a) {
  let n = 0;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - a.tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) continue;
    if (a.freeByType[ty] >= need) n++;
  }
  return n;
}

function scoreState(st, a) {
  let sc = st.matched * 100000;
  sc -= st.tray.length * 20000;
  const comp = completable(st, a);
  sc += comp * 40000;
  if (comp === 0) sc -= 500000;       // dead: strongly prefer shuffling
  sc += a.free.length * 100;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - a.tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) { sc -= 300000; continue; }
    if (a.freeByType[ty] > 0) sc += 10000;
    if (a.tc[ty] > 0 && a.freeByType[ty] === 0) sc -= 12000;
  }
  return sc;
}

function candidateOrder(st, a) {
  return a.free.map(i => {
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
}

const initialTypes = tiles.map(t => t.type);
let beam = [];
{
  const s0 = makeState(0n, [], 0, initialTypes, null, -1, 0);
  s0.rng = rngState;
  beam = [s0];
}
let best = null, bestMatched = 0;

for (let depth = 0; depth < 700; depth++) {
  const next = [];
  for (const st of beam) {
    if (st.matched >= N) { best = st; break; }
    const count = countsFor(st.mask);
    const a = analyse(st, count);
    const comp = completable(st, a);

    // Shuffle operator: fire when the round is effectively dead.
    // Dead = the tray is full (or nearly) and no type can be completed with
    // the tiles currently free.
    const trayFull = st.tray.length >= MAX_TRAY;
    const canCompleteNow = comp > 0;
    if (st.shuffles < MAX_SHUFFLES && st.rng && (!canCompleteNow || trayFull)) {
      const ns = applyShuffle(st);
      if (ns.types.join(',') !== st.types.join(',')) next.push(ns);
    }
    if (!a.free.length) continue;
    for (const [, i] of candidateOrder(st, a).slice(0, CAND)) {
      const ns = applyPick(st, i);
      // Allow the tray to reach 7 here: a 7-tile tray is a dead state, and
      // from a dead state the shuffle operator can rescue the round. The
      // player would never actually pick the 7th tile -- we shuffle first.
      if (ns.tray.length > MAX_TRAY + 1) continue;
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
  const sig = st => st.mask.toString(16) + '|' + st.tray.join(',') + '|' + st.shuffles;
  for (const [, st] of scoredAll) {
    const k = sig(st);
    if (seen.has(k)) continue;
    seen.add(k);
    const b = [...new Set(st.tray)].sort((x, y) => x - y).join(',') + '#' + st.shuffles;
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
  console.error(`depth ${depth} matched=${beam[0].matched} best=${bestMatched} tray=${beam[0].tray.length} shuf=${beam[0].shuffles} beam=${beam.length}`);
  if (beam[0].matched >= N) { best = beam[0]; break; }
}

function opsOf(st) {
  const out = [];
  for (let s = st; s && (s.pick >= 0 || s.shuffles > 0); s = s.parent) {
    if (s.pick >= 0) out.push({ op: 'pick', id: pos[s.pick].id });
    else out.push({ op: 'shuffle' });
  }
  return out.reverse();
}

const bs = best || beam.slice().sort((a, b) => b.matched - a.matched)[0];
if (best) {
  const ops = opsOf(best);
  console.log('SOLVED matched', best.matched, '/', N, 'ops', ops.length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(ops));
} else {
  console.log('not solved. best matched', bestMatched, '/', N);
  if (bs) {
    const ops = opsOf(bs);
    require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(ops));
    console.log('wrote partial ops', ops.length);
  }
}
