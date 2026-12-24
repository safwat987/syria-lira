/* The daily rate picture (1080x1350, or 1080x1920 for stories). One drawing for both places:
   the site's "rate image" (app.js) and the Telegram post (scripts/card.mjs). */
export const CARD_W = 1080;
export const cardHeight = story => story ? 1920 : 1350;

const GOLD = [[0, "#f6ecc8"], [.45, "#d3bd82"], [1, "#a89260"]];
export const CARD_THEMES = {
  d: { bg: "#001a18", glow1: "rgba(18,115,93,.6)", glow2: "rgba(11,90,76,.53)", ink: "#edebe0", sub: "#c9c3ad", hi: "#e8d9a8", ring: "#b9a779",
    hero: GOLD, heroInk: "#002623", box: "#002623", boxInk: "#edebe0", boxHi: "#e8d9a8",
    tile: ["rgba(255,255,255,.09)", "rgba(255,255,255,.03)"], line: "rgba(185,167,121,.27)", soft: "rgba(255,255,255,.04)", icon: "rgba(185,167,121,.15)" },
  l: { bg: "#f4f1e6", glow1: "rgba(233,220,178,.85)", glow2: "rgba(216,203,160,.55)", ink: "#002623", sub: "#6d6650", hi: "#05563f", ring: "#b9a779",
    hero: GOLD, heroInk: "#002623", box: "#002623", boxInk: "#edebe0", boxHi: "#e8d9a8",
    tile: ["#ffffff", "#fbf9f2"], line: "rgba(138,116,72,.32)", soft: "rgba(255,255,255,.75)", icon: "rgba(185,167,121,.2)" },
  g: { bg: "#b9a779", glow1: "rgba(241,228,189,.95)", glow2: "rgba(226,212,166,.7)", ink: "#002623", sub: "#3d3a2e", hi: "#05563f", ring: "#002623",
    hero: [[0, "#0f6b59"], [.55, "#043a32"], [1, "#002623"]], heroInk: "#edebe0", box: "#f4f1e6", boxInk: "#002623", boxHi: "#05563f",
    tile: ["#faf6e8", "#f1ead3"], line: "rgba(0,38,35,.2)", soft: "rgba(255,255,255,.4)", icon: "rgba(0,38,35,.08)" }
};

/* d = { rtl, theme, story, date, time, title, unit, buyLabel, sellLabel, hero:{buy,sell},
        tiles:[{icon,name,buy,sell}], worldTitle, world:[{name,value}], brand, more, mark, flag } */
export function drawCard(x, d) {
  const P = CARD_THEMES[d.theme] || CARD_THEMES.d, R = d.rtl, W = CARD_W, H = cardHeight(d.story);
  const F = '"HayyakumAllah","IBM Plex Sans Arabic","DejaVu Sans",sans-serif';
  const X = v => R ? v : W - v;                 /* layout is written right-to-left; English mirrors it */
  const font = (size, weight) => { x.font = weight + " " + size + "px " + F; };
  /* text; align is "center", "start" (reading start) or "end"; shrinks to fit max */
  const T = (s, cx, y, size, col, o = {}) => {
    const w = o.w || 700, num = o.num;
    s = String(s); font(size, w);
    while (o.max && size > 14 && x.measureText(s).width > o.max) { size -= 2; font(size, w); }
    x.fillStyle = col; x.textBaseline = "alphabetic";
    const rtl = R && !num, al = o.align || "center";
    x.direction = rtl ? "rtl" : "ltr";
    x.textAlign = al === "center" ? "center" : (al === "start") === R ? "right" : "left";
    if (rtl && s.includes(" ")) {             /* Safari shifts bidi runs in RTL canvas text: lay out word by word */
      const ws = s.split(" ").filter(Boolean), sp = x.measureText(" ").width, wd = ws.map(v => x.measureText(v).width);
      const tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
      let c = x.textAlign === "center" ? cx + tot / 2 : x.textAlign === "right" ? cx : cx + tot;
      x.textAlign = "right";
      ws.forEach((v, i) => { x.fillText(v, c, y); c -= wd[i] + sp; });
      return tot;
    }
    x.fillText(s, cx, y);
    return x.measureText(s).width;
  };
  const rr = (l, t, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(l, t, w, h, r) : x.rect(l, t, w, h); };
  const box = (l, t, w, h, r, fill, stroke) => { rr(l, t, w, h, r); x.fillStyle = fill; x.fill(); if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); } };
  const lin = (x0, y0, x1, y1, stops) => { const g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; };

  x.save();
  x.fillStyle = P.bg; x.fillRect(0, 0, W, H);
  for (const [cx, cy, r, col] of [[X(1080), 0, 760, P.glow1], [X(0), H * .75, 820, P.glow2]]) {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, "0)"));
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  }
  if (d.story) x.translate(0, 250);

  /* header: brand on the reading-start side, date and time on the other */
  const mh = 76, mw = d.mark ? mh * d.mark.width / d.mark.height : 0;
  if (d.mark) x.drawImage(d.mark, R ? 1022 - mw : X(1022), 42, mw, mh);
  T(d.brand, X(1022 - mw - 16), 96, 46, P.ink, { align: "start", num: !R });
  T(d.date, X(58), d.time ? 72 : 90, 28, P.sub, { w: 400, align: "end", max: 520 });
  if (d.time) T(d.time, X(58), 110, 28, P.sub, { w: 400, align: "end", max: 520 });

  /* hero card: the dollar (or the picked currency) */
  x.save(); x.shadowColor = "rgba(0,0,0,.38)"; x.shadowBlur = 44; x.shadowOffsetY = 20;
  box(48, 142, 984, 460, 44, lin(48, 142, 700, 900, P.hero)); x.restore();
  T(d.title, X(980), 224, 46, P.heroInk, { align: "start", max: 700 });
  if (d.flag) { x.save(); rr(R ? 100 : 902, 181, 78, 52, 9); x.clip(); x.drawImage(d.flag, R ? 100 : 902, 181, 78, 52); x.restore(); }
  T(d.hero.sell, X(742), 482, 290, P.heroInk, { num: true, max: 500 });
  T(d.unit, X(742), 556, 30, P.heroInk, { w: 400, max: 500 });
  [[d.sellLabel, d.hero.sell, 259], [d.buyLabel, d.hero.buy, 418]].forEach(([label, v, t]) => {
    const l = R ? 100 : W - 430;
    box(l, t, 330, 141, 28, P.box);
    T(label, l + 165, t + 42, 30, P.boxInk, { w: 400 });
    T(v, l + 165, t + 118, 76, P.boxHi, { num: true, max: 300 });
  });

  /* three tiles */
  d.tiles.forEach((q, i) => {
    const l = R ? 718 - i * 334 : 48 + i * 334, c = l + 157;
    box(l, 625, 314, 421, 36, lin(0, 625, 0, 1046, [[0, P.tile[0]], [1, P.tile[1]]]), P.line);
    x.beginPath(); x.arc(c, 692, 41, 0, Math.PI * 2); x.fillStyle = P.icon; x.fill(); x.strokeStyle = P.ring; x.lineWidth = 2; x.stroke();
    T(q.icon, c, 707, 44, P.hi, { w: 400, num: true });
    T(q.name, c, 779, 36, P.ink, { max: 286 });
    T(d.sellLabel, c, 830, 25, P.sub, { w: 400 });
    T(q.sell, c, 890, 58, P.hi, { num: true, max: 284 });
    x.fillStyle = P.line; x.fillRect(l + 45, 912, 224, 2);
    T(d.buyLabel, c, 947, 25, P.sub, { w: 400 });
    T(q.buy, c, 1007, 58, P.ink, { num: true, max: 284 });
  });

  if (d.world && d.world.length) {
    T(d.worldTitle, W / 2, 1096, 28, P.sub, { w: 400 });
    d.world.forEach((q, i) => {
      const l = R ? 718 - i * 334 : 48 + i * 334;
      box(l, 1122, 314, 118, 24, P.soft);
      T(q.name, l + 157, 1158, 25, P.sub, { w: 400, max: 286 });
      T(q.value, l + 157, 1212, 38, P.ink, { num: true, max: 286 });
    });
  }
  T("lira963.com", W / 2, 1308, 42, P.sub, { num: true });
  x.restore();
  if (d.story && d.more) { x.save(); T(d.more, W / 2, 1760, 46, P.ink, { max: 960 }); x.restore(); }
}
