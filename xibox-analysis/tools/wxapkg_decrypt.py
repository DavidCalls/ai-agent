#!/usr/bin/env python3
"""Decrypt and unpack a WeChat mini-program package (V1MMWX).

V1MMWX hybrid encryption (PC WeChat):
  [0..5]      magic "V1MMWX"
  [6..1029]   1024 bytes AES-256-CBC encrypted  -> take first 1023 bytes
  [1030..end] single-byte XOR, key = ord(appid[-2]) (0x66 if appid < 2 chars)

  AES key = PBKDF2-HMAC-SHA1(appid, "saltiest", 1000, 32)
  AES iv  = b"the iv: 16 bytes"

Plaintext is a wxapkg container:
  V2: [0]=0xBE, [1..15] metadata, [16..17] fileCount (BE u16),
      then entries { u32 nameLen(BE), name, u32 offset(BE), u32 size(BE) }
  V1: [0..3] magic 0xBEBA0100, [4..7] indexLen(BE), [8..11] bodyLen(BE),
      entries { u32 nameLen(BE), name, u32 offset(BE), u32 size(BE) }
"""
import hashlib
import os
import struct
import subprocess
import sys
import tempfile


def aes_cbc_decrypt(key, blob):
    """Decrypt a 1024-byte CBC blob with openssl (no padding removal)."""
    with tempfile.TemporaryDirectory() as tmp:
        enc = os.path.join(tmp, "e.bin")
        dec = os.path.join(tmp, "d.bin")
        with open(enc, "wb") as fh:
            fh.write(blob)
        proc = subprocess.run(
            ["openssl", "enc", "-d", "-aes-256-cbc", "-nopad",
             "-K", key.hex(), "-iv", b"the iv: 16 bytes".hex(),
             "-in", enc, "-out", dec],
            capture_output=True)
        if proc.returncode != 0:
            raise RuntimeError("openssl: " + proc.stderr.decode("utf-8", "replace"))
        with open(dec, "rb") as fh:
            return fh.read()


def decrypt(blob, appid):
    if not blob.startswith(b"V1MMWX"):
        return blob
    key = hashlib.pbkdf2_hmac("sha1", appid.encode(), b"saltiest", 1000, 32)
    head = aes_cbc_decrypt(key, blob[6:1030])[:1023]
    xor_key = ord(appid[-2]) if len(appid) >= 2 else 0x66
    tail = bytes(b ^ xor_key for b in blob[1030:])
    return head + tail


def parse_index(data):
    """Return (version, entries) where entries = [(name, offset, size)]."""
    if data[0] != 0xBE:
        raise ValueError("bad magic 0x%02X" % data[0])
    # V2: fileCount at 16..17
    count = struct.unpack(">H", data[16:18])[0]
    pos = 18
    version = "V2"
    if count == 0 or count > 20000:
        # V1: indexLen at 4..7, bodyLen at 8..11
        version = "V1"
        count = None
    entries = []
    while pos + 4 <= len(data):
        (nl,) = struct.unpack(">I", data[pos:pos + 4])
        pos += 4
        if nl == 0 or nl > 4096 or pos + nl + 8 > len(data):
            break
        name = data[pos:pos + nl].decode("utf-8", "replace")
        pos += nl
        off, size = struct.unpack(">II", data[pos:pos + 8])
        pos += 8
        entries.append((name, off, size))
    return version, entries


def main():
    if len(sys.argv) < 4:
        print("usage: wxapkg_decrypt.py <pkg> <appid> <outdir>", file=sys.stderr)
        return 2
    pkg, appid, outdir = sys.argv[1], sys.argv[2], sys.argv[3]
    blob = open(pkg, "rb").read()
    plain = decrypt(blob, appid)
    print("[decrypt] %s  xor_key=0x%02x  head=%s"
          % (os.path.basename(pkg), ord(appid[-2]), plain[:8].hex(" ")))
    if plain[0] != 0xBE:
        print("[decrypt] FAILED: plaintext magic is 0x%02X (wrong appid?)" % plain[0])
        return 1
    version, entries = parse_index(plain)
    print("[parse] version=%s entries=%d plaintext=%d bytes" % (version, len(entries), len(plain)))
    os.makedirs(outdir, exist_ok=True)
    written = 0
    for name, off, size in entries:
        rel = name.lstrip("/")
        dest = os.path.join(outdir, rel)
        real = os.path.realpath(dest)
        if not real.startswith(os.path.realpath(outdir) + os.sep):
            print("[skip] traversal: %s" % name)
            continue
        chunk = plain[off:off + size]
        if len(chunk) != size:
            print("[warn] truncated: %s (%d/%d)" % (name, len(chunk), size))
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "wb") as fh:
            fh.write(chunk)
        written += 1
    print("[extract] wrote %d files to %s" % (written, outdir))
    for name, off, size in entries[:40]:
        print("   %-52s %9d" % (name, size))
    if len(entries) > 40:
        print("   ... +%d more" % (len(entries) - 40))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
