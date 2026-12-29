// Cloudflare Worker "lira963-data" (data.lira963.com).
// fetch: proxies the rate files on the data branch (raw.githubusercontent.com is blocked on some Syrian networks).
// scheduled: GitHub's own cron is often hours late, so this Worker starts the GitHub workflows on time:
//   every 15 min -> hourly.yml (rates.py + hourly.py), 17:00 UTC (20:00 Damascus) -> archive.yml (daily archive, share image, Telegram).
// Needs the Worker secret GH_TOKEN: a fine-grained GitHub token for safwat987/syria-lira with "Actions: Read and write" only.
// watch (every 15 min): if latest.json was not rebuilt for 60+ min (or the source price is 36+ h old), the bot sends the
//   owner a private Telegram message, at most every 3 h, and one more when it is back to normal.
//   Needs the secret TELEGRAM_BOT_TOKEN (same bot as the channel), the secret ALERT_CODE, and the KV binding STATE.
//   The owner turns it on once by opening t.me/lira963_bot?start=<ALERT_CODE>; the chat id is kept in KV.
const REPO = "safwat987/syria-lira";
async function dispatch(env, wf, inputs) {
  if (!env.GH_TOKEN) { console.log("GH_TOKEN missing, skip " + wf); return; }
  const r = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${wf}/dispatches`, {
    method: "POST",
    headers: { authorization: "Bearer " + env.GH_TOKEN, accept: "application/vnd.github+json", "x-github-api-version": "2022-11-28", "user-agent": "lira963-worker" },
    body: JSON.stringify({ ref: "main", inputs: inputs || {} }),
  });
  console.log(wf, r.status, r.status === 204 ? "" : await r.text());
}
const DATA = "https://raw.githubusercontent.com/" + REPO + "/data/latest.json";
async function tg(env, method, body) {
  const r = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/" + method, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return r.json();
}
async function watch(env) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.STATE) { console.log("watch: not set up"); return; }
  // 1) the owner opened t.me/lira963_bot?start=<ALERT_CODE>: remember the chat
  const off = Number(await env.STATE.get("tg_offset")) || 0;
  const u = await tg(env, "getUpdates", { offset: off, timeout: 0, allowed_updates: ["message"] });
  let next = off;
  for (const x of (u.ok ? u.result : [])) {
    next = Math.max(next, x.update_id + 1);
    const m = x.message;
    if (m && m.chat && m.chat.type === "private" && env.ALERT_CODE && (m.text || "").trim() === "/start " + env.ALERT_CODE) {
      await env.STATE.put("owner_chat", String(m.chat.id));
      await tg(env, "sendMessage", { chat_id: m.chat.id, text: "✅ تم تفعيل تنبيهات Lira963. رح أبعتلك هون إذا الأسعار وقفت عن التحديث." });
    }
  }
  if (next !== off) await env.STATE.put("tg_offset", String(next));
  const chat = await env.STATE.get("owner_chat");
  if (!chat) return;
  // 2) is the data fresh?
  let problem = null;
  try {
    const r = await fetch(DATA + "?t=" + Date.now(), { cf: { cacheTtl: 0 } });
    if (!r.ok) problem = "ملف الأسعار مو عم يفتح (" + r.status + ")";
    else {
      const j = await r.json(), now = Date.now();
      const mins = Math.round((now - Date.parse(j.built_at)) / 60000);
      const hrs = Math.round((now - Date.parse(j.updated_at)) / 3600000);
      if (!(mins >= 0)) problem = "ما قدرت إقرا وقت آخر تحديث";
      else if (mins > 60) problem = "الأسعار ما تحدّثت من " + mins + " دقيقة";
      else if (hrs > 36) problem = "سعر الدولار من المصدر ما تغيّر من " + hrs + " ساعة";
    }
  } catch (e) { problem = "ما قدرت أوصل لملف الأسعار"; }
  const last = await env.STATE.get("alert", "json");
  if (problem) {
    if (!last || Date.now() - last.t > 3 * 3600000) {
      await tg(env, "sendMessage", { chat_id: chat, text: "⚠️ Lira963: " + problem + ".\nشوف GitHub Actions: https://github.com/" + REPO + "/actions" });
      await env.STATE.put("alert", JSON.stringify({ t: Date.now(), since: last ? last.since : Date.now() }));
    }
  } else if (last) {
    await tg(env, "sendMessage", { chat_id: chat, text: "✅ Lira963: الأسعار رجعت تتحدّث طبيعي." });
    await env.STATE.delete("alert");
  }
}
export default {
  async fetch(req, _env, ctx) {
    const f = new URL(req.url).pathname.replace(/^\/+/, "");
    const h = { "access-control-allow-origin": "*", "cache-control": "public, max-age=60" };
    if (!/^[\w-]+\.(json|csv)$/.test(f)) return new Response("not found", { status: 404, headers: h });
    const key = new Request("https://data.lira963.com/" + f);
    let r = await caches.default.match(key);
    if (r) return r;
    const o = await fetch("https://raw.githubusercontent.com/safwat987/syria-lira/data/" + f);
    if (!o.ok) return new Response("upstream " + o.status, { status: 502, headers: h });
    h["content-type"] = f.endsWith(".csv") ? "text/csv; charset=utf-8" : "application/json; charset=utf-8";
    r = new Response(o.body, { headers: h });
    ctx.waitUntil(caches.default.put(key, r.clone()));
    return r;
  },
  async scheduled(ev, env, ctx) {
    if (ev.cron === "0 17 * * *") ctx.waitUntil(dispatch(env, "archive.yml", { auto: "1" }));
    else ctx.waitUntil(dispatch(env, "hourly.yml"));
    ctx.waitUntil(watch(env).catch((e) => console.log("watch error", e && e.message)));
  },
};
