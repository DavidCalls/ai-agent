#!/usr/bin/env python3
"""Extract the merge-area (SlotItem) and tower-slot (TowerSlot) layouts from the
Cocos Creator 3.x map/battle prefabs.

Two prefab flavours appear in the shipped build:
  A) plain prefab   -> j[5][1][0] is the node-descriptor list
  B) prefab instance-> j[5][0]     is the node-descriptor list (the instance
                      overrides a base prefab; the base supplies the rest)
Both are handled by scanning every list in j[5] for node descriptors and
selecting nodes by name:
  "SlotItem*"  -> merge slot
  "TowerSlot"  -> battle slot
The transform is the numeric list of >= 3 numbers inside the descriptor.
"""
import json, re
from pathlib import Path

BD = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2/_subpackages_prefab_/subpackages/prefab')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/replica/assets/slot-layouts.json')


def find_prefabs():
    """Map prefab name -> import path, keyed by the ROOT node name.

    A loose regex over the whole file matches other prefabs that merely
    reference "map1"; the root node's own name is authoritative.
    """
    out = {}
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
        # the root node is the entry whose name matches (map|battle)\d+
        root_name = None
        for e in table:
            if isinstance(e, list) and len(e) > 1 and isinstance(e[1], str) \
               and re.fullmatch(r'(map|battle)\d+', e[1]):
                root_name = e[1]
                break
        if not root_name:
            continue
        out.setdefault(root_name, p)
    return out


def node_list(j):
    """Return the longest list of node descriptors found anywhere under j[5].

    A node descriptor is [tag:int, name:str, ...].
    """
    best = []

    def looks_like_nodes(part):
        if not isinstance(part, list) or len(part) < 3:
            return False
        hits = 0
        for e in part[:40]:
            if isinstance(e, list) and len(e) >= 2 and isinstance(e[0], int) \
               and isinstance(e[1], str):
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


def descriptor(e):
    """Return (name, x, y) for a node descriptor.

    A descriptor contains several numeric lists:
      - child refs: all integers, usually negative
      - the transform: [x, y, z, qx, qy, qz, qw, sx, sy, sz] (>= 4 entries)
      - content size: 2 entries
    The transform is the numeric list with >= 4 entries; the compact form
    [5, x, y] is also accepted.
    """
    if not isinstance(e, list) or len(e) < 2 or not isinstance(e[1], str):
        return None
    name = e[1]
    x = y = 0
    best = None
    for part in e[2:]:
        if not isinstance(part, list) or len(part) < 3:
            continue
        if not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in part):
            continue
        # 子节点引用：全为整数且通常较短（负索引）
        # 变换数组：长度 >= 4（多数为 10 项：x,y,z + 四元数 + 缩放）
        if len(part) >= 4 and (len(part) >= 6 or any(isinstance(v, float) for v in part)):
            best = (part[0], part[1])
        elif part[0] == 5 and len(part) == 3:
            best = (part[1], part[2])
    if best:
        x, y = best
    return name, x, y


def main():
    prefabs = find_prefabs()
    result = {}
    for name, p in sorted(prefabs.items()):
        j = json.load(open(p))
        table = node_list(j)
        merge = []
        slots = []
        for e in table:
            d = descriptor(e)
            if not d:
                continue
            nm, x, y = d
            if nm == 'TowerSlot':
                slots.append({'x': x, 'y': y})
            elif nm.startswith('SlotItem'):
                merge.append({'x': x, 'y': y})
        result[name] = {'merge': merge, 'slots': slots}
        print(f'{name}: descs={len(table)} merge={len(merge)} slots={len(slots)}')

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(result, indent=1), encoding='utf-8')
    print('wrote', OUT, OUT.stat().st_size)


if __name__ == '__main__':
    main()
