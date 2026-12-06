#!/usr/bin/env node
/* Complete solver: search over the ORDER OF TYPE TRIPLES.
 *
 * Formulation: a winning play is a sequence of 79 triple-groups. Each group
 * collects 3 tiles of one type. Within a group, tiles are collected one at a
 * time; between groups, any tile already collected may be re-... no.
 *
 * Key: a tile can only be collected when nothing covers it. So collecting a
 * triple of type T may require first collecting covering tiles of OTHER
 * types. Those other tiles then belong to their own groups, and a group can
 * be "split": part of its tiles collected early (as support), the rest later.
 *
 * We therefore search over the sequence of groups, where a group may be
 * completed in pieces. Concretely we search over pick sequences but the
 * branching factor is over TYPES (which type to advance next), which is
 * ~15x smaller than over tiles.
 *
 * Complete search with memo on (removedMask, trayTypes).
 */
'use strict';
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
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
const bit = i => 1n << BigInt(i);

function countsFor(mask) {
  const c = Int32Array.from(baseCount);
  for (let i = 0; i < N; i++) if ((mask >> BigInt(i)) & 1n) for (const k of tilesAbove[i]) c[k]--;
  return c;
}

let nodes = 0;
const LIMIT = Number(process.env.LIMIT || 8000000);
const dead = new Set();

/* Which types are "in progress" (some tiles in tray) and which tiles remain.
 * We branch on TYPE: pick the type to advance, then which of its free tiles
 * to take (or, if none free, which blocking tile to clear).
 */
function solve(mask, tray, matched, seq, depth) {
  if (nodes++ > LIMIT) return null;
  if (matched >= N) return seq;
  if (tray.length >= MAX_TRAY + 1) return null;

  const key = mask.toString(16) + '|' + tray.join(',');
  if (dead.has(key)) return null;

  const count = countsFor(mask);
  const tc = new Int32Array(16);
  for (const t of tray) tc[t]++;
  const rem = new Int32Array(16);
  for (let i = 0; i < N; i++) if (!((mask >> BigInt(i)) & 1n)) rem[tiles[i].type]++;

  // ---- candidate types to advance ----
  const typeCandidates = [];
  for (let ty = 0; ty < 16; ty++) {
    if (rem[ty] === 0) continue;
    const need = 3 - tc[ty];
    if (need <= 0) continue;                 // already satisfied
    if (rem[ty] < need) continue;           // impossible
    // is there a free tile of this type, or a free tile covering one?
    let freeOwn = 0, freeHelper = 0;
    for (let i = 0; i < N; i++) {
      if ((mask >> BigInt(i)) & 1n) continue;
      if (tiles[i].type === ty && count[i] === 0) freeOwn++;
    }
    if (!freeOwn) {
      // is there a free tile that covers a tile of this type?
      for (let i = 0; i < N; i++) {
        if ((mask >> BigInt(i)) & 1n) continue;
        if (count[i] !== 0) continue;
        if (tilesAbove[i].some(t => tiles[t].type === ty)) { freeHelper++; break; }
      }
    }
    if (!freeOwn && !freeHelper) continue;
    // prefer: finish a type already in the tray, then cheap types
    let rank = (tc[ty] > 0 ? 1000 : 0) + (freeOwn >= need ? 500 : 0) + (need === 1 ? 100 : 0);
    typeCandidates.push({ ty, rank });
  }
  typeCandidates.sort((a, b) => b.rank - a.rank);

  for (const { ty } of typeCandidates) {
    const need = 3 - tc[ty];
    // tiles of this type that are free, cheapest first
    const own = [];
    for (let i = 0; i < N; i++) {
      if ((mask >> BigInt(i)) & 1n) continue;
      if (tiles[i].type !== ty || count[i] !== 0) continue;
      own.push(i);
    }
    own.sort((a, b) => tiles[a].z - tiles[b].z);
    for (const i of own) {
      const r = step(mask, tray, matched, seq, i, ty);
      if (r) return r;
    }
    // if no free tile of this type, clear a helper that covers one
    if (!own.length) {
      const helpers = [];
      for (let i = 0; i < N; i++) {
        if ((mask >> BigInt(i)) & 1n) continue;
        if (count[i] !== 0) continue;
        if (!tilesAbove[i].some(t => tiles[t].type === ty)) continue;
        helpers.push(i);
      }
      helpers.sort((a, b) => tiles[a].z - tiles[b].z);
      for (const i of helpers) {
        const r = step(mask, tray, matched, seq, i, tiles[i].type);
        if (r) return r;
      }
    }
  }

  dead.add(key);
  return null;
}

function step(mask, tray, matched, seq, i, ty) {
  let at = -1;
  for (let j = 0; j < tray.length; j++) if (tray[j] === ty) at = j;
  const t2 = tray.slice();
  t2.splice(at < 0 ? t2.length : at + 1, 0, ty);
  let m2 = matched;
  if (t2.filter(t => t === ty).length >= 3) {
    let seen = 0;
    const f = t2.filter(t => { if (t === ty && seen < 3) { seen++; return false; } return true; });
    m2 += 3;
    t2.length = 0; t2.push(...f);
  }
  if (t2.length > MAX_TRAY) return null;
  const seq2 = seq.concat(tiles[i].id);
  return solve(mask | bit(i), t2, m2, seq2, 0);
}

const res = solve(0n, [], 0, [], 0);
console.log('type-group DFS:', res ? 'SOLVED len ' + res.length : 'no solution', 'nodes', nodes);
if (res) {
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(res));
  console.log('written /tmp/seq90021.json');
}
