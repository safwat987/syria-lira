/** Rate history read at build time from public/data/daily.csv (one row per day, written by the daily archive). */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Code = "USD" | "EUR" | "TRY" | "G21";
export interface Point { d: string; v: number }
export interface Row { date: string; [col: string]: string }

// read from the project root (import.meta.url points into dist/ once bundled)
const csvPath = join(process.cwd(), "public", "data", "daily.csv");

export const rows: Row[] = (() => {
  const [head, ...lines] = readFileSync(csvPath, "utf8").trim().split(/\r?\n/);
  const cols = head.split(",");
  return lines
    .map((l) => Object.fromEntries(l.split(",").map((v, i) => [cols[i], v])) as Row)
    .filter((r) => /^\d{4}-\d\d-\d\d$/.test(r.date))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
})();

const COL: Record<Code, string> = { USD: "usd_sell", EUR: "eur_sell", TRY: "try_sell", G21: "g21_sell" };

/** Daily sell prices for one currency, oldest first, days without a value left out. */
export const series = (c: Code): Point[] =>
  rows.map((r) => ({ d: r.date, v: +r[COL[c]] })).filter((p) => p.v > 0);

export const usdBuy = (d: string): number | undefined => {
  const v = +(rows.find((r) => r.date === d)?.usd_buy ?? 0);
  return v > 0 ? v : undefined;
};

/** One USD point per month for 2026 before the daily archive started (from news reports, see site footer). */
export const MONTHLY_2026: Point[] = [
  ["2026-01-14", 123.5], ["2026-02-10", 117.4], ["2026-03-12", 117.85], ["2026-04-11", 128.9],
  ["2026-05-23", 139.2], ["2026-06-12", 146.2], ["2026-07-24", 133.75], ["2026-08-24", 132.7],
  ["2026-09-19", 135.5], ["2026-10-08", 138.75],
].map(([d, v]) => ({ d: d as string, v: v as number }));

/** Months that have daily data, newest first, as "YYYY-MM". */
export const months = (): string[] => [...new Set(rows.map((r) => r.date.slice(0, 7)))].sort().reverse();

export const stats = (p: Point[]) => {
  if (!p.length) return null;
  let lo = p[0], hi = p[0];
  for (const x of p) { if (x.v < lo.v) lo = x; if (x.v > hi.v) hi = x; }
  const first = p[0], last = p[p.length - 1];
  return { lo, hi, first, last, pct: ((last.v - first.v) / first.v) * 100, avg: p.reduce((s, x) => s + x.v, 0) / p.length };
};

/** "rose 1.20%" / "ارتفع 1.20%", for the auto-written summary paragraphs. */
export const moved = (x: number, lang: "ar" | "en") =>
  Math.abs(x) < 0.05 ? (lang === "ar" ? "ما تغيّر تقريباً" : "was flat")
    : (x > 0 ? (lang === "ar" ? "ارتفع " : "rose ") : (lang === "ar" ? "نزل " : "fell ")) + fmt(Math.abs(x), 2) + "%";

/** Decimal places that fit a currency's size. */
export const dp = (c: Code) => (c === "G21" ? 0 : c === "TRY" ? 3 : 2);
export const fmt = (v: number, d = 2) =>
  v.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: d });
