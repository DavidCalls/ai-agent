#!/usr/bin/env node
/* Diverse beam search.
 *
 * Plain beam (v1/v3) reaches 153/237 then dies: the beam collapses onto a few
 * similar states. Diverse beam search fixes that by partitioning the beam
 * into buckets (here: by which types are in the tray) and keeping the best
 * states per bucket, so distinct strategies survive.
 *
 * Scoring also looks one step ahead: how many tiles would become free.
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
const BEAM = Number(process.env.BEAM || 4000);
const PER_BUCKET = Number(process.env.PER_BUCKET || 60);
const CAND = Number(process.env.CAND || 20);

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
  const ty = tiles[i].type;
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
    remByType[tiles[i].type]++;
    if (s.count[i] === 0) { free++; freeByType[tiles[i].type]++; }
  }
  const tc = new Int32Array(16);
  for (const t of s.tray) tc[t]++;
  return { freeByType, remByType, tc, free };
}

function scoreState(s, a) {
  let sc = s.matched * 100000;
  sc -= s.tray.length * 15000;
  sc += a.free * 300;
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - a.tc[ty];
    if (need <= 0) continue;
    if (a.remByType[ty] < need) { sc -= 400000; continue; }
    if (a.freeByType[ty] >= need) sc += 35000;
    else if (a.freeByType[ty] > 0) sc += 12000;
    sc -= tCost[ty] * 1200;
    if (a.tc[ty] > 0 && a.freeByType[ty] === 0) sc -= 6000;
  }
  return sc;
}

// bucket signature: the set of distinct types in the tray
function bucket(s) {
  return [...new Set(s.tray)].sort((a, b) => a - b).join(',');
}

function expand(s) {
  const a = analyse(s);
  const free = [];
  for (let i = 0; i < N; i++) if (!s.gone[i] && s.count[i] === 0) free.push(i);
  const out = [];
  const scored = free.map(i => {
    const ty = tiles[i].type;
    const need = 3 - a.tc[ty];
    let p = 0;
    if (need <= 0) p -= 25000;
    else if (a.freeByType[ty] >= need) p += 55000;
    else if (a.tc[ty] > 0) p += 28000;
    else p += 9000;
    p -= tCost[ty] * 1800;
    p -= tiles[i].z * 10;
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
let best = null, bestMatched = 0;

for (let depth = 0; depth < 600; depth++) {
  const next = [];
  for (const s of beam) {
    if (s.matched >= N) { best = s; break; }
    for (const c of expand(s)) next.push(c);
  }
  if (best) break;
  if (!next.length) { console.error('exhausted at depth', depth); break; }

  next.sort((a, b) => scoreState(b, analyse(b)) - scoreState(a, analyse(a)));

  // diverse selection: per-bucket quota, then fill the rest globally
  const buckets = new Map();
  const selected = [];
  const seen = new Set();
  for (const s of next) {
    let k = '';
    for (let i = 0; i < N; i++) k += s.gone[i] ? '1' : '0';
    k += '|' + s.tray.join(',');
    if (seen.has(k)) continue;
    seen.add(k);
    const b = bucket(s);
    if (!buckets.has(b)) buckets.set(b, []);
    const arr = buckets.get(b);
    if (arr.length < PER_BUCKET) { arr.push(s); selected.push(s); }
  }
  // fill remaining capacity with the globally best not-yet-selected
  if (selected.length < BEAM) {
    for (const s of next) {
      if (selected.length >= BEAM) break;
      let k = '';
      for (let i = 0; i < N; i++) k += s.gone[i] ? '1' : '0';
      k += '|' + s.tray.join(',');
      if (seen.has(k)) continue;
      seen.add(k);
      selected.push(s);
    }
  }
  beam = selected;

  const mx = Math.max(...beam.map(s => s.matched));
  if (mx > bestMatched) bestMatched = mx;
  console.error(`depth ${depth} matched=${beam[0].matched} best=${bestMatched} tray=${beam[0].tray.length} beam=${beam.length} buckets=${buckets.size}`);
  if (beam[0].matched >= N) { best = beam[0]; break; }
}

const bs = best || beam.slice().sort((a, b) => b.matched - a.matched)[0];
if (best) {
  console.log('SOLVED matched', best.matched, '/', N, 'len', best.seq.length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(best.seq));
} else {
  console.log('not solved. best matched', bestMatched, '/', N);
  if (bs) require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(bs.seq));
}
