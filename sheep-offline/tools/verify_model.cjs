#!/usr/bin/env node
/* Verify the fast geometry model against SheepEngine.available exactly. */
'use strict';
const E = require('../engine.js');
const maps = require('../original-map-data.js');
const A = require('../original-algorithms.js');

const built = A.buildLevel(maps['90021'], A.defaultSeed);
const tiles = built.tiles || built;
const N = tiles.length;

const covering = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    if (i === j) continue;
    const a = tiles[i], b = tiles[j];
    if (b.z > a.z && Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1) covering[i].push(j);
  }
}

let s = E.create(tiles, { seed: 1, mode: 'practice', level: 2 });
s.rulesVersion = 2; s.mapId = 90021; s.mapWidth = 8; s.mapHeight = 10;
s.stage = 1; s.stageMapIds = [80001, 90021];

const idxOf = new Map(tiles.map((t, i) => [t.id, i]));
const removed = new Set();
let mismatches = 0, checks = 0;

// walk a long random play and compare availability at every step
let seed = 42;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

for (let step = 0; step < 400; step++) {
  // Stop before the round is lost: once the tray holds 7 tiles the engine
  // sets status='lost' and available() returns false for everything, which
  // is a rule about the round, not about tile geometry.
  if (s.status !== 'playing') break;

  // engine availability
  const engAvail = new Set();
  for (const t of s.board) if (E.available(s, t.id)) engAvail.add(t.id);

  // model availability
  const modelAvail = new Set();
  for (let i = 0; i < N; i++) {
    if (removed.has(tiles[i].id)) continue;
    let ok = true;
    for (const c of covering[i]) if (!removed.has(tiles[c].id)) { ok = false; break; }
    if (ok) modelAvail.add(tiles[i].id);
  }

  for (const t of s.board) {
    checks++;
    if (engAvail.has(t.id) !== modelAvail.has(t.id)) {
      mismatches++;
      if (mismatches <= 5) {
        console.log('MISMATCH', t.id, 'engine', engAvail.has(t.id), 'model', modelAvail.has(t.id));
      }
    }
  }

  const avail = [...engAvail];
  if (!avail.length) break;
  const pickId = avail[Math.floor(rnd() * avail.length)];
  // don't pick if it would overflow the tray (that ends the round)
  const cur = s.tray.length;
  const sameType = s.tray.filter(t => t.type === (s.board.find(b => b.id === pickId) || { type: -1 }).type).length;
  if (cur >= 7) break;
  if (cur + 1 >= 7 && sameType < 2) break;
  const next = E.pick(s, pickId);
  if (next === s) break;
  s = next;
  removed.add(pickId);
}

console.log('checks', checks, 'mismatches', mismatches, 'engine status', s.status, 'matched', s.matched);
console.log(mismatches === 0 ? 'MODEL IS EXACT' : 'MODEL IS WRONG');
