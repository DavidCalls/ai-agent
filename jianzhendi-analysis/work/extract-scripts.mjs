import fs from 'node:fs';
import path from 'node:path';

const src = '/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2/__APP__/game.js';
const out = '/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/work/scripts';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const s = fs.readFileSync(src, 'utf8');

const MARK = '}({AStar:[function(';
const tableStart = s.indexOf(MARK);
if (tableStart < 0) { console.error('module table not found'); process.exit(1); }
const bodyStart = tableStart + MARK.length - 'AStar:[function('.length;

const modules = [];
const re = /^([A-Za-z0-9_$]+):\[function\(e,t,a\)\{/;
let i = bodyStart;
while (i < s.length) {
  while (i < s.length && /[\s,]/.test(s[i])) i++;
  const m = re.exec(s.slice(i, i + 200));
  if (!m) break;
  const name = m[1];
  const fnStart = i + m[0].length - 1;
  let depth = 0, j = fnStart, inStr = null, esc = false;
  for (; j < s.length; j++) {
    const c = s[j];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === '\\') { esc = true; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { j++; break; } }
  }
  const fnBody = s.slice(fnStart, j);
  const depMatch = /^\s*,\s*\{([^}]*)\}/.exec(s.slice(j, j + 20000));
  const deps = depMatch ? depMatch[1].split(',').map(x => x.trim().replace(/^"|"$/g, '')).filter(Boolean) : [];
  modules.push({ name, fnBody, deps, offset: fnStart });
  i = j + (depMatch ? depMatch[0].length : 0);
  const close = s.indexOf(']', j);
  if (close < 0) break;
  i = close + 1;
}

console.log('modules extracted:', modules.length);
const index = [];
for (const m of modules) {
  const uuidMatch = /cc\._RF\.push\(\s*[^,]+,\s*"([^"]+)"\s*,\s*"([^"]*)"\s*\)/.exec(m.fnBody);
  const uuid = uuidMatch ? uuidMatch[1] : '';
  const label = uuidMatch ? uuidMatch[2] : '';
  const fname = `${m.name}.js`;
  const header = `// module: ${m.name}\n// uuid: ${uuid}\n// label: ${label}\n// deps: ${m.deps.join(', ')}\n`;
  fs.writeFileSync(path.join(out, fname), header + m.fnBody);
  index.push({ name: m.name, uuid, label, deps: m.deps, file: fname, bytes: m.fnBody.length });
}
fs.writeFileSync(path.join(out, '_index.json'), JSON.stringify(index, null, 1));
for (const x of index) console.log(`${x.name}\t${x.label}\t${x.bytes}\t${x.deps.length}`);
