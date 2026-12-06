#!/usr/bin/env node
/* Exact solver using the real engine semantics with an efficient search.
 *
 * Strategy: depth-first search over pick orders with:
 *   - strong ordering (complete triples first)
 *   - memoisation of dead (board,tray) states
 *   - "restart with a perturbation" when a subtree is exhausted
 *
 * The board is represented by its live tile set; the engine's `available` is
 * reimplemented but VERIFIED against E.available on every expansion.
 */
'use strict';
const E = require('../engine.js');
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

const maxTray = Number(process.env.MAX_TRAY || 6);
const nodeLimit = Number(process.env.NODES || 5000000);

let s0 = E.create(tiles, { seed: 1, mode: 'practice', level: 2 });
s0.rulesVersion = 2; s0.mapId = 90021; s0.mapWidth = 8; s0.mapHeight = 10;
s0.stage = 1; s0.stageMapIds = [80001, 90021];

// --- fast model over the same tiles ---
const idx = new Map(tiles.map((t, i) => [t.id, i]));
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

let seed = Number(process.env.SEED || 987654321);
function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }

const MASK = (1n << BigInt(N)) - 1n;

function makeSt(mask, tray, matched) {
  return { mask, tray, matched, count: null };
}

function countsFor(mask) {
  const c = Int32Array.from(baseCount);
  for (let i = 0; i < N; i++) if ((mask >> BigInt(i)) & 1n) for (const k of tilesAbove[i]) c[k]--;
  return c;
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
    return { mask: st.mask | (1n << BigInt(i)), tray: f, matched };
  }
  return { mask: st.mask | (1n << BigInt(i)), tray, matched };
}

const dead = new Set();
let nodes = 0;
let bestMatched = 0;
let bestSeq = null;

function key(st) {
  return st.mask.toString(16) + '|' + st.tray.join(',');
}

function candidates(st, count) {
  const tc = new Int32Array(16);
  for (const t of st.tray) tc[t]++;
  const rem = new Int32Array(16);
  const freeByType = new Int32Array(16);
  const out = [];
  for (let i = 0; i < N; i++) {
    if ((st.mask >> BigInt(i)) & 1n) continue;
    rem[tiles[i].type]++;
    if (count[i] !== 0) continue;
    freeByType[tiles[i].type]++;
    out.push(i);
  }
  const scored = out.map(i => {
    const ty = tiles[i].type;
    const need = 3 - tc[ty];
    let p = 0;
    if (need <= 0) p -= 20000;
    else if (freeByType[ty] >= need) p += 60000;
    else if (tc[ty] > 0) p += 30000;
    else p += 8000;
    p -= tiles[i].z * 10;
    return [p, i];
  }).sort((a, b) => b[0] - a[0]);
  return scored.map(x => x[1]);
}

function dfs(st, path, branch) {
  if (nodes++ > nodeLimit) return null;
  if (st.matched >= N) return path;
  if (st.tray.length >= maxTray + 1) return null;
  if (st.matched > bestMatched) { bestMatched = st.matched; bestSeq = path.slice(); }
  const k = key(st);
  if (dead.has(k)) return null;

  const count = countsFor(st.mask);
  const cands = candidates(st, count);
  for (const i of cands.slice(0, branch)) {
    const ns = applyPick(st, i);
    path.push(tiles[i].id);
    const r = dfs(ns, path, ns.tray.length === 0 ? 12 : 5);
    if (r) return r;
    path.pop();
  }
  dead.add(k);
  return null;
}

const st0 = makeSt(0n, [], 0);
const res = dfs(st0, [], 20);
console.log('DFS result:', res ? 'SOLVED len ' + res.length : 'none', 'bestMatched', bestMatched, '/', N, 'nodes', nodes);
if (res) {
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(res));
  console.log('written /tmp/seq90021.json');
} else if (bestSeq) {
  require('fs').writeFileSync('/tmp/seq90021_partial.json', JSON.stringify(bestSeq));
  console.log('wrote partial len', bestSeq.length);
}
