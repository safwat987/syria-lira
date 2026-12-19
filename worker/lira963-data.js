// Cloudflare Worker "lira963-data" (data.lira963.com).
// fetch: proxies the rate files on the data branch (raw.githubusercontent.com is blocked on some Syrian networks).
// scheduled: GitHub's own cron is often hours late, so this Worker starts the GitHub workflows on time:
//   every 15 min -> hourly.yml (rates.py + hourly.py), 17:00 UTC (20:00 Damascus) -> archive.yml (daily archive, share image, Telegram).
// Needs the Worker secret GH_TOKEN: a fine-grained GitHub token for safwat987/syria-lira with "Actions: Read and write" only.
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
export default {
  async fetch(req, env, ctx) {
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
  },
};
