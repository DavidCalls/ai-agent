#!/usr/bin/env python3
"""Parse otool -tvV disassembly: ObjC method labels, msgSend call sites, C++ symbols."""
import re, json, sys, collections

lines = open('disasm.txt', encoding='utf8', errors='replace').read().splitlines()

LABEL = re.compile(r'^([-+])\[([^\]]+)\s+([^\]]*)\]:\s*$')
CSYM  = re.compile(r'^_\$?(?:_[A-Za-z0-9_$]+):\s*$')
LABEL2 = re.compile(r'^([A-Za-z_][A-Za-z0-9_$.]*):\s*$')
ADDR  = re.compile(r'^([0-9a-f]{16})\s+([0-9a-f]+)\s+(.*)$')
MSG   = re.compile(r'objc_msgSend\$(\S+?):?\s*"?$')

classes = collections.defaultdict(list)   # class -> [(method, addr)]
ctypes = {}                               # class -> superclass
calls = []                                # (addr, caller, selector)
cur = None
curaddr = None
cxx = collections.defaultdict(list)

for i, ln in enumerate(lines):
    m = LABEL.match(ln)
    if m:
        kind, cls, meth = m.groups()
        meth = meth.strip()
        # address is on the next non-blank code line
        for j in range(i + 1, min(i + 6, len(lines))):
            a = ADDR.match(lines[j])
            if a:
                curaddr = int(a.group(1), 16)
                break
        if kind == '-':
            classes[cls].append((meth, curaddr))
        else:
            classes[cls].append(('+' + meth, curaddr))
        cur = (kind, cls, meth)
        continue
    m = LABEL2.match(ln)
    if m and not ln.startswith('_$'):
        cur = None
        continue
    a = ADDR.match(ln)
    if not a:
        continue
    addr = int(a.group(1), 16)
    ins = a.group(3)
    mm = re.search(r'objc_msgSend\$([^"\s]+)', ins)
    if mm:
        calls.append((addr, cur, mm.group(1).rstrip('"')))

json.dump({c: [[m, hex(a) if a else None] for m, a in v] for c, v in classes.items()},
          open('methods.json', 'w'), indent=1)
json.dump([[hex(a), (list(c) if c else None), s] for a, c, s in calls],
          open('msgsend_calls.json', 'w'), indent=1)

print("classes:", len(classes), "methods:", sum(len(v) for v in classes.values()), "msgSend calls:", len(calls))
top = sorted(classes.items(), key=lambda kv: -len(kv[1]))[:25]
for c, v in top:
    print(f"{len(v):4d}  {c}")
