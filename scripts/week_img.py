"""صورة الملخص الأسبوعي (1080x1350): رسم الدولار لآخر 7 أيام + كل عملة مع تغيّرها وأقل وأعلى سعر."""
import datetime, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gold import *  # noqa: the gold-card look shared with og.py

MO = ["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"]
DS = ["اثنين","تلاتا","أربعا","خميس","جمعة","سبت","أحد"]
day = lambda s: (lambda d: f"{d.day} {MO[d.month-1]}")(datetime.date.fromisoformat(s))
fmt = lambda v, nd=2: f"{v:,.0f}" if v >= 1000 else f"{v:,.{nd}f}".rstrip("0").rstrip(".")

def week(L, end):
    """النقاط يلي تاريخها بآخر 7 أيام لحد end."""
    c = (datetime.date.fromisoformat(end) - datetime.timedelta(days=6)).isoformat()
    return [x for x in L if x[0] >= c]

def draw(S, path):
    """S = series.load(). بيرجّع (من، لـ) تواريخ الأسبوع."""
    W, H = 1080, 1350
    im = background(W, H)
    end = S["USD"][-1][0]
    usd = week(S["USD"], end)
    mw = 46
    mw = mark(im, 1022 - mw, 44, 74)
    gold_card(im, (48, 160, 1032, 710), 44)
    dr = ImageDraw.Draw(im)
    dr.text((1022 - mw - 18, 82), "أسبوعك بالليرة", font=B(52), fill=INK, anchor="rm", direction="rtl")
    dr.text((58, 68), "ليرة 963", font=B(36), fill=HI, anchor="lm", direction="rtl")
    dr.text((58, 114), f"من {day(usd[0][0])} لـ {day(usd[-1][0])}", font=R(30), fill=SUB, anchor="lm", direction="rtl")
    # the dollar, on the gold card
    vals = [v for _, v in usd]; lo, hi = min(vals), max(vals); pad = (hi - lo) * .2 or 1
    dr.text((980, 222), "الدولار هالأسبوع (مبيع)", font=B(40), fill=GREEN, anchor="rm", direction="rtl")
    dr.text((100, 222), fmt(vals[-1]), font=B(80), fill=GREEN, anchor="lm")
    px0, px1, py0, py1 = 124, 956, 340, 610
    X = lambda i: px1 - i * (px1 - px0) / max(len(vals) - 1, 1)  # الأقدم عاليمين
    Y = lambda v: py1 - (v - lo + pad) / (hi - lo + 2 * pad) * (py1 - py0)
    pts = [(X(i), Y(v)) for i, v in enumerate(vals)]
    fill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(fill).polygon(pts + [(pts[-1][0], py1), (pts[0][0], py1)], fill=(0, 38, 35, 34))
    im.paste(fill, (0, 0), fill); dr = ImageDraw.Draw(im)
    dr.line(pts, fill=GREEN, width=8, joint="curve")
    for i, (x, y) in enumerate(pts):
        dr.text((x, 650), DS[datetime.date.fromisoformat(usd[i][0]).weekday()], font=R(28), fill=GREEN, anchor="mm", direction="rtl")
        v = vals[i]
        if hi > lo and v in (lo, hi) and i == vals.index(v):
            dr.ellipse((x-13, y-13, x+13, y+13), fill=UP_D if v == hi else DN_D, outline=CREAM, width=4)
            dr.text((x, y - 22), fmt(v), font=B(34), fill=GREEN, anchor="md")
        else:
            dr.ellipse((x-8, y-8, x+8, y+8), fill=GREEN)
    # one tile per price
    rows = [(n, [v for _, v in week(S.get(k, []), end)], nd) for n, k, nd in
            (("الدولار", "USD", 2), ("اليورو", "EUR", 2), ("الليرة التركية", "TRY", 3), ("غرام دهب 21", "G21", 0))]
    rows = [r for r in rows if len(r[1]) >= 2]
    for i, (name, s, nd) in enumerate(rows):
        x0 = 548 - (i % 2) * 500; y0 = 736 + (i // 2) * 262; c = x0 + 242
        panel(im, (x0, y0, x0 + 484, y0 + 242), 36)
        dr = ImageDraw.Draw(im)
        a, b = s[0], s[-1]; pc = (b - a) / a * 100
        dr.text((c, y0 + 42), name, font=B(36), fill=INK, anchor="mm", direction="rtl")
        dr.text((c, y0 + 108), fmt(b, nd), font=B(72), fill=HI, anchor="mm")
        col = UP if pc > 0.05 else DN if pc < -0.05 else SUB
        pill = f"{abs(pc):.1f}%"; tw = dr.textlength(pill, font=B(32))
        if col != SUB:
            triangle(dr, c - tw / 2 - 8, y0 + 170, pc > 0, col, 10)
        dr.text((c + (12 if col != SUB else 0), y0 + 170), pill, font=B(32), fill=col, anchor="mm")
        dr.text((c, y0 + 214), f"بين {fmt(min(s), nd)} و {fmt(max(s), nd)}", font=R(26), fill=SUB, anchor="mm", direction="rtl")
    dr = ImageDraw.Draw(im)
    dr.text((W / 2, 1308), "www.lira963.com", font=B(40), fill=SUB, anchor="mm")
    im.save(path)
    return usd[0][0], usd[-1][0]
