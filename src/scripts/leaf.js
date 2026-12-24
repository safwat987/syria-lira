/* Today's calendar leaf as a picture (1080x1920, WhatsApp status): dates, prayer times, next occasion.
   Same themes and font as the rate pictures (card.js). */
import { CARD_THEMES } from "./card.js";

export const LEAF_W = 1080, LEAF_H = 1920;
const F = '"HayyakumAllah","IBM Plex Sans Arabic","DejaVu Sans",sans-serif';

/* d = { rtl, theme, brand, mark, tag, weekday, day, month, year, hDay, hMonth, hYear,
        prayTitle, prayers:[{key,name,time}], noteLabel, note } */
export function drawLeaf(x, d) {
  const P = CARD_THEMES[d.theme] || CARD_THEMES.d, R = d.rtl, W = LEAF_W, H = LEAF_H;
  const X = v => R ? v : W - v;                       /* laid out right-to-left; English mirrors it */
  const font = (s, w) => { x.font = w + " " + s + "px " + F; };
  const T = (s, cx, y, size, col, o = {}) => {
    const w = o.w || 700, num = o.num; s = String(s); font(size, w);
    while (o.max && size > 14 && x.measureText(s).width > o.max) { size -= 2; font(size, w); }
    x.fillStyle = col; x.textBaseline = "alphabetic";
    const rtl = R && !num, al = o.align || "center";
    x.direction = rtl ? "rtl" : "ltr";
    x.textAlign = al === "center" ? "center" : (al === "start") === R ? "right" : "left";
    if (rtl && s.includes(" ")) {                     /* Safari shifts bidi runs in RTL canvas text */
      const ws = s.split(" ").filter(Boolean), sp = x.measureText(" ").width, wd = ws.map(v => x.measureText(v).width);
      const tot = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
      let c = x.textAlign === "center" ? cx + tot / 2 : x.textAlign === "right" ? cx : cx + tot;
      x.textAlign = "right";
      ws.forEach((v, i) => { x.fillText(v, c, y); c -= wd[i] + sp; });
      return;
    }
    x.fillText(s, cx, y);
  };
  const rr = (l, t, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(l, t, w, h, r) : x.rect(l, t, w, h); };
  const box = (l, t, w, h, r, fill, stroke) => { rr(l, t, w, h, r); x.fillStyle = fill; x.fill(); if (stroke) { x.strokeStyle = stroke; x.lineWidth = 2; x.stroke(); } };
  const lin = (x0, y0, x1, y1, stops) => { const g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; };
  const shadow = (blur, dy, a, fn) => { x.save(); x.shadowColor = "rgba(0,0,0," + a + ")"; x.shadowBlur = blur; x.shadowOffsetY = dy; fn(); x.restore(); };
  const line = (a, b, c, e) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, e); x.stroke(); };
  const disc = (cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); };

  x.save();
  x.fillStyle = P.bg; x.fillRect(0, 0, W, H);
  for (const [cx, cy, r, col] of [[X(1080), 0, 900, P.glow1], [X(0), H * .72, 960, P.glow2]]) {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, "0)"));
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  }

  /* header */
  const mh = 82, mw = d.mark ? mh * d.mark.width / d.mark.height : 0;
  if (d.mark) x.drawImage(d.mark, R ? 1012 - mw : X(1012), 104, mw, mh);
  T(d.brand, X(1012 - mw - 18), 162, 50, P.ink, { align: "start", num: !R });
  T(d.tag, X(68), 158, 34, P.sub, { w: 400, align: "end", max: 460 });

  /* the leaf, with two older pages peeking out underneath */
  const PAPER = d.theme === "l" ? "#ffffff" : "#f7f3e4", INK = "#002623", GRN = "#05563f";
  box(112, 1040, 856, 82, 40, "rgba(247,243,228,.28)", P.line);
  box(90, 1012, 900, 86, 42, "rgba(247,243,228,.55)", P.line);
  shadow(60, 30, .42, () => box(68, 260, 944, 820, 48, PAPER));
  x.save(); rr(68, 260, 944, 820, 48); x.clip();
  x.fillStyle = lin(68, 260, 800, 700, P.hero); x.fillRect(68, 260, 944, 180);
  const wm = x.createRadialGradient(540, 760, 0, 540, 760, 430); wm.addColorStop(0, "rgba(185,167,121,.2)"); wm.addColorStop(1, "rgba(185,167,121,0)");
  x.fillStyle = wm; x.fillRect(68, 440, 944, 640);
  x.restore();
  rr(92, 464, 896, 592, 30); x.strokeStyle = "rgba(138,116,72,.32)"; x.lineWidth = 2; x.stroke();
  T(d.month + " " + d.year, W / 2, 392, 68, P.heroInk, { max: 560 });
  for (const cx of [196, 884]) {                       /* binder rings */
    x.fillStyle = "rgba(0,0,0,.42)"; disc(cx, 306, 21); x.fill();
    shadow(10, 5, .35, () => box(cx - 12, 218, 24, 102, 12, lin(cx - 12, 0, cx + 12, 0, [[0, "#8a7448"], [.45, "#fff3c9"], [1, "#8a7448"]])));
  }
  T(d.weekday, W / 2, 566, 72, GRN, { max: 800 });
  T(d.day, W / 2, 858, 360, INK, { num: true });
  x.strokeStyle = "#b9a779"; x.lineWidth = 3; line(160, 910, 484, 910); line(596, 910, 920, 910);
  x.save(); x.translate(540, 910); x.rotate(Math.PI / 4); x.fillStyle = "#b9a779"; x.fillRect(-11, -11, 22, 22); x.restore();
  T(d.hDay + " " + d.hMonth + " " + d.hYear, W / 2, 1004, 58, GRN, { max: 820 });

  /* prayer times: 3 x 2 */
  T(d.prayTitle, W / 2, 1200, 38, P.ink, { max: 900 });
  const icon = (key, cx, cy) => {                      /* sun or moon where it stands in the sky */
    x.strokeStyle = x.fillStyle = P.hi; x.lineWidth = 3.5; x.lineCap = "round";
    const sun = (sy, r, rays, a0, a1) => {
      disc(cx, sy, r); x.fill();
      for (let i = 0; i < rays; i++) { const a = a0 + (a1 - a0) * i / (rays - 1); line(cx + Math.cos(a) * (r + 6), sy + Math.sin(a) * (r + 6), cx + Math.cos(a) * (r + 13), sy + Math.sin(a) * (r + 13)); }
    };
    const horizon = () => line(cx - 30, cy + 15, cx + 30, cy + 15);
    const half = () => { x.save(); x.beginPath(); x.rect(cx - 40, cy - 40, 80, 52); x.clip(); sun(cy + 12, 13, 5, Math.PI, Math.PI * 2); x.restore(); horizon(); };
    if (key === "dhuhr") sun(cy, 11, 9, 0, Math.PI * 2 * 8 / 9);
    else if (key === "asr") { sun(cy - 5, 10, 8, 0, Math.PI * 1.75); horizon(); }
    else if (key === "sunrise") half();
    else if (key === "maghrib") { x.save(); x.beginPath(); x.rect(cx - 40, cy - 40, 80, 52); x.clip(); disc(cx, cy + 12, 16); x.fill(); x.restore(); horizon(); line(cx - 17, cy + 25, cx + 17, cy + 25); }
    else {                                             /* crescent for fajr and isha */
      x.beginPath(); x.arc(cx, cy, 22, Math.PI * .42, Math.PI * 1.58); x.bezierCurveTo(cx - 10, cy - 10, cx - 10, cy + 10, cx + 22 * Math.cos(Math.PI * .42), cy + 22 * Math.sin(Math.PI * .42)); x.fill();
      disc(cx + 13, cy - 9, 3.5); x.fill();
      if (key === "isha") { disc(cx + 22, cy + 8, 2.5); x.fill(); }
    }
  };
  d.prayers.forEach((q, i) => {
    const col = i % 3, l = R ? 706 - col * 319 : 68 + col * 319, t = 1236 + Math.floor(i / 3) * 204, c = l + 153;
    box(l, t, 306, 188, 32, lin(0, t, 0, t + 188, [[0, P.tile[0]], [1, P.tile[1]]]), P.line);
    icon(q.key, c, t + 40);
    T(q.name, c, t + 100, 32, P.sub, { w: 400, max: 280 });
    T(q.time, c, t + 164, 58, P.ink, { num: true, max: 280 });
  });

  /* next occasion */
  if (d.note) {
    box(68, 1660, 944, 118, 36, P.box, P.line);
    T(d.noteLabel, W / 2, 1704, 28, P.boxInk, { w: 400, max: 880 });
    T(d.note, W / 2, 1756, 40, P.boxHi, { max: 880 });
  }
  T("lira963.com", W / 2, 1852, 40, P.sub, { num: true });
  x.restore();
}
