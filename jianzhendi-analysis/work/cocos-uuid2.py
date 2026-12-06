# Cocos Creator 3.x compressUuid / decompressUuid (from engine/cocos/core/utils/uuid-utils.ts)
BASE64_KEYS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
BASE64_VALUES = [0] * 128
for i, c in enumerate(BASE64_KEYS):
    BASE64_VALUES[ord(c)] = i
HEX_CHARS = "0123456789abcdef"

def decompress_uuid(uuid):
    """compressed uuid -> canonical 36-char uuid"""
    if len(uuid) == 36:
        return uuid
    hex_str = ""
    for i in range(5):
        hex_str += uuid[i]
    # rest is base64
    tail = uuid[5:]
    if len(tail) % 2 == 1:
        tail = tail  # engine uses Math.floor(len/2)*2
    out = ""
    for i in range(0, len(tail) - 1, 2):
        v = (BASE64_VALUES[ord(tail[i])] << 6) | BASE64_VALUES[ord(tail[i+1])]
        out += format(v, "03x")
    h = (hex_str + out)
    h = h.ljust(32, "0")[:32]
    return f"{h[0:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:32]}"

if __name__ == "__main__":
    import sys
    for s in sys.argv[1:]:
        print(s, "->", decompress_uuid(s))
