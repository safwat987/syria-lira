import type { APIRoute } from "astro";
import { months } from "../lib/data";

const SITE = "https://safwat987.github.io/syria-lira/";
const paths: [string, string, string][] = [
  ["", "hourly", "1.0"], ["usd/", "hourly", "0.9"], ["eur/", "hourly", "0.8"], ["try/", "hourly", "0.7"], ["gold/", "hourly", "0.8"],
  ["week/", "daily", "0.7"], ["archive/", "daily", "0.6"], ["roznama/", "daily", "0.6"], ["embed/", "monthly", "0.4"], ["sources/", "monthly", "0.4"], ["gold-guide/", "monthly", "0.6"],
  ...months().map((m): [string, string, string] => [`archive/${m}/`, "daily", "0.5"]),
];

export const GET: APIRoute = () => {
  const urls = paths.flatMap(([p, f, pr]) =>
    ["", "en/"].map((l) => `  <url>
    <loc>${SITE}${l}${p}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${SITE}${p}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}en/${p}"/>
    <changefreq>${f}</changefreq>
    <priority>${l ? (+pr - 0.2).toFixed(1) : pr}</priority>
  </url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
