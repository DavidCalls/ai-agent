#!/usr/bin/env node
/* Inspect the beam's best terminal state: what is left, why is it stuck? */
'use strict';
const fs = require('fs');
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

// Replay the best sequence found by the beam (if present) and report the end state.
const seqFile = process.argv[2] || '/tmp/seq90021.json';
if (!fs.existsSync(seqFile)) { console.log('no sequence file'); process.exit(0); }
const seq = JSON.parse(fs.readFileSync(seqFile, 'utf8'));

const countAbove = Int32Array.from(baseCount);
const gone = new Uint8Array(N);
const tray = [];
let matched = 0;
const idxOf = new Map(tiles.map((t, i) => [t.id, i]));

for (const id of seq) {
  const i = idxOf.get(id);
  if (i === undefined) { console.log('unknown id', id); break; }
  if (gone[i] || countAbove[i] !== 0) { console.log('INVALID pick at', id); break; }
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
}

console.log('replayed', seq.length, 'picks -> matched', matched, '/', N, 'tray', JSON.stringify(tray));

// end state analysis
const freeByType = {}, remByType = {};
for (let i = 0; i < N; i++) {
  if (gone[i]) continue;
  remByType[tiles[i].type] = (remByType[tiles[i].type] || 0) + 1;
  if (countAbove[i] === 0) freeByType[tiles[i].type] = (freeByType[tiles[i].type] || 0) + 1;
}
const tc = {};
for (const t of tray) tc[t] = (tc[t] || 0) + 1;

console.log('\ntype: inTray / remaining / freeNow / need / verdict');
for (let ty = 0; ty < 16; ty++) {
  if (!remByType[ty] && !tc[ty]) continue;
  const need = 3 - (tc[ty] || 0);
  const free = freeByType[ty] || 0;
  const rem = remByType[ty] || 0;
  let verdict;
  if (need <= 0) verdict = 'done';
  else if (rem < need) verdict = 'IMPOSSIBLE';
  else if (free >= need) verdict = 'ok-now';
  else if (free > 0) verdict = 'partial';
  else verdict = 'blocked';
  console.log(`  ${String(ty).padStart(2)}: tray=${tc[ty] || 0} rem=${String(rem).padStart(2)} free=${free} need=${need}  ${verdict}`);
}
const freeTotal = Object.values(freeByType).reduce((a, b) => a + b, 0);
console.log('\nfree tiles now:', freeTotal, ' tray len:', tray.length);
