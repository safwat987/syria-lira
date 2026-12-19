"""أسعار المبيع اليومية لكل عملة: من public/data/daily.csv (هي الأساس)، والأيام الناقصة منها بتنكمّل من h30.json."""
import csv, json, os, urllib.request

COL = {"USD": "usd_sell", "EUR": "eur_sell", "TRY": "try_sell", "G21": "g21_sell"}
ROOT = os.path.join(os.path.dirname(__file__), "..")

def h30():
    try:
        req = urllib.request.Request("https://data.lira963.com/h30.json", headers={"user-agent": "lira963-actions"})
        return json.load(urllib.request.urlopen(req, timeout=20))
    except Exception as e:
        print("ما قدرنا نجيب h30.json، منكمّل بـ daily.csv بس:", e)
        return {}

def load(h=None, upto=None):
    """upto: آخر تاريخ منحسبو (متل آخر سطر بـ daily.csv)، مشان الملخص يحكي عن نفس اليوم."""
    h = h30() if h is None else h
    rows = list(csv.DictReader(open(os.path.join(ROOT, "public", "data", "daily.csv"), encoding="utf-8")))
    out = {}
    for code, col in COL.items():
        d = {p["t"]: float(p["sell"]) for p in h.get(code, []) if p.get("sell")}
        d.update({r["date"]: float(r[col]) for r in rows if r.get(col)})
        out[code] = sorted((t, v) for t, v in d.items() if not upto or t <= upto)
    return out
