#!/usr/bin/env python3
"""Extract the cybersh (坚守阵地) Spine assets into a runtime-ready layout.

Output (assets/spine/):
  <name>.atlas          Spine atlas text
  <name>.json           Spine skeleton JSON
  <name>.png            atlas page image (named after the atlas' page entry)
  _index.json           logical name -> files
"""
import json, os, glob, re, shutil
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

def textassets(bd):
    """yield (name, text) for cc.TextAsset payloads."""
    for p in sorted((bd / 'import').rglob('*.json')):
        try:
            j = json.load(open(p))
        except Exception:
            continue
        if not isinstance(j, list) or len(j) <= 5 or not isinstance(j[5], list):
            continue
        for item in j[5]:
            if isinstance(item, list) and len(item) >= 3 and isinstance(item[1], str) and isinstance(item[2], str):
                yield item[1], item[2]

def is_atlas(text):
    return 'format:' in text and 'filter:' in text and re.search(r'\n\s*\w+\s*\n\s*rotate:', text) is not None

def is_skeleton(text):
    return '"bones"' in text[:2000] and '"skins"' in text[:2000]

def embedded_skeletons(bd):
    """Spine skeleton JSON is embedded inside prefab import files as a nested object."""
    for p in sorted((bd / 'import').rglob('*.json')):
        try:
            j = json.load(open(p))
        except Exception:
            continue
        found = []

        def scan(node, ctx):
            if isinstance(node, dict):
                if 'bones' in node and 'skins' in node and isinstance(node.get('bones'), list):
                    found.append((ctx, node))
                for k, v in node.items():
                    scan(v, ctx)
            elif isinstance(node, list):
                for v in node:
                    scan(v, ctx)
        scan(j, None)
        if found:
            yield p, found

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    atlases = {}   # name -> text
    skeletons = {} # name -> text
    for rel in ['_subpackages_spine_/subpackages/spine',
                '_subpackages_texture_/subpackages/texture',
                '_subpackages_prefab_/subpackages/prefab',
                '__APP__']:
        bd = SRC / rel
        if not bd.exists():
            continue
        for name, text in textassets(bd):
            base = name.rsplit('.', 1)[0] if '.' in name else name
            if is_atlas(text) and base not in atlases:
                atlases[base] = text
            elif is_skeleton(text) and base not in skeletons:
                skeletons[base] = text

    # Spine skeletons are embedded inside prefab import files; recover them by
    # matching the embedded skeleton's "images"/page name against the atlas text.
    for rel in ['_subpackages_prefab_/subpackages/prefab']:
        bd = SRC / rel
        if not bd.exists():
            continue
        for p, found in embedded_skeletons(bd):
            for ctx, sk in found:
                # the skeleton object sits next to the atlas text and the page list
                key = None
                # find the enclosing serialized text asset by scanning the file for
                # the atlas whose page matches this skeleton
                sktext = json.dumps(sk, ensure_ascii=False)
                for base, atext in atlases.items():
                    m = re.search(r'^\s*([A-Za-z0-9_\-]+\.png)\s*$', atext, re.M)
                    if not m:
                        continue
                    page = m.group(1)
                    stem = page[:-4]
                    if stem in sktext or base in sktext:
                        key = base
                        break
                if key and key not in skeletons:
                    skeletons[key] = sktext

    # write atlases
    for base, text in atlases.items():
        (OUT / f'{base}.atlas').write_text(text, encoding='utf-8')
    # write skeletons
    for base, text in skeletons.items():
        (OUT / f'{base}.json').write_text(text, encoding='utf-8')
    print('atlases:', len(atlases), 'skeletons:', len(skeletons))

    # page images: match the atlas' page file name against every native png in all bundles
    pages = {}
    for rel in ['_subpackages_spine_/subpackages/spine',
                '_subpackages_texture_/subpackages/texture',
                '_subpackages_prefab_/subpackages/prefab',
                '__APP__']:
        bd = SRC / rel
        if not bd.exists():
            continue
        nr = bd / 'native'
        if not nr.exists():
            continue
        for d in nr.iterdir():
            if not d.is_dir():
                continue
            for f in d.iterdir():
                if f.suffix.lower() != '.png':
                    continue
                pages.setdefault(f.stem, str(f))

    # map atlas page name -> png by matching the spine/prefab native that the prefab references.
    # Simpler: for each skeleton/atlas name, the page png is the native whose uuid is
    # referenced by the spine bundle. Build that map from import files.
    ref = {}
    for rel in ['_subpackages_spine_/subpackages/spine',
                '_subpackages_prefab_/subpackages/prefab',
                '_subpackages_texture_/subpackages/texture']:
        bd = SRC / rel
        if not bd.exists():
            continue
        nat = native_index(bd)
        for p in sorted((bd / 'import').rglob('*.json')):
            try:
                j = json.load(open(p))
            except Exception:
                continue
            if not (isinstance(j, list) and len(j) > 1 and isinstance(j[1], list)):
                continue
            uuids = [decompress_uuid(u) for u in j[1] if isinstance(u, str)]
            # find a textasset in this file
            name = None
            if len(j) > 5 and isinstance(j[5], list):
                for item in j[5]:
                    if isinstance(item, list) and len(item) >= 3 and isinstance(item[1], str):
                        name = item[1].rsplit('.', 1)[0]; break
            if not name:
                continue
            for u in uuids:
                if u in nat and nat[u].endswith('.png'):
                    ref.setdefault(name, nat[u])

    index = {}
    for base in sorted(set(atlases) | set(skeletons)):
        entry = {}
        if base in atlases:
            entry['atlas'] = f'{base}.atlas'
        if base in skeletons:
            entry['skeleton'] = f'{base}.json'
        png = ref.get(base)
        if png:
            dst = OUT / f'{base}.png'
            if not dst.exists():
                shutil.copy2(png, dst)
            entry['texture'] = f'{base}.png'
        if entry:
            index[base] = entry
    json.dump(index, open(OUT / '_index.json', 'w'), ensure_ascii=False, indent=1)
    print('indexed:', len(index))
    missing = [b for b in index if 'skeleton' not in index[b]]
    print('atlases without skeleton:', len(missing), missing[:12])

if __name__ == '__main__':
    main()
