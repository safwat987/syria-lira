// After `astro build`: write dist/version.txt with the build stamp baked into the pages,
// so open pages notice a new deploy and reload once (see legacy/autoupdate.html).
import { readFileSync, writeFileSync } from "node:fs";

const pages = ["index.html", "en/index.html", "roznama/index.html", "en/roznama/index.html"];
const stamps = new Set(
  pages.map((p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), "utf8").match(/const V="(\d+)"/)?.[1]),
);
if (stamps.size !== 1 || stamps.has(undefined)) throw new Error(`build stamps differ: ${[...stamps]}`);
const [v] = stamps;
writeFileSync(new URL("../dist/version.txt", import.meta.url), v + "\n");
console.log("version", v);
