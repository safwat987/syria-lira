"""ملخص السوق اليومي بكلام بسيط (سطر ببوست تيليغرام اليومي). بياخد الأسعار من series.load()."""
import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import series

def fmt(v):
    s = f"{v:,.2f}"
    return s.rstrip("0").rstrip(".") if v < 1000 else f"{v:,.0f}"

def lira(d):
    d = abs(d)
    W = {0.25: "ربع ليرة", 0.5: "نص ليرة", 0.75: "تلات أرباع ليرة", 1: "ليرة وحدة", 1.25: "ليرة وربع",
         1.5: "ليرة ونص", 1.75: "ليرة وتلات أرباع", 2: "ليرتين"}
    for k, w in W.items():
        if abs(d - k) < 1e-6: return w
    return f"{fmt(d)} ليرة"

def streak(pts):
    """كم يوم ورا بعض نفس الاتجاه (موجب طالع، سالب نازل، 0 ثابت)."""
    sgn = lambda a, b: (b > a) - (b < a)
    s = sgn(pts[-2], pts[-1]); n = 1
    for i in range(len(pts) - 2, 0, -1):
        if sgn(pts[i - 1], pts[i]) != s: break
        n += 1
    return s, n

def days(n):
    return f"{n} أيام" if 3 <= n <= 10 else f"{n} يوم"

ORD = {2: "تاني", 3: "تالت", 4: "رابع", 5: "خامس", 6: "سادس", 7: "سابع"}

def summary(S):
    """S = series.load(): لكل عملة لستة (تاريخ، مبيع)."""
    usd = [v for _, v in S["USD"]][-31:]  # آخر شهر بس
    now, prev = usd[-1], usd[-2]
    s, n = streak(usd)
    if s == 0:
        a = f"الدولار ثابت على {fmt(now)} ليرة" + (f" لل{ORD[n+1]} يوم" if 1 <= n <= 6 else "") + "."
    else:
        verb = "ارتفع" if s > 0 else "نزل"
        a = f"الدولار {verb} {lira(now - prev)} اليوم لـ {fmt(now)}"
        if n >= 2: a += f"، وهاد {ORD.get(n, str(n))} يوم ورا بعض {'بيطلع' if s > 0 else 'بينزل'}"
        # أعلى أو أقل سعر من كم يوم
        k = 0
        for v in reversed(usd[:-1]):
            if (s > 0 and v < now) or (s < 0 and v > now): k += 1
            else: break
        if k >= 6: a += f"، وهو {'أعلى' if s > 0 else 'أقل'} سعر من {days(k + 1)}" if k + 1 < len(usd) else f"، وهو {'أعلى' if s > 0 else 'أقل'} سعر بآخر شهر"
        a += "."
    wk = (now - usd[-8]) / usd[-8] * 100 if len(usd) >= 8 else None
    if wk is not None and abs(wk) >= 0.3:
        a += f" وعلى أسبوع هو {'أغلى' if wk > 0 else 'أرخص'} بـ {abs(wk):.1f}%."
    g = [v for _, v in S.get("G21", [])]
    b = ""
    if len(g) >= 2:
        gp = (g[-1] - g[-2]) / g[-2] * 100
        up = (now - prev) / prev * 100
        if abs(gp) >= 0.3:
            b = f"الدهب عيار 21 {'ارتفع' if gp > 0 else 'نزل'} {abs(gp):.1f}% لـ {fmt(g[-1])}"
            if abs(up) < 0.15: b += "، والدولار ما تحرك كتير، يعني الحركة جاية من سعر الدهب العالمي"
            b += "."
        else:
            b = f"الدهب عيار 21 تقريباً ثابت على {fmt(g[-1])}."
    return (a + " " + b).strip()

if __name__ == "__main__":
    h = json.load(open(sys.argv[1], encoding="utf-8")) if len(sys.argv) > 1 else None
    print(summary(series.load(h)))
