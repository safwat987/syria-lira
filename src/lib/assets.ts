/* The shared page code is served as its own file (cached by the browser and the service worker) instead of
   being repeated inside every page; the ?v= stamp changes whenever it changes. The CSS stays inline: an extra
   render-blocking request made the first paint slower on slow connections. */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
import { transform as lightningTransform } from "lightningcss";
import { rolldown } from "rolldown";
import baseCss from "../styles/01-base.css?raw";
import surfacesCss from "../styles/02-surfaces.css?raw";
import featuresCss from "../styles/03-features.css?raw";
import polishCss from "../styles/04-polish.css?raw";
import overridesCss from "../styles/05-overrides.css?raw";
import app from "../scripts/app.js?raw";
import card from "../scripts/card.js?raw";
import conv from "../scripts/conv-card.js?raw";

/* Soft cross-fade between pages (browsers that support cross-document view transitions). */
export const VT = "@view-transition{navigation:auto}::view-transition-old(root){animation:vtout .24s cubic-bezier(.4,0,1,1) both}::view-transition-new(root){animation:vtin .5s cubic-bezier(.22,1,.36,1) .06s both}@media(prefers-reduced-motion:reduce){@view-transition{navigation:none}}";

const CSS_TARGETS = { chrome: 123 << 16, safari: (17 << 16) | (5 << 8), firefox: 120 << 16 };
const FALLBACK_RE = /light-dark\(|oklch\(|color-mix\(|env\(|svh|dvh|cqw|linear\(|var\(/i;
const SAFE_PREFIXES = ["fg-", "swp-"];

/* Remove strictly shadowed top-level declarations for identical selectors (keeps modern CSS fallbacks). */
function dedupeCss(raw: string): string {
  const root = postcss.parse(raw);
  const bySel = new Map<string, postcss.Declaration[][]>();
  root.walkRules((rule) => {
    if (rule.parent !== root) return;
    const key = rule.selector.replace(/\s+/g, " ").trim();
    const list = bySel.get(key) ?? [];
    const decls: postcss.Declaration[] = [];
    rule.walkDecls((d) => { decls.push(d); });
    list.push(decls);
    bySel.set(key, list);
  });
  for (const groups of bySel.values()) {
    if (groups.length < 2) continue;
    for (let i = 0; i < groups.length - 1; i++) {
      for (const prev of groups[i]) {
        const prop = prev.prop.toLowerCase();
        // Skip shorthand resets so earlier longhands/fallbacks remain safe.
        if (prop.startsWith("--")) continue;
        for (let j = i + 1; j < groups.length; j++) {
          const next = groups[j].find((d) => d.prop.toLowerCase() === prop);
          if (!next) continue;
          const overrides = (!!next.important && !prev.important) || (!!next.important === !!prev.important);
          if (!overrides) continue;
          if (FALLBACK_RE.test(next.value)) continue;
          prev.remove();
          break;
        }
      }
    }
  }
  root.walkRules((rule) => {
    if (rule.nodes && rule.nodes.length === 0) rule.remove();
  });
  return root.toString();
}

export function minifyCss(raw: string): string {
  return lightningTransform({
    filename: "inline.css",
    code: Buffer.from(raw),
    minify: true,
    targets: CSS_TARGETS,
  }).code.toString();
}

function collectTokens(paths: string[]): { cls: Set<string>; ids: Set<string> } {
  const cls = new Set<string>();
  const ids = new Set<string>();
  const scan = (txt: string) => {
    for (const m of txt.matchAll(/class(?:Name)?\s*=\s*["'`]([^"'`]+)["'`]/g)) {
      for (const c of m[1].split(/\s+/)) if (c) cls.add(c);
    }
    for (const m of txt.matchAll(/id\s*=\s*["'`]([^"'`]+)["'`]/g)) if (m[1]) ids.add(m[1]);
    for (const m of txt.matchAll(/classList\.(?:add|remove|toggle|contains)\(([^)]+)\)/g)) {
      for (const s of m[1].matchAll(/["'`]([a-zA-Z0-9_-]+)["'`]/g)) cls.add(s[1]);
    }
    for (const m of txt.matchAll(/\.([a-zA-Z][a-zA-Z0-9_-]*)/g)) cls.add(m[1]);
    for (const m of txt.matchAll(/["'`]([a-zA-Z][a-zA-Z0-9_-]*)["'`]/g)) {
      cls.add(m[1]);
      ids.add(m[1]);
    }
  };
  for (const p of paths) {
    try {
      scan(readFileSync(p, "utf8"));
    } catch {
      /* ignore optional path */
    }
  }
  return { cls, ids };
}

function listDir(dir: string): string[] {
  try {
    return readdirSync(dir).map((f) => join(dir, f));
  } catch {
    return [];
  }
}

function selectorMayMatch(sel: string, tokens: { cls: Set<string>; ids: Set<string> }): boolean {
  for (const m of sel.matchAll(/\.([a-zA-Z_][a-zA-Z0-9_-]*)/g)) {
    if (/:not\([^)]*$/.test(sel.slice(0, m.index))) continue;
    const name = m[1];
    if (SAFE_PREFIXES.some((p) => name.startsWith(p))) continue;
    if (!tokens.cls.has(name)) return false;
  }
  for (const m of sel.matchAll(/#([a-zA-Z_][a-zA-Z0-9_-]*)/g)) {
    if (/:not\([^)]*$/.test(sel.slice(0, m.index))) continue;
    if (!tokens.ids.has(m[1])) return false;
  }
  return true;
}

function slimCss(raw: string, paths: string[]): string {
  const tokens = collectTokens(paths);
  const root = postcss.parse(raw);
  root.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes/i.test(rule.parent.name)) return;
    const kept = rule.selectors.filter((s) => selectorMayMatch(s, tokens));
    if (kept.length === 0) rule.remove();
    else if (kept.length !== rule.selectors.length) rule.selectors = kept;
  });
  root.walkAtRules((at) => {
    if (/keyframes/i.test(at.name) || at.name === "font-face" || at.name === "view-transition" || at.name === "property") return;
    if (at.nodes && at.nodes.length === 0) at.remove();
  });
  return root.toString();
}

const RAW_SITE_CSS = baseCss + surfacesCss + featuresCss + polishCss + overridesCss + VT;
const DEDUPED_CSS = dedupeCss(RAW_SITE_CSS);
const cwd = process.cwd();

export const SITE_CSS = minifyCss(DEDUPED_CSS);

const SUBPAGE_SOURCES = [
  join(cwd, "src/layouts/Base.astro"),
  join(cwd, "src/layouts/SubPage.astro"),
  join(cwd, "src/legacy/symbols.svg"),
  ...listDir(join(cwd, "src/components/site")),
];
// SubPage.astro defines its own @font-face (font-display: block) to avoid mobile title re-wrap;
// strip the duplicate font-display: swap declarations from the shared stylesheet for subpages.
function stripFontFaces(raw: string): string {
  const root = postcss.parse(raw);
  root.walkAtRules("font-face", (at) => { at.remove(); });
  return root.toString();
}
export const SUBPAGE_CSS = minifyCss(stripFontFaces(slimCss(DEDUPED_CSS, SUBPAGE_SOURCES)));

const ROZNAMA_SOURCES = [
  join(cwd, "src/layouts/Base.astro"),
  join(cwd, "src/components/RoznamaPage.astro"),
  join(cwd, "src/legacy/symbols.svg"),
  join(cwd, "src/styles/roznama.css"),
  join(cwd, "src/scripts/roznama.js"),
  join(cwd, "src/scripts/leaf.js"),
  join(cwd, "src/i18n/rz-app-ar.js"),
  join(cwd, "src/i18n/rz-app-en.js"),
  join(cwd, "src/components/site/SiteFooter.astro"),
  join(cwd, "src/components/site/SiteBottomNav.astro"),
  join(cwd, "src/components/site/SiteTicker.astro"),
  join(cwd, "src/components/site/LogoMark.astro"),
  join(cwd, "public/rz.js"),
  ...listDir(join(cwd, "src/components/roznama")),
];
export const ROZNAMA_CSS = minifyCss(slimCss(DEDUPED_CSS, ROZNAMA_SOURCES));

/* card.js is a module so scripts/card.mjs can import it; here it goes in front of app.js as plain script. */
const CARD = `const{CARD_THEMES,CARD_W,CARD_ANIM_END,cardHeight,drawCard}=(()=>{\n${card.replace(/^export /gm, "")}\nreturn{CARD_THEMES,CARD_W,CARD_ANIM_END,cardHeight,drawCard}})();\n`;
const CONV = `const{CONV_W,CONV_H,drawConv,drawGold}=(()=>{\n${conv.replace(/^import .*$/m, "").replace(/^export /gm, "")}\nreturn{CONV_W,CONV_H,drawConv,drawGold}})();\n`;
const RAW_APP_JS = CARD + CONV + app;

async function minifyJs(code: string): Promise<string> {
  const bundle = await rolldown({
    input: "virtual:app.js",
    plugins: [{
      name: "inline-app",
      resolveId(id) { if (id === "virtual:app.js") return id; },
      load(id) { if (id === "virtual:app.js") return code; },
    }],
  });
  try {
    const { output } = await bundle.generate({ format: "iife", minify: true });
    return output[0].code;
  } finally {
    await bundle.close();
  }
}

export const APP_JS = await minifyJs(RAW_APP_JS);
const h = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 10);
export const APP_V = h(APP_JS);
