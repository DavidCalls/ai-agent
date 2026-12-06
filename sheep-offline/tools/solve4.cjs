#!/usr/bin/env node
/* Pyramid-aware solver.
 *
 * The 90021 map is a pyramid: layer z+1 covers nearly all of layer z, and the
 * map narrows toward the top (z=23 has 1 tile). The natural plan is to clear
 * from the top down.
 *
 * Strategy:
 *   - Work layer by layer from the top.
 *   - Within a layer, pick tiles to complete triples.
 *   - Only descend to a lower layer when the current layer's types can no
 *     longer be completed.
 *
 * The search is a DFS over "which type to pursue next", which is a much
 * smaller space than DFS over individual tiles.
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

function solve(opts) {
  const countAbove = Int32Array.from(baseCount);
  const gone = new Uint8Array(N);
  const tray = [];
  const seq = [];
  let matched = 0;
  const nodes = { n: 0 };
  const dead = new Set();

  const key = () => {
    const g = [];
    for (let i = 0; i < N; i++) if (gone[i]) g.push(i);
    return g.join(',') + '|' + tray.join(',');
  };

  const freeIdx = () => {
    const out = [];
    for (let i = 0; i < N; i++) if (!gone[i] && countAbove[i] === 0) out.push(i);
    return out;
  };

  // Pick the tiles of ONE type to complete a triple, in order of cheapest.
  function collectType(ty, want) {
    const picks = [];
    const snapshotTray = tray.slice();
    const snapshotGone = [];
    // simulate collecting `want` tiles of type ty
    let got = 0;
    const local = [];
    for (let iter = 0; iter < N && got < want; iter++) {
      // find the cheapest free tile of this type
      let best = -1, bestCost = Infinity;
      for (let i = 0; i < N; i++) {
        if (gone[i] || tiles[i].type !== ty) continue;
        if (countAbove[i] !== 0) continue;
        if (local.includes(i)) continue;
        if (countAbove[i] < bestCost) { bestCost = countAbove[i]; best = i; }
      }
      if (best < 0) break;
      local.push(best);
      got++;
    }
    return { picks: local, complete: got === want };
  }

  function applyPick(i) {
    const ty = tiles[i].type;
    gone[i] = 1;
    for (const k of tilesAbove[i]) countAbove[k]--;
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

  function undo(i, trayBackup, matchedBackup) {
    gone[i] = 0;
    for (const k of tilesAbove[i]) countAbove[k]++;
    tray.length = 0; tray.push(...trayBackup);
    matched = matchedBackup;
    seq.pop();
  }

  // Type-level DFS: choose which type to advance.
  function dfsType(depth) {
    if (nodes.n++ > 400000) return false;
    if (matched >= N) return true;
    if (tray.length >= MAX_TRAY + 1) return false;
    const k = key();
    if (dead.has(k)) return false;

    const free = freeIdx();
    if (!free.length) { dead.add(k); return false; }

    const tc = {};
    for (const t of tray) tc[t] = (tc[t] || 0) + 1;

    // Candidate types: those with free tiles. Score them.
    const typeFree = new Map();
    for (const i of free) {
      const ty = tiles[i].type;
      if (!typeFree.has(ty)) typeFree.set(ty, []);
      typeFree.get(ty).push(i);
    }

    const candTypes = [...typeFree.entries()].map(([ty, idxs]) => {
      const have = tc[ty] || 0;
      const need = 3 - have;
      // how many tiles of this type are still reachable (free now + blocked)?
      let reachable = 0;
      for (let i = 0; i < N; i++) if (!gone[i] && tiles[i].type === ty) reachable++;
      let s = 0;
      if (have === 2) s += 1e9;
      else if (have === 1) s += 5e8;
      else if (idxs.length >= 3) s += 4e8;          // can clear a triple right now
      else if (idxs.length === 2) s += 2e8;
      else if (idxs.length === 1) s += 5e7;
      // prefer types we can actually finish
      if (reachable < 3) s -= 1e10;
      // prefer low z (top of pyramid)
      s -= Math.min(...idxs.map(i => tiles[i].z)) * 1000;
      return { ty, idxs, s };
    }).sort((a, b) => b.s - a.s);

    for (const { ty, idxs } of candTypes.slice(0, 12)) {
      // try the tiles of this type in cheapest-first order
      const ordered = idxs.slice().sort((a, b) => countAbove[a] - countAbove[b]);
      for (const i of ordered.slice(0, 4)) {
        const trayBackup = tray.slice();
        const matchedBackup = matched;
        applyPick(i);
        if (dfsType(depth + 1)) return true;
        undo(i, trayBackup, matchedBackup);
      }
    }
    dead.add(k);
    return false;
  }

  const ok = dfsType(0);
  return { ok, matched, seq: ok ? seq.slice() : null, nodes: nodes.n };
}

const r = solve();
console.log('matched', r.matched, '/', N, 'nodes', r.nodes, 'ok', r.ok);
if (r.seq) {
  console.log('length', r.seq.length);
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(r.seq));
  console.log('written /tmp/seq90021.json');
}
