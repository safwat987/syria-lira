"""Lira963 rates: only the USD market rate comes from Liraty; every other currency and gold is computed here
from global rates (fawazahmed0/currency-api, CC0, free, no key).

Runs every 15 minutes in hourly.yml and writes into the data branch:
  latest.json  same shape as Liraty's /latest (rates, official, usd_by_city, updated_at) plus built_at, fx_date
  gold.json    same shape as Liraty's /gold (ounce_usd, items G24/G21/G18/GOZ/GLR)
  h30.json     {CODE: [{t, buy, sell}]} daily points, last 30 days, for every code
  h1d.json     {USD: [...], EUR: [...]} today's points
  gx.json      {date: {code: units per 1 USD, xau: ounces per 1 USD}}, last 60 days (our own store)
The site reads these files; Liraty itself only gets a few requests per hour from this job.

Usage: python scripts/rates.py OUT_DIR
"""
import io, json, os, sys, tarfile, urllib.request
from datetime import datetime, timedelta, timezone

LIRATY = "https://liraty.com/api/v1/"
CODES = ["EUR", "TRY", "SAR", "AED", "GBP", "EGP", "JOD", "KWD", "QAR", "BHD", "OMR", "IQD", "LBP",
         "SEK", "CHF", "CAD", "AUD", "DKK", "NOK", "RUB", "CNY"]
OZ_G = 31.1034768
# Local gram premium over world spot x market dollar, calibrated to the official
# Precious Metals Authority bulletin of 19 Dec 2026 (21K: 15,000 / 15,300 SYP).
G_BUY, G_SELL = 1.0064, 1.0125
# The bulletin prices 24K above the plain 24/21 karat ratio (19-23 Dec 2026).
G24_BUY, G24_SELL = 1.010, 1.0075
UA = {"User-Agent": "lira963-rates"}


def get(url, timeout=30):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
        return r.read()


def lir(path):
    return json.loads(get(LIRATY + path))


def fx_for(day):
    """Global rates (per 1 USD) for a date 'YYYY-MM-DD' or 'latest'. Returns (date, {code: rate})."""
    urls = [f"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@{day}/v1/currencies/usd.min.json",
            f"https://{day}.currency-api.pages.dev/v1/currencies/usd.min.json"]
    for u in urls:
        try:
            j = json.loads(get(u, 20))
            return j["date"], j["usd"]
        except Exception as e:
            print("fx miss", u, type(e).__name__)
    if day != "latest":  # last resort: the npm package of that day (version has no leading zeros)
        y, m, d = (int(x) for x in day.split("-"))
        try:
            t = tarfile.open(fileobj=io.BytesIO(get(f"https://registry.npmjs.org/@fawazahmed0/currency-api/-/currency-api-{y}.{m}.{d}.tgz", 60)))
            j = json.load(t.extractfile("package/v1/currencies/usd.min.json"))
            return j["date"], j["usd"]
        except Exception as e:
            print("fx npm miss", day, type(e).__name__)
    return None, None


def slim(u):
    out = {c: u[c.lower()] for c in CODES if u.get(c.lower())}
    for k in ("xau", "usdt"):
        if u.get(k):
            out[k] = u[k]
    return out


def at(gx, day):
    """Rates of the latest stored date on or before day (or the earliest we have)."""
    ds = sorted(gx)
    best = ds[0]
    for d in ds:
        if d <= day:
            best = d
    return gx[best]


def gold_items(ub, us, xau, ch):
    oz = 1 / xau
    out = []
    for key, code, ar, en, k in [("g24", "G24", "غرام ذهب عيار 24", "24K gold (per gram)", 24),
                                  ("g21", "G21", "غرام ذهب عيار 21", "21K gold (per gram)", 21),
                                  ("g18", "G18", "غرام ذهب عيار 18", "18K gold (per gram)", 18)]:
        g = oz / OZ_G * k / 24
        xb, xs = (G24_BUY, G24_SELL) if k == 24 else (1, 1)
        out.append({"key": key, "code": code, "name_ar": ar, "name_en": en, "buy": round(g * ub * G_BUY * xb, 2), "sell": round(g * us * G_SELL * xs, 2), "change_pct": ch})
    out.append({"key": "ounce", "code": "GOZ", "name_ar": "أونصة الذهب", "name_en": "Gold ounce", "buy": round(oz * ub, 2), "sell": round(oz * us, 2), "change_pct": ch})
    g21 = oz / OZ_G * 21 / 24 * 8
    out.append({"key": "gold_lira", "code": "GLR", "name_ar": "الليرة الذهبية (8 غ عيار 21)", "name_en": "Syrian gold lira (8 g, 21K)", "buy": round(g21 * ub * G_BUY, 2), "sell": round(g21 * us * G_SELL, 2), "change_pct": ch})
    return oz, out


def convert(code, ub, us, fx):
    if code == "USD":
        return ub, us
    if code == "G21":
        g = (1 / fx["xau"]) / OZ_G * 21 / 24
        return round(g * ub * G_BUY, 2), round(g * us * G_SELL, 2)
    r = fx[code]
    return round(ub / r, 6), round(us / r, 6)


def build(out_dir, with_history=True):
    os.makedirs(out_dir, exist_ok=True)
    P = lambda n: os.path.join(out_dir, n)
    now = datetime.now(timezone.utc)

    try:
        L = lir("latest?city=damascus")
    except Exception as e:  # Liraty down: keep our last USD rate and still refresh global rates and gold
        print("liraty latest failed:", e)
        if not os.path.exists(P("latest.json")):
            raise
        L = json.load(open(P("latest.json"), encoding="utf-8"))
        with_history = False
    usd = next(r for r in L["rates"] if r["code"] == "USD")
    ub, us, chU = float(usd["buy"]), float(usd["sell"]), float(usd.get("change_pct") or 0)

    gx = {}
    if os.path.exists(P("gx.json")):
        try:
            gx = json.load(open(P("gx.json"), encoding="utf-8"))
        except Exception:
            gx = {}
    fdate, u = fx_for("latest")
    if not u:
        raise SystemExit("no global rates")
    gx[fdate] = slim(u)
    if with_history:  # fill any missing day of the last 35 (one-time backfill, then a day at a time)
        for i in range(1, 36):
            d = (datetime.fromisoformat(fdate) - timedelta(days=i)).strftime("%Y-%m-%d")
            if d not in gx:
                dd, uu = fx_for(d)
                if uu:
                    gx[dd] = slim(uu)
    cut = (now - timedelta(days=60)).strftime("%Y-%m-%d")
    gx = {d: v for d, v in sorted(gx.items()) if d >= cut}
    cur = gx[fdate]
    prev = next((gx[d] for d in sorted(gx, reverse=True) if d < fdate), cur)

    def ch(code_rate_now, code_rate_prev):  # SYP per X moves with USD and with X against USD
        return round(((1 + chU / 100) * (code_rate_prev / code_rate_now) - 1) * 100, 2)

    rates = [{"code": "USD", "buy": ub, "sell": us, "change_pct": chU}]
    for c in CODES:
        if c in cur:
            rates.append({"code": c, "buy": round(ub / cur[c], 6), "sell": round(us / cur[c], 6), "change_pct": ch(cur[c], prev.get(c, cur[c]))})
    if cur.get("usdt"):  # Tether: world USDT/USD rate x our USD market price (no local premium data)
        rates.append({"code": "USDT", "buy": round(ub / cur["usdt"], 4), "sell": round(us / cur["usdt"], 4), "change_pct": ch(cur["usdt"], prev.get("usdt", cur["usdt"]))})
    built = now.strftime("%Y-%m-%dT%H:%M:%SZ")
    latest = {"updated_at": L.get("updated_at"), "built_at": built, "fx_date": fdate, "unit": L.get("unit", "new"),
              "city": "damascus", "official": L.get("official"), "usd_by_city": L.get("usd_by_city"), "rates": rates,
              "usd_source": "Liraty (liraty.com)"}
    oz, items = gold_items(ub, us, cur["xau"], ch(cur["xau"], prev.get("xau", cur["xau"])))
    gold = {"updated_at": L.get("updated_at"), "built_at": built, "city": "damascus", "ounce_usd": round(oz, 2), "items": items}

    json.dump(gx, open(P("gx.json"), "w", encoding="utf-8"), separators=(",", ":"))
    json.dump(latest, open(P("latest.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(gold, open(P("gold.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    if with_history:
        codes = ["USD", "G21"] + [c for c in CODES if c in cur]
        try:
            pts = [p for p in lir("history?code=USD&city=damascus&range=30d").get("points") or [] if p.get("sell")]
            by_day = {}
            for p in pts:
                by_day[str(p["t"])[:10]] = p
            h30 = {}
            for c in codes:
                arr = []
                for d in sorted(by_day):
                    p = by_day[d]
                    s = float(p["sell"])
                    b = float(p.get("buy") or 0) or s
                    try:
                        bb, ss = convert(c, b, s, at(gx, d))
                    except KeyError:
                        continue
                    arr.append({"t": d, "buy": bb, "sell": ss})
                h30[c] = arr
            json.dump(h30, open(P("h30.json"), "w"), separators=(",", ":"))
        except Exception as e:
            print("h30 failed:", e)
        try:
            pts = [p for p in lir("history?code=USD&city=damascus&range=1d").get("points") or [] if p.get("sell")]
            h1 = {}
            for c in ["USD", "EUR"]:
                h1[c] = []
                for p in pts:
                    s = float(p["sell"])
                    b = float(p.get("buy") or 0) or s
                    bb, ss = convert(c, b, s, cur)
                    h1[c].append({"t": p["t"], "buy": bb, "sell": ss})
            json.dump(h1, open(P("h1d.json"), "w"), separators=(",", ":"))
        except Exception as e:
            print("h1d failed:", e)
    print("built", built, "usd", us, "fx", fdate, "eur", round(us / cur["EUR"], 2), "g21", items[1]["sell"])
    return latest, gold


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else ".")
