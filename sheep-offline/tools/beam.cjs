#!/usr/bin/env node
/* Type-major solver with beam search.
 *
 * The board is a pyramid. The insight from groupable.cjs: many types have
 * several tiles in the SAME layer (the wide base layers z=20/21), so a triple
 * of a type can often be assembled from one layer's worth of free tiles.
 *
 * We do a beam search over states. A state = (tiles removed, tray). Scoring
 * prefers: triples completed, low tray pressure, and progress unlocking the
 * upper layers.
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
const BEAM = Number(process.env.BEAM || 400);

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

function scoreState(s) {
  let free = 0;
  const freeByType = new Int32Array(16);
  const remByType = new Int32Array(16);
  for (let i = 0; i < N; i++) {
    if (s.gone[i]) continue;
    remByType[tiles[i].type]++;
    if (s.count[i] === 0) { free++; freeByType[tiles[i].type]++; }
  }
  const tc = new Int32Array(16);
  for (const t of s.tray) tc[t]++;

  let sc = s.matched * 10000;
  sc -= s.tray.length * 5000;                      // keep the tray empty
  sc += free * 50;                                // more free tiles = more options
  // reward types that can be completed right now
  for (let ty = 0; ty < 16; ty++) {
    const need = 3 - tc[ty];
    if (need <= 0) continue;
    if (remByType[ty] < need) continue;           // impossible, avoid
    if (freeByType[ty] >= need) sc += 4000;        // completable immediately
    else if (freeByType[ty] > 0) sc += 1500;       // partially ready
  }
  // penalise having types in the tray that have no free partner left
  for (let ty = 0; ty < 16; ty++) {
    if (tc[ty] > 0 && freeByType[ty] === 0 && remByType[ty] < 3 - tc[ty]) sc -= 3000;
  }
  return sc;
}

function expand(s) {
  const free = [];
  for (let i = 0; i < N; i++) if (!s.gone[i] && s.count[i] === 0) free.push(i);
  const out = [];
  const tc = new Int32Array(16);
  for (const t of s.tray) tc[t]++;
  // order: completing triples first, then pairs, then free-rich types
  const scored = free.map(i => {
    const ty = tiles[i].type;
    let p = 0;
    if (tc[ty] === 2) p += 1000;
    else if (tc[ty] === 1) p += 500;
    else if (tc[ty] === 0) p += 100;
    p -= tiles[i].z;   // prefer top of pyramid
    return [p, i];
  }).sort((a, b) => b[0] - a[0]);
  for (const [, i] of scored.slice(0, 14)) {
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
for (let depth = 0; depth < 400; depth++) {
  const next = [];
  for (const s of beam) {
    if (s.matched >= N) { best = s; break; }
    for (const c of expand(s)) next.push(c);
  }
  if (best) break;
  if (!next.length) break;
  next.sort((a, b) => scoreState(b) - scoreState(a));
  const seen = new Set();
  const dedup = [];
  for (const s of next) {
    const k = s.gone.reduce((a, v, i) => v ? a + '1' : a + '0', '') + '|' + s.tray.join(',');
    if (seen.has(k)) continue;
    seen.add(k);
    dedup.push(s);
    if (dedup.length >= BEAM) break;
  }
  beam = dedup;
  const top = beam[0];
  console.error(`depth ${depth} matched=${top.matched} tray=${top.tray.length} beam=${beam.length}`);
  if (top.matched >= N) { best = top; break; }
}

if (best) {
  console.log('SOLVED matched', best.matched, '/', N, 'len', best.seq.length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(best.seq));
} else {
  const top = beam[0];
  console.log('not solved. best matched', top ? top.matched : 0, '/', N, 'tray', top ? top.tray.length : 0);
  // still write the best partial sequence for inspection
  const bs = beam.slice().sort((a, b) => b.matched - a.matched)[0];
  if (bs) {
    require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(bs.seq));
    console.log('wrote /tmp/seq90021_partial.json (len', bs.seq.length, ')');
  }
}
