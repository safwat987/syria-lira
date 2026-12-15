"""يسجل سعر الدولار كل ساعة بملف hourly.csv (بفرع data) لساعة نشاط السوق.

بيجمع آخر سعر، وكمان نقاط اليوم من ليرتي (range=1d) إذا موجودة.
بيخلي آخر 60 يوم بس.
"""
import csv, json, os, sys, urllib.request
from datetime import datetime, timedelta, timezone

API = "https://liraty.com/api/v1/"
PATH = sys.argv[1] if len(sys.argv) > 1 else "hourly.csv"


def get(path):
    req = urllib.request.Request(API + path, headers={"User-Agent": "liratna-hourly"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def norm(t):
    """Any liraty timestamp -> ISO UTC string, or None."""
    try:
        if isinstance(t, (int, float)):
            d = datetime.fromtimestamp(t / 1000 if t > 1e11 else t, timezone.utc)
        else:
            d = datetime.fromisoformat(str(t).replace("Z", "+00:00"))
            if d.tzinfo is None:
                d = d.replace(tzinfo=timezone(timedelta(hours=3)))  # Damascus
        return d.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except Exception:
        return None


rows = {}
if os.path.exists(PATH):
    with open(PATH, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            rows[r["ts"]] = r

added = 0
try:
    h = get("history?code=USD&city=damascus&range=1d")
    for p in h.get("points") or []:
        ts = norm(p.get("t"))
        if ts and p.get("sell"):
            if ts not in rows:
                added += 1
            rows[ts] = {"ts": ts, "buy": p.get("buy", ""), "sell": p["sell"]}
except Exception as e:  # keep going with the latest rate
    print("history failed:", e)

latest = get("latest?city=damascus")
# mirror for the site: if liraty is down, the page reads these copies from the data branch
d = os.path.dirname(os.path.abspath(PATH))
with open(os.path.join(d, "latest.json"), "w", encoding="utf-8") as f:
    json.dump(latest, f, ensure_ascii=False)
try:
    with open(os.path.join(d, "gold.json"), "w", encoding="utf-8") as f:
        json.dump(get("gold?city=damascus"), f, ensure_ascii=False)
except Exception as e:
    print("gold failed:", e)
usd = {r["code"]: r for r in latest.get("rates", [])}["USD"]
ts = norm(latest.get("updated_at")) or datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
if ts not in rows:
    added += 1
rows[ts] = {"ts": ts, "buy": usd["buy"], "sell": usd["sell"]}

cut = (datetime.now(timezone.utc) - timedelta(days=60)).strftime("%Y-%m-%dT%H:%M:%SZ")
keep = sorted((r for r in rows.values() if r["ts"] >= cut), key=lambda r: r["ts"])
with open(PATH, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["ts", "buy", "sell"])
    w.writeheader()
    for r in keep:
        w.writerow({k: r.get(k, "") for k in ("ts", "buy", "sell")})
print("rows", len(keep), "new", added, "latest", ts, usd["sell"])
