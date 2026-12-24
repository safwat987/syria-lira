# بينشر صورة سعر اليوم (og.png) على قناة تيليغرام. بيشتغل بس إذا في سرّين:
# TELEGRAM_BOT_TOKEN و TELEGRAM_CHAT_ID (متل @liratna). بدونهن ما بيعمل شي.
import csv, json, os, re, sys, urllib.request, uuid, datetime
tok = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
m = re.search(r"\d{6,}:[A-Za-z0-9_-]{30,}", tok)  # لو انلصق مع المفتاح نص زيادة
tok = m.group(0) if m else re.sub(r"\s+", "", tok)
chat = re.sub(r"\s+", "", os.environ.get("TELEGRAM_CHAT_ID", ""))
if chat and not chat.startswith("@") and not chat.lstrip("-").isdigit():
    chat = "@" + chat.split("/")[-1]  # لو انحط رابط t.me/اسم أو الاسم بدون @
raw = os.environ.get("TELEGRAM_BOT_TOKEN", "")
r2 = raw.strip()
print("فحص المفتاح (بدون قيمته): طول", len(r2), "| أرقام قبل النقطتين", len(r2.split(":")[0]) if ":" in r2 else "ما في نقطتين", "| بعد النقطتين", len(r2.split(":",1)[1]) if ":" in r2 else 0, "| فيه فراغ أو سطر جديد", bool(re.search(r"\s", r2)), "| مطابق للشكل", bool(m))
if not tok or not chat:
    print("ما في إعدادات تيليغرام، ما نشرنا شي"); sys.exit(0)
rows = [r for r in csv.DictReader(open("public/data/daily.csv", encoding="utf-8")) if r.get("usd_sell")]
last, prev = rows[-1], (rows[-2] if len(rows) > 1 else None)
MO = ["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"]
DY = ["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"]
d = datetime.date.fromisoformat(last["date"])
def num(v, nd=2):
    v = float(v); return f"{v:,.0f}" if v >= 1000 else f"{v:,.{nd}f}"
def chg(k):
    if not prev or not prev.get(k) or not last.get(k): return ""
    a, b = float(prev[k]), float(last[k])
    if a == b: return " ▬"
    p = (b - a) / a * 100
    return f" {'▲' if p > 0 else '▼'} {abs(p):.1f}%"
L = [f"💵 سعر الليرة السورية بدمشق", f"{DY[d.weekday()]} {d.day} {MO[d.month-1]} {d.year}", ""]
try:  # سطر "شو صار اليوم"، وإذا صار فيه أي غلط منكمّل بدونو
    sys.path.insert(0, os.path.dirname(__file__)); import series, summary
    L += ["📝 " + summary.summary(series.load(upto=last["date"])), ""]
except Exception as e:
    print("ما انعمل الملخص:", e)
if last.get("usd_buy"):
    L.append(f"🇺🇸 الدولار: شراء {num(last['usd_buy'])} · مبيع {num(last['usd_sell'])}{chg('usd_sell')}")
else:
    L.append(f"🇺🇸 الدولار: مبيع {num(last['usd_sell'])}{chg('usd_sell')}")
if last.get("usdt_sell"): L.append(f"💲 USDT: مبيع {num(last['usdt_sell'])}{chg('usdt_sell')}")
if last.get("eur_sell"): L.append(f"🇪🇺 اليورو: مبيع {num(last['eur_sell'])}{chg('eur_sell')}")
if last.get("try_sell"): L.append(f"🇹🇷 التركي: مبيع {num(last['try_sell'], 3)}{chg('try_sell')}")
if last.get("g21_sell"): L.append(f"🟡 دهب 21: مبيع {num(last['g21_sell'])}{chg('g21_sell')}")
L += ["", "الأسعار بالليرة الجديدة", "كل العملات والحاسبة: https://www.lira963.com/"]
cap = "\n".join(L)
# صورة المنشور من card.mjs، وإذا ما انرسمت منبعت صورة الموقع القديمة
card = os.environ.get("CARD_PNG", "")
picture = card if card and os.path.exists(card) else "public/og.png"
b = uuid.uuid4().hex
body = b""
for k, v in (("chat_id", chat), ("caption", cap)):
    body += f"--{b}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode()
body += f"--{b}\r\nContent-Disposition: form-data; name=\"photo\"; filename=\"lira963.png\"\r\nContent-Type: image/png\r\n\r\n".encode()
body += open(picture, "rb").read() + f"\r\n--{b}--\r\n".encode()
req = urllib.request.Request(f"https://api.telegram.org/bot{tok}/sendPhoto", data=body,
                             headers={"Content-Type": f"multipart/form-data; boundary={b}"})
try:
    r = json.load(urllib.request.urlopen(req, timeout=30))
    print("نشرنا عالقناة" if r.get("ok") else r)
except Exception as e:
    print("فشل النشر:", getattr(e, "read", lambda: e)()); sys.exit(1)
