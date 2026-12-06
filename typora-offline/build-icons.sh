#!/bin/bash
# Convert the approved logo into native macOS and Windows application icons.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
WORK="$(mktemp -d /tmp/mojian-icons.XXXXXX)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/AppIcon.iconset"
for SIZE in 16 32 64 128 256 512 1024; do
  sips -z "$SIZE" "$SIZE" "$ROOT/Resources/AppIcon.png" --out "$WORK/$SIZE.png" >/dev/null
done
for SIZE in 16 32 128 256 512; do
  cp "$WORK/$SIZE.png" "$WORK/AppIcon.iconset/icon_${SIZE}x${SIZE}.png"
  DOUBLE=$((SIZE * 2))
  cp "$WORK/$DOUBLE.png" "$WORK/AppIcon.iconset/icon_${SIZE}x${SIZE}@2x.png"
done
iconutil -c icns "$WORK/AppIcon.iconset" -o "$ROOT/Resources/AppIcon.icns"
python3 - "$ROOT" "$WORK" <<'PY'
from pathlib import Path
import struct, sys
root, work = map(Path, sys.argv[1:])
sizes = [16, 32, 64, 128, 256]
images = [(work / f'{n}.png').read_bytes() for n in sizes]
header = struct.pack('<HHH', 0, 1, len(sizes))
entries, offset = [], 6 + 16 * len(sizes)
for size, image in zip(sizes, images):
    entries.append(struct.pack('<BBBBHHII', size % 256, size % 256, 0, 0, 1, 32, len(image), offset))
    offset += len(image)
(root / 'Resources/AppIcon.ico').write_bytes(header + b''.join(entries) + b''.join(images))
# A standard three-level PE resource tree, assembled to Windows COFF by clang.
# Type 3 stores each size; type 14 is the group selected by WindowOptions.IconId.
a = ['.section .rsrc,"dr"', '.p2align 2', 'root:', '.long 0, 0', '.short 0, 0, 0, 2',
     '.long 3, (icons-root)+0x80000000', '.long 14, (groups-root)+0x80000000',
     'icons:', '.long 0, 0', f'.short 0, 0, 0, {len(sizes)}']
for i in range(1, len(sizes)+1): a += [f'.long {i}, (lang{i}-root)+0x80000000']
a += ['groups:', '.long 0, 0', '.short 0, 0, 0, 1', '.long 1, (group_lang-root)+0x80000000']
for i in range(1, len(sizes)+1):
    a += [f'lang{i}:', '.long 0, 0', '.short 0, 0, 0, 1', f'.long 1033, entry{i}-root']
a += ['group_lang:', '.long 0, 0', '.short 0, 0, 0, 1', '.long 1033, group_entry-root']
payload_offset = 112 + 48 * len(sizes)
for i, image in enumerate(images, 1):
    payload_offset = (payload_offset + 3) & ~3
    a += [f'entry{i}:', f'.rva root + {payload_offset}', f'.long {len(image)}, 0, 0']
    payload_offset += len(image)
group = header + b''.join(struct.pack('<BBBBHHIH', size % 256, size % 256, 0, 0, 1, 32, len(image), i)
                          for i, (size, image) in enumerate(zip(sizes, images), 1))
payload_offset = (payload_offset + 3) & ~3
a += ['group_entry:', f'.rva root + {payload_offset}', f'.long {len(group)}, 0, 0']
for i, size in enumerate(sizes, 1):
    a += ['.p2align 2', f'image{i}:', f'.incbin "{work}/{size}.png"']
a += ['.p2align 2', 'group_image:', '.byte ' + ','.join(map(str, group))]
(work / 'icons.s').write_text('\n'.join(a) + '\n')
PY
clang -target x86_64-pc-windows-msvc -c "$WORK/icons.s" -o "$ROOT/windows/rsrc_windows_amd64.syso"
echo 'built macOS ICNS, Windows ICO and embedded icon resources'
