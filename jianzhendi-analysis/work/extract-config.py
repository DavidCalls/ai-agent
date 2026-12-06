#!/usr/bin/env python3
"""Extract the cybersh (坚守阵地) game config TextAssets (CSV) into plain .csv files."""
import json, os, glob
from pathlib import Path

SRC = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/wx3222101f683f9d10/2')
OUT = Path('/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/config')
OUT.mkdir(parents=True, exist_ok=True)

def find_textassets(root):
    found = []
    for dp, dn, fn in os.walk(root):
        for f in fn:
            if not f.endswith('.json'):
                continue
            p = os.path.join(dp, f)
            try:
                j = json.load(open(p))
            except Exception:
                continue
            if not isinstance(j, list):
                continue
            # Cocos TextAsset payload lives at index 5: [[0, "<name>", "<text>"], ...]
            if len(j) > 5 and isinstance(j[5], list):
                for item in j[5]:
                    if isinstance(item, list) and len(item) >= 3 \
                       and isinstance(item[1], str) and isinstance(item[2], str):
                        found.append((item[1], item[2], p))
    return found

def main():
    roots = [SRC / '__APP__' / 'assets', SRC / '_subpackages_prefab_', SRC / '_subpackages_texture_']
    n = 0
    index = {}
    for r in roots:
        if not r.exists():
            continue
        for name, text, src in find_textassets(r):
            if not name or name in index:
                continue
            safe = name.replace('/', '__').replace(' ', '_')
            (OUT / (safe + '.csv')).write_text(text, encoding='utf-8')
            index[name] = {'file': safe + '.csv', 'bytes': len(text), 'source': src}
            n += 1
    json.dump(index, open(OUT / '_index.json', 'w'), ensure_ascii=False, indent=1)
    for k, v in sorted(index.items()):
        print(f'{k:35s} {v["bytes"]:>8} bytes -> {v["file"]}')
    print('total', n)

if __name__ == '__main__':
    main()
