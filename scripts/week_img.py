"""صورة الملخص الأسبوعي (1080x1080): رسم الدولار لآخر 7 أيام + كل عملة مع تغيّرها وأقل وأعلى سعر."""
import datetime, io, os
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
P = lambda *a: os.path.join(ROOT, "public", *a)
def font(name, size):
    t = TTFont(os.path.join(ROOT, "scripts", "fonts", name + ".woff2"))  # full original font (the site serves a lighter copy); t.flavor = None
    b = io.BytesIO(); t.save(b); b.seek(0)
    return ImageFont.truetype(b, size, layout_engine=ImageFont.Layout.RAQM)
B = lambda s: font("HayyakumAllah-Bold", s)
R = lambda s: font("HayyakumAllah-Regular", s)
GOLD, CREAM, MUT, G = "#b9a779", "#edebe0", "#c9c3ad", (0, 38, 35)
UP, DN = "#e0707c", "#5cc98d"  # أحمر = الليرة خسرت (السعر طلع)، أخضر = نزل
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
    W = H = 1080
    im = Image.new("RGB", (W, H), G)
    glow = Image.new("L", (W, H), 0); gd = ImageDraw.Draw(glow)
    for i in range(60):
        r = 900 - i * 14; gd.ellipse((W*.85-r, -r*.55, W*.85+r, r*.55), fill=int(i*2.2))
    im.paste(Image.new("RGB", (W, H), (11, 90, 76)), (0, 0), glow)
    dr = ImageDraw.Draw(im)
    end = S["USD"][-1][0]
    usd = week(S["USD"], end)
    mk = Image.open(P("assets", "og-mark.png")).convert("RGBA").resize((76, 76))
    im.paste(mk, (W - 60 - 76, 52), mk)
    dr.text((W - 156, 58), "أسبوعك بالليرة", font=B(52), fill=CREAM, anchor="ra", direction="rtl")
    dr.text((W - 156, 124), f"من {day(usd[0][0])} لـ {day(usd[-1][0])}", font=R(30), fill=MUT, anchor="ra", direction="rtl")
    dr.text((60, 70), "Lira963", font=B(34), fill=GOLD, anchor="la")
    cx0, cy0, cx1, cy1 = 60, 200, W - 60, 560
    dr.rounded_rectangle((cx0, cy0, cx1, cy1), 28, fill=(6, 56, 50), outline=(40, 100, 88), width=2)
    dr.text((cx1 - 32, cy0 + 26), "الدولار هالأسبوع (مبيع)", font=B(30), fill=CREAM, anchor="ra", direction="rtl")
    vals = [v for _, v in usd]; lo, hi = min(vals), max(vals); pad = (hi - lo) * .25 or 1
    px0, px1, py0, py1 = cx0 + 60, cx1 - 60, cy0 + 110, cy1 - 70
    X = lambda i: px1 - i * (px1 - px0) / max(len(vals) - 1, 1)  # الأقدم عاليمين
    Y = lambda v: py1 - (v - lo + pad) / (hi - lo + 2 * pad) * (py1 - py0)
    pts = [(X(i), Y(v)) for i, v in enumerate(vals)]
    fill = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(fill).polygon(pts + [(pts[-1][0], py1), (pts[0][0], py1)], fill=(185, 167, 121, 45))
    im.paste(fill, (0, 0), fill); dr = ImageDraw.Draw(im)
    dr.line(pts, fill=GOLD, width=6, joint="curve")
    for i, (x, y) in enumerate(pts):
        dr.text((x, py1 + 22), DS[datetime.date.fromisoformat(usd[i][0]).weekday()], font=R(24), fill=MUT, anchor="ma", direction="rtl")
        v = vals[i]
        if hi > lo and v in (lo, hi) and i == vals.index(v):
            dr.ellipse((x-11, y-11, x+11, y+11), fill=UP if v == hi else DN, outline=CREAM, width=3)
            dr.text((x, y - 24), fmt(v), font=B(28), fill=CREAM, anchor="md")
        else:
            dr.ellipse((x-6, y-6, x+6, y+6), fill=GOLD)
    y = 600
    for name, k, nd in (("الدولار", "USD", 2), ("اليورو", "EUR", 2), ("التركي", "TRY", 3), ("دهب 21", "G21", 0)):
        s = [v for _, v in week(S.get(k, []), end)]
        if len(s) < 2: continue
        a, b = s[0], s[-1]; pc = (b - a) / a * 100
        dr.rounded_rectangle((60, y, W - 60, y + 92), 22, fill=(8, 62, 55))
        dr.text((W - 92, y + 46), name, font=B(34), fill=CREAM, anchor="rm", direction="rtl")
        dr.text((W - 330, y + 46), fmt(b, nd), font=B(40), fill=GOLD, anchor="rm")
        col = UP if pc > 0.05 else DN if pc < -0.05 else MUT
        pill = f"{abs(pc):.1f}%"; tw = dr.textlength(pill, font=B(28)); px = 560
        dr.rounded_rectangle((px - tw - 50, y + 24, px, y + 68), 22, fill=col)
        tx, ty = px - 22, y + 46
        if pc > 0.05: dr.polygon([(tx-9, ty+7), (tx+9, ty+7), (tx, ty-8)], fill=G)
        elif pc < -0.05: dr.polygon([(tx-9, ty-7), (tx+9, ty-7), (tx, ty+8)], fill=G)
        dr.text((px - 38, y + 46), pill, font=B(28), fill=G, anchor="rm")
        dr.text((92, y + 30), "أعلى – أقل", font=R(20), fill=MUT, anchor="lm", direction="rtl")
        dr.text((92, y + 62), f"{fmt(min(s), nd)} – {fmt(max(s), nd)}", font=R(26), fill=CREAM, anchor="lm")
        y += 104
    dr.rectangle((0, H - 64, W, H), fill=GOLD)
    dr.text((W / 2, H - 32), "www.lira963.com", font=B(30), fill=G, anchor="mm")
    im.save(path)
    return usd[0][0], usd[-1][0]
