"""يرسم صورة المشاركة (og.png و en/og.png) بسعر اليوم من آخر سطر بـ data/daily.csv."""
import csv, datetime, io, os
from PIL import Image, ImageDraw, ImageFont, features
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
P = lambda *a: os.path.join(ROOT, "public", *a)  # static files live in public/ (Astro)
assert features.check("raqm"), "Pillow needs libraqm for Arabic text"

def font(name, size):
    t = TTFont(P("fonts", name + ".woff2")); t.flavor = None
    b = io.BytesIO(); t.save(b); b.seek(0)
    return ImageFont.truetype(b, size, layout_engine=ImageFont.Layout.RAQM)

rows = list(csv.DictReader(open(P("data", "daily.csv"), encoding="utf-8")))
row = next(r for r in reversed(rows) if r["usd_sell"])
num = lambda v: float(v) if v not in ("", None) else None
d = datetime.date.fromisoformat(row["date"])
usd_b, usd_s, eur, tl, g21 = (num(row[k]) for k in ("usd_buy", "usd_sell", "eur_sell", "try_sell", "g21_sell"))

def fmt(v, dec=2):
    if v is None: return "—"
    s = f"{v:,.{dec}f}"
    return s.rstrip("0").rstrip(".") if "." in s else s

MO_AR = ["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"]
DAY_AR = ["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"]
GOLD, CREAM, MUT, G = "#b9a779", "#edebe0", "#c9c3ad", (0, 38, 35)

def base():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), G)
    # soft green glow from the top corner, like the site's hero
    glow = Image.new("L", (W, H), 0); gd = ImageDraw.Draw(glow)
    for i in range(60):
        r = 900 - i * 14
        gd.ellipse((W * 0.85 - r, -r * 0.55, W * 0.85 + r, r * 0.55), fill=int(i * 2.2))
    im.paste(Image.new("RGB", (W, H), (11, 90, 76)), (0, 0), glow)
    ImageDraw.Draw(im).rectangle((0, H - 10, W, H), fill=GOLD)
    return im

def draw(lang):
    ar = lang == "ar"
    im = base(); dr = ImageDraw.Draw(im)
    B = lambda s: font("HayyakumAllah-Bold", s)
    R = lambda s: font("HayyakumAllah-Regular", s)
    eg = Image.open(P("assets", "og-eagle.png")); eg = eg.resize((96, int(96 * eg.height / eg.width)))
    fl = Image.open(P("assets", "og-flag.png")).resize((66, 44))
    dirn = "rtl" if ar else "ltr"
    x0 = 1200 - 70 if ar else 70           # text edge
    anc = "r" if ar else "l"
    # header: eagle + name
    if ar:
        im.paste(eg, (x0 - eg.width, 46), eg)
        dr.text((x0 - eg.width - 18, 82), "ليرتنا", font=B(48), fill=CREAM, anchor="rm", direction=dirn)
        im.paste(fl, (70, 60))
    else:
        im.paste(eg, (x0, 46), eg)
        dr.text((x0 + eg.width + 18, 82), "Liratna", font=B(48), fill=CREAM, anchor="lm")
        im.paste(fl, (1200 - 70 - 66, 60))
    date = f"{DAY_AR[d.weekday()]} {d.day} {MO_AR[d.month-1]} {d.year}" if ar else d.strftime("%A %-d %B %Y")
    kick = "سعر الدولار بدمشق، السوق الموازية" if ar else "US dollar in Damascus, market rate"
    dr.text((x0, 190), kick, font=R(34), fill=MUT, anchor=anc + "m", direction=dirn)
    # big sell number + unit
    big = fmt(usd_s)
    unit = "ليرة جديدة" if ar else "new SYP"
    bw = dr.textlength(big, font=B(150))
    if ar:
        dr.text((x0, 300), big, font=B(150), fill=GOLD, anchor="rm")
        dr.text((x0 - bw - 24, 322), unit, font=R(40), fill=CREAM, anchor="rm", direction=dirn)
    else:
        dr.text((x0, 300), big, font=B(150), fill=GOLD, anchor="lm")
        dr.text((x0 + bw + 24, 322), unit, font=R(40), fill=CREAM, anchor="lm")
    sub = (f"مبيع {fmt(usd_s)}   |   شراء {fmt(usd_b)}" if ar else f"Sell {fmt(usd_s)}   |   Buy {fmt(usd_b)}")
    dr.text((x0, 400), sub, font=B(34), fill=CREAM, anchor=anc + "m", direction=dirn)
    # chips row: euro, lira, gold
    chips = [("يورو", fmt(eur)), ("تركي", fmt(tl, 3)), ("دهب 21", fmt(g21, 0))] if ar else \
            [("Euro", fmt(eur)), ("Lira", fmt(tl, 3)), ("Gold 21K", fmt(g21, 0))]
    x = x0; y = 480
    for lab, v in chips:
        t1, t2 = lab + "  ", v
        w = dr.textlength(t1, font=R(30)) + dr.textlength(t2, font=B(34)) + 44
        bx = (x - w, y - 32, x, y + 32) if ar else (x, y - 32, x + w, y + 32)
        dr.rounded_rectangle(bx, radius=32, fill=(18, 60, 52), outline=(70, 95, 80), width=2)
        if ar:
            dr.text((x - 22, y), lab, font=R(30), fill=MUT, anchor="rm", direction="rtl")
            dr.text((bx[0] + 22, y), t2, font=B(34), fill=GOLD, anchor="lm")
            x = bx[0] - 16
        else:
            dr.text((x + 22, y), lab, font=R(30), fill=MUT, anchor="lm")
            dr.text((bx[2] - 22, y), t2, font=B(34), fill=GOLD, anchor="rm")
            x = bx[2] + 16
    dr.text((x0, 572), date, font=R(28), fill=MUT, anchor=anc + "m", direction=dirn)
    other = 70 if ar else 1130
    dr.text((other, 572), "safwat987.github.io/syria-lira" + ("" if ar else "/en"), font=R(26), fill=MUT, anchor=("lm" if ar else "rm"))
    return im

draw("ar").save(P("og.png"), optimize=True)
os.makedirs(P("en"), exist_ok=True)
draw("en").save(P("en", "og.png"), optimize=True)
print("og images for", row["date"])
