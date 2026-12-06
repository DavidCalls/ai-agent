import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base = '/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/packages';

function decode(appid, file) {
  const original = fs.readFileSync(file);
  let d = original;
  if (d.subarray(0, 6).toString() === 'V1MMWX') {
    const key = crypto.pbkdf2Sync(appid, 'saltiest', 1000, 32, 'sha1');
    const dec = crypto.createDecipheriv('aes-256-cbc', key, Buffer.from('the iv: 16 bytes'));
    dec.setAutoPadding(false);
    const head = Buffer.concat([dec.update(d.subarray(6, 1030)), dec.final()]).subarray(0, 1023);
    const tail = Buffer.from(d.subarray(1030));
    for (let i = 0; i < tail.length; i++) tail[i] ^= appid.charCodeAt(appid.length - 2);
    d = Buffer.concat([head, tail]);
  }
  return d;
}

function entries(d) {
  if (d[0] !== 0xbe || d[13] !== 0xed) return null;
  const count = d.readUInt32BE(14);
  let pos = 18;
  const out = [];
  for (let i = 0; i < count; i++) {
    const len = d.readUInt32BE(pos); pos += 4;
    const name = d.subarray(pos, pos + len).toString(); pos += len;
    const offset = d.readUInt32BE(pos), size = d.readUInt32BE(pos + 4); pos += 8;
    out.push({ name, offset, size, bytes: d.subarray(offset, offset + size) });
  }
  return out;
}

const apps = fs.readdirSync(base).filter(d => fs.statSync(path.join(base, d)).isDirectory());
for (const appid of apps) {
  const vers = fs.readdirSync(path.join(base, appid)).filter(v => fs.statSync(path.join(base, appid, v)).isDirectory());
  for (const ver of vers) {
    const dir = path.join(base, appid, ver);
    for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.wxapkg'))) {
      const fp = path.join(dir, f);
      let info = { appid, ver, file: f, size: fs.statSync(fp).size, encrypted: false };
      try {
        const raw = fs.readFileSync(fp);
        info.encrypted = raw.subarray(0, 6).toString() === 'V1MMWX';
        const d = decode(appid, fp);
        const es = entries(d);
        if (!es) { console.log(JSON.stringify(info), 'NOHEADER'); continue; }
        info.entries = es.length;
        const picks = es.filter(e => /\/(app-config|game|project)\.json$/i.test(e.name) || /app-config/i.test(e.name));
        for (const p of picks.slice(0, 3)) {
          const txt = p.bytes.toString('utf8').slice(0, 600);
          info.meta = info.meta || {};
          info.meta[p.name] = txt;
        }
        // sample all file names for identification keywords
        const names = es.map(e => e.name);
        info.nameSample = names.filter(n => /\.(js|json)$/i.test(n)).slice(0, 25);
      } catch (e) {
        info.error = String(e);
      }
      console.log(JSON.stringify(info, null, 1));
    }
  }
}
