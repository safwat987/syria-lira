import ar from "./rz.ar.json";
import en from "./rz.en.json";
import type { Lang } from "./ui";

export type RZ = typeof ar;
/** Calendar page strings. */
export const useRZ = (lang: Lang): RZ => ({ ar, en })[lang];
