"""מכין לצופה עותק של צילום ה־hq שמונח בדיוק כמו זווית 0 בגיליון: אותו יחס תא, אותו גובה, מרכז וקו תחתון.
כך המעבר בין הצילום החד לזוויות לא קופץ. הרשת ממשיכה להשתמש ב־hq/ המקורי.
שימוש: python3 hqfit.py site/img/yossi  (כותב ל־hqv/<id>.webp)"""
import sys, os
import numpy as np
from PIL import Image

def stats(im):
    al = np.asarray(im.getchannel('A')).astype(np.float32) / 255
    ys, xs = np.nonzero(al > .1)
    cols = al.sum(0)
    cx = (cols * np.arange(al.shape[1])).sum() / cols.sum()
    return ys.min(), ys.max() + 1, cx, xs.max() + 1 - xs.min()

d = sys.argv[1]
os.makedirs(os.path.join(d, 'hqv'), exist_ok=True)
for f in sorted(os.listdir(os.path.join(d, 'hq'))):
    if not f.endswith('.webp'): continue
    sh = Image.open(os.path.join(d, f)).convert('RGBA')
    cw, H = sh.width // 8, sh.height
    t0, b0, c0, w0 = stats(sh.crop((0, 0, cw, H)))
    hq = Image.open(os.path.join(d, 'hq', f)).convert('RGBA')
    t1, b1, c1, w1 = stats(hq)
    r = (b0 - t0) / (b1 - t1)                    # יחס לפי גובה
    if abs((w0 / w1) / r - 1) > .08: r = w0 / w1  # ידיות או חוטים שבולטים רק באחד: לפי רוחב
    k = max(1, 1 / r)                            # רזולוציית הקנבס: לא פחות מה־hq עצמו
    s = k * r
    im = hq.resize((round(hq.width * s), round(hq.height * s)), Image.LANCZOS)
    out = Image.new('RGBA', (round(cw * k), round(H * k)), (0, 0, 0, 0))
    out.paste(im, (round(c0 * k - c1 * s), round(b0 * k - b1 * s)), im)
    out.save(os.path.join(d, 'hqv', f), 'WEBP', quality=90, method=6)
    print(f, out.size, 'k=%.2f' % k, 'by', 'width' if r != (b0 - t0) / (b1 - t1) else 'height')
