#!/usr/bin/env node
/* Constructive layer-by-layer solver.
 *
 * Idea: clear the pyramid from the top. At any moment, work on the lowest
 * (top-most) layers first. Within a layer, types repeat, so we can usually
 * assemble triples from a single layer.
 *
 * If a layer's tiles cannot be assembled into triples (because a type's 3
 * tiles are split across layers), we interleave: take the 2 free tiles of a
 * type plus 1 from below.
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

function simulate(pickOrder) {
  const countAbove = Int32Array.from(baseCount);
  const gone = new Uint8Array(N);
  const tray = [];
  let matched = 0;
  for (const id of pickOrder) {
    const i = tiles.findIndex(t => t.id === id);
    if (i < 0 || gone[i] || countAbove[i] !== 0) return { fail: 'pick invalid', id };
    gone[i] = 1;
    for (const k of tilesAbove[i]) countAbove[k]--;
    const ty = tiles[i].type;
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
    if (tray.length > MAX_TRAY) return { fail: 'tray full', id, matched, step: pickOrder.indexOf(id) };
  }
  return { ok: matched >= N, matched };
}

// ---------------------------------------------------------------------------
// Planner: iterate over "target type" orderings.
// ---------------------------------------------------------------------------
function plan(orderTypes) {
  const countAbove = Int32Array.from(baseCount);
  const gone = new Uint8Array(N);
  const tray = [];
  const seq = [];
  let matched = 0;

  const tc = () => { const c = {}; for (const t of tray) c[t] = (c[t] || 0) + 1; return c; };

  for (const target of orderTypes) {
    let need = 3 - (tc()[target] || 0);
    if (need <= 0) continue;
    while (need > 0) {
      // cheapest free tile of this type
      let best = -1, bestZ = Infinity;
      for (let i = 0; i < N; i++) {
        if (gone[i] || tiles[i].type !== target || countAbove[i] !== 0) continue;
        if (tiles[i].z < bestZ) { bestZ = tiles[i].z; best = i; }
      }
      if (best < 0) {
        // not free: free it by clearing tiles above it (lowest z first)
        let guard = 0;
        while (best < 0 && guard++ < 400) {
          // find a free tile that covers some tile of the target type
          let helper = -1, helperZ = Infinity;
          for (let i = 0; i < N; i++) {
            if (gone[i] || countAbove[i] !== 0) continue;
            const helps = tilesAbove[i].some(t => tiles[t].type === target);
            if (helps && tiles[i].z < helperZ) { helperZ = tiles[i].z; helper = i; }
          }
          if (helper < 0) break;
          // take the helper
          gone[helper] = 1;
          for (const k of tilesAbove[helper]) countAbove[k]--;
          const hty = tiles[helper].type;
          let at = -1;
          for (let j = 0; j < tray.length; j++) if (tray[j] === hty) at = j;
          tray.splice(at < 0 ? tray.length : at + 1, 0, hty);
          const same = tray.filter(t => t === hty).length;
          if (same >= 3) {
            let seen = 0;
            const f = tray.filter(t => { if (t === hty && seen < 3) { seen++; return false; } return true; });
            matched += 3;
            tray.length = 0; tray.push(...f);
          }
          seq.push(tiles[helper].id);
          if (tray.length > MAX_TRAY) return { fail: 'tray full', seq, matched };
        }
        if (best < 0) break;
      }
      // take the target tile
      gone[best] = 1;
      for (const k of tilesAbove[best]) countAbove[k]--;
      let at = -1;
      for (let j = 0; j < tray.length; j++) if (tray[j] === target) at = j;
      tray.splice(at < 0 ? tray.length : at + 1, 0, target);
      const same = tray.filter(t => t === target).length;
      if (same >= 3) {
        let seen = 0;
        const f = tray.filter(t => { if (t === target && seen < 3) { seen++; return false; } return true; });
        matched += 3;
        tray.length = 0; tray.push(...f);
      }
      seq.push(tiles[best].id);
      if (tray.length > MAX_TRAY) return { fail: 'tray full', seq, matched };
      need = 3 - (tc()[target] || 0);
    }
  }
  return { seq, matched, fail: matched >= N ? null : 'incomplete' };
}

// --- try several type orders
const types = [...new Set(tiles.map(t => t.type))].sort((a, b) => a - b);
const orders = [
  ['asc', types.slice()],
  ['desc', types.slice().reverse()],
  ['byFreeStart', types.slice().sort((a, b) => {
    const fa = tiles.filter(t => t.type === a && covering[tiles.indexOf(t)].length === 0).length;
    const fb = tiles.filter(t => t.type === b && covering[tiles.indexOf(t)].length === 0).length;
    return fb - fa;
  })],
];

for (const [name, order] of orders) {
  const r = plan(order);
  const v = r.fail ? { fail: r.fail, matched: r.matched } : simulate(r.seq);
  console.log(`order ${name}: matched ${r.matched}/${N} ${JSON.stringify(v).slice(0, 120)}`);
  if (!r.fail && v.ok) {
    require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(r.seq));
    console.log('SOLVED, written /tmp/seq90021.json');
    break;
  }
}
