#!/usr/bin/env node
/* Reachability analysis: which tiles of a given type can be collected?
 *
 * A tile can be collected if every tile above it is collected first. So the
 * set of collectable tiles of a type depends on the whole board state, but we
 * can compute, for the CURRENT free set, which types are "finishable":
 *
 *   finishable(type) = there are >= 3 tiles of that type that can all be
 *   collected without exceeding the tray budget.
 *
 * A practical and sound relaxation:
 *   - tiles that are free now: collectable immediately
 *   - a blocked tile becomes collectable once its covering set is cleared;
 *     approximate the cost by the number of covering tiles.
 *
 * We use a DP over "cost to collect" for each type: repeatedly take the
 * cheapest available tile of that type, paying for the tiles that must be
 * removed first (which are themselves of other types).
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

// "must collect first" DAG: to collect tile i you must collect every tile
// that covers it. Count of tiles covering i, transitively, is the cost.
const transitiveCover = new Int32Array(N);
{
  // count distinct ancestors per node via DFS with memo on the DAG
  const anc = new Array(N);
  const compute = (i, seen = new Set()) => {
    if (anc[i]) return anc[i];
    const s = new Set();
    for (const c of covering[i]) {
      s.add(c);
      for (const a of compute(c)) s.add(a);
    }
    anc[i] = s;
    return s;
  };
  for (let i = 0; i < N; i++) compute(i);
  for (let i = 0; i < N; i++) transitiveCover[i] = anc[i].size;
}

console.log('transitive covering counts: min', Math.min(...transitiveCover), 'max', Math.max(...transitiveCover));

// For each type, the 3 tiles with the SMALLEST transitive cover -> the
// cheapest way to assemble a triple of that type.
const byType = new Map();
for (let i = 0; i < N; i++) {
  if (!byType.has(tiles[i].type)) byType.set(tiles[i].type, []);
  byType.get(tiles[i].type).push(i);
}
console.log('\ntype: cheapest triple (transitive costs) -> total cost to assemble');
const costs = {};
for (const [ty, idxs] of [...byType.entries()].sort((a, b) => a[0] - b[0])) {
  const cs = idxs.map(i => transitiveCover[i]).sort((a, b) => a - b);
  const total = cs.slice(0, 3).reduce((a, b) => a + b, 0);
  costs[ty] = total;
  console.log(`  ${String(ty).padStart(2)}: [${cs.slice(0, 5).join(',')}] tripleCost=${total}  n=${idxs.length}`);
}
console.log('\ncheapest types:', Object.entries(costs).sort((a, b) => a[1] - b[1]).slice(0, 8).map(([k, v]) => `${k}:${v}`).join(' '));
