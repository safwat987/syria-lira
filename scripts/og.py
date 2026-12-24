"""يرسم صورة المشاركة (og.png و en/og.png) بسعر اليوم من آخر سطر بـ data/daily.csv."""
import csv, datetime, os, sys
from PIL import ImageDraw, features
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gold import *  # noqa: the gold-card look shared with week_img.py
assert features.check("raqm"), "Pillow needs libraqm for Arabic text"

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

def draw(lang, code="USD"):
    ar = lang == "ar"
    W, H = 1200, 630
    im = background(W, H)
    dirn = "rtl" if ar else "ltr"
    X = lambda v: v if ar else W - v   # the layout is written right-to-left; English mirrors it
    start, end = ("rm", "lm") if ar else ("lm", "rm")
    # header: brand, site, date
    mw = 44
    mw = mark(im, X(1152) - (mw if ar else 0), 26, 64)
    gold_card(im, (40, 112, 1160, 456))
    for i in range(3):
        l = 40 + i * 380
        panel(im, (l, 478, l + 360, 598), 28)
    dr = ImageDraw.Draw(im)
    dr.text((X(1152 - mw - 16), 60), "ليرة 963" if ar else "Lira963", font=B(42), fill=INK, anchor=start, direction=dirn)
    date = f"{DAY_AR[d.weekday()]} {d.day} {MO_AR[d.month-1]} {d.year}" if ar else d.strftime("%A %-d %B %Y")
    dr.text((X(48), 60), date, font=R(30), fill=SUB, anchor=end, direction=dirn)
    dr.text((W / 2, 60), "lira963.com" + ("" if ar else "/en"), font=B(30), fill=SUB, anchor="mm")

    KICK = {"USD": ("سعر الدولار بدمشق، السوق الموازية", "US dollar in Damascus, market rate"),
            "EUR": ("سعر اليورو بدمشق اليوم", "Euro in Damascus today"),
            "TRY": ("سعر الليرة التركية بدمشق اليوم", "Turkish lira in Damascus today"),
            "G21": ("غرام الدهب عيار 21 بسوريا اليوم", "21K gold per gram in Syria today")}
    VAL = {"USD": fmt(usd_s), "EUR": fmt(eur), "TRY": fmt(tl, 3), "G21": fmt(g21, 0)}
    # hero card: title, big number in the middle (survives a square crop), a green box on each side
    dr.text((W / 2, 160), KICK[code][0 if ar else 1], font=B(40), fill=GREEN, anchor="mm", direction=dirn)
    flag(im, int(X(1124)) - (72 if ar else 0), 136)
    size = 220
    while dr.textlength(VAL[code], font=B(size)) > 500: size -= 6
    dr.text((W / 2, 290), VAL[code], font=B(size), fill=GREEN, anchor="mm")
    dr.text((W / 2, 420), "ليرة جديدة" if ar else "new Syrian pounds", font=R(32), fill=GREEN, anchor="mm", direction=dirn)

    def box(left, label, value=None, change=None):
        panel(im, (left, 210, left + 270, 390), 28, fill=(0, 38, 35, 255), line=None)
        d2 = ImageDraw.Draw(im); c = left + 135
        d2.text((c, 248), label, font=R(30), fill=INK, anchor="mm", direction=dirn)
        if value is not None:
            d2.text((c, 326), value, font=B(70), fill=HI, anchor="mm")
        elif change is None or abs(change) < 0.005:
            d2.text((c, 326), "ثابت" if ar else "No change", font=B(52 if ar else 40), fill=HI, anchor="mm", direction=dirn)
        else:
            t = f"{abs(change):.2f}%"; tw = d2.textlength(t, font=B(54)); col = UP if change > 0 else DN
            triangle(d2, c - tw / 2 - 8, 326, change > 0, col, 14)
            d2.text((c + 16, 326), t, font=B(54), fill=col, anchor="mm")

    right, left = 866, 64
    if code == "USD":
        box(right if ar else left, "مبيع" if ar else "Sell", fmt(usd_s))
        box(left if ar else right, "شراء" if ar else "Buy", fmt(usd_b))
    else:
        box(right if ar else left, "عن مبارح" if ar else "Since yesterday", change=chg(code))
        box(left if ar else right, "الدولار" if ar else "Dollar", fmt(usd_s))

    # tiles: the other prices
    LAB = {"USD": ("دولار", "Dollar"), "EUR": ("يورو", "Euro"), "TRY": ("ليرة تركية", "Turkish lira"), "G21": ("غرام دهب 21", "Gold 21K")}
    others = [k for k in ("USD", "EUR", "TRY", "G21") if k != code]
    if code != "USD":  # the dollar already has its box in the card
        others = [k for k in others if k != "USD"]
    dr = ImageDraw.Draw(im)
    if len(others) < 3: others.append("USDB")
    LAB["USDB"], VAL["USDB"] = ("شراء الدولار", "Dollar buy"), fmt(usd_b)
    for i, k in enumerate(others):
        c = X(1160 - 180 - i * 380)
        dr.text((c, 512), LAB[k][0 if ar else 1], font=R(30), fill=SUB, anchor="mm", direction=dirn)
        dr.text((c, 564), VAL[k], font=B(52), fill=HI, anchor="mm")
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
