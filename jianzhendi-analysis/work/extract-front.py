#!/usr/bin/env python3
"""Extract the front-scenery placements (frontgroundmap1 / frontgroudmap2) per map
from the Cocos prefabs, so the replica can reproduce the original composition."""
import json, re
from pathlib import Path

BD = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2/_subpackages_prefab_/subpackages/prefab')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/replica/assets/front-layouts.json')

FRONT = ('frontgroundmap1', 'frontgroundmap1b', 'frontgroudmap2', 'frontgroudmap2b')


def node_list(j):
    best = []

    def looks_like_nodes(part):
        if not isinstance(part, list) or len(part) < 3:
            return False
        hits = 0
        for e in part[:40]:
            if isinstance(e, list) and len(e) >= 2 and isinstance(e[0], int) and isinstance(e[1], str):
                hits += 1
        return hits >= 3

    def scan(node):
        nonlocal best
        if isinstance(node, list):
            if looks_like_nodes(node):
                if len(node) > len(best):
                    best = node
                return
            for v in node:
                scan(v)

    scan(j[5])
    return best


def trs_of(e):
    best = None
    for part in e[2:]:
        if not isinstance(part, list) or len(part) < 3:
            continue
        if not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in part):
            continue
        if len(part) >= 4 and (len(part) >= 6 or any(isinstance(v, float) for v in part)):
            best = (part[0], part[1])
        elif part[0] == 5 and len(part) == 3:
            best = (part[1], part[2])
    return best


def main():
    result = {}
    for p in sorted((BD / 'import').rglob('*.json')):
        try:
            j = json.load(open(p))
        except Exception:
            continue
        if not isinstance(j, list) or len(j) < 6:
            continue
        s = json.dumps(j, ensure_ascii=False)
        if 'mergerArea' not in s:
            continue
        table = node_list(j)
        if not table:
            continue
        root = None
        for e in table:
            if isinstance(e, list) and len(e) > 1 and isinstance(e[1], str) \
               and re.fullmatch(r'(map|battle)\d+', e[1]):
                root = e[1]
                break
        if not root:
            continue
        items = []
        for e in table:
            if not (isinstance(e, list) and len(e) > 1 and isinstance(e[1], str)):
                continue
            nm = e[1]
            if not nm.startswith('frontg'):
                continue
            pos = trs_of(e)
            if not pos:
                continue
            items.append({'name': nm, 'x': pos[0], 'y': pos[1]})
        if items:
            result.setdefault(root, items)
    OUT.write_text(json.dumps(result, indent=1), encoding='utf-8')
    for k in sorted(result):
        print(k, len(result[k]), [i['name'] for i in result[k]])
    print('wrote', OUT, OUT.stat().st_size)


if __name__ == '__main__':
    main()
