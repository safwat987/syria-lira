import ar from "./ui.ar.json";
import en from "./ui.en.json";

export type Lang = "ar" | "en";
export type UI = typeof ar;

const dicts: Record<Lang, UI> = { ar, en };

/** Interface strings for one language. */
export const useUI = (lang: Lang): UI => dicts[lang];

/** Site root including the GitHub Pages base path, always ending in "/". */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");
