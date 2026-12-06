#!/usr/bin/env python3
"""Correct Mach-O segment map + string-pointer-site -> code reference resolution."""
import re, struct, json, collections

PATH = '../artifacts/Typora-arm64'
d = open(PATH, 'rb').read()
ncmds = struct.unpack_from('<I', d, 16)[0]
off = 32
segs = []
for _ in range(ncmds):
    cmd, cmdsize = struct.unpack_from('<II', d, off)
    if cmd == 0x19:
        segname = d[off+8:off+24].rstrip(b'\0').decode()
        vmaddr, vmsize, fileoff, filesize = struct.unpack_from('<QQQQ', d, off+24)
        segs.append((segname, vmaddr, vmsize, fileoff, filesize))
    off += cmdsize
print("segments:")
for s in segs:
    print("  ", s[0], hex(s[1]), hex(s[2]), "fileoff", hex(s[3]), "filesize", hex(s[4]))

def a2o(a):
    for n, vm, vs, fo, fs in segs:
        if vm <= a < vm + vs:
            o = fo + (a - vm)
            return o if o < len(d) else None
    return None

CS_LO, CS_HI = 0x100099144, 0x1000a4778
sites = []
for n, vm, vs, fo, fs in segs:
    if n.startswith('__DATA'):
        for o in range(fo, min(fo + fs, len(d) - 8), 8):
            v = int.from_bytes(d[o:o+8], 'little')
            if CS_LO <= v < CS_HI:
                sites.append((vm + (o - fo), v))
print("pointer sites into __cstring:", len(sites))

# adrp/add map from disasm
lines = open('disasm.txt', encoding='utf8', errors='replace').read().splitlines()
LABEL = re.compile(r'^([-+])\[([^\]]+)\s+([^\]]*)\]:\s*$')
SYMC = re.compile(r'^([A-Za-z_][A-Za-z0-9_$.<>:]*)\s*:\s*$')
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

def ctext(a):
    o = a - 0x100000000
    e = d.find(b'\0', o)
    return d[o:e].decode('utf8', 'replace') if e >= 0 else ''

out = []
for site, sv in sites:
    fns = set(refs.get(site, set())) | set(refs.get(site - 16, set())) | set(refs.get(site - 8, set()))
    out.append((sv, ctext(sv), hex(site), sorted(x for x in fns if x)))
with open('strrefs2.txt', 'w') as fh:
    for sv, t, site, f in sorted(out, key=lambda x: x[0]):
        fh.write(f"0x{sv:x} {t!r} @{site}\n    <- {', '.join(f)}\n")
print("wrote strrefs2.txt", len(out))
for sv, t, site, f in sorted(out, key=lambda x: x[0]):
    if 'rg' in t or 'TypeMark' in t or t.startswith('--'):
        print(f"0x{sv:x} {t!r} @{site} <- {', '.join(f)}")
