// The calf's rules. Run with bun to write whale.json.
import { fileURLToPath } from 'node:url';
import { check, writeResult } from '../.agents/skills/tinycharts/build/check-lib.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url));

export const result = check({
  mmd: HERE + 'whale.mmd',
  init: { closed: false, marked: false },
  guard: { '气泡圈已合上': v => v.closed, '鱼群已标出': v => v.marked },
  effect: {
    '等气泡圈': v => ({ ...v, closed: true }),
    '标出鱼群': v => ({ ...v, marked: true }),
    '再猎一次': () => ({ closed: false, marked: false }),
  },
  rules: [
    { rule: '看清鱼群才能进网', says: '幼崽只有标出鱼群之后，才会进入已经合拢的气泡网。', holds: s => s.at !== 'net' || s.marked },
    { rule: '圈没合上不发信号', says: '母亲要等气泡圈合上，才喊幼崽冲。', holds: s => s.at !== 'call' || s.closed },
  ],
  mutants: { '鱼群已标出': true, '气泡圈已合上': true },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) writeResult(HERE + 'whale.json', result);
