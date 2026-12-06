#!/usr/bin/env python3
"""Minimal Mach-O (arm64) ObjC metadata parser: classes, superclasses, methods, ivars, categories."""
import struct, sys, json

PATH = sys.argv[1] if len(sys.argv) > 1 else "/Users/longjianwei/Desktop/ai-agent/typora-analysis/artifacts/Typora-arm64"
data = open(PATH, 'rb').read()

magic, cputype, cpusubtype, filetype, ncmds, sizeofcmds, flags, reserved = struct.unpack_from('<8I', data, 0)
assert magic in (0xfeedfacf,), hex(magic)

sections = {}   # segname/sectname -> dict
seg_list = []
off = 32
for _ in range(ncmds):
    cmd, cmdsize = struct.unpack_from('<II', data, off)
    if cmd == 0x19:  # LC_SEGMENT_64
        segname = data[off+8:off+24].rstrip(b'\0').decode()
        vmaddr, vmsize, fileoff, filesize = struct.unpack_from('<QQQQ', data, off+24)
        nsects = struct.unpack_from('<I', data, off+64)[0]
        soff = off + 72
        seg_list.append((segname, vmaddr, vmsize, fileoff, filesize))
        for i in range(nsects):
            sname = data[soff:soff+16].rstrip(b'\0').decode()
            sseg = data[soff+16:soff+32].rstrip(b'\0').decode()
            addr, size, soffset = struct.unpack_from('<QQI', data, soff+32)
            sections[(sseg, sname)] = dict(addr=addr, size=size, offset=soffset, seg=sseg, name=sname)
            soff += 80
    off += cmdsize

def sec(name, seg=None):
    for (sseg, sname), v in sections.items():
        if sname == name and (seg is None or sseg == seg):
            return v
    return None

def in_sec(addr, s):
    return s and s['addr'] <= addr < s['addr'] + s['size']

def addr2off(addr):
    for segname, vmaddr, vmsize, fileoff, filesize in seg_list:
        if vmaddr <= addr < vmaddr + vmsize:
            fo = fileoff + (addr - vmaddr)
            if fo < len(data):
                return fo
    return None

def u32(a):
    o = addr2off(a)
    return struct.unpack_from('<I', data, o)[0] if o is not None else None

def u64(a):
    o = addr2off(a)
    return struct.unpack_from('<Q', data, o)[0] if o is not None else None

def cstr(a, maxlen=512):
    o = addr2off(a)
    if o is None:
        return None
    end = data.find(b'\0', o, o + maxlen)
    if end < 0:
        return None
    try:
        return data[o:end].decode('utf-8', 'replace')
    except Exception:
        return None

METHNAME = sec('__objc_methname')
CLASSNAME = sec('__objc_classname')
METHTYPE = sec('__objc_methtype')

def rel_resolve(base_addr, rel, field_off):
    """relative method list field offsets: candidate bases"""
    return [base_addr + field_off + rel, base_addr + rel]

def resolve_name(field_addr, rel):
    cands = [field_addr + rel]
    for c in cands:
        if in_sec(c, METHNAME):
            s = cstr(c)
            if s and all(32 <= ord(ch) < 127 for ch in s):
                return c, s
    return None, None

def resolve_types(field_addr, rel):
    c = field_addr + rel
    if in_sec(c, METHTYPE):
        return c, cstr(c)
    return None, None

def parse_method_list(list_addr):
    """returns (methods[], entsize)"""
    out = []
    if list_addr is None:
        return out
    entsize = u32(list_addr)
    count = u32(list_addr + 4)
    if entsize is None or count is None or count > 4096:
        return out
    if entsize & 0xFFFF == 12:  # relative
        for i in range(count):
            e = list_addr + 8 + i * 12
            name_rel = struct.unpack_from('<i', data, addr2off(e))[0]
            types_rel = struct.unpack_from('<i', data, addr2off(e + 4))[0]
            imp_rel = struct.unpack_from('<i', data, addr2off(e + 8))[0]
            _, nm = resolve_name(e, name_rel)
            _, ty = resolve_types(e + 4, types_rel)
            imp = e + 8 + imp_rel
            out.append((nm, ty, imp))
    elif entsize in (24, 32):
        for i in range(count):
            e = list_addr + 8 + i * entsize
            nm_ptr = u64(e)
            ty_ptr = u64(e + 8)
            imp = u64(e + 16)
            out.append((cstr(nm_ptr), cstr(ty_ptr), imp))
    return out

def parse_ivar_list(list_addr):
    out = []
    if list_addr is None:
        return out
    entsize = u32(list_addr)
    count = u32(list_addr + 4)
    if entsize is None or count is None or count > 1024:
        return out
    for i in range(count):
        e = list_addr + 8 + i * entsize
        if entsize == 32:
            off_ptr = u64(e); name_ptr = u64(e + 8); type_ptr = u64(e + 16)
            out.append((cstr(name_ptr), cstr(type_ptr)))
    return out

def parse_properties(list_addr):
    out = []
    if list_addr is None:
        return out
    entsize = u32(list_addr)
    count = u32(list_addr + 4)
    if entsize is None or count is None or count > 1024:
        return out
    for i in range(count):
        e = list_addr + 8 + i * entsize
        name_ptr = u64(e)
        out.append((cstr(name_ptr),))
    return out

def class_ro(ro_addr):
    if ro_addr is None:
        return None
    name_ptr = u64(ro_addr + 24)
    base_methods = u64(ro_addr + 32)
    base_protocols = u64(ro_addr + 40)
    ivars = u64(ro_addr + 48)
    base_props = u64(ro_addr + 64)
    return dict(name=cstr(name_ptr), baseMethods=base_methods, baseProtocols=base_protocols,
                ivars=ivars, baseProperties=base_props)

classes = {}
cl = sec('__objc_classlist')
ncls = cl['size'] // 8
for i in range(ncls):
    cp = u64(cl['addr'] + i * 8)
    if not cp:
        continue
    isa = u64(cp); super_p = u64(cp + 8); ro_p = u64(cp + 32)
    ro = class_ro(ro_p)
    if not ro or not ro['name']:
        continue
    # superclass name
    sup = None
    if super_p:
        sro_p = u64(super_p + 32)
        sro = class_ro(sro_p)
        sup = sro['name'] if sro else None
    meths = parse_method_list(ro['baseMethods'])
    ivars = parse_ivar_list(ro['ivars'])
    props = parse_properties(ro['baseProperties'])
    classes[ro['name']] = dict(name=ro['name'], superclass=sup, addr=cp, ro=ro_p,
                               methods=meths, ivars=ivars, props=props)

# categories
cats = {}
catl = sec('__objc_catlist')
if catl:
    for i in range(catl['size'] // 8):
        ca = u64(catl['addr'] + i * 8)
        if not ca:
            continue
        name_ptr = u64(ca); cls_ptr = u64(ca + 8)
        im = u64(ca + 16); cm = u64(ca + 24)
        cname = cstr(name_ptr)
        target = None
        if cls_ptr:
            r = class_ro(u64(cls_ptr + 32))
            target = r['name'] if r else None
        if not cname:
            continue
        cats.setdefault(cname, []).append(dict(name=cname, on=target,
                                                im=parse_method_list(im), cm=parse_method_list(cm)))

result = dict(classes={k: dict(name=v['name'], superclass=v['superclass'], addr=hex(v['addr']),
                               methods=[(m[0], m[1], hex(m[2]) if m[2] else None) for m in v['methods']],
                               ivars=v['ivars'], props=v['props']) for k, v in classes.items()},
               categories={k: [dict(name=c['name'], on=c['on'],
                                    methods=[(m[0], m[1], hex(m[2]) if m[2] else None) for m in c['im']+c['cm']]) for c in v]
                           for k, v in cats.items()})
json.dump(result, open(sys.argv[2] if len(sys.argv) > 2 else 'objc.json', 'w'), indent=1)

# quick sanity report
bad = sum(1 for v in classes.values() for m in v['methods'] if not m[0])
print("classes:", len(classes), "categories:", len(cats), "unresolved method names:", bad)
for nm in ['TyporaUtils', 'DocWebView', 'JSEventHelper']:
    if nm in classes:
        print(nm, '->', classes[nm]['superclass'], len(classes[nm]['methods']), 'methods')
        for m in classes[nm]['methods'][:12]:
            print('   ', m[0])
