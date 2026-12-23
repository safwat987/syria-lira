import type { Lang } from "./ui";
import type { Code } from "../lib/data";

export const MONTHS: Record<Lang, string[]> = {
  ar: ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
export const monthName = (ym: string, lang: Lang) => `${MONTHS[lang][+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`;
export const dayName = (d: string, lang: Lang) =>
  `${+d.slice(8, 10)} ${MONTHS[lang][+d.slice(5, 7) - 1]}${lang === "en" ? "" : ""}`;

export interface CurText { slug: string; name: string; short: string; unit: string; title: string; desc: string; h1: string; about: string }

export const CUR: Record<Lang, Record<Code, CurText>> = {
  ar: {
    USD: { slug: "usd", name: "الدولار", short: "دولار", unit: "ليرة جديدة", title: "سعر الدولار اليوم في سوريا مقابل الليرة السورية · ليرة 963", desc: "سعر الدولار اليوم في سوريا بالليرة الجديدة: سعر الشراء والمبيع بسوق دمشق، وتغيّره خلال آخر 30 يوم مع رسم بياني. يتحدث كل 5 دقايق.", h1: "سعر الدولار اليوم بدمشق", about: "سعر الدولار بسوق دمشق الموازية، بالليرة الجديدة (100 ليرة قديمة = 1 جديدة)." },
    EUR: { slug: "eur", name: "اليورو", short: "يورو", unit: "ليرة جديدة", title: "سعر اليورو اليوم في سوريا مقابل الليرة السورية · ليرة 963", desc: "سعر اليورو اليوم في سوريا بالليرة الجديدة: شراء ومبيع بسوق دمشق وتغيّره خلال آخر 30 يوم، مع حاسبة من اليورو لليرة. يتحدث كل 5 دقايق.", h1: "سعر اليورو اليوم بدمشق", about: "سعر اليورو بسوق دمشق الموازية، بالليرة الجديدة." },
    TRY: { slug: "try", name: "الليرة التركية", short: "تركي", unit: "ليرة جديدة", title: "سعر الليرة التركية اليوم في سوريا مقابل الليرة السورية · ليرة 963", desc: "سعر الليرة التركية اليوم في سوريا بالليرة الجديدة: شراء ومبيع بسوق دمشق وتغيّرها خلال آخر 30 يوم، مع حاسبة. يتحدث كل 5 دقايق.", h1: "سعر الليرة التركية اليوم بدمشق", about: "سعر الليرة التركية بسوق دمشق، بالليرة السورية الجديدة." },
    G21: { slug: "gold", name: "غرام الدهب عيار 21", short: "دهب 21", unit: "ليرة جديدة", title: "سعر الذهب اليوم في سوريا: غرام عيار 21 و18 و24 · ليرة 963", desc: "سعر غرام الذهب عيار 21 اليوم في سوريا بالليرة الجديدة، شراء ومبيع بسوق دمشق، مع عيار 18 و24 والليرة الذهب. يتحدث كل 5 دقايق.", h1: "سعر غرام الدهب اليوم بدمشق", about: "سعر غرام الدهب عيار 21 بسوق دمشق، بالليرة الجديدة." },
  },
  en: {
    USD: { slug: "usd", name: "US dollar", short: "Dollar", unit: "new SYP", title: "Dollar to Syrian Pound Today: USD/SYP Rate in Syria · Lira963", desc: "Today's US dollar rate in Syria in new Syrian pounds: market buy and sell in Damascus, plus the 30-day change and chart. Updated every 5 minutes.", h1: "US dollar rate today in Damascus", about: "The parallel-market dollar rate in Damascus, in new Syrian pounds (100 old = 1 new)." },
    EUR: { slug: "eur", name: "Euro", short: "Euro", unit: "new SYP", title: "Euro to Syrian Pound Today: EUR/SYP Rate in Syria · Lira963", desc: "Today's euro rate in Syria in new Syrian pounds: market buy and sell in Damascus, plus the 30-day change and a converter. Updated every 5 minutes.", h1: "Euro rate today in Damascus", about: "The parallel-market euro rate in Damascus, in new Syrian pounds." },
    TRY: { slug: "try", name: "Turkish lira", short: "Turkish lira", unit: "new SYP", title: "Turkish Lira to Syrian Pound Today: TRY/SYP Rate · Lira963", desc: "Today's Turkish lira rate in Syria in new Syrian pounds: market buy and sell in Damascus, plus the 30-day change. Updated every 5 minutes.", h1: "Turkish lira rate today in Damascus", about: "The Turkish lira rate in the Damascus market, in new Syrian pounds." },
    G21: { slug: "gold", name: "21K gold (gram)", short: "Gold 21K", unit: "new SYP", title: "Gold Price in Syria Today: 21K, 18K & 24K per Gram · Lira963", desc: "Today's price of one gram of 21K gold in Damascus in new Syrian pounds, buy and sell, plus 18K, 24K and the gold lira.", h1: "Gold price today in Damascus", about: "The price of one gram of 21K gold in the Damascus market, in new Syrian pounds." },
  },
};

export const P = {
  ar: {
    home: "أسعار اليوم", buy: "شراء", sell: "مبيع", today: "اليوم", updated: "آخر تحديث", live: "مباشر", saved: "آخر سعر محفوظ",
    month: "آخر شهر", change: "التغيّر", low: "أقل سعر", high: "أعلى سعر", avg: "المتوسط", date: "التاريخ",
    convert: "حوّل", amount: "المبلغ", inSyp: "بالليرة الجديدة", last14: "آخر 14 يوم", others: "عملات تانية",
    archive: "الأرشيف", archiveT: "أرشيف سعر الدولار بسوريا · ليرة 963", archiveD: "سعر الدولار بدمشق لكل شهر من 2026، مع جدول يومي من تشرين الثاني 2026.",
    archiveH: "أرشيف سعر الدولار", archiveSub: "سعر واحد لكل شهر من أول السنة، وبعدين سعر لكل يوم من وقت ما بلّش الموقع يحفظ.",
    monthT: (m: string) => `سعر الدولار بسوريا ${m} · ليرة 963`, monthD: (m: string) => `سعر الدولار والعملات بدمشق لكل يوم من ${m}، مع أعلى وأقل سعر.`,
    monthH: (m: string) => `سعر الدولار ${m}`, daily: "يومي", oneA: "نقطة وحدة", days: "يوم",
    week: "الملخص الأسبوعي", weekT: "ملخص الأسبوع: سعر الدولار والليرة بسوريا · ليرة 963", weekD: "شو صار بالدولار واليورو والدهب بدمشق خلال آخر 7 أيام: أعلى وأقل سعر والتغيّر.",
    weekH: "أسبوعك بالليرة", weekSub: (a: string, b: string) => `من ${a} لـ ${b}`, rose: "طلع", fell: "نزل", flat: "ما تغيّر", bestBuy: "أرخص يوم للدولار", source: "سعر الدولار من ليرتي (liraty.com)، والباقي محسوب من الأسعار العالمية. سوق دمشق.",
  },
  en: {
    home: "Today's rates", buy: "Buy", sell: "Sell", today: "Today", updated: "Updated", live: "Live", saved: "Last saved rate",
    month: "Last month", change: "Change", low: "Low", high: "High", avg: "Average", date: "Date",
    convert: "Convert", amount: "Amount", inSyp: "in new SYP", last14: "Last 14 days", others: "Other rates",
    archive: "Archive", archiveT: "Syrian pound to US dollar history · Lira963", archiveD: "The dollar rate in Damascus for every month of 2026, with daily rows from November 2026.",
    archiveH: "Dollar rate archive", archiveSub: "One rate per month from the start of the year, then one per day since the site began saving.",
    monthT: (m: string) => `US dollar rate in Syria, ${m} · Lira963`, monthD: (m: string) => `Daily dollar and currency rates in Damascus for ${m}, with the high and low.`,
    monthH: (m: string) => `Dollar rate, ${m}`, daily: "daily", oneA: "one reading", days: "days",
    week: "Weekly summary", weekT: "This week: US dollar and Syrian pound · Lira963", weekD: "What the dollar, euro and gold did in Damascus over the last 7 days: high, low and change.",
    weekH: "Your week in pounds", weekSub: (a: string, b: string) => `${a} to ${b}`, rose: "up", fell: "down", flat: "no change", bestBuy: "Cheapest day for the dollar", source: "USD rate from Liraty (liraty.com); the rest computed from global rates. Damascus market.",
  },
} as const;
