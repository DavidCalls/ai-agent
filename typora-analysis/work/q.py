#!/usr/bin/env python3
"""Query helper: strings referenced by a given function/pattern from strrefs2.txt"""
import re, sys, collections

blocks = []
cur_str = None
for ln in open('strrefs2.txt', encoding='utf8', errors='replace'):
    if ln.startswith('0x'):
        if cur_str:
            blocks.append(cur_str)
        m = re.match(r'^(0x[0-9a-f]+) (.*) @(0x[0-9a-f]+)$', ln.rstrip('\n'))
        cur_str = {'addr': m.group(1), 'text': m.group(2), 'site': m.group(3), 'fns': []}
    elif ln.startswith('    <- ') and cur_str:
        cur_str['fns'] = [f.strip() for f in ln[6:].strip().split(',')]
if cur_str:
    blocks.append(cur_str)

pat = sys.argv[1]
mode = sys.argv[2] if len(sys.argv) > 2 else 'fn'
for b in blocks:
    hay = b['text'] if mode == 'text' else ' '.join(b['fns'])
    if re.search(pat, hay):
        fns = b['fns']
        if mode == 'fn':
            fns = [f for f in fns if re.search(pat, f)]
        print(f"{b['addr']} {b['text']}")
        for f in fns:
            print(f"      <- {f}")
