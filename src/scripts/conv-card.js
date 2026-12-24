/* The calculator result as a picture (1080x1080, to send on WhatsApp).
   Same themes and font as the rate pictures (card.js). */
import { CARD_THEMES } from "./card.js";

export const CONV_W = 1080, CONV_H = 1080;
const F = '"HayyakumAllah","IBM Plex Sans Arabic","DejaVu Sans",sans-serif';

/* d = { rtl, theme, brand, mark, flag, date, time, amount, from, oldTop, result, to, old, rateLabel, rateLine, kind } */
/* background, header and drawing helpers shared by both pictures */
function frame(x, d) {
  const P = CARD_THEMES[d.theme] || CARD_THEMES.d, R = d.rtl, W = CONV_W, H = CONV_H;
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

  x.save();
  x.fillStyle = P.bg; x.fillRect(0, 0, W, H);
  for (const [cx, cy, r, col] of [[X(1080), 0, 760, P.glow1], [X(0), H, 760, P.glow2]]) {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, "0)"));
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  }

  /* header, as on the rate picture */
  const mh = 76, mw = d.mark ? mh * d.mark.width / d.mark.height : 0;
  if (d.mark) x.drawImage(d.mark, R ? 1022 - mw : X(1022), 42, mw, mh);
  T(d.brand, X(1022 - mw - 16), 96, 46, P.ink, { align: "start", num: !R });
  T(d.date, X(58), d.time ? 72 : 90, 28, P.sub, { w: 400, align: "end", max: 520 });
  if (d.time) T(d.time, X(58), 110, 28, P.sub, { w: 400, align: "end", max: 520 });
  return { P, R, W, X, T, rr, box, lin };
}

export function drawConv(x, d) {
  const { P, R, W, X, T, rr, box, lin } = frame(x, d);

  /* the gold card: amount on top, its value in the dark box */
  x.save(); x.shadowColor = "rgba(0,0,0,.38)"; x.shadowBlur = 44; x.shadowOffsetY = 20;
  box(48, 150, 984, 696, 48, lin(48, 150, 640, 1040, P.hero)); x.restore();
  T(d.amount, W / 2, 342, 170, P.heroInk, { num: true, max: 880 });
  T(d.from, W / 2, d.oldTop ? 406 : 420, 46, P.heroInk, { max: 880 });
  if (d.oldTop) { x.globalAlpha = .72; T(d.oldTop, W / 2, 448, 30, P.heroInk, { w: 400, max: 850 }); x.globalAlpha = 1; }
  box(84, 500, 912, 310, 36, P.box);
  x.beginPath(); x.arc(W / 2, 500, 40, 0, Math.PI * 2); x.fillStyle = P.box; x.fill();
  x.strokeStyle = "#b9a779"; x.lineWidth = 3; x.stroke();
  T("=", W / 2, 517, 52, P.boxHi, { num: true });
  T(d.result, W / 2, d.old ? 668 : 690, 170, P.boxHi, { num: true, max: 850 });
  T(d.to, W / 2, d.old ? 732 : 764, 46, P.boxInk, { max: 850 });
  if (d.old) { x.globalAlpha = .72; T(d.old, W / 2, 786, 30, P.boxInk, { w: 400, max: 850 }); x.globalAlpha = 1; }

  /* the rate it was worked out with */
  box(48, 874, 984, 104, 30, P.soft, P.line);
  if (d.flag) { x.save(); rr(R ? 902 : 100, 900, 78, 52, 9); x.clip(); x.drawImage(d.flag, R ? 902 : 100, 900, 78, 52); x.restore(); }
  T(d.rateLine, X(874), 939, 36, P.ink, { align: "start", max: 520 });
  T(d.kind, X(82), 937, 28, P.sub, { w: 400, align: "end", max: 230 });

  T("lira963.com", W / 2, 1040, 40, P.sub, { num: true });
  x.restore();
}

/* the gold calculator: weight and karat, what you pay and what you get.
   d = { rtl, theme, brand, mark, date, time, grams, what, note, rows: [{label, value, unit, usd}], rateLine } */
export function drawGold(x, d) {
  const { P, W, T, box, lin } = frame(x, d);
  x.save(); x.shadowColor = "rgba(0,0,0,.38)"; x.shadowBlur = 44; x.shadowOffsetY = 20;
  box(48, 150, 984, 726, 48, lin(48, 150, 640, 1070, P.hero)); x.restore();
  T(d.grams, W / 2, 318, 160, P.heroInk, { num: true, max: 880 });
  T(d.what, W / 2, 388, 48, P.heroInk, { max: 880 });
  x.globalAlpha = .72; T(d.note, W / 2, 432, 28, P.heroInk, { w: 400, max: 850 }); x.globalAlpha = 1;
  d.rows.forEach((r, i) => {
    const t = 462 + i * 200;
    box(84, t, 912, 186, 34, P.box);
    T(r.label, W / 2, t + 45, 34, P.boxInk, { max: 850 });
    T(r.value, W / 2, t + 135, 100, P.boxHi, { num: true, max: 850 });
    T(r.unit + "  \u00b7  " + r.usd, W / 2, t + 170, 27, P.boxInk, { w: 400, max: 850 });
  });
  box(48, 900, 984, 80, 28, P.soft, P.line);
  T(d.rateLine, W / 2, 951, 32, P.ink, { max: 930 });
  T("lira963.com", W / 2, 1040, 40, P.sub, { num: true });
  x.restore();
}
