"""חיתוך גיליון של 12 זוויות על רקע ירוק לרצועה אופקית של WebP שקופה.

שימוש:
  python3 cut12.py IN.jpg OUT.webp grid ROWS COLS     # טבלה רגילה (12 התאים הראשונים)
  python3 cut12.py IN.jpg OUT.webp blobs [PICK]       # פריסה לא אחידה: מזהה כל מוצר לבד
  PICK (לא חובה): אילו חלקים לקחת לפי הסדר, למשל 0-7,12,13,14,16
מדפיס את גודל התא בפורמט של YD: [רוחב, גובה, 12]
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

def alpha_of(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = g - np.maximum(r, b)                      # כמה הפיקסל "ירוק"
    al = np.clip(1 - (d - 25) / 55, 0, 1)
    out = a.copy()
    out[..., 1] = np.where(d > 0, np.maximum(r, b), g)  # הסרת שארית ירוקה בשוליים
    return out, al

def clean(al):
    m = al > .5
    lab, n = nd.label(m)
    if not n:
        return al * 0
    sz = nd.sum(m, lab, range(1, n + 1))
    keep = np.isin(lab, 1 + np.where(sz >= sz.max() * .03)[0])
    keep = nd.binary_dilation(keep, iterations=3)
    return al * keep

def piece(rgb, al):
    ys, xs = np.where(al > .05)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.dstack([rgb[y0:y1, x0:x1], al[y0:y1, x0:x1] * 255]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')

def grid(a, rows, cols, inset=7):
    H, W = a.shape[:2]
    out = []
    for r in range(rows):
        for c in range(cols):
            y0, y1 = r * H // rows + inset, (r + 1) * H // rows - inset
            x0, x1 = c * W // cols + inset, (c + 1) * W // cols - inset
            cell = a[y0:y1, x0:x1]
            rgb, al = alpha_of(cell)
            out.append(piece(rgb, clean(al)))
    return out[:12]

def blobs(a):
    rgb, al = alpha_of(a)
    m = nd.binary_closing(al > .5, iterations=6)
    lab, n = nd.label(m)
    sz = nd.sum(m, lab, range(1, n + 1))
    ids = [i + 1 for i in range(n) if sz[i] > sz.max() * .03]
    sl = {i: nd.find_objects((lab == i).astype(int))[0] for i in ids}
    cy = {i: (sl[i][0].start + sl[i][0].stop) / 2 for i in ids}
    ids.sort(key=lambda i: cy[i])
    rows, cur = [], [ids[0]]
    for i in ids[1:]:                      # קיבוץ לשורות לפי מרכז אנכי
        if abs(cy[i] - cy[cur[0]]) < 120:
            cur.append(i)
        else:
            rows.append(cur); cur = [i]
    rows.append(cur)
    out = []
    for row in rows:
        for i in sorted(row, key=lambda i: sl[i][1].start):
            mk = nd.binary_dilation(lab == i, iterations=4)
            out.append(piece(rgb, al * mk))
    return out

def pick(ps, spec):
    idx = []
    for part in spec.split(','):
        a, _, b = part.partition('-')
        idx += list(range(int(a), int(b or a) + 1))
    return [ps[i] for i in idx]

def main():
    src, dst, mode = sys.argv[1:4]
    a = np.asarray(Image.open(src).convert('RGB')).astype(float)
    if mode == 'grid':
        ps = grid(a, int(sys.argv[4]), int(sys.argv[5]))[:12]
    else:
        ps = blobs(a)
        print('pieces found:', len(ps))
        ps = pick(ps, sys.argv[4]) if len(sys.argv) > 4 else ps[:12]
    assert len(ps) in (8, 12), f'found {len(ps)} pieces'
    pad = 6
    fw = max(p.width for p in ps) + pad * 2
    fh = max(p.height for p in ps) + pad * 2
    sheet = Image.new('RGBA', (fw * len(ps), fh), (0, 0, 0, 0))
    for k, p in enumerate(ps):             # ממורכז לרוחב, מיושר לתחתית
        sheet.alpha_composite(p, (k * fw + (fw - p.width) // 2, fh - pad - p.height))
    sheet.save(dst, 'WEBP', quality=88, method=6)
    print(f'[{fw},{fh},{len(ps)}]')

main()
