// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.lira963.com",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "always", assets: "_a" },
  compressHTML: false,
  vite: {
    plugins: [tailwindcss()],
  },
});
