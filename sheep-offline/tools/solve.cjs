#!/usr/bin/env node
/* Local solver for the offline sheep game.
 *
 * Mirrors SheepEngine rules exactly:
 *   - a board tile is pickable when no tile with a higher z overlaps it
 *     (|dx| < 1 && |dy| < 1)
 *   - the tray holds 7 slots; the round is lost at 7
 *   - picking a 3rd tile of a type removes all three
 *   - tiles are inserted into the tray after the last tile of the same type
 *
 * Usage: node solve.cjs [mapId] [--max-tray N] [--json]
 */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const args = process.argv.slice(2);
const mapId = args.find(a => /^\d+$/.test(a)) || '90021';
const maxTrayArg = args.includes('--max-tray') ? Number(args[args.indexOf('--max-tray') + 1]) : 6;
const asJson = args.includes('--json');

const built = A.buildLevel(maps[mapId], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

// covering[i] = indices of tiles above i that overlap it
const covering = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (i === j) continue;
    const a = tiles[i], b = tiles[j];
    if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) covering[i].push(j);
  }
}

// count above[t] = number of covering tiles still present
const countAbove = new Int32Array(N);
for (let i = 0; i < N; i++) countAbove[i] = covering[i].length;

// tilesAbove[j] = indices covered by j (so removing j decrements their counters)
const tilesAbove = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) for (const j of covering[i]) tilesAbove[j].push(i);

function createState() {
  return {
    gone: new Uint8Array(N),
    tray: [],        // array of types
    matched: 0,
    moved: 0
  };
}

function isFree(st, i) {
  return !st.gone[i] && countAbove[i] === 0;
}

function removeTile(st, i) {
  st.gone[i] = 1;
  st.moved++;
  for (const k of tilesAbove[i]) countAbove[k]--;
}

function trayCounts(tray) {
  const c = new Int32Array(16);
  for (const t of tray) c[t]++;
  return c;
}

function applyPick(st, i) {
  const type = tiles[i].type;
  removeTile(st, i);
  // insert after the last tile of the same type
  let at = -1;
  for (let j = 0; j < st.tray.length; j++) if (st.tray[j] === type) at = j;
  st.tray.splice(at < 0 ? st.tray.length : at + 1, 0, type);
  // remove a triple
  const c = trayCounts(st.tray);
  if (c[type] >= 3) {
    let seen = 0;
    st.tray = st.tray.filter(t => { if (t === type && seen < 3) { seen++; return false; } return true; });
    st.matched += 3;
  }
}

// restore counters when backtracking
function undoPick(st, i, trayBackup, matchedBackup) {
  st.gone[i] = 0;
  st.moved--;
  for (const k of tilesAbove[i]) countAbove[k]++;
  st.tray = trayBackup;
  st.matched = matchedBackup;
}

function remainingCounts(st) {
  const r = new Int32Array(16);
  for (let i = 0; i < N; i++) if (!st.gone[i]) r[tiles[i].type]++;
  return r;
}

function freeList(st) {
  const out = [];
  for (let i = 0; i < N; i++) if (!st.gone[i] && countAbove[i] === 0) out.push(i);
  return out;
}

function orderCandidates(st) {
  const tc = trayCounts(st.tray);
  const rem = remainingCounts(st);
  const out = [];
  for (let i = 0; i < N; i++) {
    if (st.gone[i] || countAbove[i] !== 0) continue;
    const ty = tiles[i].type;
    let s = 0;
    if (tc[ty] === 2) s += 1e7;
    else if (tc[ty] === 1) s += 3e6;
    else if (rem[ty] === 2) s += 2.5e6;
    else if (rem[ty] === 3) s += 2e6;
    else if (rem[ty] === 4) s += 1.5e6;
    else if (rem[ty] === 5) s += 1e6;
    else if (rem[ty] === 6) s += 6e5;
    s += tiles[i].z * 1000;
    out.push([s, i]);
  }
  out.sort((a, b) => b[0] - a[0]);
  return out.map(x => x[1]);
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------
const MAX_TRAY = maxTrayArg;
let nodes = 0;
const NODE_LIMIT = 8000000;
const dead = new Set();

// key = sorted gone indices + tray
function key(st) {
  const g = [];
  for (let i = 0; i < N; i++) if (st.gone[i]) g.push(i);
  return g.join(',') + '|' + st.tray.join(',');
}

function dfs(st, path, branchLimit) {
  if (nodes++ > NODE_LIMIT) return null;
  if (st.matched >= N) return path;
  if (st.tray.length >= MAX_TRAY) return null;

  const k = key(st);
  if (dead.has(k)) return null;

  const cands = orderCandidates(st);
  let explored = 0;
  for (const i of cands) {
    if (explored++ >= branchLimit) break;
    const trayBackup = st.tray.slice();
    const matchedBackup = st.matched;
    applyPick(st, i);
    if (st.tray.length >= MAX_TRAY && trayCounts(st.tray)[tiles[i].type] < 3) {
      undoPick(st, i, trayBackup, matchedBackup);
      continue;
    }
    path.push(tiles[i].id);
    const r = dfs(st, path, st.tray.length === 0 ? 20 : 6);
    if (r) return r;
    path.pop();
    undoPick(st, i, trayBackup, matchedBackup);
  }
  dead.add(k);
  return null;
}

const t0 = Date.now();
const st = createState();
const res = dfs(st, [], 20);
const ms = Date.now() - t0;

const out = {
  mapId, tiles: N, found: !!res, len: res ? res.length : 0,
  nodes, deadStates: dead.size, ms, maxTray: MAX_TRAY,
  matched: st.matched
};

if (asJson) {
  console.log(JSON.stringify({ ...out, seq: res }));
} else {
  console.log(JSON.stringify(out, null, 2));
  if (res) console.log(res.join('\n'));
}
