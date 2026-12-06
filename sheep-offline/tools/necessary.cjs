#!/usr/bin/env node
/* Is map 90021 solvable at all? Necessary-condition analysis.
 *
 * Consider the "free set" F (tiles with nothing above them). A type can be
 * completed only if 3 of its tiles can be collected. Collecting a blocked
 * tile requires removing everything above it.
 *
 * A necessary condition for solvability: the map must admit an order in
 * which every type's 3 tiles are collected. We test a relaxed version:
 * can we find ANY sequence (ignoring the tray limit) that clears the board?
 * If the relaxed problem has no solution, the map is unsolvable and the
 * best we can do is use props (shuffle) to change the type layout.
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

// RELAXED problem: ignore the tray limit (allow unlimited buffer) and only
// require that every tile of every type is eventually collected, with the
// constraint that a type's tiles are collected consecutively? No --
// Relaxation A: just remove all tiles (trivially solvable).
//
// Useful relaxation: at every point, the set of free tiles must allow
// progress. Let's instead check: can we order the tiles so that tiles are
// removed in triples of the same type, respecting the covering constraint?
// This is a scheduling problem. Use a DFS over "which type's triple next".
//
// State: removed mask. Choose a type whose 3 tiles can all be made free by
// removing only tiles of that type... no, removing blockers of other types
// breaks the triple grouping.
//
// Real relaxed problem: we can remove ANY free tile into an infinite buffer.
// Then we need to schedule so that at the end, each type's tiles were taken
// in triples consecutively in the buffer. Equivalent to: order the removals
// so that the sequence can be partitioned into consecutive same-type triples
// (ignoring the 7-slot limit).
//
// We search with DFS over that constraint.

const mask = (() => {
  let m = 0n;
  for (let i = 0; i < N; i++) m |= 1n << BigInt(i);
  return m;
})();

function countsFor(rm) {
  const c = new Int32Array(N);
  for (let i = 0; i < N; i++) c[i] = covering[i].length;
  for (let i = 0; i < N; i++) if ((rm >> BigInt(i)) & 1n) for (const k of tilesAbove[i]) c[k]--;
  return c;
}

let nodes = 0;
const LIMIT = 3000000;

function dfs(rm, need, target, buf) {
  // need: how many more tiles of `target` to collect (0..2), or -1 to pick a new target
  if (nodes++ > LIMIT) return null;
  if (rm === 0n) return [];
  const c = countsFor(rm);

  if (target >= 0 && need === 0) {
    // triple complete; pick the next type
    target = -1;
  }

  if (target < 0) {
    // choose a type that has free tiles
    const freeOfType = new Int32Array(16);
    for (let i = 0; i < N; i++) if (!((rm >> BigInt(i)) & 1n) && c[i] === 0) freeOfType[tiles[i].type]++;
    const types = [];
    for (let ty = 0; ty < 16; ty++) if (freeOfType[ty] > 0) types.push(ty);
    types.sort((a, b) => freeOfType[b] - freeOfType[a]);
    for (const ty of types) {
      // collect 3 tiles of this type: first one must be free now
      const r = collectType(rm, c, ty, 3);
      if (r) return r;
    }
    return null;
  }

  // need more tiles of `target`: pick a free one (we may need to clear blockers
  // of other types, which is allowed since the buffer is infinite here --
  // but those blockers must also eventually form triples, so we treat them as
  // "interleaved", which breaks the triple grouping. To keep it sound we
  // only allow removing free tiles of the target type OR free tiles that
  // can serve as the other members of a triple.
  const free = [];
  for (let i = 0; i < N; i++) if (!((rm >> BigInt(i)) & 1n) && c[i] === 0 && tiles[i].type === target) free.push(i);
  if (!free.length) {
    // we must clear a blocker; allow it but then the triple grouping is
    // violated -> treat as unsound, so we skip
    return null;
  }
  for (const i of free) {
    const r = dfs(rm | (1n << BigInt(i)), need - 1, target, buf);
    if (r) return [i, ...r];
  }
  return null;
}

function collectType(rm, c, ty, want) {
  // collect `want` tiles of type ty, each time removing blockers as needed
  let r = rm;
  let cc = c;
  const picked = [];
  for (let k = 0; k < want; k++) {
    let best = -1;
    for (let i = 0; i < N; i++) {
      if ((r >> BigInt(i)) & 1n) continue;
      if (tiles[i].type !== ty) continue;
      if (cc[i] === 0) { best = i; break; }
    }
    if (best < 0) return null;
    r |= 1n << BigInt(best);
    for (const kk of tilesAbove[best]) cc[kk]--;
    picked.push(best);
  }
  const rest = dfs(r, 0, ty, picked);
  return rest ? [...picked, ...rest] : null;
}

const r = dfs(mask, -1, -1, []);
console.log('relaxed (triple-grouped, no tray limit):', r ? 'SOLVABLE' : 'no solution found', 'nodes', nodes);
