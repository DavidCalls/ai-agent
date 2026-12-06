#!/usr/bin/env python3
"""Extract the cybersh (坚守阵地) Spine assets from the prefab bundle.

A prefab import file that owns a Spine asset serializes it as a cc.TextAsset-like
entry:  [4, "<name>", "<atlas text>", ["<page>.png"], {<spine skeleton json>}, ...]
  index 4 -> the class id used by sp.SkeletonData in this build
  [1]     -> logical name
  [2]     -> .atlas text
  [3]     -> page texture names
  [4]     -> Spine skeleton JSON object
"""
import json, re, shutil
from pathlib import Path

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/assets/spine')
B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

def decompress_uuid(u):
    if len(u) == 36:
        return u
    if len(u) <= 9:
        return u.ljust(36, '0')[:36]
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
                idx[f.name.split('.')[0]] = str(f)
    return idx

def is_spine_entry(e):
    return (isinstance(e, list) and len(e) >= 5
            and isinstance(e[1], str)
            and isinstance(e[2], str) and 'format:' in e[2]
            and isinstance(e[3], list) and e[3] and isinstance(e[3][0], str)
            and isinstance(e[4], dict) and 'bones' in e[4] and 'skins' in e[4])

def find_spine_entries(node, out):
    if isinstance(node, list):
        for v in node:
            if is_spine_entry(v):
                out.append(v)
            else:
                find_spine_entries(v, out)
    elif isinstance(node, dict):
        for v in node.values():
            find_spine_entries(v, out)

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    bd = SRC / '_subpackages_prefab_/subpackages/prefab'
    nat = native_index(bd)

    # map: logical name -> (atlas text, page png, skeleton json)
    found = {}
    for p in sorted((bd / 'import').rglob('*.json')):
        try:
            j = json.load(open(p))
        except Exception:
            continue
        entries = []
        find_spine_entries(j, entries)
        if not entries:
            continue
        # the file's own uuids point at its native page image
        pages = []
        if isinstance(j, list) and len(j) > 1 and isinstance(j[1], list):
            for u in j[1]:
                if isinstance(u, str):
                    du = decompress_uuid(u)
                    if du in nat and nat[du].endswith('.png'):
                        pages.append(nat[du])
        for e in entries:
            name = e[1]
            sk = e[4]
            found[name] = {'atlas': e[2], 'page_names': e[3], 'skeleton': sk, 'pages': pages}

    print('spine assets in prefab bundle:', len(found))
    index = {}
    for name, info in sorted(found.items()):
        (OUT / f'{name}.atlas').write_text(info['atlas'], encoding='utf-8')
        (OUT / f'{name}.json').write_text(json.dumps(info['skeleton'], ensure_ascii=False), encoding='utf-8')
        entry = {'atlas': f'{name}.atlas', 'skeleton': f'{name}.json'}
        if info['pages']:
            dst = OUT / f'{name}.png'
            shutil.copy2(info['pages'][0], dst)
            entry['texture'] = f'{name}.png'
        index[name] = entry
    json.dump(index, open(OUT / '_index.json', 'w'), ensure_ascii=False, indent=1)
    print('written:', len(index))
    print('with texture:', sum(1 for v in index.values() if 'texture' in v))

if __name__ == '__main__':
    main()
