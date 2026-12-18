# Channel housekeeping, run by hand from the "تيليغرام: صورة وتنظيف" workflow:
# sets the channel photo to scripts/tg_avatar.png, then deletes every older post.
# Needs the bot to be a channel admin with "Change channel info" and "Delete messages".
import json, os, re, sys, urllib.request, uuid
tok = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
m = re.search(r"\d{6,}:[A-Za-z0-9_-]{30,}", tok)
tok = m.group(0) if m else re.sub(r"\s+", "", tok)
chat = re.sub(r"\s+", "", os.environ.get("TELEGRAM_CHAT_ID", ""))
if chat and not chat.startswith("@") and not chat.lstrip("-").isdigit():
    chat = "@" + chat.split("/")[-1]
if not tok or not chat:
    print("ما في إعدادات تيليغرام"); sys.exit(1)
API = f"https://api.telegram.org/bot{tok}/"


def call(method, data=None, files=None):
    if files:
        b = uuid.uuid4().hex
        body = b""
        for k, v in (data or {}).items():
            body += f"--{b}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode()
        for k, (name, blob) in files.items():
            body += f"--{b}\r\nContent-Disposition: form-data; name=\"{k}\"; filename=\"{name}\"\r\nContent-Type: image/png\r\n\r\n".encode() + blob + b"\r\n"
        body += f"--{b}--\r\n".encode()
        req = urllib.request.Request(API + method, data=body, headers={"Content-Type": f"multipart/form-data; boundary={b}"})
    else:
        req = urllib.request.Request(API + method, data=json.dumps(data or {}).encode(), headers={"Content-Type": "application/json"})
    try:
        return json.load(urllib.request.urlopen(req, timeout=30))
    except urllib.error.HTTPError as e:
        return json.load(e)


me = call("getMe").get("result", {}).get("username")
c = call("getChat", {"chat_id": chat})
print("البوت:", me, "| القناة:", (c.get("result") or {}).get("title"), "|", c.get("description", "ok"))
bid = (call("getMe").get("result") or {}).get("id")
adm = call("getChatMember", {"chat_id": chat, "user_id": bid}).get("result") or {}
print("صلاحيات البوت: تعديل معلومات القناة", adm.get("can_change_info"), "| حذف رسائل", adm.get("can_delete_messages"), "| نشر", adm.get("can_post_messages"))

ok = True
if os.environ.get("DO_PHOTO", "1") == "1":
    r = call("setChatPhoto", {"chat_id": chat}, {"photo": ("lira963.png", open("scripts/tg_avatar.png", "rb").read())})
    print("الصورة:", "تغيّرت" if r.get("ok") else r.get("description")); ok &= bool(r.get("ok"))

if os.environ.get("DO_CLEAN", "1") == "1":
    # channel posts are numbered from 1; deleteMessages skips ids that don't exist
    top = int(os.environ.get("MAX_ID", "500"))
    done = 0
    for s in range(1, top + 1, 100):
        r = call("deleteMessages", {"chat_id": chat, "message_ids": list(range(s, min(s + 100, top + 1)))})
        if r.get("ok"):
            done += 1
            continue
        # one message in the batch can't go (e.g. the "channel created" notice): go one by one
        gone, stuck = 0, []
        for i in range(s, min(s + 100, top + 1)):
            d = call("deleteMessage", {"chat_id": chat, "message_id": i})
            if d.get("ok"):
                gone += 1
            elif "not found" not in (d.get("description") or ""):
                stuck.append(i)
        print("الحذف", s, "-", s + 99, ": واحدة واحدة، انحذف", gone, "| ما انحذف:", stuck[:20], len(stuck))
        done += 1
    print("دفعات الحذف اللي خلصت:", done)
sys.exit(0 if ok else 1)
