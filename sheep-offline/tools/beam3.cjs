#!/usr/bin/env node
/* Cost-guided beam search.
 *
 * The map is a pyramid; tiles become free top-down. The decisive heuristic
 * (from reach.cjs) is the "triple cost" of each type: the number of tiles
 * that must be removed before 3 tiles of that type can all be collected.
 *
 * Types with a low triple cost are cheap to clear; a type with a high cost
 * (type 8 in map 90021) can strand tiles in the tray. So:
 *   - always finish a type already in the tray
 *   - prefer types whose triple cost is low
 *   - never open a type whose triple cost exceeds the remaining budget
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

// --- static triple cost per type (transitive cover of the 3 cheapest tiles)
const TYPE = [];
for (let i = 0; i < N; i++) TYPE.push(tiles[i].type);
const byType = new Map();
for (let i = 0; i < N; i++) {
  if (!byType.has(TYPE[i])) byType.set(TYPE[i], []);
  byType.get(TYPE[i]).push(i);
}
const ancCache = new Array(N);
const computeAnc = (i) => {
  if (ancCache[i]) return ancCache[i];
  const s = new Set();
  for (const c of covering[i]) {
    s.add(c);
    for (const a of computeAnc(c)) s.add(a);
  }
  ancCache[i] = s;
  return s;
};
const tCost = new Int32Array(16);
for (const [ty, idxs] of byType) {
  const cs = idxs.map(i => computeAnc(i).size).sort((a, b) => a - b);
  tCost[ty] = cs.slice(0, 3).reduce((a, b) => a + b, 0);
}

const MAX_TRAY = 6;
const BEAM = Number(process.env.BEAM || 3000);
const CAND = Number(process.env.CAND || 24);

function cloneState(s) {
  return {
    gone: Uint8Array.from(s.gone),
    count: Int32Array.from(s.count),
    tray: s.tray.slice(),
    matched: s.matched,
    seq: s.seq.slice()
  };
}

function applyPick(s, i) {
  const ty = TYPE[i];
  s.gone[i] = 1;
  for (const k of tilesAbove[i]) s.count[k]--;
  let at = -1;
  for (let j = 0; j < s.tray.length; j++) if (s.tray[j] === ty) at = j;
  s.tray.splice(at < 0 ? s.tray.length : at + 1, 0, ty);
  const same = s.tray.filter(t => t === ty).length;
  if (same >= 3) {
    let seen = 0;
    const f = s.tray.filter(t => { if (t === ty && seen < 3) { seen++; return false; } return true; });
    s.matched += 3;
    s.tray = f;
  }
  s.seq.push(tiles[i].id);
}

function analyse(s) {
  const freeByType = new Int32Array(16);
  const remByType = new Int32Array(16);
  let free = 0;
  for (let i = 0; i < N; i++) {
    if (s.gone[i]) continue;
    remByType[TYPE[i]]++;
    if (s.count[i] === 0) { free++; freeByType[TYPE[i]]++; }
  }
  const tc = new Int32Array(16);
  for (const t of s.tray) tc[t]++;
  return { freeByType, remByType, tc, free };
}

function scoreState(s, a) {
  let sc = s.matched * 100000;
  sc -= s.tray.length * 20000;
  sc += a.free * 200;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - a.tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) { sc -= 500000; continue; }
    if (a.freeByType[ty] >= need) sc += 40000;
    else if (a.freeByType[ty] > 0) sc += 15000;
    // prefer types that are cheap to assemble
    sc -= tCost[ty] * 1500;
    if (a.tc[ty] > 0 && a.freeByType[ty] === 0) sc -= 8000;
  }
  return sc;
}

function expand(s) {
  const a = analyse(s);
  const free = [];
  for (let i = 0; i < N; i++) if (!s.gone[i] && s.count[i] === 0) free.push(i);
  const out = [];
  const scored = free.map(i => {
    const ty = TYPE[i];
    const need = 3 - a.tc[ty];
    let p = 0;
    if (need <= 0) p -= 30000;                 // already have 3 (rare)
    else if (a.freeByType[ty] >= need) p += 60000;  // completes a triple now
    else if (a.tc[ty] > 0) p += 30000;        // continue a type in the tray
    else p += 10000;                          // open a new type
    p -= tCost[ty] * 2000;                    // cheap types first
    p -= tiles[i].z * 10;                     // top of the pyramid first
    return [p, i];
  }).sort((x, y) => y[0] - x[0]);
  for (const [, i] of scored.slice(0, CAND)) {
    const ns = cloneState(s);
    applyPick(ns, i);
    if (ns.tray.length > MAX_TRAY) continue;
    out.push(ns);
  }
  return out;
}

let beam = [{
  gone: new Uint8Array(N),
  count: Int32Array.from(baseCount),
  tray: [], matched: 0, seq: []
}];
let best = null;
let bestMatched = 0;

for (let depth = 0; depth < 500; depth++) {
  const next = [];
  for (const s of beam) {
    if (s.matched >= N) { best = s; break; }
    for (const c of expand(s)) next.push(c);
  }
  if (best) break;
  if (!next.length) { console.error('beam exhausted at depth', depth); break; }
  next.sort((a, b) => scoreState(b, analyse(b)) - scoreState(a, analyse(a)));
  const seen = new Set();
  const dedup = [];
  for (const s of next) {
    let k = '';
    for (let i = 0; i < N; i++) k += s.gone[i] ? '1' : '0';
    k += '|' + s.tray.join(',');
    if (seen.has(k)) continue;
    seen.add(k);
    dedup.push(s);
    if (dedup.length >= BEAM) break;
  }
  beam = dedup;
  const mx = Math.max(...beam.map(s => s.matched));
  if (mx > bestMatched) bestMatched = mx;
  const top = beam[0];
  console.error(`depth ${depth} matched=${top.matched} best=${bestMatched} tray=${top.tray.length} beam=${beam.length}`);
  if (top.matched >= N) { best = top; break; }
}

const bs = best || beam.slice().sort((a, b) => b.matched - a.matched)[0];
if (best) {
  console.log('SOLVED matched', best.matched, '/', N, 'len', best.seq.length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(best.seq));
} else {
  console.log('not solved. best matched', bestMatched, '/', N);
  if (bs) {
    require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(bs.seq));
    console.log('wrote /tmp/seq90021_partial.json (len', bs.seq.length, ')');
  }
}
