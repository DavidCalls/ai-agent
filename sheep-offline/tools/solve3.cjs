#!/usr/bin/env node
/* Solver with reachability-aware candidate selection.
 *
 * Key idea (learned from diagnose.cjs): a type is only worth opening if all
 * three of its tiles can actually be collected. "Collectable" means the tile
 * is free, or every tile above it can be cleared without using more tray
 * space than we have.
 *
 * We approximate collectability with a layered "how many tiles must be removed
 * to free this tile" cost, and require that a type's three cheapest tiles
 * have a combined cost we can afford.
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

// ---------------------------------------------------------------------------
// Cost of freeing a tile = number of tiles that must be removed first
// (transitively). We approximate with the direct covering count, which is
// already informative.
// ---------------------------------------------------------------------------

function run(name, opts) {
  const { maxTray = 6, requireCompletable = true, mode = 'best' } = opts;
  const countAbove = Int32Array.from(baseCount);
  const gone = new Uint8Array(N);
  const tray = [];
  let matched = 0, steps = 0, stuck = null;
  const seq = [];

  const remOf = () => {
    const r = new Int32Array(16);
    for (let i = 0; i < N; i++) if (!gone[i]) r[tiles[i].type]++;
    return r;
  };
  const tcOf = () => {
    const c = new Int32Array(16);
    for (const t of tray) c[t]++;
    return c;
  };
  const freeOf = (ty) => {
    let n = 0;
    for (let i = 0; i < N; i++) if (!gone[i] && countAbove[i] === 0 && tiles[i].type === ty) n++;
    return n;
  };
  // tiles of this type still reachable with their covering cost
  const reachableOf = (ty) => {
    const out = [];
    for (let i = 0; i < N; i++) {
      if (gone[i] || tiles[i].type !== ty) continue;
      out.push({ i, cost: countAbove[i] });
    }
    return out;
  };

  for (; steps < N; steps++) {
    const tc = tcOf();
    const rem = remOf();
    const cands = [];

    for (let i = 0; i < N; i++) {
      if (gone[i] || countAbove[i] !== 0) continue;
      const ty = tiles[i].type;
      const have = tc[ty];

      // Can we finish this type? Need (3 - have) more tiles of this type.
      const need = 3 - have;
      let ok = true;
      if (requireCompletable && need > 0) {
        const reach = reachableOf(ty);
        if (reach.length < need) ok = false;
        else {
          // the cheapest `need` tiles must be plausibly collectable
          reach.sort((a, b) => a.cost - b.cost);
          const freeNow = reach.filter(r => r.cost === 0).length;
          if (freeNow < need && have > 0) ok = false;
        }
      }

      let s = 0;
      if (have === 2) s += 1e9;
      else if (have === 1) s += 1e8;
      else {
        const openTypes = new Set(tray).size;
        s -= (openTypes === 0 ? 0 : 3e6 * openTypes);
      }
      // prefer types we can finish soon: fewest tiles left, most free
      s -= rem[ty] * 1000;
      s += freeOf(ty) * 100000;
      s += tiles[i].z * 10;
      if (!ok) s -= 1e12;
      cands.push([s, i]);
    }

    if (!cands.length) { stuck = 'no free tiles'; break; }
    cands.sort((a, b) => b[0] - a[0]);
    const i = cands[0][1];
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
    if (tray.length >= maxTray + 1) { stuck = 'tray full'; break; }
  }
  console.log(`${name.padEnd(40)} matched ${String(matched).padStart(3)}/${N}  steps ${String(steps).padStart(3)}  tray ${tray.length}  ${stuck || 'CLEARED'}`);
  return { matched, stuck, seq };
}

run('greedy (baseline E)', { requireCompletable: false });
run('require completable', { requireCompletable: true });
run('require completable, maxTray 5', { requireCompletable: true, maxTray: 5 });
run('require completable, maxTray 4', { requireCompletable: true, maxTray: 4 });
