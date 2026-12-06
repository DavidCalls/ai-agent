#!/usr/bin/env python3
"""把原照片中两人的头部（像素级原样）羽化合成到生成的民国场景帧上。

用法:
  python3 composite_faces.py <底图> <输出> \
      "srcL:dstL" "srcR:dstR"
  其中 src = 原图上的裁剪框 x0,y0,x1,y1
      dst = 底图上的目标框 x0,y0,x1,y1
"""
import sys
from PIL import Image, ImageDraw, ImageFilter

base_path, out_path = sys.argv[1], sys.argv[2]
specs = sys.argv[3:]

base = Image.open(base_path).convert("RGB")
src_img = Image.open("原图.jpg").convert("RGB")

for spec in specs:
    tag, rest = spec.split(":")
    s, d = rest.split("|")
    sx0, sy0, sx1, sy1 = [int(v) for v in s.split(",")]
    dx0, dy0, dx1, dy1 = [int(v) for v in d.split(",")]

    patch = src_img.crop((sx0, sy0, sx1, sy1)).convert("RGBA")
    tw, th = dx1 - dx0, dy1 - dy0
    patch = patch.resize((tw, th), Image.LANCZOS).convert("RGBA")

    # 椭圆羽化遮罩：保留头部主体，边缘柔和过渡
    mask = Image.new("L", (tw, th), 0)
    ImageDraw.Draw(mask).ellipse((int(tw * 0.04), int(th * 0.03),
                                  int(tw * 0.96), int(th * 0.97)), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=max(2, tw // 22)))

    base = base.convert("RGBA")
    base.paste(patch, (dx0, dy0), mask)

base.convert("RGB").save(out_path, quality=95)
print("saved", out_path, base.size)
