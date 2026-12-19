"""نشر صورة مع نص على صفحة Facebook. بيشتغل بس إذا في سرّين: FB_PAGE_ID و FB_PAGE_TOKEN (مفتاح الصفحة، مو مفتاح الحساب).
بدونهن ما بيعمل شي وما بيفشّل الشغل. أي غلط بيطبع سببو بس (بدون المفتاح) ومنكمّل."""
import json, os, re, urllib.request, urllib.error, uuid

API = "https://graph.facebook.com/v27.0"

def post(img, cap):
    page = re.sub(r"\s+", "", os.environ.get("FB_PAGE_ID", ""))
    tok = re.sub(r"\s+", "", os.environ.get("FB_PAGE_TOKEN", ""))
    if not page or not tok:
        print("ما في إعدادات Facebook، ما نشرنا شي"); return False
    b = uuid.uuid4().hex; body = b""
    for k, v in (("message", cap), ("access_token", tok)):
        body += f"--{b}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode()
    body += f"--{b}\r\nContent-Disposition: form-data; name=\"source\"; filename=\"lira963.png\"\r\nContent-Type: image/png\r\n\r\n".encode()
    body += open(img, "rb").read() + f"\r\n--{b}--\r\n".encode()
    req = urllib.request.Request(f"{API}/{page}/photos", data=body,
                                 headers={"Content-Type": f"multipart/form-data; boundary={b}"})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=60))
        print("نشرنا على Facebook:", r.get("post_id") or r.get("id")); return True
    except urllib.error.HTTPError as e:
        try: err = json.load(e).get("error", {})
        except Exception: err = {}
        print("ما انشر على Facebook:", e.code, err.get("code"), err.get("error_subcode"), err.get("message", "")); return False
    except Exception as e:
        print("ما انشر على Facebook:", type(e).__name__); return False
