#!/usr/bin/env python3
"""Extract every sprite frame of the cybersh (坚守阵地) game into individual PNGs.

Cocos Creator 3.x compressed uuid format (engine/cocos/core/utils/uuid-utils.ts):
  canonical uuid  '005c010d-2551-436a-9093-f737033a43e7'
  compressed      '00XAENJVFDapCT9zcDOkPn'
  rule: the first 2 hex characters are kept verbatim; the remaining base64
        characters are decoded in pairs, each pair yielding 3 hex digits.
"""
import json, os, glob
from pathlib import Path
from PIL import Image

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/assets')
B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

def decompress_uuid(u):
    """compressed uuid -> canonical uuid string."""
    if len(u) == 36:
        return u
    if len(u) <= 9:                      # short hex form, used verbatim as filename
        return u
    head, tail = u[:2], u[2:]
    out = head
    for i in range(0, len(tail) - 1, 2):
        out += format((B64.index(tail[i]) << 6) | B64.index(tail[i + 1]), '03x')
    h = out.ljust(32, '0')[:32]
    return f'{h[0:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:32]}'

def native_index(bundle_dir):
    """Map uuid prefix -> native file path.

    Cocos native payloads are named by the full uuid, but a short 9-hex form is
    also used in the asset's own uuid list. Match on prefix in both directions.
    """
    idx = {}
    nr = bundle_dir / 'native'
    if not nr.exists():
        return idx
    for d in nr.iterdir():
        if not d.is_dir():
            continue
        for f in d.iterdir():
            stem = f.name.split('.')[0]
            idx[stem] = str(f)
            idx.setdefault(stem[:9], str(f))
            idx.setdefault(stem[:8], str(f))
    return idx

def frames_of(j):
    out = []
    def scan(node):
        if isinstance(node, dict):
            if isinstance(node.get('name'), str) and isinstance(node.get('rect'), list) and len(node['rect']) == 4:
                out.append(node)
            for v in node.values():
                scan(v)
        elif isinstance(node, list):
            for v in node:
                scan(v)
    scan(j)
    seen = set(); res = []
    for f in out:
        k = (f['name'], tuple(f['rect']))
        if k not in seen:
            seen.add(k); res.append(f)
    return res

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    index = {}
    for rel, label in [('_subpackages_texture_/subpackages/texture', 'texture'),
                       ('_subpackages_spine_/subpackages/spine', 'spine'),
                       ('_subpackages_prefab_/subpackages/prefab', 'prefab'),
                       ('__APP__', 'app')]:
        bd = SRC / rel
        if not bd.exists():
            continue
        nat = native_index(bd)
        outdir = OUT / 'sprites' / label
        outdir.mkdir(parents=True, exist_ok=True)
        n = 0
        for p in sorted((bd / 'import').rglob('*.json')):
            try:
                j = json.load(open(p))
            except Exception:
                continue
            fr = frames_of(j)
            if not fr:
                continue
            cands = []
            if isinstance(j, list) and len(j) > 1 and isinstance(j[1], list):
                for u in j[1]:
                    if isinstance(u, str):
                        cands.append(decompress_uuid(u))
            cands.append(p.stem)
            img = None
            for c in cands:
                if c in nat:
                    try:
                        img = Image.open(nat[c]).convert('RGBA')
                        break
                    except Exception:
                        pass
            if img is None:
                continue
            for f in fr:
                x, y, w, h = f['rect']
                rotated = bool(f.get('rotated'))
                # 旋转帧在图集中按 [x, y, 逻辑宽, 逻辑高] 记录，实际占用 [逻辑高, 逻辑宽]
                aw, ah = (h, w) if rotated else (w, h)
                if aw <= 0 or ah <= 0 or x + aw > img.width or y + ah > img.height:
                    continue
                crop = img.crop((x, y, x + aw, y + ah))
                # 原版 Cocos 的 "rotated" 帧在图集中顺时针旋转存放，需逆时针转正
                if rotated:
                    crop = crop.transpose(Image.ROTATE_90)
                name = f['name'].replace('/', '__')
                dst = outdir / (name + '.png')
                # 同一逻辑名可能出现在多个图集：主名保留首个，另存带图集前缀的副本
                alt = outdir / (f'{name}__{label}.png')
                if not alt.exists():
                    try:
                        crop.save(alt)
                    except Exception:
                        continue
                    n += 1
                    index.setdefault(label, []).append({
                        'name': f['name'], 'file': str(alt.relative_to(OUT)),
                        'rect': f['rect'], 'offset': f.get('offset'),
                        'originalSize': f.get('originalSize')})
                if dst.exists():
                    continue
                try:
                    crop.save(dst)
                except Exception:
                    continue
                n += 1
                index.setdefault(label, []).append({
                    'name': f['name'], 'file': str(dst.relative_to(OUT)),
                    'rect': f['rect'], 'offset': f.get('offset'),
                    'originalSize': f.get('originalSize')})
        print(f'[{label}] wrote {n} frames')
        total += n
    json.dump(index, open(OUT / '_frames.json', 'w'), ensure_ascii=False, indent=1)
    print('TOTAL frames:', total)

if __name__ == '__main__':
    main()
