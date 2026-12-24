"""الشكل المشترك لصور Lira963 المرسومة ببايثون (صورة الرابط والملخص الأسبوعي): نفس بطاقة الدهب تبع src/scripts/card.js."""
import io, os
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
P = lambda *a: os.path.join(ROOT, "public", *a)
BG, INK, SUB, HI, GREEN, CREAM = "#001a18", "#edebe0", "#c9c3ad", "#e8d9a8", "#002623", "#edebe0"
UP, DN = "#e0707c", "#5cc98d"          # أحمر = الليرة خسرت (السعر طلع)، أخضر = نزل
UP_D, DN_D = "#a32638", "#05703f"      # نفسهن بس أغمق، فوق الدهب
GOLD = ((0, (246, 236, 200)), (.45, (211, 189, 130)), (1, (168, 146, 96)))
_fonts = {}

def font(name, size):
    if (name, size) not in _fonts:
        t = TTFont(os.path.join(ROOT, "scripts", "fonts", name + ".woff2"))  # full original font (the site serves a lighter copy)
        t.flavor = None
        b = io.BytesIO(); t.save(b); b.seek(0)
        _fonts[name, size] = ImageFont.truetype(b, size, layout_engine=ImageFont.Layout.RAQM)
    return _fonts[name, size]

B = lambda s: font("HayyakumAllah-Bold", s)
R = lambda s: font("HayyakumAllah-Regular", s)

def background(w, h):
    im = Image.new("RGB", (w, h), BG)
    for cx, cy, r, col, a in ((w, 0, int(w * .72), (18, 115, 93), 150), (0, int(h * .8), int(w * .76), (11, 90, 76), 135)):
        m = Image.radial_gradient("L").resize((2 * r, 2 * r)).point(lambda v: max(0, 178 - v) * a // 178)  # 0 before the square's edge
        layer = Image.new("L", (w, h), 0); layer.paste(m, (cx - r, cy - r))
        im.paste(Image.new("RGB", (w, h), col), (0, 0), layer)
    return im

def _mask(size, radius):
    k = 3  # draw bigger then shrink, for smooth corners
    m = Image.new("L", (size[0] * k, size[1] * k), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] * k - 1, size[1] * k - 1), radius * k, fill=255)
    return m.resize(size, Image.LANCZOS)

def gold_card(im, box, radius=36):
    """بطاقة دهب متدرّجة مع ضل."""
    x0, y0, x1, y1 = box; w, h = x1 - x0, y1 - y0
    sh = Image.new("L", im.size, 0)
    ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + 18, x1, y1 + 18), radius, fill=110)
    im.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(18)))
    # diagonal gradient, computed on a small picture and scaled up
    n = 64; g = Image.new("RGB", (n, n))
    for j in range(n):
        for i in range(n):
            t = (i / n * w * .75 + j / n * h) / (w * .75 + h)
            (a, ca), (b, cb) = (GOLD[0], GOLD[1]) if t < GOLD[1][0] else (GOLD[1], GOLD[2])
            f = (t - a) / (b - a)
            g.putpixel((i, j), tuple(round(u + (v - u) * f) for u, v in zip(ca, cb)))
    im.paste(g.resize((w, h), Image.BILINEAR), (x0, y0), _mask((w, h), radius))

def panel(im, box, radius=28, fill=(255, 255, 255, 20), line=(185, 167, 121, 70)):
    """مربع شفاف (أو معبّى) بإطار خفيف."""
    x0, y0, x1, y1 = box; w, h = x1 - x0, y1 - y0; k = 3
    o = Image.new("RGBA", (w * k, h * k), (0, 0, 0, 0))
    ImageDraw.Draw(o).rounded_rectangle((0, 0, w * k - 1, h * k - 1), radius * k, fill=fill, outline=line, width=2 * k if line else 0)
    o = o.resize((w, h), Image.LANCZOS)
    im.paste(o, (x0, y0), o)

def mark(im, x, y, height):
    """شعار Lira963، x هي الطرف الشمال."""
    m = Image.open(P("assets", "og-mark.png")).convert("RGBA")
    m = m.crop(m.getbbox()); m = m.resize((round(m.width * height / m.height), height), Image.LANCZOS)
    im.paste(m, (x, y), m)
    return m.width

def flag(im, x, y, w=72, h=48):
    f = Image.open(P("assets", "og-flag.png")).convert("RGB").resize((w, h), Image.LANCZOS)
    im.paste(f, (x, y), _mask((w, h), 8))

def triangle(dr, x, y, up, color, s=12):
    """the font has no arrow glyphs, so draw the triangle (centered on x, y)"""
    dr.polygon([(x - s, y + s * .75), (x + s, y + s * .75), (x, y - s * .85)] if up else
               [(x - s, y - s * .75), (x + s, y - s * .75), (x, y + s * .85)], fill=color)
