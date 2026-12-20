"""يرسم صورة المشاركة (og.png و en/og.png) بسعر اليوم من آخر سطر بـ data/daily.csv."""
import csv, datetime, io, os
from PIL import Image, ImageDraw, ImageFont, features
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
P = lambda *a: os.path.join(ROOT, "public", *a)  # static files live in public/ (Astro)
assert features.check("raqm"), "Pillow needs libraqm for Arabic text"

def font(name, size):
    t = TTFont(os.path.join(ROOT, "scripts", "fonts", name + ".woff2"))  # full original font (the site serves a lighter copy); t.flavor = None
    b = io.BytesIO(); t.save(b); b.seek(0)
    return ImageFont.truetype(b, size, layout_engine=ImageFont.Layout.RAQM)

rows = list(csv.DictReader(open(P("data", "daily.csv"), encoding="utf-8")))
row = next(r for r in reversed(rows) if r["usd_sell"])
num = lambda v: float(v) if v not in ("", None) else None
d = datetime.date.fromisoformat(row["date"])
usd_b, usd_s, eur, tl, g21 = (num(row[k]) for k in ("usd_buy", "usd_sell", "eur_sell", "try_sell", "g21_sell"))
# previous day with data, for the per-currency change pill
KEY = {"USD": "usd_sell", "EUR": "eur_sell", "TRY": "try_sell", "G21": "g21_sell"}
prev = next((r for r in reversed(rows) if r["date"] < row["date"] and r["usd_sell"]), None)
def chg(code):
    a, b = num(row[KEY[code]]), num(prev[KEY[code]]) if prev else None
    return (a - b) / b * 100 if a and b else None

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

def draw(lang, code="USD"):
    ar = lang == "ar"
    im = base(); dr = ImageDraw.Draw(im)
    B = lambda s: font("HayyakumAllah-Bold", s)
    R = lambda s: font("HayyakumAllah-Regular", s)
    eg = Image.open(P("assets", "og-mark.png")).convert("RGBA").resize((80, 80))  # Lira963 mark
    fl = Image.open(P("assets", "og-flag.png")).resize((66, 44))
    dirn = "rtl" if ar else "ltr"
    x0 = 1200 - 70 if ar else 70           # text edge
    anc = "r" if ar else "l"
    # header: eagle + name
    if ar:
        im.paste(eg, (x0 - eg.width, 42), eg)
        dr.text((x0 - eg.width - 18, 82), "ليرة 963", font=B(48), fill=CREAM, anchor="rm", direction=dirn)
        im.paste(fl, (70, 60))
    else:
        im.paste(eg, (x0, 42), eg)
        dr.text((x0 + eg.width + 18, 82), "Lira963", font=B(48), fill=CREAM, anchor="lm")
        im.paste(fl, (1200 - 70 - 66, 60))
    date = f"{DAY_AR[d.weekday()]} {d.day} {MO_AR[d.month-1]} {d.year}" if ar else d.strftime("%A %-d %B %Y")
    KICK = {"USD": ("سعر الدولار بدمشق، السوق الموازية", "US dollar in Damascus, market rate"),
            "EUR": ("سعر اليورو بدمشق اليوم", "Euro in Damascus today"),
            "TRY": ("سعر الليرة التركية بدمشق اليوم", "Turkish lira in Damascus today"),
            "G21": ("غرام الدهب عيار 21 بسوريا اليوم", "21K gold per gram in Syria today")}
    kick = KICK[code][0 if ar else 1]
    VAL = {"USD": fmt(usd_s), "EUR": fmt(eur), "TRY": fmt(tl, 3), "G21": fmt(g21, 0)}
    dr.text((x0, 190), kick, font=R(34), fill=MUT, anchor=anc + "m", direction=dirn)
    # big sell number + unit
    big = VAL[code]
    unit = "ليرة جديدة" if ar else "new SYP"
    bw = dr.textlength(big, font=B(150))
    if ar:
        dr.text((x0, 300), big, font=B(150), fill=GOLD, anchor="rm")
        dr.text((x0 - bw - 24, 322), unit, font=R(40), fill=CREAM, anchor="rm", direction=dirn)
    else:
        dr.text((x0, 300), big, font=B(150), fill=GOLD, anchor="lm")
        dr.text((x0 + bw + 24, 322), unit, font=R(40), fill=CREAM, anchor="lm")
    if code == "USD":
        sub = (f"مبيع {fmt(usd_s)}   |   شراء {fmt(usd_b)}" if ar else f"Sell {fmt(usd_s)}   |   Buy {fmt(usd_b)}")
        dr.text((x0, 400), sub, font=B(34), fill=CREAM, anchor=anc + "m", direction=dirn)
    else:
        c = chg(code)
        if c is None or abs(c) < 0.005:
            sub, col = ("ثابت عن مبارح" if ar else "Unchanged since yesterday"), CREAM
        else:
            sub = (f"{abs(c):.2f}% عن مبارح" if ar else f"{abs(c):.2f}% since yesterday")
            col = "#e0707c" if c > 0 else "#5cc98d"
        if c is None or abs(c) < 0.005:
            dr.text((x0, 400), sub, font=B(34), fill=col, anchor=anc + "m", direction=dirn)
        else:
            # the font has no arrow glyphs, so draw the triangle
            tx = x0 - 22 if ar else x0
            tri = [(tx, 410), (tx + 22, 410), (tx + 11, 392)] if c > 0 else [(tx, 390), (tx + 22, 390), (tx + 11, 408)]
            dr.polygon(tri, fill=col)
            dr.text((x0 - 34 if ar else x0 + 34, 400), sub, font=B(34), fill=col, anchor=anc + "m", direction=dirn)
    # chips row: euro, lira, gold
    LAB = {"USD": ("دولار", "Dollar"), "EUR": ("يورو", "Euro"), "TRY": ("تركي", "Lira"), "G21": ("دهب 21", "Gold 21K")}
    chips = [(LAB[k][0 if ar else 1], VAL[k]) for k in ("USD", "EUR", "TRY", "G21") if k != code]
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
    dr.text((other, 572), "lira963.com" + ("" if ar else "/en"), font=R(26), fill=MUT, anchor=("lm" if ar else "rm"))
    return im

draw("ar").save(P("og.png"), optimize=True)
os.makedirs(P("en"), exist_ok=True)
draw("en").save(P("en", "og.png"), optimize=True)
# one image per currency page: og/usd.png, og/eur.png ... and en/og/...
SLUG = {"USD": "usd", "EUR": "eur", "TRY": "try", "G21": "gold"}
for lang, d0 in (("ar", P("og")), ("en", P("en", "og"))):
    os.makedirs(d0, exist_ok=True)
    for code, slug in SLUG.items():
        draw(lang, code).save(os.path.join(d0, slug + ".png"), optimize=True)
print("og images for", row["date"])
