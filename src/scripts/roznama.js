
const $=id=>document.getElementById(id),R=window.RZ;
const TK="syp-theme";
function setTheme(t){const r=document.documentElement;if(t)r.setAttribute("data-theme",t);else r.removeAttribute("data-theme");const dark=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;$("thm").innerHTML=dark?'<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="tqS" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffd84a"/><stop offset=".75" stop-color="#ff9d1c"/><stop offset="1" stop-color="#d9620a"/></radialGradient><linearGradient id="tqR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ff9a1a"/></linearGradient><filter id="tqG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#tqG)"><path transform="rotate(0 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(45 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(90 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(135 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(180 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(225 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(270 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(315 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><circle cx="24" cy="24" r="11" fill="url(#tqS)"/><ellipse cx="20" cy="18.5" rx="4.2" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-30 20 18.5)"/></g></svg>':'<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="tqM" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="#f3df9a"/><stop offset="1" stop-color="#b8973f"/></radialGradient><radialGradient id="tqC" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="rgba(0,0,0,.18)"/><stop offset="1" stop-color="rgba(0,0,0,.02)"/></radialGradient><filter id="tqH" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".35"/></filter></defs><g filter="url(#tqH)" transform="translate(-4.5 -4) scale(1.22)"><path d="M33 31.5A13 13 0 0 1 19.5 9a14 14 0 1 0 17.6 18.4A13 13 0 0 1 33 31.5z" fill="url(#tqM)"/><circle cx="21" cy="29" r="2.2" fill="url(#tqC)"/><circle cx="27.5" cy="35" r="1.5" fill="url(#tqC)"/><circle cx="16.5" cy="22" r="1.3" fill="url(#tqC)"/></g></svg>';$("thm").setAttribute("aria-pressed",dark)}
try{setTheme(localStorage.getItem(TK)||(window.SUNT&&SUNT()))}catch(e){setTheme(null)}
$("thm").onclick=()=>{const cur=document.documentElement.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");const n=cur==="dark"?"light":"dark";try{localStorage.setItem(TK,n)}catch(e){}setTheme(n)};
const tf=new Intl.DateTimeFormat("en-GB",{timeZone:R.TZ,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
const hm=new Intl.DateTimeFormat("en-GB",{timeZone:R.TZ,hour:"2-digit",minute:"2-digit",hour12:false});
const dl=n=>n===0?TX.today:n===1?TX.tomorrow:TX.inDays(n);
let day="";
function tick(){const p=tf.format(new Date()).split(":");$("clk").firstChild.nodeValue=p[0]+":"+p[1];$("sec").textContent=":"+p[2];
 const t=R.today();if(t!==day){day=t;daily()}prayers()}
function daily(){const t=day;$("dt").textContent=R.fmt(t,TX.en);$("hj").textContent=R.fmtH(t,TX.en);
 {const d=new Date(t+"T12:00:00Z"),ar=TX.en==="ar";$("tlM").textContent=(ar?R.MO_AR:R.MO_EN)[d.getUTCMonth()]+" "+d.getUTCFullYear();$("tlD").textContent=d.getUTCDate();$("tlW").textContent=(ar?R.DAY_AR:R.DAY_EN)[d.getUTCDay()]}
 const u=R.upcoming(t);let h="";
 if(u.cur)h=`${TX.span_class_today_public}${u.cur[TX.L]}</h2><p>${u.cur["note_"+TX.L]||""}${TX.exchange_offices_and_banks}`;
 if(u.next)h+=`${u.cur?'<hr style="border:0;border-top:1px solid rgba(185,167,121,.3);width:100%;margin:8px 0">':""}${TX.span_class_k_next}${u.next[TX.L]}</h2><p>${R.fmt(u.next.d,TX.en)}${u.next.est?TX.span_class_est_expected:""}</p><div class="cd"><b>${u.inDays}</b><span>${u.inDays===1?TX.day_that_s_tomorrow:TX.days_to_go}</span></div>`;
 $("nx").innerHTML=h;
 const r=R.ramadan(t);if(r){$("rT").textContent=TX.how_long_until_ramadan+r.hy+TX.ah;$("rS").textContent=TX.expected_first_day+R.fmt(r.d,TX.en);$("rN").textContent=r.inDays;$("rU").textContent=r.inDays===1?TX.day_to_go:TX.days_to_go;const rb=$("rBar");if(rb){const p=Math.max(4,Math.min(100,Math.round((1-r.inDays/354)*100)));rb.style.width=p+"%"}}
 years();holis()}
let yrSel=0;
function years(){const y=+day.slice(0,4);$("yrs").innerHTML=`<button aria-pressed="${yrSel===0}${TX.data_y_0_upcoming}`+[y,y+1].map(v=>`<button aria-pressed="${v===yrSel}" data-y="${v}">${v}</button>`).join("")}
$("yrs").onclick=e=>{const b=e.target.closest("button");if(!b)return;yrSel=+b.dataset.y;years();holis()};
function holis(){const t=day;let soonSet=false;
 const y0=+t.slice(0,4),lim=R.add(t,365);const list=yrSel?R.holidays(yrSel):[...R.holidays(y0),...R.holidays(y0+1)].filter(h=>R.add(h.d,h.days-1)>=t&&h.d<=lim);
 $("hl").innerHTML=list.map(h=>{const end=R.add(h.d,h.days-1),past=end<t,now=t>=h.d&&t<=end,n=R.diff(t,h.d);let cls=past?"past":now?"now":"",tg=past?TX.passed:now?TX.today:dl(n);
  if(!past&&!now&&!soonSet){cls="soon";soonSet=true}
  const d=new Date(h.d+"T12:00:00Z");
  return `<li class="${cls}" data-d="${h.d}"><div class="dd"><b>${d.getUTCDate()}</b><small>${TX.monShort(R,d)}</small></div><h3>${h[TX.L]}${h.est&&h.d>t?TX.span_class_est_expected_2:""}</h3><p>${R[TX.DAY][d.getUTCDay()]}${h.days>1?" · "+h.days+TX.days:""}${TX.note(h)?" · "+h["note_"+TX.L]:""}</p><span class="tg">${tg}</span></li>`}).join("");
 yearGrid(yrSel||+(list[0]||{d:t}).d.slice(0,4))}
/* twelve months at a glance with the holiday dates lit; a tap jumps to that month in the list below */
function yearGrid(y){const ar=TX.L==="ar",all=R.holidays(y),names=ar?R.MO_AR:R.MO_EN;
 $("hyr").innerHTML=`<h3>${ar?"عطل "+y+" بنظرة وحدة":y+" holidays at a glance"}</h3><div class="hyg">${names.map((n,m)=>{const hs=all.filter(h=>+h.d.slice(5,7)===m+1),over=hs.length&&hs.every(h=>R.add(h.d,h.days-1)<day),inner=`<span>${n}</span><i>${hs.map(h=>`<b>${+h.d.slice(8)}</b>`).join("")}</i>`;
  return hs.length?`<button type="button" class="${over?"old":""}" data-m="${y}-${String(m+1).padStart(2,"0")}" aria-label="${n}: ${hs.map(h=>+h.d.slice(8)+" "+h[TX.L]).join(ar?"، ":", ")}">${inner}</button>`:`<div aria-hidden="true">${inner}</div>`}).join("")}</div><p>${ar?"كبسة عالشهر بتورجيك عطله":"Tap a month to see its holidays"}</p>`}
$("hyr").onclick=e=>{const b=e.target.closest("button[data-m]");if(!b)return;const m=b.dataset.m,find=()=>[...document.querySelectorAll(`#hl li[data-d^="${m}"]`)];
 let li=find();if(!li.length){yrSel=+m.slice(0,4);years();holis();li=find()}if(!li.length)return;
 const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;li[0].scrollIntoView({block:"center",behavior:rm?"auto":"smooth"});
 li.forEach(x=>{x.classList.remove("hit");void x.offsetWidth;x.classList.add("hit")})};
const NM={fajr:TX.fajr,sunrise:TX.sunrise,dhuhr:TX.dhuhr,asr:TX.asr,maghrib:TX.maghrib,isha:TX.isha};
let PT=null,ptDay="";
function prayers(){if(!window.adhan)return;const t=day;if(ptDay!==t){ptDay=t;const a=window.adhan,c=new a.Coordinates(33.5138,36.2765),p=a.CalculationMethod.MuslimWorldLeague();p.madhab=a.Madhab.Shafi;
  const [Y,M,D]=t.split("-").map(Number);PT=new a.PrayerTimes(c,new Date(Y,M-1,D,12),p);
  const tm=new a.PrayerTimes(c,new Date(Y,M-1,D+1,12),p);PT._nextFajr=tm.fajr;$("pS").textContent=R.fmtH(t,TX.en)}
 const now=new Date();let nx=null;for(const k of Object.keys(NM))if(PT[k]>now){nx=k;break}
 const nt=nx?PT[nx]:PT._nextFajr,left=Math.max(0,nt-now),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4);
 $("pt").innerHTML=Object.keys(NM).map(k=>`<li class="${k===(nx||"fajr")?"nxt":""}"><span data-left="${k===(nx||"fajr")?TX.in+(hh?hh+TX.h:"")+mm+TX.m:""}">${NM[k]}</span><b>${hm.format(PT[k])}</b></li>`).join("")
 sunArc(nx||"fajr",now,(hh?hh+TX.h:"")+mm+TX.m)}
/* قوس الشمس: من الشروق للمغرب، والصلاة الجاية بنصه. العربي من اليمين لليسار */
let arcKey="";
function sunArc(nx,now,left){const el=$("parc");if(!el)return;const rise=+PT.sunrise,set=+PT.maghrib,rtl=document.documentElement.dir==="rtl";
 const f=(+now-rise)/(set-rise),day=f>=0&&f<=1,pos=g=>{const a=Math.PI*g,c=130*Math.cos(a);return[(160+(rtl?c:-c)).toFixed(1),(130-100*Math.sin(a)).toFixed(1)]};
 const sun=pos(Math.min(1,Math.max(0,f))),nt=hm.format(nx==="fajr"&&now>PT.isha?PT._nextFajr:PT[nx]);
 const key=[nx,nt,left,sun.join(),day].join();if(key===arcKey)return;arcKey=key;
 const dots=["sunrise","dhuhr","asr","maghrib"].map(k=>{const p=pos((+PT[k]-rise)/(set-rise));return `<circle class="ad" cx="${p[0]}" cy="${p[1]}" r="5"/>`}).join("");
 const xr=rtl?270:50,xs=rtl?50:270;
 el.innerHTML=`<svg viewBox="0 0 320 172" aria-hidden="true"><path class="al" d="M30 130 A130 100 0 0 1 290 130"/><line class="ah" x1="8" x2="312" y1="130" y2="130"/>${dots}<g class="su${day?"":" off"}"><circle class="sg" cx="${sun[0]}" cy="${sun[1]}" r="17"/><circle class="sc" cx="${sun[0]}" cy="${sun[1]}" r="9"/></g><text class="an" x="160" y="80">${NM[nx]}</text><text class="at" x="160" y="116">${nt}</text><text class="ae" x="${xr}" y="160">${NM.sunrise}</text><text class="ae" x="${xs}" y="160">${NM.maghrib}</text></svg><p>${TX.in}${left}</p>`}
const WC={0:TX.clear_sky,1:TX.mostly_clear,2:TX.partly_cloudy,3:TX.overcast,45:TX.fog,48:TX.fog,51:TX.light_drizzle,53:TX.drizzle,55:TX.heavy_drizzle,61:TX.light_rain,63:TX.rain,65:TX.heavy_rain,66:TX.freezing_rain,67:TX.freezing_rain,71:TX.light_snow,73:TX.snow,75:TX.heavy_snow,77:TX.snow,80:TX.rain_showers,81:TX.rain_showers,82:TX.heavy_showers,85:TX.snow_showers,86:TX.snow_showers,95:TX.thunderstorm,96:TX.storm_with_hail,99:TX.storm_with_hail};
const WI=c=>c===0?"☀️":c<=2?"🌤️":c===3?"☁️":c<=48?"🌫️":c<=67||(c>=80&&c<=82)?"🌧️":c<=86?"🌨️":"⛈️";
async function weather(){try{const c=new AbortController();setTimeout(()=>c.abort(),8000);
 const w=await fetch("https://api.open-meteo.com/v1/forecast?latitude=33.51&longitude=36.29&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FDamascus&forecast_days=4",{signal:c.signal}).then(r=>r.json());
 const cu=w.current;$("wx").innerHTML=`<span aria-hidden="true">${WI(cu.weather_code)}</span><b>${Math.round(cu.temperature_2m)}°</b><span>${WC[cu.weather_code]||""}</span>`;
 $("days").innerHTML=w.daily.time.map((d,i)=>`<div>${i===0?TX.today:TX.dayShort(R,d)}<span style="display:block;font-size:22px" aria-hidden="true">${WI(w.daily.weather_code[i])}</span><b>${Math.round(w.daily.temperature_2m_max[i])}° / ${Math.round(w.daily.temperature_2m_min[i])}°</b></div>`).join("")}
 catch(e){$("wS").textContent=TX.couldn_t_load_the}}
tick();setInterval(tick,1000);weather();
