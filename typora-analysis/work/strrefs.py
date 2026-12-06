#!/usr/bin/env python3
"""Build adrp/add -> absolute address map from otool disasm, then map cstrings to referencing functions."""
import re, json, collections, bisect

lines = open('disasm.txt', encoding='utf8', errors='replace').read().splitlines()
LABEL = re.compile(r'^([-+])\[([^\]]+)\s+([^\]]*)\]:\s*$')
C = re.compile(r'^([0-9a-f]{16})\s+(?:[0-9a-f]{4,8}\s+)?(.*)$')
ADRP = re.compile(r'^adrp\s+(x\d+)\s*,\s*\d+\s*;\s*0x([0-9a-f]+)')
ADD  = re.compile(r'^add\s+(x\d+)\s*,\s*(x\d+)\s*,\s*#0x([0-9a-f]+)')

refs = collections.defaultdict(set)   # abs addr -> set(function labels)
cur = None
regs = {}
for ln in lines:
    m = LABEL.match(ln)
    if m:
        cur = f"{m.group(1)}[{m.group(2)} {m.group(3)}]"; regs = {}; continue
    a = C.match(ln)
    if not a:
        continue
    ins = a.group(2)
    ad = ADRP.match(ins)
    if ad:
        regs[ad.group(1)] = int(ad.group(2), 16); continue
    ad = ADD.match(ins)
    if ad and ad.group(2) in regs:
        absaddr = regs[ad.group(2)] + int(ad.group(3), 16)
        refs[absaddr].add(cur)
        continue

print("resolved addrs:", len(refs))

# cstring table
d = open('../artifacts/Typora-arm64', 'rb').read()
CS_BASE, CS_SIZE = 0x100099144, 0xb634
cs = d[CS_BASE - 0x100000000: CS_BASE - 0x100000000 + CS_SIZE]
strings = []
off = 0
while off < len(cs):
    end = cs.find(b'\0', off)
    if end < 0: break
    s = cs[off:end].decode('utf8', 'replace')
    if s:
        strings.append((CS_BASE + off, s))
    off = end + 1

hit = [(a, s, sorted(refs.get(a, []))) for a, s in strings if a in refs]
print("cstrings referenced from code:", len(hit), "/", len(strings))
json.dump([(hex(a), s, f) for a, s, f in hit], open('cstring_refs.json', 'w'), indent=1)
with open('cstring_refs.txt', 'w') as fh:
    for a, s, f in hit:
        fh.write(f"0x{a:x}  {s!r}\n     <- {', '.join(f)}\n")
