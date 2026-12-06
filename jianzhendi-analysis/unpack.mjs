import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { decode, readEntries, listPackages } from './wxlib.mjs';

const root = '/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis';
const target = process.argv[2]; // appid
const outRoot = path.join(root, 'extracted', target);
fs.mkdirSync(outRoot, { recursive: true });

const manifest = { appid: target, records: [] };
for (const p of listPackages().filter(x => x.appid === target)) {
  let d;
  try { d = decode(p.appid, p.path); } catch (e) { console.log('decode fail', p.file, e.message); continue; }
  const es = readEntries(d);
  if (!es) { console.log('bad header', p.file); continue; }
  const out = path.join(outRoot, p.ver, p.file.replace('.wxapkg', ''));
  const rec = { file: p.file, source: p.path, source_sha256: crypto.createHash('sha256').update(fs.readFileSync(p.path)).digest('hex'), entries: [] };
  for (const e of es) {
    const dst = path.resolve(out, e.name.replace(/^\/+/, ''));
    if (!dst.startsWith(out + path.sep)) { console.log('unsafe', e.name); continue; }
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.writeFileSync(dst, e.bytes);
    rec.entries.push({ name: e.name, offset: e.offset, size: e.size, sha256: crypto.createHash('sha256').update(e.bytes).digest('hex') });
  }
  manifest.records.push(rec);
  console.log(p.file, es.length, 'entries ->', out);
}
fs.writeFileSync(path.join(root, `manifest-${target}.json`), JSON.stringify(manifest, null, 2));
