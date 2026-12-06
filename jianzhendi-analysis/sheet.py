import os, json, sys
from PIL import Image, ImageDraw

rows = json.load(open('/tmp/allpng.json'))
outdir = '/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/sheets'
os.makedirs(outdir, exist_ok=True)
BASE = '/Users/longjianwei/Desktop/ai-agent/jianzhendi-analysis/extracted/'

byapp = {}
for s, w, h, p in rows:
    app = p.split('/')[1]
    byapp.setdefault(app, []).append((s, w, h, p))

TH = 110
COLS = 12
for app, items in byapp.items():
    items.sort(reverse=True)
    items = items[:300]
    cw = TH + 8
    ch = TH + 24
    ncols = COLS
    nrows = (len(items) + ncols - 1) // ncols
    sheet = Image.new('RGB', (ncols * cw, nrows * ch), (24, 24, 28))
    d = ImageDraw.Draw(sheet)
    for i, (s, w, h, p) in enumerate(items):
        x = (i % ncols) * cw
        y = (i // ncols) * ch
        try:
            im = Image.open(BASE + p).convert('RGBA')
            im.thumbnail((TH, TH))
            bg = Image.new('RGBA', im.size, (60, 60, 70, 255))
            bg.alpha_composite(im)
            sheet.paste(bg.convert('RGB'), (x + 4, y + 4))
        except Exception as e:
            d.text((x + 4, y + 4), 'ERR', fill=(255, 80, 80))
        d.text((x + 4, y + TH + 6), f'{i}:{w}x{h}', fill=(200, 200, 210))
    out = os.path.join(outdir, f'{app}.jpg')
    sheet.save(out, quality=82)
    print(out, len(items), sheet.size)
