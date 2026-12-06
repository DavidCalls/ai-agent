#!/usr/bin/env python3
"""Resolve NSConstantString (__cfstring) structs in __DATA_CONST and map cstring -> code references."""
import re, json, collections

d = open('../artifacts/Typora-arm64', 'rb').read()
SEG = {  # segname -> (vmaddr, fileoff, filesize)
    '__TEXT': (0x100000000, 0, 0xc0000),
    '__DATA_CONST': (0x1000c0000, 0x786432, None),
    '__DATA': (0x1000d8000, 0x884736, None),
}

def a2o(a):
    for n, (vm, fo, fs) in SEG.items():
        if vm <= a < vm + 0x400000:
            o = fo + (a - vm)
            if o < len(d):
                return o
    return None

def u64(a):
    o = a2o(a)
    return int.from_bytes(d[o:o+8], 'little') if o is not None else None

CS_LO, CS_HI = 0x100099144, 0x1000a4778

# 1) find cfstring structs: 32-byte aligned, ptr+16 -> cstring
cf_of_str = {}
for addr in range(0x1000c0000, 0x1000d8000 - 32, 32):
    o = a2o(addr)
    if o is None or o + 32 > len(d):
        continue
    p0, p1, strp, ln = (int.from_bytes(d[o+i*8:o+i*8+8], 'little') for i in range(4))
    if CS_LO <= strp < CS_HI and 0 < ln < 4000:
        cf_of_str.setdefault(strp, []).append(addr)

# 2) map code adrp/add -> absolute addresses
lines = open('disasm.txt', encoding='utf8', errors='replace').read().splitlines()
LABEL = re.compile(r'^([-+])\[([^\]]+)\s+([^\]]*)\]:\s*$')
C = re.compile(r'^([0-9a-f]{16})\s+(?:[0-9a-f]{4,8}\s+)?(.*)$')
ADRP = re.compile(r'^adrp\s+(x\d+)\s*,\s*\d+\s*;\s*0x([0-9a-f]+)')
ADD = re.compile(r'^add\s+(x\d+)\s*,\s*(x\d+)\s*,\s*#0x([0-9a-f]+)')
refs = collections.defaultdict(set)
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
        refs[regs[ad.group(2)] + int(ad.group(3), 16)].add(cur)

# 3) read cstring text
CS_BASE = CS_LO
cs = d[CS_BASE - 0x100000000: CS_HI - 0x100000000]
def text_at(strp):
    o = strp - 0x100000000
    e = cs.find(b'\0', o)
    return cs[o:e].decode('utf8', 'replace') if e >= 0 else ''

out = []
for strp, cfs in cf_of_str.items():
    t = text_at(strp)
    fns = set()
    for cf in cfs:
        fns |= refs.get(cf, set())
    if fns:
        out.append((strp, t, sorted(fns), [hex(c) for c in cfs]))
print("cfstrings found:", len(cf_of_str), "with code refs:", len(out))
json.dump([(hex(s), t, f) for s, t, f, c in out], open('cfstring_refs.json', 'w'), indent=1)
with open('cfstring_refs.txt', 'w') as fh:
    for s, t, f, c in sorted(out, key=lambda x: x[0]):
        fh.write(f"0x{s:x} {t!r}\n    cf={','.join(c)}\n    <- {', '.join(f)}\n")
