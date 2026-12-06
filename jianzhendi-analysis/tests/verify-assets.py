#!/usr/bin/env python3
"""Verify that every extracted sprite frame is a pixel-exact crop of the
original Cocos atlas, and that audio / spine payloads are byte-identical."""
import hashlib, json, sys
from pathlib import Path
from PIL import Image

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2')
REP = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/replica/assets')
B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'


def dec(u):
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


def nat_index(bd):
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


def frames_of(j):
    out = []
    def scan(n):
        if isinstance(n, dict):
            if isinstance(n.get('name'), str) and isinstance(n.get('rect'), list) and len(n['rect']) == 4:
                out.append(n)
            for v in n.values():
                scan(v)
        elif isinstance(n, list):
            for v in n:
                scan(v)
    scan(j)
    seen = set(); res = []
    for f in out:
        k = (f['name'], tuple(f['rect']))
        if k not in seen:
            seen.add(k); res.append(f)
    return res


def main():
    ok = bad = miss = 0
    problems = []
    for rel, label in [('_subpackages_texture_/subpackages/texture', 'texture'),
                       ('_subpackages_spine_/subpackages/spine', 'spine'),
                       ('_subpackages_prefab_/subpackages/prefab', 'prefab')]:
        bd = SRC / rel; nat = nat_index(bd); outdir = REP / 'sprites' / label
        for p in (bd / 'import').rglob('*.json'):
            j = json.load(open(p))
            if not (isinstance(j, list) and len(j) > 1 and isinstance(j[1], list)):
                continue
            cands = [dec(u) for u in j[1] if isinstance(u, str)] + [p.stem]
            img = None
            for c in cands:
                if c in nat:
                    try:
                        img = Image.open(nat[c]).convert('RGBA'); break
                    except Exception:
                        pass
            if img is None:
                continue
            for f in frames_of(j):
                x, y, w, h = f['rect']
                rotated = bool(f.get('rotated'))
                aw, ah = (h, w) if rotated else (w, h)
                if aw <= 0 or ah <= 0:
                    continue
                name = f['name'].replace('/', '__') + '.png'
                # 同一逻辑名可能出现在多个 bundle；先在本 bundle 找，再全局找
                target = None
                for cand in (outdir / name,
                             outdir / f"{f['name'].replace('/', '__')}__{label}.png"):
                    if cand.exists():
                        target = cand; break
                if target is None:
                    for other in ('texture', 'spine', 'prefab'):
                        for cand in (REP / 'sprites' / other / name,
                                     REP / 'sprites' / other / f"{f['name'].replace('/', '__')}__{other}.png"):
                            if cand.exists():
                                target = cand; break
                        if target: break
                if target is None:
                    miss += 1
                    problems.append(('MISSING', label, name))
                    continue
                crop = img.crop((x, y, x + aw, y + ah))
                if rotated:
                    crop = crop.transpose(Image.ROTATE_90)
                r = Image.open(target).convert('RGBA')
                if r.size != crop.size or hashlib.sha256(crop.tobytes()).digest() != hashlib.sha256(r.tobytes()).digest():
                    bad += 1
                    problems.append(('DIFF', label, name))
                else:
                    ok += 1
    print(f'sprite frames : {ok} pixel-identical, {bad} differ, {miss} missing')

    # audio byte-identity
    sb = SRC / '_subpackages_sounds_/subpackages/sounds'
    aok = abad = 0
    for p in (sb / 'import').rglob('*.json'):
        j = json.load(open(p))
        if not (isinstance(j, list) and len(j) > 5 and isinstance(j[5], list)):
            continue
        for item in j[5]:
            if isinstance(item, list) and len(item) >= 3 and isinstance(item[1], str) and isinstance(item[2], str):
                nm = item[1].rsplit('.', 1)[0]
                for d in (sb / 'native').iterdir():
                    if d.is_dir():
                        for f in d.iterdir():
                            if f.stem.startswith(p.stem) and f.suffix == '.mp3':
                                rep = REP / 'audio' / (nm + '.mp3')
                                if rep.exists() and f.read_bytes() == rep.read_bytes():
                                    aok += 1
                                else:
                                    abad += 1
    print(f'audio clips   : {aok} byte-identical, {abad} differ')

    # spine page textures byte-identity
    sok = sbad = 0
    hashes = set()
    for rel in ['_subpackages_prefab_/subpackages/prefab', '_subpackages_spine_/subpackages/spine',
                '_subpackages_texture_/subpackages/texture']:
        bd = SRC / rel
        if not (bd / 'native').exists():
            continue
        for d in (bd / 'native').iterdir():
            if d.is_dir():
                for f in d.iterdir():
                    hashes.add(hashlib.sha256(f.read_bytes()).hexdigest())
    for rep in (REP / 'spine').glob('*.png'):
        if hashlib.sha256(rep.read_bytes()).hexdigest() in hashes:
            sok += 1
        else:
            sbad += 1
    print(f'spine textures: {sok} byte-identical, {sbad} differ')

    if problems:
        print('\nfirst problems:')
        for x in problems[:12]:
            print(' ', x)
    return 0 if (bad == 0 and miss == 0 and abad == 0 and sbad == 0) else 1


if __name__ == '__main__':
    sys.exit(main())
