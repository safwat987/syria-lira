import { APP_JS } from "../lib/assets";
export const GET = () => new Response(APP_JS, { headers: { "Content-Type": "text/javascript; charset=utf-8" } });
