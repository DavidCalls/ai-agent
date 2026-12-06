// Cocos Creator compressed-uuid decoder (base64 variant) -> canonical uuid string.
const BASE64_KEYS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const BASE64_VALUES = new Array(128).fill(-1);
for (let i = 0; i < BASE64_KEYS.length; i++) BASE64_VALUES[BASE64_KEYS.charCodeAt(i)] = i;

/**
 * Decompress a shortened uuid string into the canonical 36-char uuid.
 * Cocos stores: first 5 chars = hex prefix, remaining chars = base64 of the tail.
 */
export function decompressUuid(shortUuid) {
  if (shortUuid.length === 36) return shortUuid;
  const HexChars = '0123456789abcdef';
  const UuidTemplate = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const UuidTemplateIndex = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const Indices = UuidTemplateIndex;
  const IndicesLength = Indices.length;
  shortUuid = shortUuid.replace(/-/g, '');
  let base64Length = shortUuid.length;
  if (base64Length < 2) throw new Error('Invalid UUID length');
  const base64 = shortUuid.replace(/\//g, '_');
  // The first 5 characters are hex, the rest is base64.
  const hex = shortUuid.slice(0, 5);
  const tail = shortUuid.slice(5);
  let hexStr = '';
  for (let i = 0; i < 5; i++) {
    const c = hex.charCodeAt(i);
    const v = HexChars.indexOf(String.fromCharCode(c));
    if (v < 0) throw new Error('Invalid hex char');
    hexStr += HexChars[v];
  }
  // base64 tail -> bytes (12 bits per 2 chars -> 3 hex chars)
  let out = hexStr;
  for (let i = 0; i + 1 < tail.length; i += 2) {
    const a = BASE64_VALUES[tail.charCodeAt(i)];
    const b = BASE64_VALUES[tail.charCodeAt(i + 1)];
    if (a < 0 || b < 0) throw new Error('Invalid base64 char');
    const v = (a << 6) | b;
    out += v.toString(16).padStart(3, '0');
  }
  // out currently: 5 hex + 3*n hex ; canonical uuid is 8-4-4-4-12
  const h = out.padEnd(32, '0').slice(0, 32);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20, 32)}`;
}

if (process.argv[2]) {
  const s = process.argv[2];
  try { console.log(s, '->', decompressUuid(s)); }
  catch (e) { console.log(s, 'ERR', e.message); }
}
