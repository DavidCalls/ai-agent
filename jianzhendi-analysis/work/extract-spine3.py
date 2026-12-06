#!/usr/bin/env python3
"""Extract ALL cybersh (坚守阵地) Spine assets from the prefab + spine bundles.

Two storage layouts appear in the shipped build:

A) prefab bundle — the Spine asset is embedded in a cc.Prefab:
     [4, "<name>", "<atlas text>", ["<page>.png"], {<skeleton json>}, ...]

B) spine bundle — a standalone sp.SkeletonData asset:
     [0, "<name>", "<atlas text>", ["<page>.png"], <skeleton json ref>, ...]
   with the skeleton JSON stored as a separate cc.TextAsset in the same bundle.

Both are normalised to:
  assets/spine/<name>.atlas
  assets/spine/<name>.json      (skeleton)
  assets/spine/<name>.png       (atlas page image)
  assets/spine/_index.json
"""
import json, os, re, shutil
from pathlib import Path

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/replica/assets/spine')
B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'


def decompress_uuid(u):
    if len(u) == 36:
        return u
    if len(u) <= 9:
        return u
    head, tail = u[:2], u[2:]
    out = head
    for i in range(0, len(tail) - 1, 2):
        out += format((B64.index(tail[i]) << 6) | B64.index(tail[i + 1]), '03x')
    h = out.ljust(32, '0')[:32]
    return f'{h[0:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:32]}'


def native_index(bd):
    idx = {}
    nr = bd / 'native'
    if not nr.exists():
        return idx
    for d in nr.iterdir():
        if d.is_dir():
            for f in d.iterdir():
                stem = f.name.split('.')[0]
                idx[stem] = f
                idx.setdefault(stem[:9], f)
                idx.setdefault(stem[:8], f)
    return idx


def is_skeleton_obj(o):
    """A Spine skeleton object has 'bones' and 'skins'.

    The sp.SkeletonData asset stores it as {"skeleton": {...}, "bones": [...], "skins": {...}}
    while a plain cc.TextAsset stores the raw skeleton JSON.
    """
    if not isinstance(o, dict):
        return False
    if 'bones' in o and 'skins' in o:
        return True
    sk = o.get('skeleton')
    return isinstance(sk, dict) and 'bones' in o


def find_spine_entries(node, out):
    """Collect [name, atlasText, pageNames, skeletonObj] tuples."""
    if isinstance(node, list):
        if len(node) >= 5 and isinstance(node[1], str) and isinstance(node[2], str) \
           and 'format:' in node[2] and isinstance(node[3], list) and node[3] \
           and isinstance(node[3][0], str) and is_skeleton_obj(node[4]):
            out.append((node[1], node[2], node[3], node[4]))
            return
        for v in node:
            find_spine_entries(v, out)
    elif isinstance(node, dict):
        for v in node.values():
            find_spine_entries(v, out)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    index = {}
    # ---------- A) prefab bundle (skeleton embedded) ----------
    bd = SRC / '_subpackages_prefab_/subpackages/prefab'
    nat = native_index(bd)
    for p in sorted((bd / 'import').rglob('*.json')):
        try:
            j = json.load(open(p))
        except Exception:
            continue
        entries = []
        find_spine_entries(j, entries)
        if not entries:
            continue
        pages = []
        if isinstance(j, list) and len(j) > 1 and isinstance(j[1], list):
            for u in j[1]:
                if isinstance(u, str):
                    du = decompress_uuid(u)
                    if du in nat and str(nat[du]).endswith('.png'):
                        pages.append(nat[du])
        for name, atlas, page_names, skel in entries:
            base = name
            (OUT / f'{base}.atlas').write_text(atlas, encoding='utf-8')
            (OUT / f'{base}.json').write_text(json.dumps(skel, ensure_ascii=False), encoding='utf-8')
            e = {'atlas': f'{base}.atlas', 'skeleton': f'{base}.json'}
            if pages:
                shutil.copy2(pages[0], OUT / f'{base}.png')
                e['texture'] = f'{base}.png'
            index[base] = e

    # ---------- B) spine bundle (sp.SkeletonData with inline atlas + skeleton) ----------
    bd = SRC / '_subpackages_spine_/subpackages/spine'
    nat = native_index(bd)
    for p in sorted((bd / 'import').rglob('*.json')):
        try:
            j = json.load(open(p))
        except Exception:
            continue
        if not (isinstance(j, list) and len(j) > 5 and isinstance(j[5], list)):
            continue
        # the page image of this asset
        page_png = None
        if isinstance(j, list) and len(j) > 1 and isinstance(j[1], list):
            for u in j[1]:
                if isinstance(u, str):
                    du = decompress_uuid(u)
                    if du in nat and str(nat[du]).endswith('.png'):
                        page_png = nat[du]
                        break
        for item in j[5]:
            if not (isinstance(item, list) and len(item) >= 5):
                continue
            if not (isinstance(item[1], str) and isinstance(item[2], str)):
                continue
            if 'format:' not in item[2]:
                continue
            base = item[1].rsplit('.', 1)[0]
            if base in index:
                continue
            skel = item[4] if len(item) > 4 else None
            if not is_skeleton_obj(skel):
                continue
            (OUT / f'{base}.atlas').write_text(item[2], encoding='utf-8')
            (OUT / f'{base}.json').write_text(json.dumps(skel, ensure_ascii=False), encoding='utf-8')
            e = {'atlas': f'{base}.atlas', 'skeleton': f'{base}.json'}
            if page_png:
                shutil.copy2(page_png, OUT / f'{base}.png')
                e['texture'] = f'{base}.png'
            index[base] = e

    json.dump(index, open(OUT / '_index.json', 'w'), ensure_ascii=False, indent=1)
    print('spine assets:', len(index))
    withtex = sum(1 for v in index.values() if 'texture' in v)
    print('with texture:', withtex)
    missing = [k for k in index if 'texture' not in index[k]]
    print('missing texture:', missing[:10])


if __name__ == '__main__':
    main()
