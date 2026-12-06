#!/usr/bin/env node
/* Exact solve from an arbitrary state: is the 153-tile position a dead end?
 *
 * Uses the real SheepEngine rules (engine.js) via require, so the semantics
 * are exactly the game's. Searches by DFS over picks with memoisation.
 */
'use strict';
const E = require('../engine.js');
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

const maxTray = Number(process.env.MAX_TRAY || 6);
const nodeLimit = Number(process.env.NODES || 2000000);

// Build the initial engine state the same way the game does.
let s = E.create(tiles, { seed: 1, mode: 'practice', level: 2 });
s.rulesVersion = 2;
s.mapId = 90021;
s.mapWidth = 8;
s.mapHeight = 10;
s.stage = 1;
s.stageMapIds = [80001, 90021];

console.log('start: total', s.total, 'board', s.board.length);

const dead = new Set();
let nodes = 0;
let bestFound = null;

function key(st) {
  return st.board.map(t => t.id).join(',') + '|' + st.tray.map(t => t.type).join(',');
}

function dfs(st, path) {
  if (nodes++ > nodeLimit) return null;
  if (st.status === 'won') return path;
  if (st.status !== 'playing') return null;
  if (st.tray.length >= maxTray + 1) return null;
  const k = key(st);
  if (dead.has(k)) return null;

  // order: complete triples first
  const tc = {};
  for (const t of st.tray) tc[t.type] = (tc[t.type] || 0) + 1;
  const cands = [...st.board, ...st.buffer]
    .filter(t => E.available(st, t.id))
    .map(t => {
      const c = tc[t.type] || 0;
      let sc = c === 2 ? 1e6 : c === 1 ? 1e5 : 0;
      sc += t.z * 10;
      return { t, sc };
    })
    .sort((a, b) => b.sc - a.sc);

  for (const { t } of cands) {
    const next = E.pick(st, t.id);
    if (next === st) continue;
    path.push(t.id);
    const r = dfs(next, path);
    if (r) return r;
    path.pop();
  }
  dead.add(k);
  return null;
}

const res = dfs(s, []);
console.log('exact result:', res ? 'SOLVED len ' + res.length : 'NO SOLUTION', 'nodes', nodes);
if (res) require('fs').writeFileSync('/tmp/seq90021.json', JSON.stringify(res));
