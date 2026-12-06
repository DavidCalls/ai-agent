#!/usr/bin/env python3
"""渲染 4 条对白字幕为透明 PNG（1366x768），供 ffmpeg overlay 使用。"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1366, 768
FONT = "/System/Library/Fonts/Hiragino Sans GB.ttc"
SIZE = 40
COLORS = {"小田甜": (255, 214, 102), "阿大": (150, 210, 255)}

LINES = [
    ("小田甜", "阿大，你等等我嘛！"),
    ("阿大", "小田甜，快点啦，动画片要开始啦！"),
    ("小田甜", "阿大，你写的谁呀？"),
    ("阿大", "写你。"),
]

font = ImageFont.truetype(FONT, SIZE, index=0)
for i, (who, text) in enumerate(LINES, 1):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    name = f"{who}："
    w_name = d.textlength(name, font=font)
    w_text = d.textlength(text, font=font)
    x = (W - (w_name + w_text)) / 2
    y = H - 96
    for dx, dy in ((0, 0),):
        d.text((x + dx, y + dy), name, font=font, fill=COLORS[who] + (255,),
               stroke_width=3, stroke_fill=(0, 0, 0, 255))
        d.text((x + w_name, y), text, font=font, fill=(255, 255, 255, 255),
               stroke_width=3, stroke_fill=(0, 0, 0, 255))
    img.save(f"sub{i}.png")
    print(f"sub{i}.png  {who}：{text}")
