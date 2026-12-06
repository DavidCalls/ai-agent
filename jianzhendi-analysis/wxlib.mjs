import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base = '/Users/longjianwei/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/users/e5b937c7412eb3a342542f5a56c777ae/applet/packages';

export function decode(appid, file) {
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

export function readEntries(d) {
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

export function listPackages() {
  const apps = fs.readdirSync(base).filter(d => fs.statSync(path.join(base, d)).isDirectory());
  const out = [];
  for (const appid of apps) {
    for (const ver of fs.readdirSync(path.join(base, appid)).filter(v => fs.statSync(path.join(base, appid, v)).isDirectory())) {
      const dir = path.join(base, appid, ver);
      for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.wxapkg'))) {
        out.push({ appid, ver, file: f, path: path.join(dir, f) });
      }
    }
  }
  return out;
}
