#!/usr/bin/env python3
"""矮寨大桥版字幕：妹妹/姐姐 4 句。用法: python3 make_subs_bridge.py <宽> <高>"""
import sys
from PIL import Image, ImageDraw, ImageFont

W = int(sys.argv[1]) if len(sys.argv) > 1 else 1366
H = int(sys.argv[2]) if len(sys.argv) > 2 else 768
FONT = "/System/Library/Fonts/Hiragino Sans GB.ttc"
SIZE = max(20, int(H * 0.052))

LINES = [
    ("妹妹", "阿姐，这桥好高，风好大。"),
    ("姐姐", "当年过河，只有一根铁索。"),
    ("妹妹", "雾里头，我背你阿妈走了十里山路。"),
    ("姐姐", "如今路通了，人也走得远了。"),
]

for i, (who, text) in enumerate(LINES, 1):
    name = f"{who}："
    full = name + text
    probe = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    fit = SIZE
    while fit > 16 and probe.textlength(full, font=ImageFont.truetype(FONT, fit, index=0)) > W * 0.92:
        fit -= 1
    font = ImageFont.truetype(FONT, fit, index=0)

    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    w_name = d.textlength(name, font=font)
    w_text = d.textlength(text, font=font)
    x = (W - (w_name + w_text)) / 2
    y = H - int(H * 0.11)
    d.text((x, y), name, font=font, fill=(255, 214, 120, 255),
           stroke_width=3, stroke_fill=(0, 0, 0, 255))
    d.text((x + w_name, y), text, font=font, fill=(255, 255, 255, 255),
           stroke_width=3, stroke_fill=(0, 0, 0, 255))
    img.save(f"bsub{i}.png")
    print(f"bsub{i}.png  字号 {fit}px  {name}{text}")
