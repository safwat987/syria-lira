# كل جمعة: بينشر ملخص آخر 7 أيام على قناة تيليغرام (نفس سرّين tg.py).
# بأي يوم تاني ما بيعمل شي، إلا إذا انحط FORCE_WEEKLY=1.
import csv, json, os, re, sys, urllib.request, urllib.parse, datetime
tok = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
m = re.search(r"\d{6,}:[A-Za-z0-9_-]{30,}", tok)
tok = m.group(0) if m else re.sub(r"\s+", "", tok)
chat = re.sub(r"\s+", "", os.environ.get("TELEGRAM_CHAT_ID", ""))
if chat and not chat.startswith("@") and not chat.lstrip("-").isdigit():
    chat = "@" + chat.split("/")[-1]
damascus = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
if damascus.weekday() != 4 and os.environ.get("FORCE_WEEKLY") != "1":
    print("مو جمعة، ما في ملخص أسبوعي اليوم"); sys.exit(0)
rows = [r for r in csv.DictReader(open("public/data/daily.csv", encoding="utf-8")) if r.get("usd_sell")][-7:]
MO = ["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"]
day = lambda s: (lambda d: f"{d.day} {MO[d.month-1]}")(datetime.date.fromisoformat(s))
num = lambda v, nd=2: f"{v:,.0f}" if v >= 1000 else f"{v:,.{nd}f}".rstrip("0").rstrip(".")
def line(flag, name, col, nd=2):
    pts = [(r["date"], float(r[col])) for r in rows if r.get(col)]
    if len(pts) < 2: return None
    a, b = pts[0][1], pts[-1][1]; p = (b - a) / a * 100
    lo = min(pts, key=lambda x: x[1]); hi = max(pts, key=lambda x: x[1])
    arrow = "▲" if p > 0.05 else "▼" if p < -0.05 else "▬"
    return f"{flag} {name}: {num(b, nd)} {arrow} {abs(p):.1f}%\n    أقل {num(lo[1], nd)} ({day(lo[0])}) · أعلى {num(hi[1], nd)} ({day(hi[0])})"
L = ["📊 أسبوعك بالليرة", f"من {day(rows[0]['date'])} لـ {day(rows[-1]['date'])}", ""]
for x in (line("🇺🇸", "الدولار", "usd_sell"), line("🇪🇺", "اليورو", "eur_sell"), line("🇹🇷", "التركي", "try_sell", 3), line("🟡", "دهب 21", "g21_sell")):
    if x: L.append(x)
L += ["", "مبيع بالليرة الجديدة، سوق دمشق", "الملخص الكامل: https://safwat987.github.io/syria-lira/week/"]
text = "\n".join(L)
print(text)
if not tok or not chat:
    print("ما في إعدادات تيليغرام، ما نشرنا شي"); sys.exit(0)
req = urllib.request.Request(f"https://api.telegram.org/bot{tok}/sendMessage",
    data=urllib.parse.urlencode({"chat_id": chat, "text": text, "disable_web_page_preview": "false"}).encode())
try:
    r = json.load(urllib.request.urlopen(req, timeout=30))
    print("انبعت الملخص" if r.get("ok") else f"ما انبعت: {r.get('description')}"); sys.exit(0 if r.get("ok") else 1)
except urllib.error.HTTPError as e:
    print("ما انبعت:", e.code, json.load(e).get("description", "")); sys.exit(1)
