#!/usr/bin/env python3
"""Parse and dump a plaintext wxapkg container (magic 0xBE).

Layout (confirmed empirically against WeChat's own plaintext packages):
  0      : mark byte 0xBE
  1..4   : info
  5..8   : index length
  9..12  : body length
  13..16 : reserved / index offset hint
  17..20 : index offset
  index  : repeated { u32 nameLen, name[nameLen], u32 fileLen, u32 offset }
  body   : file payloads
"""
import os
import struct
import sys


def parse(path):
    b = open(path, "rb").read()
    n = len(b)
    if b[0] != 0xBE:
        raise ValueError("not a plaintext wxapkg (mark=0x%02x)" % b[0])
    info = struct.unpack("<I", b[1:5])[0]
    idx_len = struct.unpack("<I", b[5:9])[0]
    body_len = struct.unpack("<I", b[9:13])[0]
    r13 = struct.unpack("<I", b[13:17])[0]
    r17 = struct.unpack("<I", b[17:21])[0]
    print("size=%d info=%d index_len=%d body_len=%d f13=%d f17=%d"
          % (n, info, idx_len, body_len, r13, r17))

    # locate index by scanning for a plausible nameLen/name pair near offset 21
    start = None
    for cand in range(13, 64):
        (nl,) = struct.unpack("<I", b[cand:cand + 4])
        if 1 <= nl <= 512 and cand + 4 + nl + 8 <= n:
            nm = b[cand + 4:cand + 4 + nl]
            if nm.startswith(b"/") and all(32 <= c < 127 or c == 0 for c in nm):
                start = cand
                break
    if start is None:
        raise ValueError("index not located")
    print("index starts at %d" % start)
    entries = []
    pos = start
    while pos + 4 <= n:
        (nl,) = struct.unpack("<I", b[pos:pos + 4])
        pos += 4
        if nl == 0 or nl > 4096 or pos + nl + 8 > n:
            break
        name = b[pos:pos + nl].rstrip(b"\x00").decode("utf-8", "replace")
        pos += nl
        flen, off = struct.unpack("<II", b[pos:pos + 8])
        pos += 8
        entries.append((name, flen, off))
    print("entries=%d  index_end=%d  body_start=%d" % (len(entries), pos, pos))
    for name, flen, off in entries[:20]:
        print("   %-46s len=%-9d off=%d" % (name, flen, off))
    if len(entries) > 20:
        print("   ... +%d more" % (len(entries) - 20))
    return b, entries, pos


def main():
    for path in sys.argv[1:]:
        print("=" * 70)
        print(path)
        try:
            parse(path)
        except Exception as e:
            print("  ERROR:", e)


if __name__ == "__main__":
    main()
