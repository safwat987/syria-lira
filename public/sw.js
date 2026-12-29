// خدمة بسيطة: بتجيب الصفحة من الشبكة دايماً، وبتحفظ نسخة لتشتغل بدون إنترنت.
const C="liratna-v4";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // أسعار ليرتي دايماً من الشبكة
  if(u.pathname.endsWith("version.txt"))return; // فحص النسخة دايماً من الشبكة
  // ملفات التنسيق والكود المختومة بـ ?v= ما بتتغير أبداً: من الذاكرة أول، وإذا مو موجودة من الشبكة
  if(u.searchParams.has("v")&&/\.(css|js)$/.test(u.pathname)){
    e.respondWith(caches.open(C).then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{
      if(r.ok){
        const cp=r.clone();
        c.keys().then(ks=>Promise.all(ks.filter(k=>{
          const ku=new URL(k.url);
          return ku.pathname===u.pathname&&ku.search!==u.search;
        }).map(k=>c.delete(k))));
        c.put(e.request,cp);
      }
      return r;
    }))));
    return;
  }
  const nv=e.request.mode==="navigate";
  // رابط صفحة بلا / بالآخر بيتحوّل من السيرفر: سفاري وكروم بيرفضوا الرد المحوَّل لصفحة، فمنعيد التوجيه نحنا
  const fix=r=>nv&&r&&r.redirected?Response.redirect(r.url,302):r;
  e.respondWith((nv?fetch(u.href,{cache:"no-cache"}):fetch(e.request)).then(r=>{if(!r.redirected){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return fix(r)}).catch(()=>caches.match(e.request).then(fix)));
});
// كبسة على تنبيه السعر: رجّع التبويب المفتوح أو افتح الموقع
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow("/")))});
