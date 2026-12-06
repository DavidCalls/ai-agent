#!/usr/bin/env python3
"""为湘西民国短片渲染 4 条对白字幕为透明 PNG。用法: python3 make_subs.py <宽> <高>"""
import sys
from PIL import Image, ImageDraw, ImageFont

W = int(sys.argv[1]) if len(sys.argv) > 1 else 1366
H = int(sys.argv[2]) if len(sys.argv) > 2 else 768
FONT = "/System/Library/Fonts/Hiragino Sans GB.ttc"
SIZE = max(22, int(H * 0.048))

# (说话人标签, 台词) —— 左边抱花的是妹妹，右边戴高筒帽的是姐姐
LINES = [
    ("妹妹", "这金英，泡水去火。"),
    ("姐姐", "还记得过河那回不？"),
    ("妹妹", "雾大，我背你阿妈走了十里山路。"),
    ("姐姐", "如今路宽了，怕没人记得我们啰。"),
]

font = ImageFont.truetype(FONT, SIZE, index=0)
for i, (who, text) in enumerate(LINES, 1):
    name = f"{who}："
    full = name + text

    # 自适应字号：保证整行不超出画面宽度的 92%
    probe = Image.new("RGB", (10, 10))
    pd = ImageDraw.Draw(probe)
    fit = SIZE
    while fit > 18 and pd.textlength(full, font=ImageFont.truetype(FONT, fit, index=0)) > W * 0.92:
        fit -= 1
    font = ImageFont.truetype(FONT, fit, index=0)

    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    w_name = d.textlength(name, font=font)
    w_text = d.textlength(text, font=font)
    x = (W - (w_name + w_text)) / 2
    y = H - int(H * 0.13)
    d.text((x, y), name, font=font, fill=(255, 214, 120, 255),
           stroke_width=3, stroke_fill=(0, 0, 0, 255))
    d.text((x + w_name, y), text, font=font, fill=(255, 255, 255, 255),
           stroke_width=3, stroke_fill=(0, 0, 0, 255))
    img.save(f"sub{i}.png")
    print(f"sub{i}.png  字号 {fit}px  {name}{text}")
