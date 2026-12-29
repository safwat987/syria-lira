// Static smoke check for all built pages in dist/.
// Verifies HTML integrity, local asset/link resolution, version stamp, and app.js syntax.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import vm from "node:vm";

const dist = resolve("dist");
const errors = [];

function walkHtml(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walkHtml(p));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

if (!existsSync(dist)) {
  console.error("dist/ does not exist. Run npm run build first.");
  process.exit(1);
}

// 1) version.txt
const verPath = join(dist, "version.txt");
if (!existsSync(verPath)) errors.push("missing dist/version.txt");
const version = existsSync(verPath) ? readFileSync(verPath, "utf8").trim() : "";

// 2) app.js syntax check
const appPath = join(dist, "app.js");
if (!existsSync(appPath)) {
  errors.push("missing dist/app.js");
} else {
  const appCode = readFileSync(appPath, "utf8");
  if (appCode.length < 1000) errors.push(`dist/app.js unexpectedly small (${appCode.length} bytes)`);
  try {
    new vm.Script(appCode, { filename: "dist/app.js" });
  } catch (e) {
    errors.push(`dist/app.js syntax error: ${e.message}`);
  }
}

// 3) Inspect all HTML pages
const pages = walkHtml(dist);
if (pages.length === 0) errors.push("no HTML pages found in dist/");

const isLocalUrl = (u) => {
  if (!u || u.startsWith("#") || u.startsWith("data:") || u.startsWith("blob:")) return false;
  if (/^(https?:|mailto:|tel:|javascript:)/i.test(u)) return false;
  return true;
};

const targetExists = (rawUrl, pageFile) => {
  const clean = decodeURIComponent(rawUrl.split("#")[0].split("?")[0]);
  if (!clean) return true;
  const pageDir = resolve(pageFile, "..");
  const candidate = clean.startsWith("/") ? join(dist, clean) : resolve(pageDir, clean);
  if (existsSync(candidate)) {
    const st = statSync(candidate);
    if (st.isFile()) return true;
    if (st.isDirectory()) return existsSync(join(candidate, "index.html"));
  }
  if (!extname(clean) && existsSync(join(candidate, "index.html"))) return true;
  return false;
};

let checkedLinks = 0;
let totalStyleBytes = 0;

for (const file of pages) {
  const rel = file.slice(dist.length + 1).replace(/\\/g, "/");
  const html = readFileSync(file, "utf8");
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${rel}: missing or empty <title>`);
  const styleBlocks = html.match(/<style[^>]*>[\s\S]*?<\/style>/g) || [];
  const styleLen = styleBlocks.reduce((a, b) => a + b.length, 0);
  totalStyleBytes += styleLen;
  // light-dark() only accepts <color>, never gradients/images (balanced-paren check)
  for (const sb of styleBlocks) {
    let i = 0;
    while ((i = sb.indexOf("light-dark(", i)) !== -1) {
      let depth = 1, j = i + 11;
      while (j < sb.length && depth > 0) {
        if (sb[j] === "(") depth++;
        else if (sb[j] === ")") depth--;
        j++;
      }
      if (/gradient\(/i.test(sb.slice(i + 11, j - 1))) {
        errors.push(`${rel}: invalid light-dark() containing gradient()`);
        break;
      }
      i = j;
    }
  }

  // Check build stamp on core pages
  if (["index.html", "en/index.html", "roznama/index.html", "en/roznama/index.html"].includes(rel)) {
    const stamp = html.match(/const V="(\d+)"/)?.[1];
    if (version && stamp !== version) errors.push(`${rel}: build stamp ${stamp} != version.txt ${version}`);
  }

  // Strip scripts & styles before checking href/src attributes
  const markup = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  for (const m of markup.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const u = m[1].trim();
    if (!isLocalUrl(u)) continue;
    checkedLinks++;
    if (!targetExists(u, file)) errors.push(`${rel}: broken local ref "${u}"`);
  }
  // Check inline script tags pointing to local files
  for (const m of html.matchAll(/<script[^>]*\bsrc="([^"]+)"[^>]*>/gi)) {
    const u = m[1].trim();
    if (!isLocalUrl(u)) continue;
    checkedLinks++;
    if (!targetExists(u, file)) errors.push(`${rel}: broken script src "${u}"`);
  }
}

console.log(`smoke: ${pages.length} pages, ${checkedLinks} local refs checked, avg inline <style>: ${Math.round(totalStyleBytes / pages.length)} bytes, app.js: ${existsSync(appPath) ? statSync(appPath).size : 0} bytes`);

if (errors.length) {
  console.error(`smoke FAILED (${errors.length} issues):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}
console.log("smoke PASSED (0 issues)");
