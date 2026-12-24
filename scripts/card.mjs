// Draws the Telegram post picture with the same code as the site's "rate image" (src/scripts/card.js).
// Usage: node scripts/card.mjs data.json out.png   (data.json = {latest, gold}, written by archive.py)
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { drawCard, CARD_W, cardHeight } from "../src/scripts/card.js";

// @napi-rs/canvas is installed by the workflow outside the repo (NODE_PATH points at it)
const { createCanvas, loadImage, GlobalFonts } = createRequire(import.meta.url)("@napi-rs/canvas");
const at = p => new URL("../" + p, import.meta.url).pathname;
for (const w of ["Regular", "Bold"])
  if (!GlobalFonts.registerFromPath(at(`scripts/fonts/HayyakumAllah-${w}.woff2`), "HayyakumAllah")) throw new Error("font " + w);

const [src, out] = process.argv.slice(2);
const { latest, gold } = JSON.parse(readFileSync(src, "utf8"));
const rate = c => latest.rates.find(r => r.code === c);
const g21 = gold.items.find(i => i.code === "G21");
const num = (v, d) => new Intl.NumberFormat("en-US", { maximumFractionDigits: d ?? (+v < 10 ? 3 : +v >= 1000 ? 0 : 2) }).format(+v);
const pair = r => ({ buy: num(r.buy), sell: num(r.sell) });

const MO = ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"];
const DY = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
// Damascus is UTC+3 all year
const t = new Date(Date.parse(latest.updated_at) + 3 * 3600e3);
const two = n => String(n).padStart(2, "0");

const canvas = createCanvas(CARD_W, cardHeight(false));
drawCard(canvas.getContext("2d"), {
  rtl: true, theme: "d", story: false,
  mark: await loadImage(at("public/assets/og-mark.png")), flag: await loadImage(at("public/assets/og-flag.png")),
  brand: "ليرة 963",
  date: `${DY[t.getUTCDay()]} ${t.getUTCDate()} ${MO[t.getUTCMonth()]} ${t.getUTCFullYear()}`,
  time: `الساعة ${two(t.getUTCHours())}:${two(t.getUTCMinutes())} بتوقيت دمشق`,
  title: "سعر الدولار في دمشق", unit: "مبيع بالليرة الجديدة", buyLabel: "شراء", sellLabel: "مبيع",
  hero: pair(rate("USD")),
  tiles: [{ icon: "€", name: "اليورو", ...pair(rate("EUR")) }, { icon: "₺", name: "الليرة التركية", ...pair(rate("TRY")) },
    { icon: "21", name: "غرام دهب 21", ...pair(g21) }],
  worldTitle: "الأسعار العالمية",
  world: [{ name: "اليورو بالدولار", value: "$" + num(rate("EUR").sell / rate("USD").sell, 3) },
    { name: "الدولار بالتركي", value: "₺" + num(rate("USD").sell / rate("TRY").sell, 2) },
    { name: "أونصة الدهب", value: "$" + num(gold.ounce_usd, 0) }]
});
writeFileSync(out, canvas.toBuffer("image/png"));
console.log("card", latest.updated_at, rate("USD").sell);
