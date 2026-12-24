"""يحفظ سعر اليوم بملف data/daily.csv (سطر واحد لكل يوم). الدولار من ليرتي، والباقي محسوب من الأسعار العالمية (rates.py)."""
import csv, json, os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rates import build
PATH = os.path.join(os.path.dirname(__file__), "..", "public", "data", "daily.csv")
COLS = ["date", "usd_buy", "usd_sell", "eur_sell", "try_sell", "sar_sell", "aed_sell", "g21_sell", "official_usd_sell", "usdt_sell"]

latest, gold = build(tempfile.mkdtemp(), with_history=False)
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
    "usdt_sell": round(rates["USDT"]["sell"], 2) if "USDT" in rates else "",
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
# the numbers for the Telegram picture (scripts/card.mjs), from the same build as the row above
if os.environ.get("CARD_DATA"):
    with open(os.environ["CARD_DATA"], "w", encoding="utf-8") as f:
        json.dump({"latest": latest, "gold": gold}, f, ensure_ascii=False)
