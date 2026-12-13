// خدمة بسيطة: بتجيب الصفحة من الشبكة دايماً، وبتحفظ نسخة لتشتغل بدون إنترنت.
const C="liratna-v4";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // أسعار ليرتي دايماً من الشبكة
  if(u.pathname.endsWith("version.txt"))return; // فحص النسخة دايماً من الشبكة
  const nv=e.request.mode==="navigate";
  e.respondWith((nv?fetch(u.href,{cache:"no-cache"}):fetch(e.request)).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
