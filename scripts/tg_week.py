# كل جمعة: بينشر صورة ملخص آخر 7 أيام على قناة تيليغرام (نفس سرّين tg.py).
# بأي يوم تاني ما بيعمل شي، إلا إذا انحط FORCE_WEEKLY=1. بدون سرّين بيرسم الصورة وبيطبع الكلام بس.
import csv, datetime, json, os, re, sys, urllib.request, uuid
sys.path.insert(0, os.path.dirname(__file__))
import series, week_img
tok = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
m = re.search(r"\d{6,}:[A-Za-z0-9_-]{30,}", tok)
tok = m.group(0) if m else re.sub(r"\s+", "", tok)
chat = re.sub(r"\s+", "", os.environ.get("TELEGRAM_CHAT_ID", ""))
if chat and not chat.startswith("@") and not chat.lstrip("-").isdigit():
    chat = "@" + chat.split("/")[-1]
damascus = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
if damascus.weekday() != 4 and os.environ.get("FORCE_WEEKLY") != "1":
    print("مو جمعة، ما في ملخص أسبوعي اليوم"); sys.exit(0)
rows = [r for r in csv.DictReader(open("public/data/daily.csv", encoding="utf-8")) if r.get("usd_sell")]
S = series.load(upto=rows[-1]["date"])
img = os.path.join(os.environ.get("RUNNER_TEMP", "/tmp"), "week.png")
a, b = week_img.draw(S, img)
DAY = ["الاتنين", "التلاتا", "الأربعا", "الخميس", "الجمعة", "السبت", "الأحد"]
usd = week_img.week(S["USD"], S["USD"][-1][0]); v0, v1 = usd[0][1], usd[-1][1]; p = (v1 - v0) / v0 * 100
hi = max(usd, key=lambda x: x[1])
f = week_img.fmt
if abs(p) < 0.05: s1 = f"الدولار ما تغيّر تقريباً بالأسبوع، وسكّر على {f(v1)}."
else: s1 = f"الدولار {'طلع' if p > 0 else 'نزل'} {abs(p):.1f}% بالأسبوع لـ {f(v1)}، وأعلى سعر كان {f(hi[1])} يوم {DAY[datetime.date.fromisoformat(hi[0]).weekday()]}."
cap = "\n".join([f"📊 أسبوعك بالليرة، من {week_img.day(a)} لـ {week_img.day(b)}", s1, "",
                 "مبيع بالليرة الجديدة، سوق دمشق", "الملخص الكامل: https://www.lira963.com/week/"])
print(cap)
import fb; fb.post(img, cap)  # Facebook (إذا في إعدادات)
if not tok or not chat:
    print("ما في إعدادات تيليغرام، ما نشرنا شي (الصورة بـ", img, ")"); sys.exit(0)
bd = uuid.uuid4().hex; body = b""
for k, v in (("chat_id", chat), ("caption", cap)):
    body += f"--{bd}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode()
body += f"--{bd}\r\nContent-Disposition: form-data; name=\"photo\"; filename=\"week.png\"\r\nContent-Type: image/png\r\n\r\n".encode()
body += open(img, "rb").read() + f"\r\n--{bd}--\r\n".encode()
req = urllib.request.Request(f"https://api.telegram.org/bot{tok}/sendPhoto", data=body,
                             headers={"Content-Type": f"multipart/form-data; boundary={bd}"})
try:
    r = json.load(urllib.request.urlopen(req, timeout=30))
    print("انبعت الملخص" if r.get("ok") else f"ما انبعت: {r.get('description')}"); sys.exit(0 if r.get("ok") else 1)
except urllib.error.HTTPError as e:
    print("ما انبعت:", e.code, json.load(e).get("description", "")); sys.exit(1)
