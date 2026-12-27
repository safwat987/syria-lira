/* The shared page code is served as its own file (cached by the browser and the service worker) instead of
   being repeated inside every page; the ?v= stamp changes whenever it changes. The CSS stays inline: an extra
   render-blocking request made the first paint slower on slow connections. */
import { createHash } from "node:crypto";
import legacyCss from "../styles/legacy.css?raw";
import app from "../scripts/app.js?raw";
import card from "../scripts/card.js?raw";
import conv from "../scripts/conv-card.js?raw";
import story from "../scripts/story.js?raw";

/* Soft cross-fade between pages (browsers that support cross-document view transitions). */
export const VT = "@view-transition{navigation:auto}::view-transition-old(root){animation:vtout .24s cubic-bezier(.4,0,1,1) both}::view-transition-new(root){animation:vtin .5s cubic-bezier(.22,1,.36,1) .06s both}@media(prefers-reduced-motion:reduce){@view-transition{navigation:none}}";
export const SITE_CSS = legacyCss + VT;
/* card.js is a module so scripts/card.mjs can import it; here it goes in front of app.js as plain script. */
const CARD = `const{CARD_THEMES,CARD_W,CARD_ANIM_END,cardHeight,drawCard}=(()=>{\n${card.replace(/^export /gm, "")}\nreturn{CARD_THEMES,CARD_W,CARD_ANIM_END,cardHeight,drawCard}})();\n`;
const CONV = `const{CONV_W,CONV_H,drawConv,drawGold}=(()=>{\n${conv.replace(/^import .*$/m, "").replace(/^export /gm, "")}\nreturn{CONV_W,CONV_H,drawConv,drawGold}})();\n`;
export const APP_JS = CARD + CONV + app + "\n;" + story;
const h = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 10);
export const APP_V = h(APP_JS);
