#!/usr/bin/env node
/* Type-block solver: process one type at a time, picking its 3 tiles
 * consecutively (with the cheapest-support tiles first).
 *
 * The key difference from earlier attempts: when a target tile is blocked, we
 * clear the blocking tiles *immediately* (they go into the tray) rather than
 * deferring. And we always finish the target type before moving on, so the
 * tray never holds more than a couple of types.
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

function newState() {
  return {
    gone: new Uint8Array(N),
    count: Int32Array.from(baseCount),
    tray: [], matched: 0, seq: []
  };
}

function take(s, i) {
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
  return s;
}

/* Clear tiles until target type `ty` has `need` more tiles in the tray.
 * Returns false if impossible / tray overflows.
 */
function pursue(s, ty, need) {
  let guard = 0;
  while (need > 0) {
    if (guard++ > 5000) return false;
    if (s.tray.length >= 7) return false;

    // is there a free tile of this type?
    let pick = -1, bestCost = Infinity;
    for (let i = 0; i < N; i++) {
      if (s.gone[i] || tiles[i].type !== ty || s.count[i] !== 0) continue;
      const c = computeAnc(i).size;
      if (c < bestCost) { bestCost = c; pick = i; }
    }
    if (pick >= 0) { take(s, pick); need--; continue; }

    // otherwise, free a tile of this type by clearing the cheapest blocker
    let target = -1, targetCost = Infinity;
    for (let i = 0; i < N; i++) {
      if (s.gone[i] || tiles[i].type !== ty) continue;
      const c = computeAnc(i).size;
      if (c < targetCost) { targetCost = c; target = i; }
    }
    if (target < 0) return false;

    // pick the blocker of `target` that is free and cheapest
    let blocker = -1, bCost = Infinity;
    for (const c of covering[target]) {
      if (s.gone[c]) continue;
      if (s.count[c] !== 0) continue;   // not free yet
      const cc = computeAnc(c).size;
      if (cc < bCost) { bCost = cc; blocker = c; }
    }
    if (blocker < 0) {
      // target is blocked by a non-free blocker: free that first (recursive-ish)
      let deeper = -1, dCost = Infinity;
      for (const c of covering[target]) {
        if (s.gone[c]) continue;
        const cc = computeAnc(c).size;
        if (cc < dCost) { dCost = cc; deeper = c; }
      }
      if (deeper < 0) return false;
      // we cannot free it directly; try another target of the same type
      blocker = deeper;
      // if deeper is not free, give up on this target and try the next one
      if (s.count[deeper] !== 0) {
        // skip this target entirely
        s.gone[target] = 2; // mark temporarily skipped
        continue;
      }
    }
    take(s, blocker);
  }
  return true;
}

// try every permutation of type order via DFS over the remaining types
const allTypes = [...new Set(tiles.map(t => t.type))].sort((a, b) => a - b);
const typeCost = {};
for (const ty of allTypes) {
  const idxs = [];
  for (let i = 0; i < N; i++) if (tiles[i].type === ty) idxs.push(i);
  const cs = idxs.map(i => computeAnc(i).size).sort((a, b) => a - b);
  typeCost[ty] = cs.slice(0, 3).reduce((a, b) => a + b, 0);
}

function tryOrder(order) {
  const s = newState();
  for (const ty of order) {
    const have = s.tray.filter(t => t === ty).length;
    const need = 3 - have;
    if (need <= 0) continue;
    if (!pursue(s, ty, need)) return { fail: true, matched: s.matched, seq: s.seq, state: s };
  }
  return { fail: s.matched < N, matched: s.matched, seq: s.seq, state: s };
}

// heuristic order: cheapest triple cost first
const byCost = allTypes.slice().sort((a, b) => typeCost[a] - typeCost[b]);
const r1 = tryOrder(byCost);
console.log('cost order:', JSON.stringify(r1).slice(0, 120));

const r2 = tryOrder(byCost.slice().reverse());
console.log('reverse   :', JSON.stringify(r2).slice(0, 120));

// greedy: repeatedly pick the cheapest-cost type that can be completed now
function greedyTypeOrder() {
  const s = newState();
  const order = [];
  while (s.matched < N) {
    // find a type we can complete right now
    let bestTy = -1, bestCost = Infinity;
    for (const ty of allTypes) {
      let freeOfType = 0;
      for (let i = 0; i < N; i++) if (!s.gone[i] && tiles[i].type === ty && s.count[i] === 0) freeOfType++;
      const have = s.tray.filter(t => t === ty).length;
      if (have + freeOfType < 3) continue;
      if (typeCost[ty] < bestCost) { bestCost = typeCost[ty]; bestTy = ty; }
    }
    if (bestTy < 0) break;
    order.push(bestTy);
    if (!pursue(s, bestTy, 3 - s.tray.filter(t => t === bestTy).length)) break;
  }
  return { matched: s.matched, seq: s.seq, order };
}
const r3 = greedyTypeOrder();
console.log('greedy type order:', r3.matched, '/', N, 'order', JSON.stringify(r3.order));
if (r3.matched >= N) {
  require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(r3.seq));
  console.log('SOLVED -> /tmp/seq90021.json');
}
