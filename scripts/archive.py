"""يحفظ سعر اليوم من ليرتي بملف data/daily.csv (سطر واحد لكل يوم)."""
import csv, json, os, urllib.request
API = "https://liraty.com/api/v1/"
PATH = os.path.join(os.path.dirname(__file__), "..", "public", "data", "daily.csv")
COLS = ["date", "usd_buy", "usd_sell", "eur_sell", "try_sell", "sar_sell", "aed_sell", "g21_sell", "official_usd_sell"]

def get(path):
    req = urllib.request.Request(API + path, headers={"User-Agent": "liratna-archive"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

latest = get("latest?city=damascus")
gold = get("gold?city=damascus")
rates = {r["code"]: r for r in latest.get("rates", [])}
g = {i["code"]: i for i in gold.get("items", [])}
row = {
    "date": latest["updated_at"][:10],
    "usd_buy": rates["USD"]["buy"],
    "usd_sell": rates["USD"]["sell"],
    "eur_sell": round(rates["EUR"]["sell"], 2),
    "try_sell": round(rates["TRY"]["sell"], 4),
    "sar_sell": round(rates["SAR"]["sell"], 2),
    "aed_sell": round(rates["AED"]["sell"], 2),
    "g21_sell": round(g["G21"]["sell"]) if "G21" in g else "",
    "official_usd_sell": (latest.get("official") or {}).get("sell", ""),
}
rows = []
if os.path.exists(PATH):
    with open(PATH, newline="", encoding="utf-8") as f:
        rows = [r for r in csv.DictReader(f) if r["date"] != row["date"]]
rows.append({k: str(v) for k, v in row.items()})
rows.sort(key=lambda r: r["date"])
with open(PATH, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=COLS)
    w.writeheader()
    for r in rows:
        w.writerow({k: r.get(k, "") for k in COLS})
print("saved", row["date"], row["usd_sell"])
