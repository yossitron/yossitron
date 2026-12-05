"""מיישר את גיליונות 8 הזוויות: אותו גודל, אותו מרכז ואותו קו תחתון בכל זווית, ומנקה שוליים ירקרקים.
שימוש: python3 normalize.py site/img/yossi/mug.webp [עוד קבצים...]  (דורס את הקובץ)"""
import sys
import numpy as np
from PIL import Image, ImageFilter

N = 8
H_MAX, W_HALF, BASE = .84, .45, .92   # גובה מרבי, חצי רוחב מרבי מהמרכז, קו תחתון (יחסית לתא)

def clean(cell):
    a = cell.getchannel('A')
    a = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))   # שוליים: מכרסם פיקסל ומחליק
    px = np.asarray(cell.convert('RGBA')).astype(np.float32)
    al = np.asarray(a).astype(np.float32)
    edge = np.asarray(cell.getchannel('A').filter(ImageFilter.MinFilter(9))) < 250   # רק ליד הקצה
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    g2 = np.where(edge, np.minimum(g, np.maximum(r, b)), g)                          # הסרת הילה ירוקה
    out = np.dstack([r, g2, b, al]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')

def stats(im):
    al = np.asarray(im.getchannel('A')).astype(np.float32) / 255
    m = al > .1
    ys, xs = np.nonzero(m)
    top, bot = ys.min(), ys.max() + 1
    cols = al.sum(0)
    cx = (cols * np.arange(al.shape[1])).sum() / cols.sum()
    half = max(cx - xs.min(), xs.max() + 1 - cx)
    return top, bot, cx, half

for path in sys.argv[1:]:
    sh = Image.open(path).convert('RGBA')
    W, H = sh.size
    cw = W // N
    cells = [clean(sh.crop((k * cw, 0, (k + 1) * cw, H))) for k in range(N)]
    st = [stats(c) for c in cells]
    # גובה אחיד לכל הזוויות (סיבוב סביב ציר אנכי לא משנה גובה), בלי לחרוג מהתא
    th = H_MAX * H
    for top, bot, cx, half in st:
        h = bot - top
        th = min(th, W_HALF * cw * h / half)
    out = Image.new('RGBA', (cw * N, H), (0, 0, 0, 0))
    for k, (c, (top, bot, cx, half)) in enumerate(zip(cells, st)):
        s = th / (bot - top)
        im = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS)
        x = round(k * cw + cw / 2 - cx * s)
        y = round(BASE * H - bot * s)
        tile = Image.new('RGBA', (cw, H), (0, 0, 0, 0))
        tile.paste(im, (round(cw / 2 - cx * s), y), im)
        out.paste(tile, (k * cw, 0))
    out.save(path, 'WEBP', quality=90, method=6)
    print(path, 'cell', cw, H, 'height', round(th))
