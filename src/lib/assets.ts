/* The shared page code is served as its own file (cached by the browser and the service worker) instead of
   being repeated inside every page; the ?v= stamp changes whenever it changes. The CSS stays inline: an extra
   render-blocking request made the first paint slower on slow connections. */
import { createHash } from "node:crypto";
import legacyCss from "../styles/legacy.css?raw";
import app from "../scripts/app.js?raw";

/* Soft cross-fade between pages (browsers that support cross-document view transitions). */
export const VT = "@view-transition{navigation:auto}::view-transition-old(root),::view-transition-new(root){animation-duration:.28s;animation-timing-function:ease}@media(prefers-reduced-motion:reduce){@view-transition{navigation:none}}";
export const SITE_CSS = legacyCss + VT;
export const APP_JS = app;
const h = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 10);
export const APP_V = h(APP_JS);
