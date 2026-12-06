#!/usr/bin/env python3
"""Extract map path control points and slot layouts from the original compiled scripts."""
import re, json
from pathlib import Path

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/work/scripts')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/replica/assets/maps.json')

def vec2s(s):
    return [[float(a), float(b)] for a, b in re.findall(r'cc\.v2\((-?[\d.]+),(-?[\d.]+)\)', s)]

def method_body(src, marker):
    i = src.find(marker)
    if i < 0:
        raise SystemExit('marker not found: ' + marker)
    j = src.find('{', i)
    depth = 0
    for k in range(j, len(src)):
        if src[k] == '{': depth += 1
        elif src[k] == '}':
            depth -= 1
            if depth == 0:
                return src[i:k]
    return src[i:]

# ---------- GameMap: 16 normal maps ----------
gm = (SRC / 'GameMap.js').read_text(encoding='utf-8')
body = method_body(gm, 'getPathData=function()')
maps = {}
for m in re.finditer(r'(\d+)==e\?t=\[([^\]]*)\]', body):
    maps[int(m.group(1))] = vec2s(m.group(2))
for m in re.finditer(r'(\d+)==e&&\(t=\[([^\]]*)\]\)', body):
    maps[int(m.group(1))] = vec2s(m.group(2))
print('normal maps:', sorted(maps), {k: len(v) for k, v in sorted(maps.items())})

# ---------- MapBattle: 6 battle stages, each with 2 lanes ----------
mb = (SRC / 'MapBattle.js').read_text(encoding='utf-8')
obody = method_body(mb, 'onLoad=function()')
battle = {}
# Each stage:  <lv>==a?(t.push([...]),t.push([...])):
for m in re.finditer(r'(\d+)==a\?\(t\.push\(\[([^\]]*)\]\)(?:,t\.push\(\[([^\]]*)\]\))?\)', obody):
    lv = int(m.group(1))
    lanes = []
    if m.group(2) is not None:
        lanes.append(vec2s(m.group(2)))
    if m.group(3) is not None:
        lanes.append(vec2s(m.group(3)))
    battle[lv] = lanesprint('battle stages:', sorted(battle), {k: [len(l) for l in v] for k, v in sorted(battle.items())})

data = {
    'maps': {str(k): v for k, v in sorted(maps.items())},
    'battle': {str(k): v for k, v in sorted(battle.items())},
}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(data, indent=1), encoding='utf-8')
print('wrote', OUT, OUT.stat().st_size, 'bytes')
