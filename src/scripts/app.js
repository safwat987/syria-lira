/* perf: draw the chart and the story only when they come near the screen (or after 5s) */
/* rates: our own files, rebuilt every 15 min on GitHub (USD from Liraty, everything else computed from global rates).
   Liraty is asked directly only when our files fail or are more than 3 hours old. */
window.R963=(()=>{const MIR="https://data.lira963.com/",API="https://liraty.com/api/v1/";
const fj=(u,ms)=>{const c=new AbortController();setTimeout(()=>c.abort(),ms||8000);return fetch(u,{signal:c.signal}).then(r=>{if(!r.ok)throw 0;return r.json()})},bk=()=>"?t="+Math.floor(Date.now()/3e5);
/* history files: one download shared by every chart that asks for them within a minute */
const hm=new Map(),hj=u=>{const e=hm.get(u);if(e&&Date.now()-e.t<6e4)return e.p;const p=fj(u).catch(x=>{hm.delete(u);throw x});hm.set(u,{p,t:Date.now()});return p};
/* our file if it is fresh (< 3 h); if it is older, try Liraty, and if that fails too, still show ours rather than nothing */
const ours=u=>{const m=u.match(/^history\?code=(\w+).*range=(\w+)/);
 if(!m)return fj(MIR+(u.startsWith("gold")?"gold":"latest")+".json"+bk()).then(j=>{if(!j||!Date.parse(j.built_at))throw 0;return j.built_at&&Date.now()-Date.parse(j.built_at)<108e5?j:fj(API+u,6000).catch(()=>j)});
 return hj(MIR+(m[2]==="1d"?"h1d":"h30")+".json"+bk()).then(j=>{const p=j[m[1]];if(!p||!p.length)throw 0;return{points:m[2]==="7d"?p.slice(-7):p.slice()}})};
return u=>ours(u).catch(()=>fj(API+u))})();
const _obs=new WeakMap(),obsTxt=(el,fn)=>{if(!el)return;let e=_obs.get(el);if(!e){e=[];const mo=new MutationObserver(()=>{for(const cb of e)cb()});mo.observe(el,{childList:true,characterData:true,subtree:true});_obs.set(el,e)}e.push(fn)};
window.LZ={ch:0,tl:0,q:{}};(()=>{const go=(k,id)=>{let done=false;const fire=()=>{if(done)return;done=true;LZ[k]=1;const f=LZ.q[k];LZ.q[k]=null;if(f)f()};const el=document.getElementById(id);if(!el||!("IntersectionObserver" in window)){LZ[k]=1;return}const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();fire()}},{rootMargin:"900px 0px"});io.observe(el);addEventListener("load",()=>setTimeout(()=>{io.disconnect();fire()},4000))};go("ch","ch");go("tl","tline")})();
var V41L=TX.V41L;
window.setBig=(el,t)=>{const i=t.lastIndexOf(".");el.style.setProperty("--nw",[...t].reduce((w,ch,j)=>w+(/\d/.test(ch)?.56:.28)*(i>0&&j>=i&&ch!==","&&/^\d+$/.test(t.slice(i+1))?.55:1),0).toFixed(2));if(i>0&&/^\d+$/.test(t.slice(i+1))){el.textContent=t.slice(0,i);const sp=document.createElement("span");sp.className="fr";sp.textContent=t.slice(i);el.appendChild(sp)}else el.textContent=t};
/* rolling digits for the big number: every column keeps its final width and slides on the compositor, so nothing shifts sideways. textContent stays the final price the whole time (copy, scrub and toggles read it). */
window.ODO=(el,from,to,D=1800)=>{if(!el||!el.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const tt=String(to),ft=String(from);if(tt===ft||!/^[\d,.]+$/.test(tt))return;
 window.setBig(el,tt);const frEl=el.querySelector(".fr"),dy=frEl?el.getBoundingClientRect().bottom-frEl.getBoundingClientRect().bottom:0;
 const r=document.createRange(),ch=[];const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=walk.nextNode()))for(let i=0;i<n.length;i++){r.setStart(n,i);r.setEnd(n,i+1);ch.push({c:n.data[i],w:r.getBoundingClientRect().width,fr:n.parentNode!==el})}
 const cut=t=>{const i=t.lastIndexOf(".");return i>0?[t.slice(0,i),t.slice(i+1)]:[t,""]},[ti,tf]=cut(tt),[fi,ff]=cut(ft),old=fi.padStart(ti.length," ").slice(-ti.length)+(tf?" "+ff.padEnd(tf.length,"0").slice(0,tf.length):"");
 const up=+tt.replace(/,/g,"")>=+ft.replace(/,/g,""),mk=(tag,cls,txt)=>{const x=document.createElement(tag);x.className=cls;if(txt!=null)x.dataset.d=txt;return x},anims=[];
 const box=mk("span","odw");box.setAttribute("aria-hidden","true");let frBox=null;
 ch.forEach((o,j)=>{let host=box;if(o.fr){if(!frBox){frBox=mk("span","fr");box.appendChild(frBox)}host=frBox}
  if(!/\d/.test(o.c)){const c=mk("span","odc",o.c);c.style.width=o.w+"px";host.appendChild(c);return}
  const e=+o.c,a=/\d/.test(old[j])?+old[j]:0,col=mk("span","od"),strip=mk("span","odr");col.style.width=o.w+"px";
  let steps=up?(e-a+10)%10:(a-e+10)%10;if(j===ch.length-1&&a!==e)steps+=10;
  /* strip is top-to-bottom ascending; going up slides it up, going down slides it down */
  for(let k=0;k<=steps;k++)strip.appendChild(mk("span","",String(up?(a+k)%10:(e+k)%10)));
  col.appendChild(strip);host.appendChild(col);if(steps){const y=v=>({transform:`translateY(${-v}em)`});anims.push([strip,up?[y(0),y(steps)]:[y(steps),y(0)]])}});
 const sr=mk("span","ods");sr.textContent=tt;
 if(frBox&&dy>0&&dy<32)frBox.style.marginBottom=dy.toFixed(1)+"px";
 el._to=tt;el.classList.add("odo");el.textContent="";el.append(sr,box);
 anims.forEach(([x,kf])=>x.animate(kf,{duration:D,easing:"cubic-bezier(.3,0,.15,1)",fill:"both"}));
 clearTimeout(el._ot);el._ot=setTimeout(()=>{el.classList.remove("odo");if(el.contains(box))window.setBig(el,tt)},D+40)};
{
const NAMES={USD:[TX.us_dollar,"$"],EUR:[TX.euro,"€"],TRY:[TX.turkish_lira,"₺"],SAR:[TX.saudi_riyal,"SR"],AED:[TX.uae_dirham,"AED"],GBP:[TX.british_pound,"£"],JOD:[TX.jordanian_dinar,"JD"],QAR:[TX.qatari_riyal,"QR"],KWD:[TX.kuwaiti_dinar,"KD"],EGP:[TX.egyptian_pound,"E£"],IQD:[TX.iraqi_dinar,"IQD"],CAD:[TX.canadian_dollar,"C$"],SEK:[TX.swedish_krona,"kr"],CHF:[TX.swiss_franc,"CHF"]};
const ORDER=["TRY","SAR","AED","GBP","JOD","QAR","KWD","EGP","IQD","CAD","SEK","CHF"];
const SNAP={
 upd:"2026-12-11T20:00:25+03:00",
 off:{USD:[134,135],EUR:[145.18,146.63]},
 cur:{USD:[154.75,155.25,0],EUR:[167.03,167.57,-0.12],TRY:[3.022,3.032,-0.06],SAR:[41.27,41.4,0],AED:[42.14,42.27,0],GBP:[199.96,200.6,-0.39],JOD:[218.27,218.97,0],QAR:[42.51,42.65,0],KWD:[493.41,495,-0.31],EGP:[2.853,2.862,0.02],IQD:[0.1015,0.1018,0.13],CAD:[107.7,108.04,-0.01],SEK:[14.81,14.86,0.04],CHF:[179.49,180.07,0.08]},
 cities:[["damascus",154.75,155.25],["aleppo",154.75,155.25],["idlib",154.75,155.25],["hasakah",155,155.5]],
 gold:{G21:[16244,16297,0.29],G18:[13924,13969,0.29],G24:[18565,18625,0.29],GLR:[129955,130375,0.29]},oz:3731.42,fx:{EUR:0.92421,TRY:51.207,d:"2026-12-11"}
};
const CITY={damascus:TX.damascus,aleppo:TX.aleppo,idlib:TX.idlib,hasakah:TX.hasakah,homs:TX.homs,hama:TX.hama,latakia:TX.latakia,tartous:TX.tartus,daraa:TX.daraa};
const GN={G21:TX.k21k_per_gram,G18:TX.k18k_per_gram,G24:TX.k24k_per_gram,GLR:TX.gold_lira_8_g};
const H30={USD:"2026-11-11,147;2026-11-12,147.25;2026-11-13,147.25;2026-11-14,149.5;2026-11-15,150;2026-11-16,149.75;2026-11-17,150;2026-11-20,150;2026-11-21,150.5;2026-11-22,151.25;2026-11-23,152;2026-11-24,151.75;2026-11-25,152.75;2026-11-26,153.5;2026-11-27,153.5;2026-11-28,154.75;2026-11-29,157.75;2026-11-30,159;2026-12-01,159.25;2026-12-02,156.25;2026-12-03,154.5;2026-12-04,154.5;2026-12-05,156.25;2026-12-06,155.5;2026-12-07,155;2026-12-08,155;2026-12-09,155.25;2026-12-10,155.25;2026-12-11,155.25",
 EUR:"2026-11-11,164.44;2026-11-12,163.64;2026-11-13,162.98;2026-11-14,165.02;2026-11-15,165.57;2026-11-16,165.17;2026-11-17,165.09;2026-11-18,164.98;2026-11-20,164.7;2026-11-21,165.25;2026-11-22,165.98;2026-11-23,166.83;2026-11-24,165.73;2026-11-25,167.41;2026-11-26,168.29;2026-11-27,168.44;2026-11-28,169.38;2026-11-29,172.66;2026-11-30,173.9;2026-12-01,173.42;2026-12-02,169.96;2026-12-03,167.59;2026-12-04,167.18;2026-12-05,169.14;2026-12-06,168.32;2026-12-07,167.72;2026-12-08,168.42;2026-12-09,168.62;2026-12-10,168.92;2026-12-11,167.77"};
const HY="2026-01-14,123.5;2026-02-10,117.4;2026-03-12,117.85;2026-04-11,128.9;2026-05-23,139.2;2026-06-12,146.2;2026-07-24,133.75;2026-08-24,132.7;2026-09-19,135.5;2026-10-08,138.75;2026-11-11,147;2026-12-11,155.25";
const ps=s=>s.split(";").map(r=>{const[d,v]=r.split(",");return{d,s:+v}});
/* HIST0: last 30 archived days, written into the page at build time */
const HIST=window.HIST0||{USD:ps(H30.USD),EUR:ps(H30.EUR)},YEAR=ps(HY);
const KEY="syp-rates-v2";
let S=JSON.parse(JSON.stringify(SNAP)),live=false,manual=false;
const LK="syp-last-v1";let cached=false;
try{const L0=JSON.parse(localStorage.getItem(LK)||"null");if(L0&&L0.upd&&Date.parse(L0.upd)>Date.parse(S.upd)&&L0.cur&&L0.cur.USD){Object.assign(S,L0);cached=true}}catch(e){}
function ago(t){const m=Math.max(1,Math.round((Date.now()-Date.parse(t))/60000));if(m<60)return TX.plMin(m);const h=Math.round(m/60);if(h<24)return TX.plHour(h);const d=Math.round(h/24);return TX.plDay(d)}
function showOff(){if(live||manual||window.self!==window.top)return;$("offl").textContent=(navigator.onLine===false?TX.you_are_offline:TX.couldn_t_load_live)+(cached?TX.showing_the_last_rates+ago(S.upd)+TX.ago:TX.showing_rates_from+updLabel()+".");$("offl").hidden=false}
window.addEventListener("online",()=>loadLive());
try{const m=JSON.parse(localStorage.getItem(KEY)||"null");if(m){applyManual(m);manual=true}}catch(e){}
function applyManual(m){S.cur.USD=[m.usdB,m.usdS,0];S.cur.EUR=[m.eurB,m.eurS,0];S.off.USD=[m.offB,m.offS];S.updText=m.updText}
let old=false,mk=true,cc="USD",rg="M",hc="USD";
const HC={USD:[TX.us_dollar_2,TX.dollar],EUR:[TX.euro_2,TX.euro_3],TRY:[TX.turkish_lira_2,TX.lira],G21:[TX.k21k_gold_gram,TX.gold_21k]};
const val=c=>c==="G21"?S.gold.G21:S.cur[c];
const $=id=>document.getElementById(id);
const _NF={},f=(n,d)=>{d=d??2;return (_NF[d]||(_NF[d]=new Intl.NumberFormat("en-US",{maximumFractionDigits:d,minimumFractionDigits:0}))).format(n)};
const k=n=>old?n*100:n;
const dg=n=>{const v=Math.abs(k(n));return old||v>=1000?(v<10?2:0):(v<1?4:v<10?3:2)};
const fk=n=>f(k(n),dg(n));
const unit=()=>old?TX.old_syp:TX.new_syp;
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const MO=[TX.jan,TX.feb,TX.mar,TX.apr,TX.may,TX.jun,TX.jul,TX.aug,TX.sep,TX.oct,TX.nov,TX.dec];
const dl=d=>d.length>10?d.slice(11,16):+d.slice(8,10)+" "+MO[+d.slice(5,7)-1];
const DAYS=[TX.sun,TX.mon,TX.tue,TX.wed,TX.thu,TX.fri,TX.sat];
function updLabel(){if(S.updText)return S.updText;const t=new Date(S.upd);if(isNaN(t))return "";const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",weekday:"short",hour12:false}).formatToParts(t).reduce((a,x)=>(a[x.type]=x.value,a),{});const wd=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday);return DAYS[wd]+" "+(+p.day)+" "+MO[+p.month-1]+" "+p.year+TX.x+p.hour+":"+p.minute+TX.damascus_time}
const offEur=()=>S.off.EUR;
const CODES=["USD","EUR",...ORDER];
function opts(){const o=[TX.option_value_syp_syrian,...CODES.map(c=>`<option value="${c}">${NAMES[c][0]} ${NAMES[c][1]}</option>`)];$("from").innerHTML=o.join("");$("to").innerHTML=o.join("");$("from").value="USD";$("to").value="SYP"}
opts();

const NMOT={10:'<path d="M30 40c0-12 9-20 20-20s20 8 20 20c0 11-9 19-20 19s-20-8-20-19z"/><path d="M50 29c-6 0-10 4-10 9s4 8 9 8 8-3 8-7-3-6-6-6-5 2-5 5 2 4 4 4"/><path d="M32 34c5-3 10-2 12 2M68 34c-5-3-10-2-12 2M36 52c4 2 9 2 12-1M64 52c-4 2-9 2-12-1"/><path d="M50 59v34"/><path d="M50 74c-8-7-18-5-21 2 8 4 16 3 21-2zM50 84c7-6 16-5 19 1-7 4-15 3-19-1z"/><path d="M76 18c3-4 8-3 8 1s-5 5-8 3c0 4-4 6-6 3s1-6 6-7"/>',25:'<circle cx="50" cy="42" r="6"/><circle cx="43" cy="48" r="6"/><circle cx="57" cy="48" r="6"/><circle cx="50" cy="54" r="6"/><circle cx="43" cy="60" r="6"/><circle cx="57" cy="60" r="6"/><circle cx="50" cy="66" r="6"/><circle cx="46" cy="73" r="6"/><circle cx="54" cy="73" r="6"/><path d="M50 36c0-7 3-12 9-14"/><path d="M59 22c8-7 21-5 25 4-9 6-20 5-25-4zM59 22l21 3"/><path d="M18 30c6-2 10 0 13 4 2-5 6-7 11-6"/>',50:'<circle cx="50" cy="58" r="23"/><circle cx="50" cy="58" r="18"/><path d="M50 58L67.0 58.0"/><path d="M50 58L62.0 70.0"/><path d="M50 58L50.0 75.0"/><path d="M50 58L38.0 70.0"/><path d="M50 58L33.0 58.0"/><path d="M50 58L38.0 46.0"/><path d="M50 58L50.0 41.0"/><path d="M50 58L62.0 46.0"/><path d="M50 35c0-6 2-9 6-11"/><path d="M56 24c7-7 20-6 24 2-8 6-19 5-24-2zM56 24l20 2"/>',100:'<path d="M35 58c-9 0-13-10-7-16-3-9 5-16 13-13 2-8 13-10 18-4 7-4 16 1 15 9 8 3 8 14 0 17-1 8-11 10-17 6-5 5-15 4-17-2-2 2-4 3-5 3z"/><path d="M41 29c3 6 3 12 0 17M59 29c-2 6-1 12 3 16M50 46v12"/><path d="M35 58l-7 11 13-4 9 11 9-11 13 4-7-11"/><path d="M50 76v18M50 86c-6-3-10-2-13 2"/>',200:'<path d="M18 86C34 74 52 54 80 20"/><path d="M30 77c-3-8 1-15 9-18 1 8-3 15-9 18zM36 72c6-5 15-4 19 2-7 4-15 3-19-2zM45 62c-3-8 1-15 9-18 1 8-3 15-9 18zM51 56c6-5 15-4 19 2-7 4-15 3-19-2zM60 45c-3-8 1-15 9-18 1 8-3 15-9 18zM66 38c6-5 14-4 17 2-7 4-14 3-17-2z"/><ellipse cx="41" cy="82" rx="4" ry="5.5"/><ellipse cx="57" cy="66" rx="4" ry="5.5"/><ellipse cx="72" cy="51" rx="4" ry="5.5"/>',500:'<g transform="rotate(-24 50 94) scale(.86) translate(8 12)"><path d="M50 94V26"/><path d="M50 36c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 36c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 45c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 45c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 54c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 54c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 63c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 63c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 26V12M44 28l-5-12M56 28l5-12"/></g><g transform="rotate(24 50 94) scale(.86) translate(8 12)"><path d="M50 94V26"/><path d="M50 36c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 36c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 45c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 45c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 54c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 54c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 63c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 63c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 26V12M44 28l-5-12M56 28l5-12"/></g><path d="M50 94V26"/><path d="M50 36c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 36c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 45c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 45c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 54c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 54c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 63c-6-1-10-6-10-11 6 1 10 6 10 11z"/><path d="M50 63c6-1 10-6 10-11-6 1-10 6-10 11z"/><path d="M50 26V12M44 28l-5-12M56 28l5-12"/><path d="M40 94h20"/>'};
const NT=[[500,TX.house_sparrow_and_wheat,"#6e4a2a","#9a7040",TX.brown_and_gold],[200,TX.olive_tree_and_arabian,"#4f6b2a","#6f8a3a",TX.olive_green],[100,TX.cotton_flower_and_rhim,"#5e3a82","#8a5aa8",TX.purple_and_pink],[50,TX.citrus,"#b85a1c","#df8a35",TX.orange],[25,TX.mulberry_tree_and_swallow,"#1f4c8a","#3a72b8",TX.royal_blue],[10,TX.damask_rose_and_butterfly,"#b23e5c","#d9728a",TX.pink_and_light_red]];
let ntc="USD";
function notesR(){const box=$("notes"),U=+S.cur.USD[1],E=+S.cur.EUR[1],r=ntc==="USD"?U:E,sy=ntc==="USD"?"$":"€";
 /* نحدّث الأرقام بس إذا الأوراق مرسومة، حتى ما تنقطع القلبة لما الصفحة ترسم من جديد */
 if(box.querySelector(".n3")){box.querySelectorAll(".n3").forEach(c=>{const v=+c.dataset.v;c.querySelector(".u").textContent=`≈ ${sy}${f(v/r,2)}`;c.querySelector(".nvU").textContent=`≈ $${f(v/U,2)}`;c.querySelector(".nvE").textContent=`≈ €${f(v/E,2)}`});return}
 box.innerHTML=NT.map(n=>{const mot=`<svg class="nmt" viewBox="0 0 100 100">${NMOT[n[0]]||""}</svg>`,deco=`<span class="nfr" aria-hidden="true"></span><i class="n3g" aria-hidden="true"></i>`;return `<div class="n3" data-v="${n[0]}" role="button" tabindex="0" aria-pressed="false" aria-label="${n[0]} · ${n[1]} · ${TX.flip_note}" style="--n1:${n[2]};--n2:${n[3]}"><div class="n3i"><div class="note2 bn2 n3f">${deco}<span class="nwm" aria-hidden="true">${mot}</span><b class="nc nc1">${n[0]}</b><b class="nc nc2" aria-hidden="true">${n[0]}</b><div class="nb"><div class="m">${n[1]}</div><div class="c">${n[4]}</div></div><div class="u">≈ ${sy}${f(n[0]/r,2)}</div></div><div class="note2 bn2 n3b">${deco}<span class="n3w" aria-hidden="true">${mot}</span><span class="n3l">${TX.equals_in_old}</span><b class="n3o">${f(n[0]*100,0)}</b><span class="n3p"><bdi class="nvU" dir="ltr">≈ $${f(n[0]/U,2)}</bdi><bdi class="nvE" dir="ltr">≈ €${f(n[0]/E,2)}</bdi></span></div></div></div>`}).join("")}
let pOld=false;
function payR(){const raw=Math.max(+$("amt2").value||0,0),nv=pOld?raw/100:raw;let a=Math.floor(nv),t=0;{const pc=$("pcv");pc.hidden=!pOld;if(pOld)pc.innerHTML=TX.pcv_a+"<b>"+f(nv,nv<100?2:0)+"</b>"+TX.pcv_b+" <bdi dir=\"ltr\">≈ $"+f(nv/S.cur.USD[1],2)+"</bdi>"}const out=[];for(const n of NT){const c=Math.floor(a/n[0]);if(c){out.push([n,c]);t+=c;a-=c*n[0]}}
 $("cnt").textContent=t===0?"—":t===1?TX.k1_note:TX.plNotes(t);
 $("stk").innerHTML=out.map(([n,c])=>`<div class="sr"><span class="chip" style="background:${n[2]};border:1px solid rgba(185,167,121,.5)">${n[0]}</span><span class="bar">${"<i></i>".repeat(Math.min(c,20))}</span><b>× ${c}</b></div>`).join("");
 $("rest").textContent=a?TX.leftOver(a)+TX.pounds_left_over_there:"";}
/* أوراق 3D: ميلان مع الإصبع، وكبسة بتقلبها */
{const box=$("notes"),RM=matchMedia("(prefers-reduced-motion: reduce)").matches,live=new Set;let raf=0,last=0;
const st=c=>c._n||(c._n={x:0,y:0,vx:0,vy:0,tx:0,ty:0,flip:0,i:c.querySelector(".n3i"),f:c.querySelector(".n3f"),b:c.querySelector(".n3b"),g:c.querySelectorAll(".n3g"),w:c.querySelector(".nwm"),o:c.querySelector(".n3o")});
const paint=(n)=>{const yaw=n.y-n.flip,lift=Math.abs(Math.sin(yaw*Math.PI/180)),back=Math.cos(n.y*Math.PI/180)<0;
 n.i.style.transform=`rotateX(${n.x.toFixed(2)}deg) rotateY(${n.y.toFixed(2)}deg) scale(${(1+lift*.05).toFixed(3)})`;
 n.f.style.visibility=back?"hidden":"visible";n.b.style.visibility=back?"visible":"hidden";
 const gx=(-yaw*1.6).toFixed(1),gy=(n.x*1.6).toFixed(1);n.g.forEach(g=>g.style.transform=`translate3d(${gx}%,${gy}%,0)`);
 n.w.style.translate=`${(-yaw*.5).toFixed(1)}px ${(n.x*.5).toFixed(1)}px`;n.o.style.translate=`${(yaw*.35).toFixed(1)}px ${(-n.x*.35).toFixed(1)}px`};
const tick=t=>{const steps=Math.max(1,Math.min(4,last?Math.round((t-last)/8.33):2));last=t;
 live.forEach(c=>{const n=st(c);for(let k=0;k<steps;k++){n.vx+=(n.tx-n.x)*.045-n.vx*.22;n.x+=n.vx*.5;n.vy+=(n.flip+n.ty-n.y)*.028-n.vy*.18;n.y+=n.vy*.5}
  if(Math.abs(n.tx-n.x)+Math.abs(n.flip+n.ty-n.y)+Math.abs(n.vx)+Math.abs(n.vy)<.08){n.x=n.tx;n.y=n.flip+n.ty;n.vx=n.vy=0;live.delete(c);if(!n.tx&&!n.ty)c.classList.remove("on")}
  paint(n)});
 if(live.size)raf=requestAnimationFrame(tick);else{raf=0;last=0}};
const go=c=>{live.add(c);c.classList.add("on");if(!raf)raf=requestAnimationFrame(tick)};
const card=e=>e.target.closest&&e.target.closest(".n3");
const aim=(c,e)=>{const n=st(c),r=c._r||(c._r=c.getBoundingClientRect());const px=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1)),py=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));n.ty=px*16;n.tx=-py*14;go(c)};
const rest=c=>{const n=st(c);c._r=null;n.tx=n.ty=0;go(c)};
let down=null;
box.addEventListener("pointerdown",e=>{const c=card(e);if(!c)return;down={c,x:e.clientX,y:e.clientY,moved:false};c._r=null;if(!RM)aim(c,e)});
box.addEventListener("pointermove",e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>10)down.moved=true;if(RM)return;const c=e.pointerType==="mouse"?card(e):down&&down.c;if(c)aim(c,e)});
box.addEventListener("pointerup",e=>{if(down&&e.pointerType!=="mouse")rest(down.c)});
box.addEventListener("pointercancel",()=>{if(down)rest(down.c);down=null});
box.addEventListener("pointerout",e=>{const c=card(e);if(c&&e.pointerType==="mouse"&&!c.contains(e.relatedTarget))rest(c)});
const flip=(c,x)=>{const n=st(c),dir=x<.5?-1:1;n.flip=n.flip?0:180*dir;c.setAttribute("aria-pressed",!!n.flip);if(RM){n.y=n.flip;n.x=0;paint(n)}else go(c)};
box.addEventListener("click",e=>{const c=card(e),d=down;down=null;if(!c||(d&&d.moved&&e.detail))return;const r=c.getBoundingClientRect();flip(c,e.clientX?(e.clientX-r.left)/r.width:1)});
box.addEventListener("keydown",e=>{const c=card(e);if(c&&(e.key==="Enter"||e.key===" ")){e.preventDefault();flip(c,1)}});
/* أول ما تبان، أول ورقة بتتمايل شوي ليعرف الزائر إنها بتتحرك */
if(!RM&&"IntersectionObserver" in window)new IntersectionObserver((es,o)=>{if(!es.some(x=>x.isIntersecting))return;const c=box.querySelector(".n3");if(!c)return;o.disconnect();setTimeout(()=>{const n=st(c);if(down||n.flip)return;n.ty=22;n.tx=7;go(c);setTimeout(()=>{if(!down){n.ty=n.tx=0;go(c)}},500)},900)},{threshold:.4}).observe(box)}
$("vU").onclick=()=>{ntc="USD";$("vU").setAttribute("aria-pressed",true);$("vE").setAttribute("aria-pressed",false);notesR()};
$("vE").onclick=()=>{ntc="EUR";$("vE").setAttribute("aria-pressed",true);$("vU").setAttribute("aria-pressed",false);notesR()};
$("amt2").addEventListener("input",payR);
for(const [id,o] of [["pN",false],["pO",true]])$(id).onclick=()=>{if(pOld===o)return;const v=+$("amt2").value||0;pOld=o;$("amt2").value=o?Math.round(v*100):Math.round(v/100);$("pN").setAttribute("aria-pressed",!o);$("pO").setAttribute("aria-pressed",o);payR()};

function goldC(){const g=Math.max(+$("gg").value||0,0),r=S.gold[$("gk").value];if(!r){$("gOut").innerHTML="";return}const u=S.cur.USD[1];
 const box=(t,p)=>`<div class="gb"><span>${t}</span><b>${f(k(p*g),0)} <small>${unit()}</small></b><em><bdi dir="ltr">≈ $${f(p*g/u,0)}</bdi></em></div>`;
 $("gOut").innerHTML=box(TX.if_you_buy,+r[1])+box(TX.if_you_sell,+r[0]);}
$("gg").addEventListener("input",goldC);$("gk").addEventListener("change",goldC);
function oldC(){if(!$("oa"))return;const o=Math.max(+$("oa").value||0,0),n=o/100;
 $("oOut").innerHTML=`${TX.p_that_is_p}${f(n,n<100?2:0)}${TX.b_span_new_syp}${f(n/S.cur.USD[1],2)}</i><i>≈ €${f(n/S.cur.EUR[1],2)}</i></div>`+onbR(n);}
function onbR(n){let a=Math.floor(n);if(a<10)return "";const out=[];for(const t of NT){const c=Math.floor(a/t[0]);if(c){out.push([t,c]);a-=c*t[0]}}
 return `<div class="onb"><p>${OBL.pay}</p><div class="onr">${out.map(([t,c])=>`<span class="onc"><i style="background:linear-gradient(135deg,${t[2]},${t[3]})">${t[0]}</i><em>× ${c}</em></span>`).join("")}</div>${a?`<small>${OBL.rest(a)}</small>`:""}</div>`}
const OBL={pay:TX.pay_it_with_the,rest:a=>TX.plus+a+TX.pounds_in_change};
$("oa")&&$("oa").addEventListener("input",oldC);
const TK="syp-theme";
function setTheme(t){const r=document.documentElement;if(t)r.setAttribute("data-theme",t);else r.removeAttribute("data-theme");
 const dark=t?t==="dark":(()=>{try{return matchMedia("(prefers-color-scheme: dark)").matches}catch(e){return false}})();
 $("thm").innerHTML=dark?'<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="tqS" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffd84a"/><stop offset=".75" stop-color="#ff9d1c"/><stop offset="1" stop-color="#d9620a"/></radialGradient><linearGradient id="tqR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ff9a1a"/></linearGradient><filter id="tqG" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#tqG)"><path transform="rotate(0 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(45 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(90 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(135 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(180 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(225 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(270 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><path transform="rotate(315 24 24)" d="M24 2.5l3 7.2h-6z" fill="url(#tqR)"/><circle cx="24" cy="24" r="11" fill="url(#tqS)"/><ellipse cx="20" cy="18.5" rx="4.2" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-30 20 18.5)"/></g></svg>':'<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="tqM" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="#f3df9a"/><stop offset="1" stop-color="#b8973f"/></radialGradient><radialGradient id="tqC" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="rgba(0,0,0,.18)"/><stop offset="1" stop-color="rgba(0,0,0,.02)"/></radialGradient><filter id="tqH" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".35"/></filter></defs><g filter="url(#tqH)" transform="translate(-4.5 -4) scale(1.22)"><path d="M33 31.5A13 13 0 0 1 19.5 9a14 14 0 1 0 17.6 18.4A13 13 0 0 1 33 31.5z" fill="url(#tqM)"/><circle cx="21" cy="29" r="2.2" fill="url(#tqC)"/><circle cx="27.5" cy="35" r="1.5" fill="url(#tqC)"/><circle cx="16.5" cy="22" r="1.3" fill="url(#tqC)"/></g></svg>';$("thm").setAttribute("aria-pressed",dark)}
try{setTheme(localStorage.getItem(TK)||(window.SUNT&&SUNT()))}catch(e){setTheme(null)}
$("thm").onclick=()=>{const dark=$("thm").getAttribute("aria-pressed")==="true",t=dark?"light":"dark";try{localStorage.setItem(TK,t)}catch(e){}const go=()=>setTheme(t);if(document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.startViewTransition(go);else{document.documentElement.classList.add("thx");go();setTimeout(()=>document.documentElement.classList.remove("thx"),450)}};

let shc="SAR";
function shareOne(c){shc=c;const r=S.cur[c],nm=NAMES[c][0];$("sT").textContent=TX.shareRate(nm);
 $("sP").textContent=TX.damascus_today_buy+fk(+r[0])+TX.sell+fk(+r[1])+" "+unit();
 const t=TX.rateOf(nm)+TX.in_damascus_today_market+f(+r[0])+TX.sell+f(+r[1])+TX.new_syp_2+(location.protocol==="https:"&&window.self===window.top?"\n"+location.href.split("#")[0]:"");
 $("sWa").href="https://wa.me/?text="+encodeURIComponent(t);$("sTg").href="https://t.me/share/url?url="+encodeURIComponent(location.href.split("#")[0])+"&text="+encodeURIComponent(t);
 $("smod").hidden=false;$("sX").focus()}
$("other").addEventListener("click",e=>{const b=e.target.closest(".shr");if(b)shareOne(b.dataset.c)});
$("sX").onclick=()=>{$("smod").hidden=true};$("smod").onclick=e=>{if(e.target.id==="smod")$("smod").hidden=true};
$("sIm").onclick=()=>{$("smod").hidden=true;makeImg(shc)};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("smod").hidden=true});
let imgStory=false,lastImg="USD",imgTheme="d";
for(const [id,v] of [["tDk","d"],["tLt","l"],["tGd","g"]]){const b=document.getElementById(id);if(b)b.onclick=()=>{imgTheme=v;for(const z of ["tDk","tLt","tGd"])$(z).setAttribute("aria-pressed",z===id);makeImg(lastImg)}}
const setImgStory=st=>{imgStory=st;["fP","sfP"].forEach(i=>{const e=$(i);if(e)e.setAttribute("aria-pressed",String(!st))});["fS","sfS"].forEach(i=>{const e=$(i);if(e)e.setAttribute("aria-pressed",String(st))})};
$("fP").onclick=()=>{setImgStory(false);makeImg(lastImg,false)};
$("fS").onclick=()=>{setImgStory(true);makeImg(lastImg,true)};
if($("sfP"))$("sfP").onclick=()=>{setImgStory(false);window.SHPV&&window.SHPV()};
if($("sfS"))$("sfS").onclick=()=>{setImgStory(true);window.SHPV&&window.SHPV()};

const QRN=29,QRD=TX.m0_0h7v1h_7zm8_0h1v1h;
const qrSvg=()=>`<svg class="qr" viewBox="-2 -2 ${QRN+4} ${QRN+4}" aria-hidden="true"><rect x="-2" y="-2" width="${QRN+4}" height="${QRN+4}" fill="#fff"/><path d="${QRD}"/></svg>`;
const CPX={"damascus": [67.6, 411.1], "aleppo": [140.8, 135.3], "idlib": [96.2, 163], "hasakah": [443, 104.6], "homs": [103.8, 286], "hama": [106.3, 245], "latakia": [24.6, 205], "tartous": [33.9, 269.6], "daraa": [51.6, 502.3], "raqqa": [296.5, 160.9], "deirezzor": [391.6, 223.5], "qamishli": [483.4, 48.2], "sweida": [91.1, 493.1]},CSIDE={damascus:"r",aleppo:"r",idlib:"b",hasakah:"b",homs:"r",hama:"r",latakia:"b",tartous:"b",daraa:"r",raqqa:"b",deirezzor:"b",qamishli:"l",sweida:"r"};
function mapR(){let g="";const NW=matchMedia("(max-width:699px)").matches; /* not innerWidth: that forces a full layout while the page loads */for(const c of S.cities){const p=CPX[c[0]];if(!p)continue;const Z=NW?1.3:1,nm=CITY[c[0]]||c[0],t=nm+"  "+fk(+c[2]),s=CSIDE[c[0]]||"r",w=(t.length*8.6+22)*Z;
 let lx=s==="r"?p[0]+12*Z:s==="l"?p[0]-12*Z-w:p[0]-w/2,ly=s==="b"?p[1]+14*Z:p[1]-17*Z;lx=Math.max(4,Math.min(600-w-4,lx));
 g+=`<g class="mc${c[0]==="damascus"?" dm":""}"><circle class="mpu" cx="${p[0]}" cy="${p[1]}" r="${7*Z}"/><circle cx="${p[0]}" cy="${p[1]}" r="${7*Z}"/><rect x="${lx}" y="${ly}" width="${w}" height="${34*Z}" rx="${10*Z}"/><text x="${lx+w/2}" y="${ly+23*Z}" text-anchor="middle" style="font-size:${15*Z}px">${esc(nm)} <tspan>${fk(+c[2])}</tspan></text></g>`}
 $("mapc").innerHTML=g}
function tlineR(){if(!LZ.tl){LZ.q.tl=tlineR;return}const all=[...YEAR,...(HIST.USD||[])].filter(p=>p.d>="2026-01-01").sort((x,y)=>x.d<y.d?-1:1);if(!all.length)return;
 const today=new Date().toISOString().slice(0,10),last=all[all.length-1];if(S.cur.USD&&S.cur.USD[1]>0&&today>last.d)all.push({d:today,s:S.cur.USD[1]});
 let lo=all[0],hi=all[0];for(const p of all){if(p.s<lo.s)lo=p;if(p.s>hi.s)hi=p}
 const nw=all[all.length-1],dd=d=>+d.slice(8,10)+" "+MO[+d.slice(5,7)-1]+" "+d.slice(0,4);
 const ev=[["2026-01-01",TX.the_new_pound_begins,TX.the_new_notes_were],[lo.d,TX.lowest_dollar_rate_of,"","dn",lo.s],["2026-07-31",TX.last_day_for_old,TX.they_stopped_being_legal],[hi.d,TX.highest_dollar_rate_of,"","up",hi.s]].sort((x,y)=>x[0]<y[0]?-1:1);
 ev.push([nw.d,TX.today_s_rate,"","now",nw.s]);
 const sv=$("tline"),rtl=document.documentElement.dir==="rtl",W=Math.max(340,Math.min(900,sv.parentNode.clientWidth||900)),H=W<600?240:300,ax=old?58:44,pe=18,pt=26,pb=30;
 const t0=Date.parse("2025-12-24"),t1=Math.max(Date.parse(nw.d),t0+864e5)+12*864e5,st=hi.s-lo.s>60?20:10,vlo=Math.floor((lo.s-2)/st)*st,vhi=Math.ceil((hi.s+2)/st)*st;
 const fr=d=>(Date.parse(d)-t0)/(t1-t0),X=d=>rtl?W-ax-fr(d)*(W-ax-pe):ax+fr(d)*(W-ax-pe),Y=v=>pt+(1-(v-vlo)/(vhi-vlo))*(H-pt-pb);
 const yAt=d=>{if(d<=all[0].d)return all[0].s;for(let n=1;n<all.length;n++){const p=all[n-1],q=all[n];if(d<=q.d){const A=Date.parse(p.d),Bq=Date.parse(q.d);return p.s+(q.s-p.s)*(Date.parse(d)-A)/Math.max(1,Bq-A)}}return nw.s};
 const lx=rtl?W-ax+14:ax-14,an=rtl?"start":"end";let g="";
 for(let v=vlo;v<=vhi;v+=st)g+=`<line class="gl" x1="${rtl?pe:ax}" x2="${rtl?W-ax:W-pe}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${lx}" y="${Y(v)+4}" text-anchor="${an}">${f(k(v),0)}</text>`;
 const pts=all.map(p=>X(p.d).toFixed(1)+","+Y(p.s).toFixed(1)).join(" ");
 g+=`<polygon class="ar" points="${X(all[0].d)},${H-pb} ${pts} ${X(nw.d)},${H-pb}"/><polyline class="ln" points="${pts}"/>`;
 ev.forEach((e,n)=>{const x=X(e[0]),y=Y(e[4]??yAt(e[0]));const cy=e[3]==="up"?y-20:e[3]==="dn"?y+20:y;g+=`<g class="mk ${e[3]||""}"><line x1="${x}" x2="${x}" y1="${Math.min(y,cy)}" y2="${H-pb}"/><circle class="dt" cx="${x}" cy="${y}" r="4"/><circle cx="${x}" cy="${cy}" r="12"/><text x="${x}" y="${cy+5}" text-anchor="middle">${n+1}</text></g>`});
 [0,3,6,9].forEach(m=>{const d="2026-"+String(m+1).padStart(2,"0")+"-01";if(fr(d)<.97)g+=`<text x="${X(d)}" y="${H-8}" text-anchor="middle">${MO[m]}</text>`});
 sv.setAttribute("viewBox",`0 0 ${W} ${H}`);sv.innerHTML=g;
 $("tlist").innerHTML=ev.map((e,n)=>`<li class="${e[3]||""}"><i>${n+1}</i><div><time>${e[3]==="now"?TX.now:dd(e[0])}</time><b>${e[1]}</b>${e[4]!=null?`<span class="big">${fk(e[4])}</span><small>${unit()}${TX.per_dollar_market_small}`:`<span>${e[2]}</span>`}</div></li>`).join("");
 $("tdots").innerHTML="<i></i>".repeat(ev.length);tdot()}
/* Phones: the story is a sideways strip of cards, the dots follow the one in view. */
function tdot(){const l=$("tlist"),li=l.children;if(li.length<2)return;const step=Math.abs(li[1].offsetLeft-li[0].offsetLeft),n=step?Math.min(li.length-1,Math.round(Math.abs(l.scrollLeft)/step)):0;[...$("tdots").children].forEach((d,i)=>d.classList.toggle("on",i===n))}
$("tlist").addEventListener("scroll",tdot,{passive:true});$("tdots").addEventListener("click",e=>{const i=[...$("tdots").children].indexOf(e.target),li=$("tlist").children[i];if(li)li.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"})});
const pfl=c=>c==="G21"?'<i class="fg ing pfg" aria-hidden="true">21</i>':`<i class="fg pfg fg-${c}" aria-hidden="true"></i>`;
function posterR(){const v=(c,n)=>f(+n,c==="G21"?0:dg(+n));
 const pair=(c,r)=>`<div class="pq"><span>${TX.poster_sell}</span><b>${v(c,r[1])}</b></div><div class="pq"><span>${TX.poster_buy}</span><b>${v(c,r[0])}</b></div>`;
 const rows=[["EUR","€",TX.euro_4,S.cur.EUR],["TRY","₺",TX.turkish_lira_3,S.cur.TRY],["SAR","SR",TX.saudi_riyal_2,S.cur.SAR],["G21","21",TX.gold_21k_per_gram,S.gold.G21]].filter(r=>r[3]);
 $("poster").innerHTML=`<div class="ph"><span class="pbr"><img src="/assets/og-mark.png" alt="">${TX.liratna}</span><span class="pd">${updLabel()}</span></div>
 <h1>${TX.poster_title}</h1><p class="psub">${TX.poster_sub}</p>
 <div class="phero"><div class="pht"><span>${TX.us_dollar_3.replace(/[$€₺]/g,"").trim()}</span><img src="/assets/og-flag.png" alt=""></div><div class="phv">${S.cur.USD?pair("USD",S.cur.USD):""}</div></div>
 <div class="pgrid">${rows.map(r=>`<div class="pt2"><div class="pn"><i>${r[1]}</i>${r[2].replace(/[$€₺]/g,"").trim()}</div><div class="pv">${pair(r[0],r[3])}</div></div>`).join("")}</div>
 <div class="pf">${qrSvg()}<div><b>${TX.poster_scan}</b><span dir="ltr">${TX.poster_url}</span><em>${TX.poster_note}</em></div></div>`}
$("pst").onclick=()=>{posterR();$("pmod").hidden=false;document.body.classList.add("pr");$("pPr").focus()};
$("pX").onclick=()=>{$("pmod").hidden=true;document.body.classList.remove("pr")};$("pPr").onclick=()=>window.print();
function scrR(){if($("scrm").hidden)return;const rows=[[TX.dollar_2,S.cur.USD,2,"USD"],[TX.euro_4,S.cur.EUR,2,"EUR"],[TX.lira_2,S.cur.TRY,3,"TRY"],[TX.gold_21k,S.gold.G21,0,"G21"]];
 $("scG").innerHTML=rows.map(r=>`<div class="sci"><span>${pfl(r[3])}${r[0].replace(/[$€₺]/g,"").trim()}${TX.span_div_i_buy}${f(+r[1][0],r[2])}${TX.b_div_div_i}${f(+r[1][1],r[2])}</b></div></div>`).join("");
 $("scU").textContent=(live?TX.live:"")+updLabel()}
const tick=()=>{$("scClock").textContent=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",minute:"2-digit"})};
/* Keep the phone or tablet awake while the shop screen is open. The browser drops the lock when the page is hidden, so ask again on return (or on a tap). */
let wl=null;
const awake=async()=>{if($("scrm").hidden||document.hidden||!navigator.wakeLock)return;try{const l=await navigator.wakeLock.request("screen");if($("scrm").hidden||wl&&!wl.released)l.release();else wl=l}catch(e){}};
document.addEventListener("visibilitychange",awake);$("scrm").addEventListener("click",awake);
$("scr").onclick=()=>{$("scrm").hidden=false;scrR();tick();try{$("scrm").requestFullscreen&&$("scrm").requestFullscreen().catch(()=>{})}catch(e){}$("scX").focus();awake()};
$("scX").onclick=()=>{$("scrm").hidden=true;wl&&wl.release().catch(()=>{});wl=null;try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}};
setInterval(()=>{if(!$("scrm").hidden)tick()},20000);
(()=>{const q=new URLSearchParams(location.search),ok=c=>c==="SYP"||CODES.includes(c);if(q.get("a")){$("amt").value=+q.get("a")||0;if(ok(q.get("f")))$("from").value=q.get("f");if(ok(q.get("t")))$("to").value=q.get("t");if(q.get("r")==="o"){mk=false;$("tMk").setAttribute("aria-pressed",false);$("tOf").setAttribute("aria-pressed",true)}}})();
/* The Central Bank publishes no bulletin on Friday and Saturday (Syrian weekend): say so, so the official rate doesn't look stuck. */
function offWk(){const w=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Damascus",weekday:"short"}).format(new Date());return w==="Fri"||w==="Sat"?`<small class="obd">${TX.off_last_thu}</small>`:""}
/* USDT = USD market x world USDT/USD (S.ut from latest.json, 0.9985 until then). */
function utR(){return +S.ut>0.9&&+S.ut<1.1?+S.ut:0.9985}
window.UTR=()=>{const U=S.cur.USD;return U?[U[0]*utR(),U[1]*utR(),+U[2]||0]:null};
function render(){
  const U=S.cur.USD,E=S.cur.EUR,O=S.off.USD,OE=offEur();
  hero();
  {const t=new Date(S.upd),ok=!S.updText&&!isNaN(t);if(!ok)$("hUpd").textContent=(live?TX.live_rates:manual?"":TX.last_update)+updLabel();else{const L=updLabel(),i=L.lastIndexOf(TX.x),hm=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",minute:"2-digit",hour12:false}).format(t);
   $("hUpd").parentNode.classList.toggle("on",live);$("hUpd").innerHTML=`<b>${live?(RTL?"مباشر":"Live"):(RTL?"آخر تحديث":"Updated")} ·&nbsp;<bdi>${hm}</bdi></b><small>${esc((i>0?L.slice(0,i):L).replace(/,?\s*20\d\d$/,""))}<br>${RTL?"بتوقيت دمشق":"Damascus time"}</small>`}}$("live").hidden=!live;
  $("subU").textContent=old?TX.in_old_syrian_pounds:TX.in_new_syrian_pounds;
  const cards=[[TX.us_dollar_4,"USD",U,O],[TX.euro_2,"EUR",E,OE]];
  /* Market vs central bank: two bars on one scale plus the gap between the two sell prices. */
  $("cards").innerHTML=cards.map(c=>{const m=c[2][1],o=c[3][1],top=Math.max(m,o),bar=v=>`<i aria-hidden="true"><u style="width:${(v/top*100).toFixed(1)}%"></u></i>`,pc=((m/o-1)*100).toFixed(1),diff=fk(Math.round(Math.abs(m-o)*100)/100),more=+pc>0;
   const gap=!+pc?(RTL?"السوق متل المركزي":"Market matches the central bank"):RTL?`السوق ${more?"أعلى":"أقل"} من المركزي بـ <em><bdi>${Math.abs(pc)}%</bdi></em> (<bdi>${diff}</bdi> ليرة)`:`Market is <em>${Math.abs(pc)}%</em> ${more?"above":"below"} the central bank (${diff})`;
   return `<div class="c c2"><h3><span><i class="fg fg-${c[1]}"></i>${c[0]}${TX.span_span_class_tag}${fk(c[2][0])}${TX.b_div_div_sell}${fk(m)}</b></div></div><div class="ofr gp"><div class="gr"><span>${RTL?"السوق":"Market"}</span>${bar(m)}<b>${fk(m)}</b></div><div class="gr of"><span>${RTL?"المركزي":"Central bank"}</span>${bar(o)}<b>${fk(o)}</b></div><p>${gap}</p><small>${RTL?"أسعار المبيع · المركزي بيشتري بـ":"Sell prices · central bank buys at"} <b>${fk(c[3][0])}</b></small>${offWk()}</div></div>`}).join("");
  {const r=utR(),U=S.cur.USD,tu=$("otherU");if(tu&&U){const ch=+U[2]||0,cl=ch>0?"up":ch<0?"dn":"eq";tu.innerHTML=`<tr><td><div class="cn"><i class="fg fg-USDT" aria-hidden="true"></i>${RTL?"تيثر":"Tether"} <span class="cd">USDT</span><span class="tag ut-t">${RTL?"رقمي":"Digital"}</span></div></td><td><b>${fk(U[0]*r)}</b></td><td><b>${fk(U[1]*r)}</b></td><td dir="ltr"><span class="pl ${cl}">${ch>0?"▲ ":ch<0?"▼ ":""}${f(Math.abs(ch),2)}%</span></td><td><button class="shr" data-c="USDT" hidden tabindex="-1" aria-hidden="true"></button></td></tr>`}}
  $("other").innerHTML=ORDER.filter(c=>S.cur[c]).map((c,ix)=>{const r=S.cur[c],ch=+r[2]||0,cl=ch>0?"up":ch<0?"dn":"eq";return `<tr${ix>5?' class="more"':''}><td><div class="cn"><i class="fg fg-${c}"></i>${NAMES[c][0]} <span class="cd">${c}</span></div></td><td><b>${fk(+r[0])}</b></td><td><b>${fk(+r[1])}</b></td><td dir="ltr"><span class="pl ${cl}">${ch>0?"▲ ":ch<0?"▼ ":""}${f(Math.abs(ch),2)}%</span></td><td><button class="shr" data-c="${c}${TX.aria_label_share}${NAMES[c][0]}${TX.rate_button_td_tr}`}).join("");
  $("gSub").textContent=TX.damascus_in+unit()+TX.world_ounce_price+f(S.oz,0)+".";
  $("gold").innerHTML=["G21","G18","G24","GLR"].filter(c=>S.gold[c]).map(c=>{const g=S.gold[c];return `<div class="c"><h3>${GN[c].replace(" (","<small>").replace(")","</small>")}${TX.h3_div_class_bs}${f(k(+g[0]),0)}${TX.b_div_div_sell}${f(k(+g[1]),0)}</b></div></div></div>`}).join("");
  {const ps=S.cities.map(c=>+c[2]).filter(v=>v>0);if(ps.length>1){const lo=Math.min(...ps),hi=Math.max(...ps),pc=(hi-lo)/lo*100;$("mapS").textContent=pc<1?TX.rates_are_almost_the:TX.gap_between_the_highest+f(pc,1)+"%."}}
  $("cities").innerHTML=S.cities.map(c=>{const nm=CITY[c[0]]||c[0];return `<div class="city"><div><h3>${esc(nm)}${TX.h3_p_buy}${fk(+c[1])}${TX.sell_b}${fk(+c[2])}</b></p></div></div>`}).join("");
  shareLinks();conv();draw();remit();notesR();payR();goldC();oldC();mapR();tlineR();scrR();if(!$("pmod").hidden)posterR();
}
function tspk(c){const D=(window.SPK7&&SPK7[c]||[]).slice();if(D.length<3)return "";const v=val(c);if(v&&+v[1]>0)D[D.length-1]=+v[1];const lo=Math.min(...D),hi=Math.max(...D),rg=(hi-lo)||1,W=100,H=22,n=D.length-1,d=D[n]-D[0],col=d>0?"#ff8a96":d<0?"#6fd3a0":"#d6c89c";
  const pts=D.map((x,i)=>((RTL?W-i*W/n:i*W/n)).toFixed(1)+","+(H-(x-lo)/rg*H).toFixed(1)),gid="tg"+c;
  return `<svg class="tsp" viewBox="-2 -2 ${W+4} ${H+4}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><polygon points="${pts.join(" ")} ${RTL?0:W},${H} ${RTL?W:0},${H}" fill="url(#${gid})"/><polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`}
let HA=null;
function hero(){
  const r=val(hc);
  $("hKick").textContent=TX.rateOf(HC[hc][0])+TX.in_damascus_market_sell;
  {const e=$("hUsd"),v=fk(r[1]);if(!(e.classList.contains("odo")&&e._to===v)){clearTimeout(e._ot);e.classList.remove("odo","go");e.textContent=v}}$("hUnit").textContent=unit();$("hBuy").textContent=TX.buy+(hc==="G21"?f(k(r[0]),0):fk(r[0]));
  const ch=+r[2]||0,bD=$("bD");bD.className="bdg "+(ch>0?"up":ch<0?"dn":"eq");bD.textContent=ch===0?TX.steady_today:(ch>0?"▲ ":"▼ ")+f(Math.abs(ch),2)+TX.today;
  const h=HIST[hc],bM=$("bM"),sv=$("spk");
  {const ag=[],dd=d=>+d.slice(8,10)+" "+MO[+d.slice(5,7)-1],fv=v=>hc==="G21"?f(k(v),0):fk(v),now=r[1];
   const tgt=new Date(Date.now()-30*864e5).toISOString().slice(0,10);
   let m=null,bd=4.5*864e5;for(const p of (hc==="USD"?[...YEAR,...(h||[])]:(h||[]))){const df=Math.abs(Date.parse(p.d)-Date.parse(tgt));if(df<bd){bd=df;m=p}}
   if(m)ag.push([TX.same_day_last_month,dd(m.d),m.s]);
   HA=m?[fv(m.s),(now/m.s-1)*100]:null;
   $("hAgo").innerHTML=ag.map(x=>{const pc=(now/x[2]-1)*100,cl=pc>0.05?"up":pc<-0.05?"dn":"eq",lo=Math.min(now,x[2])*.985,hi=Math.max(now,x[2]),w=v=>(28+72*(v-lo)/((hi-lo)||1)).toFixed(1);
    return `<div class="agx ${cl}"><div class="agh"><span>${x[0]}<small>${x[1]}</small></span><em>${pc>0?"▲":pc<0?"▼":"●"} ${f(Math.abs(pc),1)}%</em></div><div class="agr"><span>${RTL?"وقتها":"Then"}</span><i><u style="width:${w(x[2])}%"></u></i><b>${fv(x[2])}</b></div><div class="agr nw"><span>${RTL?"اليوم":"Today"}</span><i><u style="width:${w(now)}%"></u></i><b>${fv(now)}</b></div></div>`}).join("")}
  if(h&&h.length>5){const m=(h[h.length-1].s/h[0].s-1)*100;bM.className="bdg "+(m>0?"up":m<0?"dn":"eq");bM.textContent=(m>0?"▲ ":m<0?"▼ ":"● ")+f(Math.abs(m),1)+TX.this_month;
    const D=h.slice(-7).map(x=>x.s),lo=Math.min(...D),hi=Math.max(...D),rg=(hi-lo)||1,H=60,n=D.length-1,bb={width:0,height:0}/* .hero .spr is hidden since v56: skip the layout read */,W=bb.width>0&&bb.height>0?Math.max(160,Math.round(bb.width/bb.height*72)-12):260;
    const P=D.map((v,i)=>[RTL?W-i*(W/n):i*(W/n),H-(v-lo)/rg*H]);
    const sc=m>0.05?"#ff8a96":m<-0.05?"#6fd3a0":"#d6c89c",pts=P.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");$("spr").dataset.dir=m>0.05?"up":m<-0.05?"dn":"eq";
    sv.setAttribute("viewBox","-6 -6 "+(W+12)+" "+(H+12));sv.innerHTML=`<defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc}" stop-opacity=".35"/><stop offset="1" stop-color="${sc}" stop-opacity="0"/></linearGradient></defs><polygon points="${P[0][0].toFixed(1)},${H+6} ${pts} ${P[n][0].toFixed(1)},${H+6}" fill="url(#spg)"/><polyline points="${pts}" fill="none" stroke="${sc}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${P[n][0].toFixed(1)}" cy="${P[n][1].toFixed(1)}" r="5" fill="${sc}"/>`;sv.hidden=false}
  else{bM.textContent="";sv.hidden=true}
  if(HA){const p=HA[1];bM.className="bdg bm2 "+(p>0.05?"up":p<-0.05?"dn":"eq");bM.innerHTML=`${p>0?"▲":p<0?"▼":"●"} ${f(Math.abs(p),1)}% ${RTL?"عن الشهر الماضي":"vs last month"}<small>${RTL?"كان":"was"} <bdi>${HA[0]}</bdi></small>`}
  $("tiles").innerHTML=Object.keys(HC).filter(c=>val(c)).map(c=>`<button class="tl" data-c="${c}" aria-pressed="${c===hc}"><span><i class="${c==="G21"?"fg ing":"fg fg-"+c}" aria-hidden="true"></i>${HC[c][1]}${TX.span_span_class_tb}${c==="G21"?f(k(val(c)[0]),0):fk(val(c)[0])}${TX.b_i_i_sell}${c==="G21"?f(k(val(c)[1]),0):fk(val(c)[1])}</b></i></span>${tspk(c)}</button>`).join("");
}
$("tiles").addEventListener("click",e=>{const b=e.target.closest(".tl");if(!b)return;hc=b.dataset.c;hero()});
function rateOf(c,sell){if(c==="SYP")return 1;if(!mk&&S.off[c])return c==="EUR"?offEur()[sell?1:0]:S.off[c][sell?1:0];return S.cur[c][sell?1:0]}
function conv(){
  const a=parseFloat($("amt").value)||0,fr=$("from").value,to=$("to").value;
  let syp=fr==="SYP"?(old?a/100:a):a*rateOf(fr,false);
  let out=to==="SYP"?syp:syp/rateOf(to,true);
  if(to==="SYP"&&old)out*=100;
  const nm=c=>c==="SYP"?unit():NAMES[c][0];
  $("res").textContent=f(out,to==="SYP"?(old?0:2):(out<1?4:2))+" "+nm(to);
  const offOnly=!mk&&[fr,to].some(c=>c!=="SYP"&&!S.off[c]);
  $("resNote").textContent=(mk?TX.at_market_rate:TX.at_official_rate)+(fr===to?"":fr==="SYP"?TX.sell_price:TX.buy_price)+(offOnly?TX.no_official_rate_for:"");
}
const DAY={};
function series(){if(rg==="Y")return YEAR;if(rg==="D"&&DAY[cc])return DAY[cc];return HIST[cc]}
function draw(){if(!LZ.ch){LZ.q.ch=draw;return}
  const sv=$("ch"),W=sv.clientWidth||700,Ht=300,P={t:28,b:30,l:14,r:56};
  const D=series(),v=D.map(x=>k(x.s)),T=D.map(x=>Date.parse(x.d));
  let lo=Math.min(...v),hi=Math.max(...v);const pad=(hi-lo)*.15||1;lo-=pad;hi+=pad;
  const t0=T[0],t1=T[T.length-1];
  const X=i=>RTL?W-P.r-((T[i]-t0)/(t1-t0||1))*(W-P.l-P.r):P.l+((T[i]-t0)/(t1-t0||1))*(W-P.l-P.r),Y=y=>P.t+(1-(y-lo)/(hi-lo))*(Ht-P.t-P.b);
  sv.setAttribute("viewBox","0 0 "+W+" "+Ht);let g=`<defs><linearGradient id="cgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a779" stop-opacity=".45"/><stop offset="1" stop-color="#b9a779" stop-opacity="0"/></linearGradient><linearGradient id="cln2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9a779"/><stop offset="1" stop-color="#428177"/></linearGradient></defs>`;
  const raw=(hi-lo)/4,mag=Math.pow(10,Math.floor(Math.log10(raw))),stp=[1,2,2.5,5,10].map(m=>m*mag).find(x=>x>=raw),endY=Y(v[v.length-1]);for(let y=Math.ceil(lo/stp)*stp;y<=hi;y+=stp){g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--line)"/>`;if(Math.abs(Y(y)-endY)>=16)g+=`<text x="${W-P.r+6}" y="${Y(y)+4}" text-anchor="start" direction="ltr">${f(y,old?0:2)}</text>`}
  const pts=D.map((_,i)=>X(i)+","+Y(v[i])).join(" ");
  const L=D.length-1,n=W<500?3:6;
  {const ix=[];for(let j=0;j<n;j++){const tt=t0+(t1-t0)*(n>1?j/(n-1):0);let bi=0,bd=1e18;for(let i=0;i<D.length;i++){const dd=Math.abs(T[i]-tt);if(dd<bd){bd=dd;bi=i}}if(!ix.includes(bi))ix.push(bi)}ix.sort((a,b)=>X(a)-X(b));let lx=-1e9,lab="";for(const i of ix){const tx=rg==="Y"?MO[+D[i].d.slice(5,7)-1]:rg==="D"?D[i].d.slice(11,16):dl(D[i].d);if(Math.abs(X(i)-lx)<62||tx===lab)continue;lx=X(i);lab=tx;g+=`<text x="${Math.min(W-P.r-4,Math.max(32,X(i)))}" y="${Ht-8}" text-anchor="middle">${tx}</text>`}}
  const hasB=rg!=="Y"&&D.length>1&&D.every(x=>x.b>0),vb=hasB?D.map(x=>k(x.b)):null;
  g+=`<polygon points="${X(0)},${Ht-P.b} ${pts} ${X(L)},${Ht-P.b}" fill="url(#cgr)"/><polyline class="cln" points="${pts}" fill="none" stroke="url(#cln2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(hasB){const pb=D.map((_,i)=>X(i)+","+Y(vb[i])).join(" ");const band=pts+" "+D.map((_,i)=>X(L-i)+","+Y(vb[L-i])).join(" ");g=g.replace('<polyline class="cln"',`<polygon class="spb2" points="${band}"/><polyline class="bln" points="${pb}" fill="none"/><polyline class="cln"`);g+=`<g class="clg" transform="translate(${P.l+4},12)"><rect width="14" height="4" y="-6" rx="2" fill="#b9a779"/><text x="20" y="0" direction="ltr" text-anchor="start">${V41L[13]}</text><rect x="84" width="14" height="4" y="-6" rx="2" fill="var(--g3)"/><text x="104" y="0" direction="ltr" text-anchor="start">${V41L[14]}</text></g>`}
  if(rg==="Y")g+=D.map((_,i)=>`<circle cx="${X(i)}" cy="${Y(v[i])}" r="3.5" fill="var(--g3)"/>`).join("");
  g+=`<circle class="cpu" cx="${X(L)}" cy="${Y(v[L])}" r="5" fill="#b9a779"/><circle cx="${X(L)}" cy="${Y(v[L])}" r="5" fill="#988561" stroke="var(--bg)" stroke-width="2"/><g transform="translate(0,${Y(v[L])})"><rect x="${W-P.r+2}" y="-11" width="${P.r-4}" height="22" rx="5" fill="#054239" stroke="#b9a779"/><text x="${W-P.r/2}" y="4" text-anchor="middle" direction="ltr" style="fill:#f3ead0;font-weight:700">${f(v[L],old?0:2)}</text></g><g id="hv" visibility="hidden"><line id="hl" y1="${P.t}" y2="${Ht-P.b}" stroke="var(--gold)" stroke-dasharray="3 3"/><line id="hh" x1="${P.l}" x2="${W-P.r}" stroke="var(--gold)" stroke-dasharray="3 3" opacity=".7"/><g id="hy"><rect x="${W-P.r+2}" y="-11" width="${P.r-4}" height="22" rx="11" fill="var(--g)"/><text id="hyt" x="${W-P.r+P.r/2}" y="4" text-anchor="middle" direction="ltr" fill="#e2d4a6" style="font-weight:700"></text></g><circle id="hc" r="5" fill="var(--g3)" stroke="var(--bg)" stroke-width="2"/></g>`;
  sv.innerHTML=g;
  const name=cc==="USD"?TX.the_dollar:TX.the_euro,ch=(v[L]/v[0]-1)*100,mxv=Math.max(...v),mi=v.indexOf(mxv),mnv=Math.min(...v),ni=v.indexOf(mnv);
  $("chT").textContent=name+(ch>=0?TX.rose:TX.fell)+f(Math.abs(ch),1)+"% "+(rg==="Y"?TX.since_january_2026:rg==="D"?TX.today_2:TX.over_the_last_month);
  $("chS").textContent=TX.from+f(v[0],old?0:2)+TX.to+f(v[L],old?0:2)+" "+unit()+TX.high+f(mxv,old?0:2)+" ("+dl(D[mi].d)+")"+(rg==="Y"?TX.low+f(mnv,old?0:2)+" ("+dl(D[ni].d)+").":".");
  $("chN").textContent=rg==="D"?TX.market_sell_price_in:rg==="Y"?TX.market_sell_price_of:TX.parallel_market_sell_price;
  const mv=e=>{const r=sv.getBoundingClientRect(),x=e.clientX-r.left;let bi=0,bd=1e9;for(let i=0;i<=L;i++){const d=Math.abs(X(i)-x);if(d<bd){bd=d;bi=i}}const i=bi;$("hv").setAttribute("visibility","visible");$("hl").setAttribute("x1",X(i));$("hl").setAttribute("x2",X(i));$("hc").setAttribute("cx",X(i));$("hc").setAttribute("cy",Y(v[i]));$("hh").setAttribute("y1",Y(v[i]));$("hh").setAttribute("y2",Y(v[i]));$("hy").setAttribute("transform","translate(0,"+Y(v[i])+")");$("hyt").textContent=f(v[i],old?0:(v[i]<10?3:1));const t=$("tip");t.hidden=false;t.textContent="";const b=document.createElement("b");b.textContent=f(v[i],old?0:2);t.append(b," · "+dl(D[i].d)+(rg==="Y"?" "+D[i].d.slice(0,4):""));if(hasB){const sm=document.createElement("small");sm.textContent=V41L[14]+" "+f(vb[i],old?0:2);t.append(sm)}if(sv._li!==i){sv._li=i;try{if(e.pointerType==="touch"&&navigator.vibrate)navigator.vibrate(4)}catch(_){}}t.style.left=Math.max(70,Math.min(W-70,X(i)))+"px"};
  sv.onpointermove=mv;sv.onpointerdown=mv;sv.onpointerleave=()=>{$("hv").setAttribute("visibility","hidden");$("tip").hidden=true};
}
function shareText(){const U=S.cur.USD,E=S.cur.EUR;return TX.dayText(U,E,S,f)+(location.protocol==="https:"&&window.self===window.top?"\n"+location.href.split("#")[0]:"")}
function shareLinks(){const t=encodeURIComponent(shareText());$("wa").href="https://wa.me/?text="+t;$("tgm").href="https://t.me/share/url?url="+encodeURIComponent(window.self===window.top?location.href.split("#")[0]:"https://www.lira963.com/")+"&text="+t}
const cardPic={},loadPic=src=>cardPic[src]||(cardPic[src]=new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>{delete cardPic[src];res(null)};im.src=src}));
/* everything drawCard needs; used by the rate picture and the status video */
async function cardData(hc0,story){const nmOf=c=>HC[c]?HC[c][0]:NAMES[c][0],vOf=c=>c==="G21"?S.gold.G21:S.cur[c];
  const num=v=>f(+v,+v<10?3:+v>=1000?0:2),nm={USD:TX.us_dollar_2,EUR:TX.euro_2,TRY:TX.turkish_lira_2,G21:TX.gold_21k_g},ic={USD:"$",EUR:"€",TRY:"₺",G21:"21"};
  const [mark,flag]=await Promise.all([loadPic("/assets/og-mark.png"),loadPic("/assets/og-flag.png")]);
  try{await Promise.all([document.fonts.load('400 30px "HayyakumAllah"',"ليرة"),document.fonts.load('700 30px "HayyakumAllah"',"ليرة")]);await document.fonts.ready}catch(e){}
  const L=updLabel(),cut=L.indexOf(TX.x),V=vOf(hc0);
  return{rtl:TX.false,theme:imgTheme,story,mark,flag,brand:TX.liratna,more:TX.all_currencies_and_gold,
    date:cut>0?L.slice(0,cut):L,time:cut>0?L.slice(cut).replace(/^[\s,،·]+/,""):"",
    title:TX.rateOf(nmOf(hc0))+TX.in_damascus,unit:TX.sell_in_new_syp.split(" · ")[0],buyLabel:TX.buy_2,sellLabel:TX.sell_2,
    hero:{buy:num(V[0]),sell:num(V[1])},
    tiles:["USD","EUR","TRY","G21"].filter(k=>k!==hc0).slice(0,3).map(k=>{const v=vOf(k);return{icon:ic[k],name:nm[k],buy:num(v[0]),sell:num(v[1])}}),
    worldTitle:TX.world_markets,world:S.fx?[{name:TX.eur_usd,value:"$"+f(1/S.fx.EUR,3)},{name:TX.usd_try,value:"₺"+f(S.fx.TRY,2)},{name:TX.gold_ounce,value:"$"+f(S.oz,0)}]:[]};
}
async function makeImg(c0,story){if(typeof story!=="boolean")story=imgStory;const hc0=typeof c0==="string"?c0:hc;lastImg=hc0;
  const c=document.createElement("canvas");c.width=CARD_W;c.height=cardHeight(story);const x=c.getContext("2d");
  drawCard(x,await cardData(hc0,story));
  const u=c.toDataURL("image/png");$("mImg").src=u;const top=window.self===window.top;$("mDl").hidden=!top;$("mDl").href=u;$("mDl").setAttribute("download","lira-"+S.upd.slice(0,10)+".png");$("mod").hidden=false;$("mX").focus();
}
window.CARDX=story=>cardData(hc,story);
/* معاينة صورة السعر بلوحة المشاركة */
let pvKey="";
window.SHPV=async()=>{const img=$("shpvI"),box=$("shpv");if(!img||!box)return;box.classList.toggle("story",imgStory);
  const key=[hc,imgTheme,imgStory,S.upd,JSON.stringify(S.cur[hc]||S.gold.G21)].join();if(key===pvKey)return;pvKey=key;img.hidden=true;
  try{const c=document.createElement("canvas");c.width=CARD_W;c.height=cardHeight(imgStory);drawCard(c.getContext("2d"),await cardData(hc,imgStory));
    const m=document.createElement("canvas");m.width=420;m.height=Math.round(420*c.height/c.width);m.getContext("2d").drawImage(c,0,0,m.width,m.height);
    if(key===pvKey){img.src=m.toDataURL("image/png");img.hidden=false}}catch(e){pvKey=""}};
$("shpv").onclick=()=>$("img").click();
$("img").onclick=makeImg;$("mX").onclick=()=>{$("mod").hidden=true};document.querySelectorAll(".modal .mx").forEach(b=>b.onclick=()=>{b.closest(".modal").hidden=true});addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal").forEach(m=>m.hidden=true)});$("mod").onclick=e=>{if(e.target.id==="mod")$("mod").hidden=true};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("mod").hidden=true});
const FIELDS=[["usdB",TX.dollar_market_buy,()=>S.cur.USD[0]],["usdS",TX.dollar_market_sell,()=>S.cur.USD[1]],["eurB",TX.euro_market_buy,()=>S.cur.EUR[0]],["eurS",TX.euro_market_sell,()=>S.cur.EUR[1]],["offB",TX.dollar_official_buy,()=>S.off.USD[0]],["offS",TX.dollar_official_sell,()=>S.off.USD[1]]];
function fillEd(){$("ed").innerHTML=FIELDS.map(x=>`<div><label for="e_${x[0]}">${x[1]}</label><input id="e_${x[0]}" type="number" step="0.01" inputmode="decimal" value="${x[2]()}"></div>`).join("")}
fillEd();
$("save").onclick=()=>{const m={};for(const x of FIELDS){const v=parseFloat($("e_"+x[0]).value);m[x[0]]=v>0?v:x[2]()}
  const d=new Date();m.updText=d.toLocaleString(TX.en_gb,{weekday:TX.short,day:"numeric",month:TX.short,hour:TX.k2_digit,minute:"2-digit"})+TX.manual_update;
  applyManual(m);manual=true;live=false;try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}$("saved").textContent=TX.saved;render()};
$("reset").onclick=()=>{S=JSON.parse(JSON.stringify(SNAP));manual=false;try{localStorage.removeItem(KEY)}catch(e){}fillEd();$("saved").textContent=TX.original_rates_restored;render();loadLive()};
const tg=(a,b,v)=>{$(a).setAttribute("aria-pressed",v);$(b).setAttribute("aria-pressed",!v)};
$("uNew").onclick=()=>{old=false;document.documentElement.classList.toggle("oldl",false);tg("uNew","uOld",true);render();alShow()};
$("uOld").onclick=()=>{old=true;document.documentElement.classList.toggle("oldl",true);tg("uNew","uOld",false);render();alShow()};
$("tMk").onclick=()=>{mk=true;tg("tMk","tOf",true);conv()};
$("tOf").onclick=()=>{mk=false;tg("tMk","tOf",false);conv()};
$("cU").onclick=()=>{cc="USD";tg("cU","cE",true);draw()};
$("cE").onclick=()=>{cc="EUR";if(rg==="Y"||(rg==="D"&&!DAY.EUR))rg="M";tg("cU","cE",false);tg3(rg);draw()};
const tg3=k2=>{for(const [id,v] of [["rD","D"],["rM","M"],["rY","Y"]])$(id).setAttribute("aria-pressed",k2===v)};
$("rD").onclick=()=>{rg="D";tg3("D");draw()};
$("rM").onclick=()=>{rg="M";tg3("M");draw()};
$("rY").onclick=()=>{rg="Y";cc="USD";tg3("Y");tg("cU","cE",true);draw()};
$("swap").onclick=()=>{const a=$("from").value;$("from").value=$("to").value;$("to").value=a;conv()};
for(const id of["amt","from","to"])$(id).addEventListener("input",conv);
const chRO=new ResizeObserver(()=>draw());chRO.observe($("ch"));
async function loadLive(){
  if(manual)return;
  const get=window.R963;
  try{
    const [L,G]=await Promise.all([get("latest?city=damascus"),get("gold?city=damascus")]);
    const cur={};for(const r of L.rates||[])if(NAMES[r.code])cur[r.code]=[+r.buy,+r.sell,+r.change_pct||0];
    if(!cur.USD||!cur.EUR)throw 0;
    const ratio=(cur.EUR[0]+cur.EUR[1])/(cur.USD[0]+cur.USD[1]);
    S.cur=cur;{const t=(L.rates||[]).find(r=>r.code==="USDT");if(t&&+t.sell>0&&cur.USD[1]>0)S.ut=+t.sell/cur.USD[1]}if(L.official&&+L.official.sell){S.off.USD=[+L.official.buy,+L.official.sell];S.off.EUR=[+(S.off.USD[0]*ratio).toFixed(2),+(S.off.USD[1]*ratio).toFixed(2)]}
    if(Array.isArray(L.usd_by_city)&&L.usd_by_city.length)S.cities=L.usd_by_city.map(c=>[String(c.city),+c.buy,+c.sell]);
    const g={};for(const it of G.items||[])if(GN[it.code])g[it.code]=[+it.buy,+it.sell,+it.change_pct||0];if(g.G21)S.gold=g;if(+G.ounce_usd)S.oz=+G.ounce_usd;
    S.upd=L.updated_at||S.upd;live=true;$("offl").hidden=true;render();alShow();alCheck();try{const nv=S.cur.USD[1];if(window._lpv!=null&&window._lpv!==nv&&window.LOGOP)LOGOP();window._lpv=nv}catch(_){}document.documentElement.classList.remove("ld");window.TKR&&window.TKR();
    try{localStorage.setItem(LK,JSON.stringify({cur:S.cur,off:S.off,gold:S.gold,oz:S.oz,cities:S.cities,upd:S.upd,fx:S.fx,ut:S.ut}))}catch(e){}
    try{const c2=new AbortController();setTimeout(()=>c2.abort(),8000);const X=await fetch("https://api.frankfurter.dev/v1/latest?from=USD&to=EUR,TRY",{signal:c2.signal}).then(r=>r.json());if(+X.rates.EUR&&+X.rates.TRY)S.fx={EUR:+X.rates.EUR,TRY:+X.rates.TRY,d:X.date}}catch(e){}
    for(const c of["USD","EUR","TRY","G21"]){try{const h=await get("history?code="+c+"&city=damascus&range=30d");const byDay={};for(const p of h.points||[])byDay[String(p.t).slice(0,10)]={s:+p.sell,b:+p.buy};const arr=Object.keys(byDay).sort().map(d=>({d,s:byDay[d].s,b:byDay[d].b>0?byDay[d].b:undefined}));if(arr.length>5)HIST[c]=arr}catch(e){}}
    const dmf=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false});
    const dms=t=>{const p=dmf.formatToParts(new Date(t)).reduce((o,x)=>(o[x.type]=x.value,o),{});return p.year+"-"+p.month+"-"+p.day+"T"+(p.hour==="24"?"00":p.hour)+":"+p.minute};
    for(const c of["USD","EUR"]){try{const h=await get("history?code="+c+"&city=damascus&range=1d");const pts=(h.points||[]).filter(p=>+p.sell>0&&!isNaN(new Date(p.t))).map(p=>({d:dms(p.t),s:+p.sell})).sort((x,y)=>x.d<y.d?-1:1);if(pts.length>=3)DAY[c]=pts}catch(e){}}
    window.CBK&&CBK();
    $("rD").hidden=!DAY[cc];if(rg==="D"&&!DAY[cc]){rg="M";tg3("M")}
    hero();
    const last=YEAR[YEAR.length-1],today=S.upd.slice(0,10);if(today>last.d)YEAR.push({d:today,s:S.cur.USD[1]});
    draw();
  }catch(e){document.documentElement.classList.remove("ld");showOff()}
}
document.addEventListener("error",e=>{const t=e.target;if(t.tagName==="IMG"&&t.dataset.ph){const sp=document.createElement("span");sp.className="ph";sp.setAttribute("aria-hidden","true");sp.textContent=t.dataset.ph;t.replaceWith(sp)}},true);
let dpr=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();dpr=e});
const standalone=()=>{try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}catch(e){return false}};
if(standalone()||window.self!==window.top)$("inst").hidden=true;
window.addEventListener("appinstalled",()=>{$("inst").hidden=true});
$("inst").onclick=async()=>{
  if(dpr){dpr.prompt();try{const c=await dpr.userChoice;if(c&&c.outcome==="accepted")$("inst").hidden=true}catch(e){}dpr=null;return}
  const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const steps=ios?[TX.open_the_site_in,TX.tap_the_share_button,TX.scroll_down_choose_add]:[TX.open_the_site_in_2,TX.tap_the_three_dots,TX.choose_install_app_or];
  $("iBody").innerHTML="<ol style='padding-inline-start:20px;margin:0 0 14px'>"+steps.map(x=>"<li style='margin-bottom:8px'>"+x+"</li>").join("")+TX.ol_p_class_note;
  $("imod").hidden=false;$("iX").focus()};
$("iX").onclick=()=>{$("imod").hidden=true};$("imod").onclick=e=>{if(e.target.id==="imod")$("imod").hidden=true};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("imod").hidden=true});
if("serviceWorker" in navigator&&window.self===window.top&&location.protocol==="https:")navigator.serviceWorker.register("/sw.js").catch(()=>{});
async function loadArchive(){
  if(window.self!==window.top)return;
  try{const t=await fetch(TX.data_daily_csv,{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.text()});
    const L=t.trim().split(/\r?\n/),hd=L.shift().split(","),iu=hd.indexOf("usd_sell");
    const pts=L.map(l=>l.split(",")).filter(c=>/^\d{4}-\d\d-\d\d$/.test(c[0])&&+c[iu]>0).map(c=>({d:c[0],s:+c[iu]}));
    if(pts.length<5)return;
    const keep=YEAR.filter(p=>p.d<pts[0].d);YEAR.length=0;YEAR.push(...keep,...pts);draw()}catch(e){}
}
let rOld=false;const RK="syp-remit-v1";
$("rc").innerHTML=CODES.map(c=>`<option value="${c}">${NAMES[c][0]} ${NAMES[c][1]}</option>`).join("");$("rc").value="EUR";
try{const v=JSON.parse(localStorage.getItem(RK)||"null");if(v){$("ra").value=v.a;$("rc").value=v.c;$("rg").value=v.g;rOld=!!v.o;$("rln").setAttribute("aria-pressed",!rOld);$("rlo").setAttribute("aria-pressed",rOld)}}catch(e){}
function remit(){
  const c=$("rc").value;if(!S.cur[c])return;
  const a=+$("ra").value||0,m=S.cur[c][1],g=(+$("rg").value||0)/(rOld?100:1),dd=m<10?3:2;
  $("rH").textContent=TX.market_rate_now+f(m,dd)+TX.new_syp_per+NAMES[c][0]+".";
  const ideal=a*m,eff=a?g/a:0,loss=ideal-g,dl=Math.round(loss),pc=ideal?loss/ideal*100:0;
  $("rOut").textContent=f(Math.max(pc,0),1)+"%";
  const v=!a||!g?[TX.enter_both_numbers,"#c9c3ad"]:pc<0?[TX.better_than_market,"#8fe0b5"]:pc<2?[TX.excellent,"#8fe0b5"]:pc<5?[TX.fair,"#e8d9a8"]:[TX.expensive_try_another_company,"#ff9aa6"];
  $("rVd").textContent=v[0];$("rVd").style.color=v[1];
  const st=[["1",TX.you_paid,f(a,2)+" "+NAMES[c][1],""],["2",TX.company_s_real_rate,f(eff,dd)+TX.syp,""],["3",TX.market_rate,f(m,dd)+TX.syp,""],[dl>0?"!":"✓",TX.should_have_received+f(ideal,0)+TX.got+f(g,0),(dl>0?"-":dl<0?"+":"")+f(Math.abs(dl),0)+TX.syp,dl>0?"loss":""]];
  $("rFlow").innerHTML=st.map(x=>`<div class="st ${x[3]}"><i>${x[0]}</i><span>${x[1]}</span><b>${x[2]}</b></div>`).join("");
  try{localStorage.setItem(RK,JSON.stringify({a:$("ra").value,c,g:$("rg").value,o:rOld}))}catch(e){}
}
$("rln").onclick=()=>{if(rOld){rOld=false;$("rg").value=Math.round((+$("rg").value||0)/100)}tg("rln","rlo",true);remit()};
$("rlo").onclick=()=>{if(!rOld){rOld=true;$("rg").value=Math.round((+$("rg").value||0)*100)}tg("rln","rlo",false);remit()};
$("rc").addEventListener("change",()=>{const c=$("rc").value;$("rg").value=Math.round((+$("ra").value||0)*S.cur[c][1]*0.95*(rOld?100:1));remit()});
for(const i of["ra","rg"])$(i).addEventListener("input",remit);
if(window.self!==window.top){const l=document.querySelector(".lang");if(l)l.hidden=true}
const ldEnd=()=>document.documentElement.classList.remove("ld");
if(window.self===window.top&&!manual&&navigator.onLine!==false){document.documentElement.classList.add("ld");setTimeout(ldEnd,9000)}
/* Price alert: one dollar target kept on this device (in new SYP), displayed in the active pound unit, checked after every live update. */
const AK="syp-alert-v1",alGet=()=>{try{const a=JSON.parse(localStorage.getItem(AK)||"null");return a&&a.t>0?a:null}catch(e){return null}};
const alHit=(a,p)=>a.up?p>=a.t:p<=a.t;
const alFmt=v=>old?f(v*100,0):f(v,2);
const alUnit=()=>old?" "+TX.old_syp:TX.syp;
function alShow(){const a=alGet(),bd=$("alBd"),lbl=$("alLbl"),inp=$("alT"),p=S.cur.USD&&S.cur.USD[1];
  if(lbl)lbl.textContent=old?TX.al_label_old:TX.al_label_new;
  if(inp&&p>0)inp.placeholder=alFmt(p);
  $("alOff").hidden=!a;
  if(bd){bd.hidden=!a;if(a)bd.textContent=TX.al_on_short+alFmt(a.t)}
  if(a){if(inp&&document.activeElement!==inp)inp.value=old?Math.round(a.t*100):a.t;$("alS").textContent=(a.up?TX.al_wait_up:TX.al_wait_down)+alFmt(a.t)+alUnit()}
  else if(inp&&!inp.value)$("alS").textContent=""}
function alCheck(){const a=alGet(),p=S.cur.USD[1];if(!a||!alHit(a,p))return;
  try{localStorage.removeItem(AK)}catch(e){}alShow();
  const m=(a.up?TX.al_hit_up:TX.al_hit_down)+alFmt(p)+alUnit();$("alS").textContent=m;$("alM").textContent=m;$("alB").hidden=false;
  if("Notification" in window&&Notification.permission==="granted"){const o={body:m,icon:"/icon-512.png",tag:AK};
    (navigator.serviceWorker?navigator.serviceWorker.getRegistration():Promise.resolve()).then(r=>r?r.showNotification(TX.al_title,o):new Notification(TX.al_title,o)).catch(()=>{})}}
$("alF").onsubmit=async e=>{e.preventDefault();const raw=+$("alT").value,t=old?raw/100:raw,p=S.cur.USD[1];
  if(!live){$("alS").textContent=TX.al_not_live;return}
  if(!(t>0)||Math.abs(t-p)<0.001){$("alS").textContent=TX.al_bad+alFmt(p)+alUnit();return}
  try{localStorage.setItem(AK,JSON.stringify({t,up:t>p}))}catch(x){$("alS").textContent=TX.al_no_store;return}
  $("alB").hidden=true;alShow();if("Notification" in window&&Notification.permission==="default")try{await Notification.requestPermission()}catch(x){}};
document.querySelectorAll(".alqs button").forEach(b=>b.onclick=()=>{const p=S.cur.USD&&S.cur.USD[1];if(!(p>0))return;const pct=+b.dataset.p,v=p*(1+pct/100);$("alT").value=old?Math.round(v*100):+(v.toFixed(2));$("alT").focus()});
$("alOff").onclick=()=>{try{localStorage.removeItem(AK)}catch(e){}$("alT").value="";alShow();$("alS").textContent=TX.al_removed};
$("alX").onclick=()=>{$("alB").hidden=true};
alShow();
render();loadLive();loadArchive();
setInterval(()=>{if(!document.hidden||alGet())loadLive()},5*60*1000);
{const _h=hero,pv={};hero=function(){_h();const e=$("hUsd");if(!e)return;if(!e.classList.contains("odo"))setBig(e,e.textContent);const r=val(hc),sv=+r[1],ch=+r[2]||0,d=$("hDl");
 if(d){const a=sv-sv/(1+ch/100);if(!(Math.abs(a)>=0.005))d.hidden=true;else{d.hidden=false;d.className="dlt "+(a>0?"up":"dn");d.textContent=(a>0?"▲ ":"▼ ")+(hc==="G21"?f(k(Math.abs(a)),0):k(Math.abs(a)).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}))}}
 if(pv[hc]!=null&&pv[hc]!==sv&&performance.now()>20000){e.classList.remove("fup","fdn");void e.offsetWidth;e.classList.add(sv>pv[hc]?"fup":"fdn");setTimeout(()=>e.classList.remove("fup","fdn"),1800)}pv[hc]=sv}}
window.LHC=()=>hc;window.LVAL=c=>val(c);{let sv0=false;const _h2=hero;hero=function(){_h2();if(live&&!sv0){sv0=true;try{const o={};for(const c of ["USD","EUR","TRY","G21"]){const r=val(c);if(r&&+r[1]>0)o[c]=+r[1]}localStorage.setItem("syp-seen-v1",JSON.stringify({t:Date.now(),v:o}))}catch(_){}}}}
/* v157 من آخر زيارة: سطر ثابت تحت سعر الشراء (بيضل لحد ما تسكّره) */
{let SEEN=null,off=false,last="";try{SEEN=JSON.parse(localStorage.getItem("syp-seen-v1")||"null")}catch(_){}
 const box=document.createElement("div");box.className="svl";box.hidden=true;box.setAttribute("role","status");
 box.innerHTML=`<span class="svl-a" aria-hidden="true"></span><div class="svl-t"><b></b><small></small></div><button type="button" class="svl-x" aria-label="${TX.seenClose}">×</button>`;
 $("hBuy").after(box);box.querySelector("button").onclick=()=>{off=true;box.hidden=true};
 const show=()=>{if(off||!live)return;const c=hc,r=val(c),now=r?+r[1]:0,was=SEEN&&SEEN.v?+SEEN.v[c]:0,d=now-was;
  if(!(now>0&&was>0&&Math.abs(d)>=0.005&&now/was<1.5&&now/was>.66)){box.hidden=true;return}
  const mins=Math.max(1,Math.round((Date.now()-SEEN.t)/6e4)),ago=mins<60?TX.agoN(mins,"m"):mins<1440?TX.agoN(Math.round(mins/60),"h"):TX.agoN(Math.round(mins/1440),"d");
  const num=c==="G21"?f(k(Math.abs(d)),0):k(Math.abs(d)).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),head=TX.seenMove(c,d>0,num),sub=TX.since_your_last_visit+" · "+ago+" ("+TX.seenWas(c==="G21"?f(k(was),0):fk(was))+")";
  box.hidden=false;if(head+sub===last)return;last=head+sub;
  box.classList.toggle("up",d>0);box.classList.toggle("dn",d<0);box.querySelector(".svl-a").textContent=d>0?"▲":"▼";box.querySelector("b").textContent=head;box.querySelector("small").textContent=sub};
 const _h3=hero;hero=function(){_h3();show()}}
{const _r=render;render=function(){_r();
 const K={G21:"21",G18:"18",G24:"24",GLR:"21"};document.querySelectorAll("#gold .c").forEach((c,i)=>{const code=["G21","G18","G24","GLR"].filter(x=>S.gold[x])[i],h=c.querySelector("h3");if(h&&code&&!h.querySelector(".kr")){const b=document.createElement("span");b.className="kr";b.textContent=K[code];b.setAttribute("aria-hidden","true");h.prepend(b)}})};document.querySelectorAll("#gold .c").forEach((c,i)=>{const code=["G21","G18","G24","GLR"].filter(x=>S.gold[x])[i],h=c.querySelector("h3"),K={G21:"21",G18:"18",G24:"24",GLR:"21"};if(h&&code&&!h.querySelector(".kr")){const b=document.createElement("span");b.className="kr";b.textContent=K[code];b.setAttribute("aria-hidden","true");h.prepend(b)}})}
{const tf=()=>document.querySelectorAll("#tiles .tl").forEach(t=>{const sp=t.querySelector("span");if(sp&&!sp.querySelector(".fg")){const i=document.createElement("i");i.className=t.dataset.c==="G21"?"fg ing":"fg fg-"+t.dataset.c;i.setAttribute("aria-hidden","true");sp.prepend(i)}});const _r3=render;render=function(){_r3();tf()};tf()}
{const PL=[TX.pull_to_refresh,TX.release_to_refresh,TX.refreshing,TX.rates_updated];const sa=matchMedia("(display-mode: standalone)").matches||navigator.standalone||/[?&]ptr=1/.test(location.search);if(sa&&"ontouchstart" in window){const el=document.createElement("div");el.id="ptr";el.innerHTML='<span class="pc"><svg class="eg egm" viewBox="0 0 152 192"><use href="#lmk"/></svg></span><span class="pt"></span>';document.body.appendChild(el);const pt=el.querySelector(".pt");let y0=null,d=0,busy=false;const T=72,set=v=>{d=v;el.style.setProperty("--d",v+"px");el.style.setProperty("--r",(Math.min(v,T)/T*360)+"deg");el.style.opacity=Math.min(1,v/40);pt.textContent=v>=T?PL[1]:PL[0];el.classList.toggle("rdy",v>=T)};
addEventListener("touchstart",e=>{if(busy||scrollY>2||e.touches.length>1){y0=null;return}y0=e.touches[0].clientY;el.classList.remove("bk")},{passive:true});
addEventListener("touchmove",e=>{if(y0===null)return;const dy=e.touches[0].clientY-y0;if(dy<=0){if(d)set(0);return}if(scrollY>2){y0=null;return}e.preventDefault();set(Math.min(120,dy*.5))},{passive:false});
addEventListener("touchend",async()=>{if(y0===null)return;y0=null;el.classList.add("bk");if(d<T){set(0);return}busy=true;el.classList.add("on");set(T);pt.textContent=PL[2];try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}await Promise.all([Promise.resolve(loadLive()).catch(()=>{}),new Promise(r=>setTimeout(r,800))]);el.classList.remove("on");el.classList.add("ok");pt.textContent=PL[3];setTimeout(()=>{set(0);el.classList.remove("ok");busy=false},900)},{passive:true})}}
{const V37L=[TX.choose_currency,TX.search_currency,TX.no_results,TX.live_rates_are_back];
/* ١ قائمة العملات بأعلام */
const flagI=c=>c==="SYP"?'<svg class="fg fsy" aria-hidden="true"><use href="#fl"/></svg>':/^(USD|EUR|TRY|SAR|AED|GBP|JOD|QAR|KWD|EGP|IQD|CAD|SEK|CHF)$/.test(c)?`<i class="fg fg-${c}" aria-hidden="true"></i>`:`<i class="fg fgt" aria-hidden="true">${c}</i>`;
const dlg=document.createElement("div");dlg.innerHTML=`<div class="shd" id="cpD" hidden></div><div class="shs cps" id="cpS" role="dialog" aria-modal="true" aria-labelledby="cpH" hidden><div class="gr"></div><div class="cph"><p class="hh" role="heading" aria-level="2" id="cpH">${V37L[0]}</p><button type="button" class="cpx" aria-label="✕">✕</button></div><input class="cpq" type="search" placeholder="${V37L[1]}" autocomplete="off"><ul class="cplst" role="listbox" aria-labelledby="cpH"></ul></div>`;document.body.append(...dlg.children);
const cS=$("cpS"),cD=$("cpD"),cQ=cS.querySelector(".cpq"),cL=cS.querySelector(".cplst");let cTgt=null;
const btns={};for(const id of["from","to"]){const s=$(id);s.classList.add("cpsel");s.tabIndex=-1;s.setAttribute("aria-hidden","true");const b=document.createElement("button");b.type="button";b.className="cpk";b.id=id+"B";s.after(b);btns[id]=b;b.onclick=()=>openCp(id);const lb=document.querySelector(`label[for="${id}"]`);if(lb)lb.htmlFor=id+"B"}
const updB=()=>{for(const id in btns){const s=$(id),o=s.options[s.selectedIndex];btns[id].innerHTML=`${flagI(s.value)}<span class="nm">${o?o.text:""}</span><span class="cd">${s.value}</span><svg class="cv" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`}};
const fill=q=>{const s=$(cTgt);q=(q||"").trim().toLowerCase();const it=[...s.options].filter(o=>!q||o.text.toLowerCase().includes(q)||o.value.toLowerCase().includes(q));cL.innerHTML=it.length?it.map(o=>`<li role="option" tabindex="0" data-v="${o.value}" aria-selected="${o.value===s.value}">${flagI(o.value)}<span>${o.text}</span><small>${o.value}</small></li>`).join(""):`<li class="cpn">${V37L[2]}</li>`};
const closeCp=()=>{cS.classList.remove("on");cD.classList.remove("on");setTimeout(()=>{cS.hidden=true;cD.hidden=true},300);if(cTgt&&btns[cTgt])btns[cTgt].focus()};
function openCp(id){cTgt=id;cQ.value="";fill("");cS.hidden=false;cD.hidden=false;requestAnimationFrame(()=>{cS.classList.add("on");cD.classList.add("on")});const sel=cL.querySelector('[aria-selected="true"]');if(sel)setTimeout(()=>sel.scrollIntoView({block:"center"}),30);if(matchMedia("(pointer:fine)").matches)setTimeout(()=>cQ.focus(),320)}
cQ.addEventListener("input",()=>fill(cQ.value));
const pick=li=>{if(!li||!li.dataset.v)return;const s=$(cTgt);s.value=li.dataset.v;s.dispatchEvent(new Event("input"));updB();btns[cTgt].classList.remove("pk");void btns[cTgt].offsetWidth;btns[cTgt].classList.add("pk");closeCp()};
cL.addEventListener("click",e=>pick(e.target.closest("li")));cL.addEventListener("keydown",e=>{if(e.key==="Enter")pick(e.target.closest("li"))});
cQ.addEventListener("keydown",e=>{if(e.key==="Enter"){const f=cL.querySelector("li[data-v]");if(f)pick(f)}});
cD.onclick=closeCp;cS.querySelector(".cpx").onclick=closeCp;addEventListener("keydown",e=>{if(e.key==="Escape"&&!cS.hidden)closeCp()});
{let y0=null;cS.addEventListener("touchstart",e=>{y0=cL.scrollTop<=0?e.touches[0].clientY:null},{passive:true});cS.addEventListener("touchend",e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>80)closeCp();y0=null},{passive:true})}
for(const id of["from","to"])$(id).addEventListener("input",updB);
updB();
/* ٦ زر التبديل بيلف */
{let rot=0;$("swap").addEventListener("click",()=>{rot+=180;$("swap").style.setProperty("--rot",rot+"deg");updB();for(const b of Object.values(btns)){b.classList.remove("pk");void b.offsetWidth;b.classList.add("pk")}const r=$("res");r.classList.remove("rsw");void r.offsetWidth;r.classList.add("rsw")})}
/* ٢ تبديل سلس للرقم الكبير */
{let prev=null;$("tiles").addEventListener("click",()=>{prev=hc},true);$("tiles").addEventListener("click",()=>{if(prev===null||prev===hc)return;const h=$("hUsd");h.classList.remove("swin","fup","fdn");void h.offsetWidth;h.classList.add("swin");const k=$("hBuy");if(k){k.classList.remove("swin2");void k.offsetWidth;k.classList.add("swin2")}})}
/* ٧ رسالة ما في إنترنت */
{const o=$("offl");let shown=!o.hidden,busy=false;new MutationObserver(()=>{if(busy)return;if(!o.hidden){shown=true;o.classList.remove("ok","bye");return}if(shown){shown=false;busy=true;o.hidden=false;o.classList.add("ok");o.textContent=V37L[3];setTimeout(()=>{o.classList.add("bye");setTimeout(()=>{o.hidden=true;o.classList.remove("ok","bye");busy=false},450)},1800)}}).observe(o,{attributes:true,attributeFilter:["hidden"]})}
/* v65: 3D map + keypad */
{const L=(a,e)=>RTL?a:e,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* 5. custom keypad for the amount */
{const am=$("amt");if(am&&matchMedia("(pointer:coarse)").matches){am.setAttribute("inputmode","none");am.readOnly=true;am.classList.add("kpi");
 const kd=document.createElement("div");kd.innerHTML=`<div class="shd" id="kpD" hidden></div><div class="kpd" id="kpS" role="dialog" aria-modal="true" aria-label="${L("لوحة الأرقام","Keypad")}" hidden><div class="gr"></div><div class="kpv"><span class="kpc"></span><b id="kpV" dir="ltr">0</b></div><p class="kpr" id="kpR" aria-live="polite"></p><div class="kpq">${[100,500,1000,5000].map(n=>`<button type="button" data-q="${n}">${f(n,0)}</button>`).join("")}</div><div class="kpg">${["1","2","3","4","5","6","7","8","9",".","0","⌫"].map(x=>`<button type="button" data-k="${x}"${x==="⌫"?' aria-label="'+L("امسح","Delete")+'"':""}>${x}</button>`).join("")}</div><button type="button" class="kpok">${L("تمام","Done")}</button></div>`;document.body.appendChild(kd);
 const sh=$("kpS"),dm=$("kpD"),vv=$("kpV");let s="",fresh=true;
 const put=()=>{vv.textContent=s?(s.endsWith(".")?f(+s.slice(0,-1),0)+".":(s.includes(".")?f(+s.split(".")[0],0)+"."+s.split(".")[1]:f(+s,0))):"0";am.value=s||"0";am.dispatchEvent(new Event("input",{bubbles:true}));sh.querySelector(".kpc").textContent=$("from").value;$("kpR").textContent="= "+$("res").textContent};
 const open=()=>{s=String(+am.value||"");fresh=true;put();dm.hidden=sh.hidden=false;requestAnimationFrame(()=>sh.classList.add("on"))},close=()=>{sh.classList.remove("on");setTimeout(()=>{dm.hidden=sh.hidden=true},260)};
 am.addEventListener("click",open);dm.onclick=close;sh.querySelector(".kpok").onclick=close;
 sh.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;try{if(navigator.vibrate)navigator.vibrate(5)}catch(_){}
  if(b.dataset.q){s=b.dataset.q;fresh=false;put();return}const x=b.dataset.k;if(!x)return;if(fresh&&x!=="⌫"){s="";}fresh=false;
  if(x==="⌫")s=s.slice(0,-1);else if(x===".")s=s.includes(".")?s:(s||"0")+".";else if(s.replace(".","").length<9)s=(s==="0"?"":s)+x;put()})}}
/* 7. 3D map */
{const mp=$("map"),land=mp&&mp.querySelector(".land");if(land){const NS="http://www.w3.org/2000/svg";
 const df=document.createElementNS(NS,"defs");df.innerHTML=`<linearGradient id="lnd3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fbfae"/><stop offset=".45" stop-color="#3b8272"/><stop offset="1" stop-color="#05423a"/></linearGradient>`;df.insertAdjacentHTML("beforeend",`<path id="landP" d="${land.getAttribute("d")}"/>`);mp.prepend(df);
 const ex=document.createElementNS(NS,"g");ex.setAttribute("class","mx3");ex.setAttribute("aria-hidden","true");let h=`<use href="#landP" class="msh" transform="translate(10 34)"/>`;for(let i=16;i>=1;i--)h+=`<use href="#landP" transform="translate(0 ${i*1.2})" style="--i:${i}"/>`;ex.innerHTML=h;land.before(ex);land.classList.add("l3");
 const box=mp.parentNode;box.classList.add("m3");
 const set=(x,y)=>{mp.style.setProperty("--rx",(8-y*6).toFixed(1)+"deg");mp.style.setProperty("--rz",(x*-10).toFixed(1)+"deg")};
 if(!RM){new IntersectionObserver(es=>{if(es[0].isIntersecting)box.classList.add("up")},{threshold:.3}).observe(box);
  box.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=box.getBoundingClientRect();set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)});box.addEventListener("pointerleave",()=>set(0,0));
  let d=null;box.addEventListener("touchstart",e=>{const t=e.touches[0];d={x:t.clientX,y:t.clientY}},{passive:true});box.addEventListener("touchmove",e=>{if(!d)return;const t=e.touches[0];set(Math.max(-.6,Math.min(.6,(t.clientX-d.x)/250)),0)},{passive:true});box.addEventListener("touchend",()=>{d=null;set(0,0)})}else box.classList.add("up")}}
}
/* v66: live price pill */
{const L=(a,e)=>RTL?a:e;
/* 3. live pill when a price changes */
{const pl=document.createElement("div");pl.className="dyn";pl.setAttribute("role","status");pl.setAttribute("aria-live","polite");pl.innerHTML=`<div class="dc"></div>`;document.body.appendChild(pl);let tm=0;
 const NM={USD:L("الدولار","Dollar"),EUR:L("اليورو","Euro"),TRY:L("التركي","Turkish lira"),G21:L("دهب 21","Gold 21K")};
 window.dynPill=(c,o,n)=>{const up=n>o,d=Math.abs(n-o),nd=c==="G21"?0:c==="TRY"?3:2;pl.querySelector(".dc").innerHTML=`<i class="fg ${c==="G21"?"ing":"fg-"+c}"></i><span class="dn1">${NM[c]}</span><b class="${up?"u":"d"}">${up?"▲":"▼"} ${f(k(d),nd)}</b><span class="dn2" dir="ltr">${f(k(n),nd)}</span>`;
  pl.classList.remove("on","out");void pl.offsetWidth;pl.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>{pl.classList.add("out");setTimeout(()=>pl.classList.remove("on","out"),600)},4200);try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}};
 const pv={};const chk=()=>{if(!live)return;const ch=[];for(const c of ["USD","EUR","TRY","G21"]){const r=val(c);if(!r)continue;const n=+r[1];if(pv[c]!=null&&pv[c]!==n)ch.push([c,pv[c],n]);pv[c]=n}if(ch.length){const m=ch.find(x=>x[0]===hc)||ch[0];window.dynPill(...m)}};
 const _r=render;render=function(){_r.apply(this,arguments);chk()};chk()}
}
/* v67: convert-all, table sort, skyline depth, sunset theme */
{const L=(a,e)=>RTL?a:e,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* The three extra actions under the result share one even row; their panels open below it. */
const cvRow=()=>{const p=$("res").closest(".out").parentNode;return p.querySelector(".cvbr")||p.appendChild(Object.assign(document.createElement("div"),{className:"cvbr"}))};
/* 3. convert into every currency */
{const out=$("res")&&$("res").closest(".out");if(out){const bt=document.createElement("button");bt.type="button";bt.className="lnk cvab";bt.setAttribute("aria-expanded","false");bt.innerHTML=`<span>${L("كل العملات","Currencies")}</span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
 const box=document.createElement("div");box.className="cva";box.hidden=true;cvRow().append(bt);$("res").closest(".out").parentNode.append(box);
 const LIST=["SYP","USD","EUR","TRY","SAR","AED","GBP","JOD","G21"];
 const fill=()=>{if(box.hidden)return;const a=parseFloat($("amt").value)||0,fr=$("from").value,syp=fr==="SYP"?(old?a/100:a):a*rateOf(fr,false);
  box.innerHTML=`<p class="cvh">${f(a,a%1?2:0)} ${fr==="SYP"?unit():NAMES[fr][0]} ${L("بتساوي:","is worth:")}</p>`+LIST.filter(c=>c!==fr&&(c==="SYP"||c==="G21"||S.cur[c])).map((c,i)=>{let v,nm,ic,nd;if(c==="SYP"){v=old?syp*100:syp;nm=unit();ic='<svg class="fg fsy" aria-hidden="true"><use href="#fl"/></svg>';nd=old?0:2}else if(c==="G21"){v=syp/+S.gold.G21[1];nm=L("غرام دهب 21","g gold 21K");ic='<i class="fg ing"></i>';nd=2}else{v=syp/rateOf(c,true);nm=NAMES[c][0];ic=`<i class="fg fg-${c}"></i>`;nd=v<1?4:2}
   return `<div class="cvr" style="--i:${i}">${ic}<span>${nm}</span><b dir="ltr">${f(v,nd)}</b></div>`}).join("")};
 bt.onclick=()=>{const o=box.hidden;box.hidden=!o;bt.setAttribute("aria-expanded",o);bt.classList.toggle("on",o);fill()};
 for(const id of["amt","from","to"]){$(id).addEventListener("input",fill);$(id).addEventListener("change",fill)}obsTxt($("res"),()=>fill());for(const id of["tMk","tOf","swap"]){const e=$(id);if(e)e.addEventListener("click",()=>setTimeout(fill,0))}
 const _r=render;render=function(){_r.apply(this,arguments);fill()}}}
/* 3b. amount in formal Arabic words (receipts, contracts). Nominative case, as after «مبلغ وقدره» */
const AR_M=["","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة"],AR_F=["","واحدة","اثنتان","ثلاث","أربع","خمس","ست","سبع","ثمانٍ","تسع","عشر"],
 AR_T=["","","عشرون","ثلاثون","أربعون","خمسون","ستون","سبعون","ثمانون","تسعون"],AR_H=["","مئة","مئتان","ثلاثمئة","أربعمئة","خمسمئة","ستمئة","سبعمئة","ثمانمئة","تسعمئة"],
 AR_S=[["مليار","ملياران","مليارا","مليارات","ملياراً"],["مليون","مليونان","مليونا","ملايين","مليوناً"],["ألف","ألفان","ألفا","آلاف","ألفاً"]];
/* 1..99. fem = gender of the thing being counted */
function arTens(n,fem){const u=fem?AR_F:AR_M;if(n===8&&fem)return "ثماني";if(n<=10)return u[n];
 if(n===11)return fem?"إحدى عشرة":"أحد عشر";if(n===12)return fem?"اثنتا عشرة":"اثنا عشر";
 if(n<20)return n===18&&fem?"ثماني عشرة":u[n-10]+(fem?" عشرة":" عشر");
 const o=n%10,t=AR_T[n/10|0];return o?(o===1&&fem?"إحدى":u[o])+" و"+t:t}
/* 1..999; idafa: a counted noun follows directly, so a final مئتان drops its ن */
function arHund(n,fem,idafa){const h=n/100|0,r=n%100,a=[];if(h)a.push(h===2&&idafa&&!r?"مئتا":AR_H[h]);if(r)a.push(arTens(r,fem));return a.join(" و")}
function arInt(n,fem){const parts=[];let rest=n;
 [1e9,1e6,1e3].forEach((v,i)=>{const c=rest/v|0;rest%=v;if(!c)return;const [one,two,twoI,few,acc]=AR_S[i],last=!rest,r=c%100;
  if(c===1)parts.push(one);else if(c===2)parts.push(last?twoI:two);
  else if(c>100&&(r===1||r===2))parts.push(arHund(c-r,false,true)+" "+one+" و"+(r===1?one:last?twoI:two));
  else parts.push(arHund(c,false,true)+" "+(r>=3&&r<=10?few:r>=11&&!last?acc:one))});
 if(rest)parts.push(arHund(rest,fem,true));return parts.join(" و")}
/* noun: [singular, dual, plural, accusative (11-99), feminine?] */
const AR_N={SYPn:["ليرة سورية جديدة","ليرتان سوريتان جديدتان","ليرات سورية جديدة","ليرة سورية جديدة",1],SYPo:["ليرة سورية قديمة","ليرتان سوريتان قديمتان","ليرات سورية قديمة","ليرة سورية قديمة",1],
 USD:["دولار أمريكي","دولاران أمريكيان","دولارات أمريكية","دولاراً أمريكياً"],EUR:["يورو","يورو","يورو","يورو"],TRY:["ليرة تركية","ليرتان تركيتان","ليرات تركية","ليرة تركية",1],
 SAR:["ريال سعودي","ريالان سعوديان","ريالات سعودية","ريالاً سعودياً"],AED:["درهم إماراتي","درهمان إماراتيان","دراهم إماراتية","درهماً إماراتياً"],GBP:["جنيه إسترليني","جنيهان إسترلينيان","جنيهات إسترلينية","جنيهاً إسترلينياً"],
 JOD:["دينار أردني","ديناران أردنيان","دنانير أردنية","ديناراً أردنياً"],QAR:["ريال قطري","ريالان قطريان","ريالات قطرية","ريالاً قطرياً"],KWD:["دينار كويتي","ديناران كويتيان","دنانير كويتية","ديناراً كويتياً"],
 EGP:["جنيه مصري","جنيهان مصريان","جنيهات مصرية","جنيهاً مصرياً"],IQD:["دينار عراقي","ديناران عراقيان","دنانير عراقية","ديناراً عراقياً"],CAD:["دولار كندي","دولاران كنديان","دولارات كندية","دولاراً كندياً"],
 SEK:["كرونة سويدية","كرونتان سويديتان","كرونات سويدية","كرونة سويدية",1],CHF:["فرنك سويسري","فرنكان سويسريان","فرنكات سويسرية","فرنكاً سويسرياً"],
 CENT:["سنت","سنتان","سنتات","سنتاً"],QIRSH:["قرش","قرشان","قروش","قرشاً"],HALALA:["هللة","هللتان","هللات","هللة",1],FILS:["فلس","فلسان","فلوس","فلساً"],DIRHAM:["درهم","درهمان","دراهم","درهماً"],PENNY:["بنس","بنسان","بنسات","بنساً"],ORE:["أوره","أورتان","أورات","أورة",1],RAPPEN:["سنتيم","سنتيمان","سنتيمات","سنتيماً"]};
function arCount(n,key){const [one,two,pl,acc,fem]=AR_N[key],r=n%100;
 if(!n)return "صفر "+one;if(n===1)return one+(fem?" واحدة":" واحد");if(n===2)return two;
 if(n>100&&(r===1||r===2))return arInt(n-r,!!fem).replace(/مئتان$/,"مئتا").replace(/ألفان$/,"ألفا").replace(/مليونان$/,"مليونا").replace(/ملياران$/,"مليارا")+" "+one+" و"+(r===1?(key==="EUR"?"يورو واحد":one+(fem?" واحدة":" واحد")):two);
 return arInt(n,!!fem)+" "+(r>=3&&r<=10?pl:r>=11?acc:one)}
function arAmount(v,key){if(!(v>=0)||v>=1e12)return "";const m=["KWD","IQD"].includes(key)?1000:100,t=Math.round(v*100)*(m/100),n=Math.floor(t/m),c=t%m;
 const sub=key.startsWith("SYP")||["TRY","EGP"].includes(key)?"QIRSH":["USD","EUR","CAD"].includes(key)?"CENT":{SAR:"HALALA",AED:"FILS",KWD:"FILS",IQD:"FILS",QAR:"DIRHAM",JOD:"QIRSH",GBP:"PENNY",SEK:"ORE",CHF:"RAPPEN"}[key];
 if(c&&!sub)return arCount(Math.round(v),key);if(c&&!n)return arCount(c,sub);return arCount(n,key)+(c?" و"+arCount(c,sub):"")}
/* same in English, as written on cheques and receipts */
const EN_1="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),EN_T=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const enHund=n=>{const h=n/100|0,r=n%100,a=[];if(h)a.push(EN_1[h]+" hundred");if(r)a.push(r<20?EN_1[r]:EN_T[r/10|0]+(r%10?"-"+EN_1[r%10]:""));return a.join(" ")};
function enInt(n){if(!n)return EN_1[0];const a=[];[[1e9,"billion"],[1e6,"million"],[1e3,"thousand"],[1,""]].forEach(([v,w])=>{const c=Math.floor(n/v);n%=v;if(c)a.push(enHund(c)+(w?" "+w:""))});return a.join(" ")}
const EN_N={SYPn:["new Syrian pound"],SYPo:["old Syrian pound"],USD:["US dollar"],EUR:["euro"],TRY:["Turkish lira"],SAR:["Saudi riyal"],AED:["UAE dirham"],GBP:["pound sterling","pounds sterling"],JOD:["Jordanian dinar"],QAR:["Qatari riyal"],KWD:["Kuwaiti dinar"],EGP:["Egyptian pound"],IQD:["Iraqi dinar"],CAD:["Canadian dollar"],SEK:["Swedish krona","Swedish kronor"],CHF:["Swiss franc"],CENT:["cent"],PIASTRE:["piastre"],KURUS:["kurus","kurus"],PENNY:["penny","pence"],RAPPEN:["centime"],HALALA:["halala"],FILS:["fils","fils"],DIRHAM:["dirham"],ORE:["öre","öre"]};
function enAmount(v,key){if(!(v>=0)||v>=1e12)return "";const m=["KWD","IQD"].includes(key)?1000:100,t=Math.round(v*100)*(m/100),n=Math.floor(t/m),c=t%m,
 sub=key.startsWith("SYP")||key==="EGP"?"PIASTRE":["USD","EUR","CAD"].includes(key)?"CENT":{SAR:"HALALA",AED:"FILS",KWD:"FILS",IQD:"FILS",QAR:"DIRHAM",JOD:"PIASTRE",TRY:"KURUS",GBP:"PENNY",CHF:"RAPPEN",SEK:"ORE"}[key],
 one=(x,k)=>{const [s,pl]=EN_N[k];return enInt(x)+" "+(x===1?s:pl||s+"s")};
 let w;if(c&&!sub)w=one(Math.round(v),key);else if(c&&!n)w=one(c,sub);else w=one(n,key)+(c?" and "+one(c,sub):"");
 return w[0].toUpperCase()+w.slice(1)}
{const res=$("res");if(res){{const res=$("res"),bt=document.createElement("button");bt.type="button";bt.className="lnk cvab";bt.setAttribute("aria-expanded","false");bt.innerHTML=`<span>${L("بالكلمات","In words")}</span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
 const box=document.createElement("div");box.className="wds";box.hidden=true;box.innerHTML=`<div class="wdsk" role="group" aria-label="${L("أي مبلغ","Which amount")}"><button type="button" aria-pressed="true"></button><button type="button" aria-pressed="false"></button></div><p class="wdst" aria-live="polite"></p><div class="wdsf"><label><input type="checkbox" checked> ${L("فقط … لا غير","Add “only”")}</label><button type="button" class="wdsc">${L("انسخ النص","Copy text")}</button></div>`;
 cvRow().append(bt);$("res").closest(".out").parentNode.append(box);
 const [k0,k1]=box.querySelectorAll(".wdsk button"),txt=box.querySelector(".wdst"),only=box.querySelector("input"),cp=box.querySelector(".wdsc");let pick=0;
 const side=i=>{const c=$(i?"to":"from").value;let v=parseFloat($("amt").value)||0;
  if(i){const fr=$("from").value,syp=fr==="SYP"?(old?v/100:v):v*rateOf(fr,false);v=c==="SYP"?(old?syp*100:syp):syp/rateOf(c,true);const d=c==="SYP"&&old?1:100;v=Math.round(v*d)/d}
  return{v,key:c==="SYP"?(old?"SYPo":"SYPn"):c,label:f(v,v%1?2:0)+" "+(c==="SYP"?L("ل.س","SYP"):NAMES[c][1])}};
 const fill=()=>{if(box.hidden)return;const s=[side(0),side(1)];k0.textContent=s[0].label;k1.textContent=s[1].label;k0.setAttribute("aria-pressed",!pick);k1.setAttribute("aria-pressed",!!pick);
  const w=(RTL?arAmount:enAmount)(s[pick].v,s[pick].key);txt.textContent=w?(only.checked?L("فقط "+w+" لا غير",w+" only"):w):L("المبلغ كبير كتير","That amount is too large");cp.hidden=!w;cp.textContent=L("انسخ النص","Copy text")};
 k0.onclick=()=>{pick=0;fill()};k1.onclick=()=>{pick=1;fill()};only.onchange=fill;
 cp.onclick=async()=>{try{await navigator.clipboard.writeText(txt.textContent);cp.textContent=L("تم النسخ ✓","Copied ✓")}catch(e){getSelection().selectAllChildren(txt)}};
 bt.onclick=()=>{const o=box.hidden;box.hidden=!o;bt.setAttribute("aria-expanded",o);bt.classList.toggle("on",o);fill()};
 obsTxt(res,fill);for(const id of["amt","from","to"]){$(id).addEventListener("input",fill);$(id).addEventListener("change",fill)}}
}}
/* shared by the result pictures: fonts, header fields, and sending the finished picture */
const picFonts=()=>Promise.all([document.fonts.load('400 30px "HayyakumAllah"',"ليرة"),document.fonts.load('700 30px "HayyakumAllah"',"ليرة")]).catch(()=>{});
function picHead(mark){const U=updLabel(),cut=U.indexOf(TX.x);return{rtl:TX.false,theme:imgTheme,brand:TX.liratna,mark,date:cut>0?U.slice(0,cut):U,time:cut>0?U.slice(cut).replace(/^[\s,،·]+/,""):""}}
async function sendPic(c,name){
  const u=c.toDataURL("image/png");
  const bin=atob(u.split(",")[1]),file=new File([Uint8Array.from(bin,ch=>ch.charCodeAt(0))],name,{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e&&e.name==="AbortError")return}}
  const l=document.createElement("a");l.href=u;l.download=name;document.body.append(l);l.click();l.remove()}
/* 3c. the result as a picture, ready to send */
{const res=$("res");if(res&&window.self===window.top){const bt=document.createElement("button");bt.type="button";bt.className="lnk cvab";bt.textContent=L("صورة","Picture");bt.setAttribute("aria-label",L("صورة النتيجة","Result picture"));cvRow().append(bt);
 const data=async()=>{const a=parseFloat($("amt").value)||0,fr=$("from").value,to=$("to").value;
  const syp=fr==="SYP"?(old?a/100:a):a*rateOf(fr,false);let out=to==="SYP"?syp:syp/rateOf(to,true);if(to==="SYP"&&old)out*=100;
  const nm=c=>c==="SYP"?L("ليرة سورية","Syrian pounds")+" "+(old?L("قديمة","(old)"):L("جديدة","(new)")):NAMES[c][0];
  const fc=fr==="SYP"?to:fr,side=fr==="SYP"?true:false,one=fc==="SYP"?0:rateOf(fc,side)*(old?100:1);
  const [mark,flag]=await Promise.all([loadPic("/assets/og-mark.png"),loadPic("/assets/og-flag.png")]);
  await picFonts();
  return{...picHead(mark),flag,
   amount:f(a,a%1?2:0),from:nm(fr),result:f(out,to==="SYP"?0:(out<1?4:2)),to:nm(to),
   old:to==="SYP"&&!old?L("بالليرة القديمة: ","In old pounds: ")+f(out*100,0):"",oldTop:fr==="SYP"&&!old?L("بالليرة القديمة: ","In old pounds: ")+f(a*100,0):"",
   rateLine:one?"1 "+(NAMES[fc]?NAMES[fc][0]:fc)+" = "+f(one,one<10?3:one>=1000?0:2)+" "+L("ل.س","SYP"):"",
   kind:mk?L("سعر السوق","Market rate"):L("السعر الرسمي","Official rate")}};
 window.CONVX=data;
 bt.onclick=async()=>{const c=document.createElement("canvas");c.width=CONV_W;c.height=CONV_H;drawConv(c.getContext("2d"),await data());
  sendPic(c,"lira963-"+($("from").value+"-"+$("to").value).toLowerCase()+".png")}}}
/* 3d. the gold calculator as a picture */
{const out=$("gOut");if(out&&window.self===window.top){const bt=document.createElement("button");bt.type="button";bt.className="lnk gpic";bt.textContent=L("صورة النتيجة","Result picture");out.after(bt);
 bt.onclick=async()=>{const g=Math.max(+$("gg").value||0,0),code=$("gk").value,r=S.gold[code];if(!r)return;const u=S.cur.USD[1],kr={G21:21,G18:18,G24:24}[code];
  const [mark]=await Promise.all([loadPic("/assets/og-mark.png"),picFonts()]);
  const row=(label,p)=>({label,value:f(k(p*g),0),unit:unit(),usd:"≈ $"+f(p*g/u,0)});
  const c=document.createElement("canvas");c.width=CONV_W;c.height=CONV_H;
  drawGold(c.getContext("2d"),Object.assign(picHead(mark),{grams:f(g,2),what:L("غرام دهب · عيار "+kr,(g===1?"gram":"grams")+" of "+kr+"K gold"),note:L("بلا أجرة الصياغة","Making charges not included"),
   rows:[row(TX.if_you_buy,+r[1]),row(TX.if_you_sell,+r[0])],
   rateLine:L("سعر الغرام: مبيع ","Per gram: sell ")+f(k(+r[1]),0)+L(" · شرا "," · buy ")+f(k(+r[0]),0)+" "+unit()}));
  sendPic(c,"lira963-gold-"+kr+"k.png")}}}
/* 4. sortable currency table with FLIP */
{const tb=$("other"),th=document.querySelectorAll(".ct thead th");if(tb&&th.length>3){let key=null,dir=0;
 const mk=(i,k)=>{const t=th[i];t.innerHTML=`<button type="button" class="srt" data-k="${k}">${t.textContent}<svg viewBox="0 0 24 24" aria-hidden="true"><path class="a1" d="m8 10 4-4 4 4"/><path class="a2" d="m8 14 4 4 4-4"/></svg></button>`;t.setAttribute("aria-sort","none")};mk(2,"s");mk(3,"c");
 const val=(tr,k)=>{const c=tr.querySelector(".shr")&&tr.querySelector(".shr").dataset.c,r=S.cur[c];return r?(k==="s"?+r[1]:+r[2]||0):0};
 const apply=anim=>{const rows=[...tb.children];const first=new Map(rows.map(r=>[r,r.getBoundingClientRect().top]));
  let ord=rows.slice();if(key&&dir)ord.sort((a,b)=>(val(a,key)-val(b,key))*dir);else{const o=ORDER;ord.sort((a,b)=>o.indexOf(a.querySelector(".shr").dataset.c)-o.indexOf(b.querySelector(".shr").dataset.c))}
  ord.forEach((r,i)=>{tb.appendChild(r);r.classList.toggle("more",i>5)});
  if(anim&&!RM)ord.forEach(r=>{const d=first.get(r)-r.getBoundingClientRect().top;if(d&&r.animate)r.animate([{transform:`translateY(${d}px)`},{transform:"none"}],{duration:450,easing:"cubic-bezier(.2,.8,.2,1)"})});
  th.forEach(t=>{const b=t.querySelector(".srt");if(!b)return;const on=b.dataset.k===key&&dir;b.classList.toggle("on",!!on);b.classList.toggle("up",on&&dir>0);t.setAttribute("aria-sort",on?(dir>0?"ascending":"descending"):"none")})};
 document.querySelector(".ct thead").addEventListener("click",e=>{const b=e.target.closest(".srt");if(!b)return;if(key!==b.dataset.k){key=b.dataset.k;dir=-1}else dir=dir===-1?1:dir===1?0:-1;if(!dir)key=null;apply(true)});
 const _r=render;render=function(){_r.apply(this,arguments);if(key)apply(false)}}}
/* 2. theme follows Damascus sunset when the user has not chosen */
{const sun=d=>{const n=Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5),rad=Math.PI/180,lat=33.51,lon=36.29,dec=23.44*Math.sin(2*Math.PI*(284+n)/365)*rad,B=2*Math.PI*(n-81)/364,eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B);
  const H=Math.acos((Math.sin(-.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec)))/rad,noon=720-4*lon-eot,d0=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate());return[d0+(noon-4*H)*6e4,d0+(noon+4*H)*6e4]};
 const q=new URLSearchParams(location.search).get("sun");let last=null,toast=null;
 const chk=first=>{let saved=null;try{saved=localStorage.getItem(TK)}catch(e){}if(saved)return;const now=new Date(),[r,s]=sun(now),night=q?q==="night":(now<r||now>=s),t=night?"dark":"light";if(t===last)return;const was=last;last=t;
  const go=()=>setTheme(t);if(first||!document.startViewTransition||RM)go();else document.startViewTransition(go);
  if(!first&&was||q){if(!toast){toast=document.createElement("div");toast.className="suntst";toast.setAttribute("role","status");document.body.appendChild(toast)}const hm=x=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",minute:"2-digit",hour12:false}).format(x);
   toast.innerHTML=night?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>${L("غابت الشمس بدمشق ("+hm(s)+")، صار الموقع ليلي","Sunset in Damascus ("+hm(s)+"), night mode on")}`:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/></svg>${L("طلعت الشمس بدمشق، رجع الموقع نهاري","Sunrise in Damascus, day mode on")}`;
   toast.classList.remove("on");void toast.offsetWidth;toast.classList.add("on");setTimeout(()=>toast.classList.remove("on"),4500)}};
 setTimeout(()=>chk(!q),q?1500:0);setInterval(()=>chk(false),60000)}
}
}
{/* ١ الرسم البياني بيرسم حالو */
const chv=$("ch");let chSeen=false;
let chK="",chT=0;const chA=()=>{if(!chv||!chSeen)return;const l=chv.querySelector(".cln");if(l)l.setAttribute("pathLength","1");const k=cc+rg;if(k===chK)return;chK=k;clearTimeout(chT);chv.classList.remove("drw","dn");void chv.getBoundingClientRect();chv.classList.add("drw");chT=setTimeout(()=>{chv.classList.remove("drw");chv.classList.add("dn")},2400)};
const _d38=draw;draw=function(){_d38.apply(this,arguments);chA()};
if(chv&&"IntersectionObserver" in window){chv.classList.add("pre");new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){chSeen=true;chv.classList.remove("pre");chA();o.disconnect()}},{threshold:.35}).observe(chv)}
}
{const V39L=[TX.buy_2,TX.sell_2,TX.pricier_than_damascus_by,TX.cheaper_than_damascus_by,TX.same_as_damascus];const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ١ قصة الليرة بترسم حالها */
{const tv=$("tline");const prep=()=>{const l=tv&&tv.querySelector(".ln");if(l)l.setAttribute("pathLength","1");if(tv)[...tv.querySelectorAll(".mk")].forEach((m,i)=>m.style.setProperty("--i",i))};
 const _t39=tlineR;tlineR=function(){_t39.apply(this,arguments);prep()};prep();
 if(tv&&!RM){tv.classList.add("scd");let mx=0,raf=0;const upd=()=>{raf=0;const r=tv.getBoundingClientRect(),vh=innerHeight,pr=tv.classList.contains("full")||scrollY+vh>=document.documentElement.scrollHeight-4?1:Math.max(0,Math.min(1,(vh*.92-r.top)/(r.height+vh*.45)));if(pr<=mx&&mx>0)return;mx=pr;const l=tv.querySelector(".ln");if(l){l.setAttribute("pathLength","1");l.style.strokeDashoffset=String(1-pr)}const ar=tv.querySelector(".ar");if(ar){ar.style.opacity="1";const c=((1-pr)*100).toFixed(1)+"%";ar.style.clipPath=document.documentElement.dir==="rtl"?`inset(0 0 0 ${c})`:`inset(0 ${c} 0 0)`}
  const W=tv.viewBox.baseVal&&tv.viewBox.baseVal.width||tv.clientWidth,rtl=document.documentElement.dir==="rtl";tv.querySelectorAll(".mk").forEach(m=>{let x=0;try{const b=m.getBBox();x=b.x+b.width/2}catch(_){}const fr=(rtl?W-x:x)/W;m.classList.toggle("on",pr>=fr-.02)});if(pr>=1){tv.classList.add("full");removeEventListener("scroll",on)}};
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};addEventListener("scroll",on,{passive:true});addEventListener("resize",on);new MutationObserver(()=>{mx=0;on()}).observe(tv,{childList:true});on()}}
/* ٧ وميض بجدول العملات */
{let last=null;const _r39=render;render=function(){_r39.apply(this,arguments);const now={};for(const c of ORDER)if(S.cur[c])now[c]=[+S.cur[c][0],+S.cur[c][1]];
 if(last){[...$("other").querySelectorAll("tr")].forEach(tr=>{const b=tr.querySelector(".shr");const c=b&&b.dataset.c;if(!c||!last[c]||!now[c])return;const bs=tr.querySelectorAll("td b");[0,1].forEach(k=>{const d=now[c][k]-last[c][k];if(d&&bs[k]){bs[k].classList.add(d>0?"tfu":"tfd")}})})}
 last=now}}
/* ٦ كرت زجاجي للمدن عالخريطة */
{const mp=$("map"),box=mp&&mp.parentNode;if(box){box.style.position="relative";const tip=document.createElement("div");tip.className="mtip";tip.hidden=true;box.appendChild(tip);let selId=null;
 const hide=()=>{tip.classList.remove("on");setTimeout(()=>{if(!tip.classList.contains("on"))tip.hidden=true},250);mp.querySelectorAll(".mc.sel").forEach(g=>g.classList.remove("sel"));selId=null};
 mp.addEventListener("click",e=>{const g=e.target.closest(".mc");if(!g){hide();return}const gs=[...mp.querySelectorAll(".mc")],i=gs.indexOf(g),cs=S.cities.filter(c=>CPX[c[0]]),c=cs[i];if(!c)return;if(selId===c[0]){hide();return}
  gs.forEach(x=>x.classList.toggle("sel",x===g));selId=c[0];const dm=S.cities.find(x=>x[0]==="damascus"),df=dm?(+c[2])-(+dm[2]):0;
  const dtx=c[0]==="damascus"?"":Math.abs(df)<.005?V39L[4]:(df>0?V39L[2]:V39L[3])+" "+fk(Math.abs(df));
  tip.innerHTML=`<b class="mtn">${esc(CITY[c[0]]||c[0])}</b><div class="mtr"><span>${V39L[0]}<b>${fk(+c[1])}</b></span><span>${V39L[1]}<b>${fk(+c[2])}</b></span></div>${dtx?`<p class="mtd ${df>0?"up":df<0?"dn":""}">${dtx}</p>`:""}`;
  const cr=g.querySelector("circle:not(.mpu)").getBoundingClientRect(),br=box.getBoundingClientRect();tip.hidden=false;const tw=tip.offsetWidth,th=tip.offsetHeight;
  let x=cr.left-br.left+cr.width/2-tw/2,y=cr.top-br.top-th-12;x=Math.max(4,Math.min(br.width-tw-4,x));if(y<4)y=cr.bottom-br.top+12;tip.style.left=x+"px";tip.style.top=y+"px";requestAnimationFrame(()=>tip.classList.add("on"))});
 document.addEventListener("click",e=>{if(selId&&!box.contains(e.target))hide()})}}
/* ٤ نتيجة الحاسبة بتعدّ */
{const r=$("res");let mine="",prev="";const RMr=matchMedia("(prefers-reduced-motion: reduce)").matches;const st=/^([\d,.]+)(.*)$/.exec(r.textContent);if(st)prev=st[1];
 obsTxt(r,()=>{const t=r.textContent;if(t===mine)return;const m=/^([\d,.]+)(.*)$/.exec(t);if(!m||RMr||!prev||m[1]===prev){if(m)prev=m[1];return}
  const n=m[1],o=prev.padStart(n.length," "),N=n.length;prev=n;let h="",j=0;for(let i=0;i<N;i++){const c=n[i],ch=c!==o[i]||o.length!==N;h+=ch&&/\d/.test(c)?`<span class="fdg" style="--d:${(j++)*28}ms">${c}</span>`:c}
  mine=t;r.innerHTML='<span class="fdw" dir="ltr">'+h+'</span>'+m[2].replace(/[&<>]/g,x=>"&#"+x.charCodeAt(0)+";")})}
}
{
/* الأوراق */
let stW=null;const nb=$("notes");if(nb){stW=document.createElement("div");stW.className="v41st";nb.before(stW)}
const stack=()=>{if(!stW)return;const r=+S.cur[ntc][1];if(!(r>0))return;const sy=ntc==="USD"?"$":"€",tot=Math.round(100*r);let left=tot;const piles=[];for(const n of NT){const c=Math.floor(left/n[0]);if(c>0){piles.push([n,c]);left-=c*n[0]}}
 const cnt=piles.reduce((a,p)=>a+p[1],0);
 stW.innerHTML=`<div class="sth"><b>100${sy} = ${f(tot,0)} ${V41L[16]}</b><span>${V41L[15]}: <b>${cnt}</b> ${V41L[17]}</span></div><div class="stp">${piles.map(([n,c],pi)=>`<div class="pile" style="--n1:${n[2]};--n2:${n[3]}"><div class="bills" style="--n:${Math.min(c,24)}">${Array.from({length:Math.min(c,24)},(_,i)=>`<i style="--k:${i};--d:${pi*.12+i*.03}s"></i>`).join("")}</div><span><b>${c}×</b> ${n[0]}</span></div>`).join("")}</div>`};
const _r41=render;render=function(){_r41.apply(this,arguments);try{stack()}catch(e){}};try{stack()}catch(e){}
for(const id of["vU","vE"]){const b=$(id);if(b)b.addEventListener("click",()=>setTimeout(stack,0))}
}

/* v42 منحنيات ناعمة + أقسام */
{const sm=(P)=>{const n=P.length;if(n<3)return "M"+P.map(p=>p.join(" ")).join("L");const d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/((P[i+1][0]-P[i][0])||1e-6));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}let s="M"+P[0][0]+" "+P[0][1];for(let i=0;i<n-1;i++){const h=(P[i+1][0]-P[i][0])/3;s+=`C${(P[i][0]+h).toFixed(1)} ${(P[i][1]+m[i]*h).toFixed(1)} ${(P[i+1][0]-h).toFixed(1)} ${(P[i+1][1]-m[i+1]*h).toFixed(1)} ${P[i+1][0]} ${P[i+1][1]}`}return s};
 const pp=el=>el.getAttribute("points").trim().split(/\s+/).map(q=>q.split(",").map(Number));
 const swap=(el,d)=>{const p=document.createElementNS("http://www.w3.org/2000/svg","path");for(const at of el.attributes)if(at.name!=="points")p.setAttribute(at.name,at.value);p.setAttribute("d",d);el.replaceWith(p)};
 const run=sv=>{sv.querySelectorAll("polyline").forEach(el=>{const P=pp(el);if(P.length>2)swap(el,sm(P))});
  sv.querySelectorAll("polygon").forEach(el=>{const P=pp(el);if(el.classList.contains("spb2")){const h=P.length/2;if(h%1||h<3)return;swap(el,sm(P.slice(0,h))+sm(P.slice(h)).replace("M","L")+"Z");return}if(P.length<5)return;const mid=P.slice(1,-1);swap(el,"M"+P[0].join(" ")+sm(mid).replace("M","L")+"L"+P[P.length-1].join(" ")+"Z")});
  if(sv.id==="tline"&&!sv.querySelector("#tlg"))sv.insertAdjacentHTML("afterbegin",'<defs><linearGradient id="tlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a779" stop-opacity=".42"/><stop offset="1" stop-color="#b9a779" stop-opacity="0"/></linearGradient></defs>')};
 ["ch","tline"].forEach(id=>{const sv=document.getElementById(id);if(!sv)return;run(sv);new MutationObserver(()=>{if(sv.querySelector("polyline,polygon")||(id==="tline"&&!sv.querySelector("#tlg")))run(sv)}).observe(sv,{childList:true})});
 const secs=[...document.querySelectorAll("main>section")];let grp=-1;secs.forEach((s,i)=>{const major=!(s.getAttribute("style")||"").includes("padding-top:0");if(major)grp++;if(s.classList.contains("hero")||s.classList.contains("goldb"))return;if(grp%2===1)s.classList.add("alt");const pv=secs[i-1];if(major&&i>0&&pv&&!pv.classList.contains("hero")&&!pv.classList.contains("goldb"))s.classList.add("dvd")});
}
/* v99 hero scrub chart: drag a finger along the 30-day line to see each day's price */
{const _h9=hero;hero=function(){_h9();try{hScrub()}catch(_){}};
 const hsv=(c,v)=>c==="G21"?f(k(v),0):fk(v);
 /* light on the 30-day line, drawn on a canvas that is removed when it ends. No colour: first draw of the line; colour: one pulse along it */
 function hGlow(box,col,seen){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;if(box._g)box._g();
  const sv=$("hscv"),sw=box.querySelector(".hsw"),dt=box.querySelector(".hsd"),cv=document.createElement("canvas"),x=cv.getContext("2d");if(!x)return;
  const first=!col,M=50,q=Math.min(2,devicePixelRatio||1),T=first?1.5:.7;col=col||"246,226,166";let w=0,t0=0,rq=0;
  const end=()=>{cancelAnimationFrame(rq);cv.remove();sv.style.clipPath=dt.style.opacity="";box._g=null};box._g=end;
  cv.style.cssText="position:absolute;top:-"+M+"px;pointer-events:none;z-index:3";sw.append(cv);if(first&&!seen){sv.style.clipPath="inset(100%)";dt.style.opacity=0}
  const frame=now=>{if(box.classList.contains("on")||box.hidden)return end();
   if(!t0)t0=now;const t=(now-t0)/1e3,r=sw.getBoundingClientRect(),vw=document.documentElement.clientWidth;if(t>T+.8)return end();
   /* never wider than the screen, so the page cannot scroll sideways */
   if(w!==r.width){w=r.width;const l=Math.min(M,Math.max(0,r.left)),g=Math.min(M,Math.max(0,vw-r.right));cv.style.left=-l+"px";cv.style.width=w+l+g+"px";cv.style.height=r.height+2*M+"px";cv.width=(w+l+g)*q;cv.height=(r.height+2*M)*q;x.setTransform(q,0,0,q,l*q,M*q)}
   const o=box._d,n=o.D.length-1,P=o.D.map((p,i)=>[o.X(i)/o.W*w,o.Y(p.s)/o.H*r.height]),
    at=u=>{u=Math.max(0,u)*n;const i=Math.min(n-1,Math.floor(u)),k=u-i;return[P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k]},
    glow=(p,R,a)=>{const g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],R);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(p[0]-R,p[1]-R,2*R,2*R)};
   x.clearRect(-M,-M,w+2*M,r.height+2*M);x.globalCompositeOperation="lighter";x.lineCap="round";
   const u=Math.min(1,t/T),e=u<.5?2*u*u:1-2*(1-u)*(1-u),h=at(e),fd=u<1?1:Math.max(0,1-(t-T)/.35);
   if(first&&!seen){const pc=h[0]/w*100;sv.style.clipPath=u<1?(RTL?`inset(-20% 0 -20% ${pc}%)`:`inset(-20% ${100-pc}% -20% 0)`):"";dt.style.opacity=u<1?0:""}
   if(fd){for(let i=0;i<40;i++){const b=e-.3*(39-i)/40;if(b<=0)continue;const A=at(b-.3/40),B=at(b),k=((i+1)/40)**2;x.strokeStyle=`rgba(${col},${.9*fd*k})`;x.lineWidth=1+5*k;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.stroke()}glow(h,28,.85*fd)}
   if(u===1){const s=(t-T)/.8,p=P[n];x.strokeStyle=`rgba(${col},${.9*(1-s)})`;x.lineWidth=.5+2.5*(1-s);x.beginPath();x.arc(p[0],p[1],6+34*(1-(1-s)**2.2),0,7);x.stroke();glow(p,36,.7*(1-s))}
   rq=requestAnimationFrame(frame)};
  rq=requestAnimationFrame(frame)}
 function hScrub(){const box=$("hsc"),sv=$("hscv");if(!box||!sv)return;const c=hc,r=val(c);
  const D=(HIST[c]||[]).filter(p=>+p.s>0).slice(-30).map(p=>({d:p.d,s:+p.s}));
  if(r&&+r[1]>0&&(live||manual||cached)){const td=new Date().toISOString().slice(0,10);if(D.length&&D[D.length-1].d===td)D[D.length-1].s=+r[1];else D.push({d:td,s:+r[1]})}
  if(D.length<5){box.hidden=true;box.classList.add("nod");return}box.classList.remove("nod");box.hidden=false;
  const W=300,H=80,PD=7,PT=24,vs=D.map(p=>p.s),lo=Math.min(...vs),hi=Math.max(...vs),rg=(hi-lo)||1,n=D.length-1;
  /* PT: room at the top of the chart for the date label, so it never covers the line above the chart */
  const X=i=>RTL?W-i*(W/n):i*(W/n),Y=v=>PT+(H-PT-PD)*(1-(v-lo)/rg);
  const ln=D.map((p,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(p.s).toFixed(1)).join("");
  sv.innerHTML=`<defs><linearGradient id="hsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c97a" stop-opacity=".42"/><stop offset=".6" stop-color="#b9a779" stop-opacity=".1"/><stop offset="1" stop-color="#b9a779" stop-opacity="0"/></linearGradient><linearGradient id="hsl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fd0b9"/><stop offset=".55" stop-color="#edebe0"/><stop offset="1" stop-color="#e8c97a"/></linearGradient></defs><path d="${ln}L${X(n)} ${H}L${X(0)} ${H}Z" fill="url(#hsg)"/><path class="hln" d="${ln}" fill="none" stroke="url(#hsl)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/><rect class="hsr" y="0" width="0" height="${H}"/><path class="hss" fill="none" vector-effect="non-scaling-stroke"/><line class="hsl" y1="0" y2="${H}" vector-effect="non-scaling-stroke"/><line class="hsl hsl2" y1="0" y2="${H}" vector-effect="non-scaling-stroke"/>`;
  const was=box._d;box._d={D,X,Y,W,H,c};
  const dt=box.querySelector(".hsd");dt.style.left=(X(n)/W*100)+"%";dt.style.top=(Y(D[n].s)/H*100)+"%";
  if(box._on){
   /* switched currency tile: replay the draw-on-load light; same currency with new live price: green/red pulse */
   if(was&&was.c!==c){hGlow(box);return}
   const d=was.c===c?D[n].s-was.D[was.D.length-1].s:0;if(d&&performance.now()>8000)hGlow(box,d<0?"110,231,160":"255,138,128");return}
  /* a line restored from the last visit is already on screen: the light runs over it instead of hiding it */
  box._on=1;hGlow(box,"",!!window.TOP0);
  const tip=$("hst"),big=$("hUsd"),kk=$("hKick"),hb=$("hBuy");let sav=null,li=-1;
  const at=(o,cx)=>{const rc=sv.getBoundingClientRect();let q=(cx-rc.left)/rc.width;q=Math.max(0,Math.min(1,q));if(RTL)q=1-q;return Math.round(q*(o.D.length-1))};
  const dt2=dt.cloneNode();dt2.classList.add("hsd2");dt.after(dt2);
  const day=p=>+p.d.slice(8,10)+" "+MO[+p.d.slice(5,7)-1];
  const hold=()=>{if(!sav){window.SCRUB=true;sav=[big.innerHTML,kk.textContent,hb.textContent];box.classList.add("on")}};
  const mark=(sel,o,i)=>{const l=sv.querySelector(sel);l.setAttribute("x1",o.X(i));l.setAttribute("x2",o.X(i))};
  const put=(el,o,i)=>{el.style.left=(o.X(i)/o.W*100)+"%";el.style.top=(o.Y(o.D[i].s)/o.H*100)+"%"};
  /* two fingers: the span between two days and how much the price changed */
  const range=(c1,c2)=>{const o=box._d;if(!o)return;let a=at(o,c1),b=at(o,c2);if(a>b)[a,b]=[b,a];hold();box.classList.add("rg");
   mark(".hsl",o,a);mark(".hsl2",o,b);put(dt,o,a);put(dt2,o,b);
   const r=sv.querySelector(".hsr");r.setAttribute("x",Math.min(o.X(a),o.X(b)));r.setAttribute("width",Math.abs(o.X(b)-o.X(a)));
   sv.querySelector(".hss").setAttribute("d",o.D.slice(a,b+1).map((p,j)=>(j?"L":"M")+o.X(a+j).toFixed(1)+" "+o.Y(p.s).toFixed(1)).join(""));
   const A=o.D[a],B=o.D[b],d=B.s-A.s,sg=d>0?"+":d<0?"−":"",iso=t=>"\u2066"+t+"\u2069",
    diff=iso(sg+hsv(o.c,Math.abs(d))),pc=iso(sg+f(Math.abs(d)/A.s*100,2)+"%");
   tip.textContent=diff+" · "+pc;tip.style.left=Math.max(17,Math.min(83,(o.X(a)+o.X(b))/2/o.W*100))+"%";
   if(a+"-"+b!==li){li=a+"-"+b;window.setBig(big,hsv(o.c,B.s));
    kk.textContent=(RTL?"من ":"From ")+day(A)+(RTL?" إلى ":" to ")+day(B);
    hb.textContent=(RTL?"كان ":"was ")+iso(hsv(o.c,A.s))+" · "+(d>0?(RTL?"طلع ":"up "):d<0?(RTL?"نزل ":"down "):(RTL?"ما تغيّر ":"no change "))+(d?iso(hsv(o.c,Math.abs(d)))+" ("+pc+")":"");
    if(navigator.vibrate)try{navigator.vibrate(4)}catch(_){}}};
  const show=cx=>{const o=box._d;if(!o)return;
   const i=at(o,cx),p=o.D[i];hold();
   const x=o.X(i)/o.W*100;mark(".hsl",o,i);
   put(dt,o,i);tip.style.left=Math.max(12,Math.min(88,x))+"%";
   const ds=day(p),last=o.D[o.D.length-1].s,ch=(p.s-last)/last*100,isT=i===o.D.length-1;
   tip.textContent=isT?(RTL?"اليوم":"Today"):ds;
   if(i!==li){li=i;window.setBig(big,hsv(o.c,p.s));kk.textContent=TX.rateOf(HC[o.c][0])+(isT?TX.in_damascus_market_sell:(RTL?" يوم ":" on ")+ds);
    hb.textContent=isT?(RTL?"سعر اليوم":"Today's rate"):(RTL?"الفرق عن اليوم ":"vs today ")+(ch>0?"+":"")+f(ch,2)+"%";if(navigator.vibrate)try{navigator.vibrate(4)}catch(_){}}};
  const P=new Map();let two=false;
  const end=()=>{P.clear();two=false;li=-1;if(!sav)return;big.innerHTML=sav[0];kk.textContent=sav[1];hb.textContent=sav[2];sav=null;box.classList.remove("on","rg");
   const o=box._d;if(o){const n=o.D.length-1;dt.style.left=(o.X(n)/o.W*100)+"%";dt.style.top=(o.Y(o.D[n].s)/o.H*100)+"%"}setTimeout(()=>{window.SCRUB=false},50)};
  const area=box.querySelector(".hsw");
  /* once a second finger has touched, the span stays until both fingers lift */
  const draw=()=>{const x=[...P.values()];if(x.length>1){if(!two){two=true;li=-1}range(x[0],x[1])}else if(x.length&&!two)show(x[0])};
  area.addEventListener("pointerdown",e=>{if(e.isPrimary&&P.size)end();P.set(e.pointerId,e.clientX);try{area.setPointerCapture(e.pointerId)}catch(_){}draw()});
  area.addEventListener("pointermove",e=>{if(P.has(e.pointerId)){P.set(e.pointerId,e.clientX);draw()}else if(e.pointerType==="mouse"&&!P.size)show(e.clientX)});
  const up=e=>{if(P.delete(e.pointerId)&&!P.size)end()};
  area.addEventListener("pointerup",up);area.addEventListener("pointercancel",up);area.addEventListener("pointerleave",()=>{if(!P.size)end()});
  /* keep iPhone from zooming or scrolling the page while two fingers are on the chart */
  for(const n of["touchstart","touchmove"])area.addEventListener(n,e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
  area.addEventListener("gesturestart",e=>e.preventDefault());
 }
 try{hScrub()}catch(_){}
}
/* keep the finished top of the page, so the next visit paints it at once instead of filling it in (restored by the script in Hero.astro) */
if(window.self===window.top){const h=document.documentElement,save=()=>{
  if(!live||manual||old||hc!=="USD"||h.classList.contains("ld")||document.querySelector("#hsc.on,#hsc canvas,#hUsd.odo"))return;
  const o={};for(const id of window.TOPIDS){const e=$(id);if(!e||!e.innerHTML)return;o[id]=e.innerHTML}
  try{localStorage.setItem("syp-top-v1",JSON.stringify({k:window.TOPK,d:new Date().toDateString(),t:h.dataset.theme,dot:document.querySelector(".hsd").style.cssText,h:o}))}catch(e){}};
 setInterval(()=>{if(!document.hidden)save()},4000)}
/* gold dust: when the dollar, euro or lira is clearly down today, its number sheds gold for a second (canvas, removed after) */
{const DROP=-.5,FORCE=/[?&]dust=1/.test(location.search),CUR=["USD","EUR","TRY"],seen=new Set();let tm=0,sel=null;
 const down=c=>FORCE||(+((val(c)||[])[2])<=DROP);
 function dust(el){
  const r=el.getBoundingClientRect(),vw=document.documentElement.clientWidth;
  if(!r.width||r.bottom<0||r.top>innerHeight)return false;
  const cs=getComputedStyle(el),txt=el.textContent.trim(),q=Math.min(2,devicePixelRatio||1),
   o=document.createElement("canvas"),ox=o.getContext("2d",{willReadFrequently:true});if(!ox||!txt)return false;
  const ow=o.width=Math.ceil(r.width),oh=o.height=Math.ceil(r.height);
  ox.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;ox.textAlign="center";ox.textBaseline="middle";ox.direction="ltr";ox.fillText(txt,ow/2,oh/2,ow);
  const px=ox.getImageData(0,0,ow,oh).data,big=r.height>50,st=big?3:2,P=[];
  for(let y=0;y<oh;y+=st)for(let x=0;x<ow;x+=st)if(px[(y*ow+x)*4+3]>128&&Math.random()<.6)
   P.push([x,y,(Math.random()-.5)*(big?110:50),-Math.random()*(big?80:40)+10,Math.random()*.25+x/ow*.25,(big?1:.7)+Math.random()*(big?1.6:1),Math.random()*3|0]);
  if(!P.length)return false;
  const L=Math.min(50,Math.max(0,r.left)),R=Math.min(50,Math.max(0,vw-r.right)),T=60,B=110,w=ow+L+R,h=oh+T+B,
   c=document.createElement("canvas"),x=c.getContext("2d"),col=["#fff1c4","#e8c97a","#c9a44a"];
  c.width=w*q;c.height=h*q;c.className="gdust";c.setAttribute("aria-hidden","true");
  c.style.cssText=`position:absolute;left:${r.left-L+scrollX}px;top:${r.top-T+scrollY}px;width:${w}px;height:${h}px;pointer-events:none;z-index:40`;
  document.body.append(c);x.scale(q,q);
  let t0=0;const frame=now=>{if(!t0)t0=now;const t=(now-t0)/1e3;if(t>1.5)return c.remove();x.clearRect(0,0,w,h);
   for(const p of P){const a=t-p[4];if(a<0)continue;x.globalAlpha=Math.max(0,1-a/1.05)*(.75+.25*Math.sin(a*22+p[0]));x.fillStyle=col[p[6]];
    x.fillRect(L+p[0]+p[2]*a,T+p[1]+p[3]*a+90*a*a,p[5],p[5])}
   requestAnimationFrame(frame)};
  requestAnimationFrame(frame);return true}
 function run(){
  const big=$("hUsd");
  if(!live||window.SCRUB||document.hidden||big.classList.contains("odo")||document.documentElement.classList.contains("ld")){tm=setTimeout(run,400);return}
  const once=(k,el)=>{if(el&&!seen.has(k)&&dust(el))seen.add(k)};
  for(const c of CUR){const v=val(c);if(!v||!down(c))continue;
   once("t"+c+v[1],document.querySelector(`#tiles .tl[data-c="${c}"] .tb i:last-child b`));
   if(c===hc)once("b"+c+v[1],big)}}
 const queue=ms=>{clearTimeout(tm);tm=setTimeout(run,ms)};
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const _hd=hero;hero=function(){_hd();
   /* picking a currency tile that is down sheds again */
   if(sel&&sel!==hc){const v=val(hc);if(v)seen.delete("b"+hc+v[1])}sel=hc;queue(1100)};
  queue(1100)}}

/* the two zeros: switching to the new lira they break off the big number and scatter, switching back they gather again */
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
 function zeros(r,cs,gather){
  const vw=document.documentElement.clientWidth,q=Math.min(2,devicePixelRatio||1),font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,
   o=document.createElement("canvas"),ox=o.getContext("2d",{willReadFrequently:true});if(!ox||!r.width)return;
  ox.font=font;const zw=Math.ceil(ox.measureText("00").width),zh=Math.ceil(r.height);if(!zw||!zh)return;
  o.width=zw;o.height=zh;ox.font=font;ox.textBaseline="middle";ox.direction="ltr";ox.fillText("00",0,zh/2);
  const px=ox.getImageData(0,0,zw,zh).data,P=[];
  for(let y=0;y<zh;y+=3)for(let x=0;x<zw;x+=3)if(px[(y*zw+x)*4+3]>128)P.push([x,y,(Math.random()-.5)*150,-20-Math.random()*90,Math.random()*.2,1.8+Math.random()*1.6,Math.random()*3|0]);
  const left=r.right-zw,L=Math.min(90,Math.max(0,left)),R=Math.min(90,Math.max(0,vw-r.right)),T=110,B=130,w=zw+L+R,h=zh+T+B,
   c=document.createElement("canvas"),x=c.getContext("2d"),col=["#fff1c4","#e8c97a","#c9a44a"];
  c.width=w*q;c.height=h*q;c.className="gzero";c.setAttribute("aria-hidden","true");
  c.style.cssText=`position:absolute;left:${left-L+scrollX}px;top:${r.top-T+scrollY}px;width:${w}px;height:${h}px;pointer-events:none;z-index:40`;
  document.body.append(c);x.scale(q,q);
  let t0=0;const D=gather?1.1:1.3,frame=now=>{if(!t0)t0=now;const t=(now-t0)/1e3;if(t>D)return c.remove();x.clearRect(0,0,w,h);
   for(const p of P){let a=Math.max(0,t-p[4]),dx,dy,al;
    if(gather){const k=Math.min(1,a/.6),e=1-(1-k)**3;dx=p[2]*(1-e);dy=p[3]*(1-e);al=Math.min(1,k*2)*Math.min(1,Math.max(0,(D-t)/.3))}
    else{dx=p[2]*a;dy=p[3]*a+110*a*a;al=Math.max(0,1-a/1.05)}
    x.globalAlpha=al;x.fillStyle=col[p[6]];x.fillRect(L+p[0]+dx,T+p[1]+dy,p[5],p[5])}
   requestAnimationFrame(frame)};
  requestAnimationFrame(frame)}
 /* on capture: the press is seen before the button changes the number */
 document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("#uNew,#uOld");if(!b||b.getAttribute("aria-pressed")==="true")return;
  const el=$("hUsd"),seenBy=r=>r.bottom>0&&r.top<innerHeight,r=el.getBoundingClientRect();if(!seenBy(r))return;
  document.querySelectorAll("canvas.gzero").forEach(c=>c.remove());
  if(b.id==="uNew")zeros(r,getComputedStyle(el),false);
  else setTimeout(()=>{const n=el.getBoundingClientRect();if(seenBy(n))zeros(n,getComputedStyle(el),true)},60)},true)}

/* today's pulse: the dollar through the day drawn like a heart monitor, one beat per real price change */
{const box=$("pulse"),cv=$("plv"),x=cv&&cv.getContext("2d");
 if(x){
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches,H=96;
  const day=d=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Damascus"}).format(d),
   hm=t=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(t));
  let D=null,W=0,line=[],beats=[],raf=0,vis=false,t0=0,scrolled=0,pick=-1,sig="";
  const times=n=>RTL?(n===1?"مرة وحدة":n===2?"مرتين":n+(n<11?" مرات":" مرة")):(n===1?"once":n===2?"twice":n+" times");
  const text=()=>{const n=beats.length,last=D.pts[D.pts.length-1],d=last.s-D.open,sg=d>0?"+":d<0?"−":"";
   $("plI").textContent=!n?(RTL?"هادي، السعر ما تغيّر":"Calm, no change"):(RTL?"تغيّر السعر "+times(n):"Changed "+times(n))+(d?" · \u2066"+sg+fk(Math.abs(d))+"\u2069":"");
   $("plI").className="pli "+(d>0?"up":d<0?"dn":"");cv.setAttribute("aria-label",$("plT").textContent+": "+$("plI").textContent)};
  /* the line as points; time runs right to left in Arabic, like the other charts */
  function shape(){
   W=cv.parentNode.clientWidth;if(!W||!D)return;const q=Math.min(2,devicePixelRatio||1);cv.width=W*q;cv.height=H*q;x.setTransform(q,0,0,q,0,0);
   const M=H/2,a=Date.parse(D.pts[0].t),b=Date.parse(D.pts[D.pts.length-1].t),span=b-a||1,ch=[];let prev=D.open;
   for(const p of D.pts){if(p.s!==prev){ch.push({t:p.t,s:p.s,d:p.s-prev});prev=p.s}}
   const big=Math.max(...ch.map(c=>Math.abs(c.d)/D.open),.01),bw=Math.min(46,(W-40)/Math.max(1,ch.length));
   let at=ch.map(c=>30+(W-60)*((Date.parse(c.t)-a)/span));
   /* keep beats apart when several changes come minutes from each other */
   for(let i=0;i<at.length;i++)at[i]=Math.max(at[i],i?at[i-1]+bw:bw/2+4);
   for(let i=at.length-1;i>=0;i--)at[i]=Math.min(at[i],i<at.length-1?at[i+1]-bw:W-bw/2-4);
   const P=[[0,M]];beats=ch.map((c,i)=>{const k=bw/46,h=12+26*Math.abs(c.d)/D.open/big,s=c.d>0?1:-1,m=at[i];
    for(const[dx,dy]of[[-20,0],[-15,-4],[-11,0],[-6,0],[-3,-5],[0,h],[4,-h*.35],[7,0],[11,0],[15,6],[20,0]])P.push([m+dx*k,M-dy*s]);
    return{...c,x:m,y:M-h*s}});
   P.push([W,M]);line=RTL?P.map(p=>[W-p[0],p[1]]):P;if(RTL)beats.forEach(c=>c.x=W-c.x)}
  /* u: how far the pen has gone, 0..1 along the time axis */
  function paint(u){
   const s=getComputedStyle(box),base=s.getPropertyValue("--pl").trim()||"#c9a44a",M=H/2;
   x.clearRect(0,0,W,H);x.lineJoin=x.lineCap="round";x.lineWidth=2;
   const at=px=>RTL?W-px:px,end=u*W;let head=[at(0),M];
   const stroke=alpha=>{x.globalAlpha=alpha;
    for(let i=1;i<line.length;i++){let[ax,ay]=line[i-1],[bx,by]=line[i];const ad=at(ax),bd=at(bx);if(ad>=end)break;
     if(bd>end){const k=(end-ad)/(bd-ad||1);bx=ax+(bx-ax)*k;by=ay+(by-ay)*k}
     const c=beats.find(c=>Math.abs((ax+bx)/2-c.x)<23);x.strokeStyle=c?(c.d>0?"#e4626f":"#3fae7c"):base;
     x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();head=[bx,by]}
    x.globalAlpha=1};
   stroke(1);
   const g=x.createRadialGradient(head[0],head[1],0,head[0],head[1],13);g.addColorStop(0,"rgba(246,226,166,.95)");g.addColorStop(1,"rgba(246,226,166,0)");
   x.fillStyle=g;x.beginPath();x.arc(head[0],head[1],13,0,7);x.fill();x.fillStyle=base;x.beginPath();x.arc(head[0],head[1],3,0,7);x.fill();
   x.font="12px "+getComputedStyle(document.body).fontFamily;x.fillStyle=s.color;x.textBaseline="bottom";x.direction=RTL?"rtl":"ltr";
   x.globalAlpha=.65;x.textAlign=RTL?"right":"left";x.fillText(hm(D.pts[0].t),at(2),H);x.textAlign=RTL?"left":"right";x.fillText(hm(D.pts[D.pts.length-1].t),at(W-2),H);x.globalAlpha=1;
   const c=beats[pick];if(c){const t=hm(c.t)+" · "+fk(c.s);x.textBaseline="top";x.textAlign="center";x.direction="ltr";const tw=x.measureText(t).width;x.fillText(t,Math.max(tw/2,Math.min(W-tw/2,c.x)),0)}}
  const loop=now=>{raf=0;if(!vis||!D)return;if(!t0)t0=now;
   /* 3s to draw, 4s still; nothing is repainted while the page scrolls */
   const t=((now-t0)/1e3)%7;if(now-scrolled>160&&(t<3.2||pick>=0))paint(Math.min(1,t/3));raf=requestAnimationFrame(loop)};
  const start=()=>{if(!D)return;if(still){paint(1);return}if(vis&&!raf)raf=requestAnimationFrame(loop)};
  addEventListener("scroll",()=>{scrolled=performance.now()},{passive:true});
  cv.addEventListener("pointerdown",e=>{const px=e.clientX-cv.getBoundingClientRect().left;let best=-1,bd=34;beats.forEach((c,i)=>{const d=Math.abs(c.x-px);if(d<bd){bd=d;best=i}});pick=best;t0=performance.now()-3200;paint(1)});
  let rt=0;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(D&&cv.parentNode.clientWidth!==W){shape();paint(1)}},150)});
  async function load(){
   try{const j=await window.R963("history?code=USD&city=damascus&range=1d");
    const all=(j.points||[]).filter(p=>+p.sell>0&&!isNaN(Date.parse(p.t))).map(p=>({t:p.t,s:+p.sell})).sort((a,b)=>Date.parse(a.t)-Date.parse(b.t));
    if(!all.length)return;const dd=day(new Date(all[all.length-1].t)),pts=all.filter(p=>day(new Date(p.t))===dd);
    const k=dd+pts.length+pts[pts.length-1].s;if(k===sig)return;
    const prev=(HIST.USD||[]).filter(p=>p.d<dd&&+p.s>0).pop();sig=k;pick=-1;
    D={pts,open:prev?+prev.s:pts[0].s};box.hidden=false;
    $("plT").textContent=dd===day(new Date())?(RTL?"نبض الدولار اليوم":"Today's dollar pulse"):(RTL?"نبض الدولار، آخر يوم فيه أسعار":"Dollar pulse, last day with prices");
    shape();text();t0=0;paint(still?1:0);start()}catch(_){}}
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)start()}).observe(cv);
  setTimeout(load,900);setInterval(()=>{if(!document.hidden)load()},3e5)}}
window.LS=()=>S;window.LF=f;window.CPXK=c=>!!CPX[c];window.LH=()=>HIST;window.LFK=fk;
}

(function(){const t=document.getElementById("allc");if(t)t.addEventListener("click",()=>{const o=document.querySelector(".ct").classList.toggle("open");t.setAttribute("aria-expanded",o);t.textContent=o?t.dataset.l:t.dataset.m});
 const bn=[...document.querySelectorAll(".bnav a")];if(!bn.length)return;const tg=bn.map(x=>document.querySelector(x.getAttribute("href")));let lock=0,rq=0;
 const tn=[...document.querySelectorAll(".tnav a")];const set=i=>{bn.forEach((x,j)=>x.classList.toggle("on",j===i));const h=bn[i]&&bn[i].getAttribute("href");tn.forEach(x=>x.classList.toggle("on",x.getAttribute("href")===h))};
 const upd=()=>{rq=0;if(Date.now()<lock)return;const y=innerWidth>=1000?120:innerHeight*.35;let k=0,bt=-1e9;tg.forEach((s,i)=>{const t=s?s.getBoundingClientRect().top:1e9;if(t<=y&&t>bt){bt=t;k=i}});const end=k?tg[k].getBoundingClientRect().bottom:0;if(k===1&&end<=y)k=0;else if(k>1&&end<=(innerWidth>=1000?y:innerHeight*.5))k=-1;set(k)};
 addEventListener("scroll",()=>{if(!rq)rq=requestAnimationFrame(upd)},{passive:true});
 bn.forEach((x,i)=>x.addEventListener("click",ev=>{ev.preventDefault();const s=tg[i];if(i===0)scrollTo({top:0,behavior:"smooth"});else if(s)s.scrollIntoView({behavior:"smooth",block:"start"});set(i);lock=Date.now()+900;setTimeout(upd,950)}));requestAnimationFrame(upd)})();
/* the bottom bar slides away while you scroll down and comes back as soon as you scroll up */
(function(){const bn=document.querySelector(".bnav");if(!bn)return;let last=0,acc=0,rq=0,hold=0;const show=v=>bn.classList.toggle("away",!v);
 const upd=()=>{rq=0;const y=Math.max(0,scrollY),d=y-last;last=y;if(Date.now()>=hold&&y<60){acc=0;show(0);return}
  if(Date.now()<hold||y<300||y+innerHeight>=document.documentElement.scrollHeight-80){acc=0;show(1);return}
  acc=(d>0)===(acc>0)?acc+d:d;if(acc>24)show(0);else if(acc<-12)show(1)};
 addEventListener("scroll",()=>{if(!rq)rq=requestAnimationFrame(upd)},{passive:true});
 addEventListener("click",e=>{if(e.target.closest&&e.target.closest("a[href^='#'],.bnav")){hold=Date.now()+1200;show(1)}},true);
 bn.addEventListener("focusin",()=>show(1));rq=requestAnimationFrame(upd)})();
/* ٣ كبسولة منزلقة بالشريط السفلي */
(function(){const bn=document.querySelector(".bnav");if(!bn)return;const p=document.createElement("span");p.className="bpill";p.setAttribute("aria-hidden","true");bn.prepend(p);bn.classList.add("hasp");
 const mv=()=>{const a=bn.querySelector("a.on");if(!a){p.style.opacity=0;return}const br=bn.getBoundingClientRect(),r=a.getBoundingClientRect();p.style.opacity=1;p.style.width=r.width+"px";p.style.height=r.height+"px";p.style.transform=`translate(${r.left-br.left-bn.clientLeft}px,${r.top-br.top-bn.clientTop}px)`};
 new MutationObserver(mv).observe(bn,{subtree:true,attributes:true,attributeFilter:["class"]});addEventListener("resize",mv);mv();setTimeout(()=>{mv();p.classList.add("rdy")},60)})();

if("scrollRestoration" in history)history.scrollRestoration="manual";if(/^#(top|conv|goldsec|fxsec)$/.test(location.hash)){const h0=location.hash;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}addEventListener("load",()=>setTimeout(()=>{const e=h0!=="#top"&&document.querySelector(h0);if(e)e.scrollIntoView();else scrollTo(0,0)},0))}scrollTo(0,0);

document.querySelectorAll(".tnav a,.fl2 a[href^='#']").forEach(x=>x.addEventListener("click",e=>{const h=x.getAttribute("href"),s=document.querySelector(h);if(!s)return;e.preventDefault();if(h==="#top")scrollTo({top:0,behavior:"smooth"});else s.scrollIntoView({behavior:"smooth",block:"start"})}));
document.querySelectorAll(".fl2 [data-go]").forEach(x=>x.addEventListener("click",()=>{const t=document.getElementById(x.dataset.go);if(t)t.click()}));
if(document.getElementById("inst").hidden){const fi=document.querySelector('.fl2 [data-go="inst"]');if(fi)fi.hidden=true}
// السعر الكبير بيعد من آخر سعر شافو الزائر للسعر الجديد، وبس إذا تغيّر
(function(){let SEEN=null;try{SEEN=JSON.parse(localStorage.getItem("syp-seen-v1")||"null")}catch(_){}
const visitFx=(e,dl)=>{e.classList.remove("fup","fdn");void e.offsetWidth;e.classList.add(dl>0?"fup":"fdn");setTimeout(()=>e.classList.remove("fup","fdn"),1800)};
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let done=false;
const go=()=>{if(done)return;done=true;const e=document.getElementById("hUsd");if(!e||!SEEN||!SEEN.v||!window.LHC)return;
const c=LHC(),ps=+SEEN.v[c],raw=+(LVAL(c)||[])[1],t=e.textContent,m=t.match(/[\d,]+(\.\d+)?/);if(!m||!(ps>0&&raw>0)||Math.abs(raw-ps)<0.005||raw/ps>=1.5||raw/ps<=.66)return;
const D=1800,dec=(m[1]||"").length-(m[1]?1:0),fin=+m[0].replace(/,/g,"");window.ODO(e,t.replace(m[0],(ps*fin/raw).toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec})),t,D);setTimeout(()=>visitFx(e,raw-ps),D)};
const h=document.documentElement;if(h.classList.contains("ld")){new MutationObserver((_,o)=>{if(!h.classList.contains("ld")){o.disconnect();go()}}).observe(h,{attributes:true,attributeFilter:["class"]})}else go()})();

/* everything below only decorates the page: run it in a second task, so the browser can paint and take taps in between */
setTimeout(()=>{

// زجاج: الشريط الفوقاني بيصير شفاف وقت تنزل، ولمعة المربعات بتلحق الماوس
(function(){const h=document.documentElement;const f=()=>h.classList.toggle('glsc',scrollY>10);addEventListener('scroll',f,{passive:true});requestAnimationFrame(f);
document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.tl');if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})})();

// زر المشاركة الواحد: لوحة من تحت
(function(){const g=id=>document.getElementById(id),shs=g("shs"),shd=g("shd"),btn=g("shb");if(!shs||!btn)return;
const SL={p:(s,b)=>TX.usd_in_damascus_sell+s+TX.buy_3+b,cp:TX.copy_text,ok:TX.copied,t:TX.syrian_pound_rate_today};
let last=null;const open=()=>{last=document.activeElement;try{shareLinks()}catch(e){}const S0=window.LS&&LS(),U=S0&&S0.cur&&S0.cur.USD;g("shP").textContent=U?SL.p(LF(U[1]),LF(U[0])):"";
 shd.hidden=false;shs.hidden=false;window.SHPV&&window.SHPV();requestAnimationFrame(()=>{shd.classList.add("on");shs.classList.add("on")});document.documentElement.classList.add("shon");setTimeout(()=>{const a=shs.querySelector("a,button:not([hidden])");a&&a.focus({preventScroll:true})},250)};
const close=()=>{shd.classList.remove("on");shs.classList.remove("on");shs.style.transform="";document.documentElement.classList.remove("shon");setTimeout(()=>{shd.hidden=true;shs.hidden=true},320);last&&last.focus&&last.focus({preventScroll:true})};
btn.onclick=open;shd.onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape"&&!shs.hidden)close()});
shs.querySelectorAll("#wa,#tgm").forEach(a=>a.addEventListener("click",()=>setTimeout(close,200)));g("img").addEventListener("click",close);
const url=()=>window.self===window.top?location.href.split("#")[0]:"";
g("shcp").onclick=async()=>{const t=shareText();try{await navigator.clipboard.writeText(t)}catch(e){const x=document.createElement("textarea");x.value=t;document.body.append(x);x.select();try{document.execCommand("copy")}catch(_){}x.remove()}g("shcpT").textContent=SL.ok;setTimeout(()=>{g("shcpT").textContent=SL.cp},1600)};
if(navigator.share&&window.self===window.top){g("nsh").hidden=false;g("nsh").onclick=async()=>{try{await navigator.share({title:SL.t,text:shareText(),url:url()||undefined});close()}catch(e){}}}
let y0=null;shs.addEventListener("touchstart",e=>{y0=e.touches[0].clientY;shs.style.transition="none"},{passive:true});
shs.addEventListener("touchmove",e=>{if(y0==null)return;const d=Math.max(0,e.touches[0].clientY-y0);shs.style.transform="translateY("+d+"px)"},{passive:true});
shs.addEventListener("touchend",e=>{if(y0==null)return;const d=e.changedTouches[0].clientY-y0;y0=null;shs.style.transition="";if(d>80)close();else shs.style.transform=""});
})();

// الأقسام بتطلع بنعومة وقت تنزل
(function(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const els=[...document.querySelectorAll("main section")].filter(e=>e.getBoundingClientRect().top>innerHeight*.9);
els.forEach(e=>e.classList.add("rv"));const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{rootMargin:"0px 0px -8% 0px"});els.forEach(e=>io.observe(e));
setTimeout(()=>els.forEach(e=>e.classList.add("in")),8000)})();
/* v38 لمسات جمالية */
(function(){const D=document,H=D.documentElement;
 /* ٢ خط التقدّم */
 const sp=D.createElement("div");sp.id="sprog";sp.setAttribute("aria-hidden","true");D.body.appendChild(sp);let rq=0;
 const up=()=>{rq=0;const m=H.scrollHeight-innerHeight;sp.style.transform="scaleX("+(m>0?Math.min(1,scrollY/m):0)+")"};addEventListener("scroll",()=>{if(!rq)rq=requestAnimationFrame(up)},{passive:true});addEventListener("resize",up);up();
 /* ٣ توهّج بيتنفّس */
 const hero=D.querySelector(".hero");if(hero&&!hero.querySelector(".hglow")){const g=D.createElement("div");g.className="hglow";g.setAttribute("aria-hidden","true");hero.prepend(g)}
 /* ٤ أيقونات العناوين */
 /* v99 one icon set (thin gold line), picked by section, not by order: sections load lazily */
 const NI={calc:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><rect x="8" y="6" width="8" height="3.5" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01"/>',
  tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  coins:'<circle cx="9" cy="9" r="6"/><circle cx="15" cy="15" r="6"/><path d="M9 6.5v5M7.5 8h3"/>',
  gold:'<path d="M2.5 19l2.5-6h14l2.5 6z"/><path d="M7 13l2-5h6l2 5"/><path d="M10 5.5l.8-2M14 5.5l-.8-2M12 5V2.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  chart:'<path d="M3 20h18"/><path d="M4 16l4.5-5 4 3L20 6"/><path d="M15.5 6H20v4.5"/>'};
 const P=(d)=>`<span class="hic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
 const MAP=[["#conv h2","calc"],["section:has(#cards) h2","tag"],["#fxsec h2","coins"],["#goldsec h2","gold"],["#mclk h2","clock"],["#tp2 h2","pin"],["section.story h2","chart"]];
 const setIc=()=>{for(const[sel,k]of MAP){let h;try{h=D.querySelector(sel)}catch(_){continue}if(!h||h.dataset.ic===k||h.closest(".modal,#imod,#smod,dialog"))continue;h.dataset.ic=k;const o=h.querySelector(".hic");if(o)o.remove();h.insertAdjacentHTML("afterbegin",P(NI[k]));h.classList.add("hih")}};
 setIc();{let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;setIc()})}).observe(D.querySelector("main")||D.body,{childList:true,subtree:true})}
 /* ٥ لمعة الدهب */
 const gs=D.getElementById("gold");if(gs&&"IntersectionObserver" in window)new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){gs.classList.add("shn");o.disconnect()}},{threshold:.3}).observe(gs);
 /* ٦ فوتر */
 /* footer eagle watermark removed 18 Dec (Lira963 rebrand) */
})();
/* v39 ٢ فتح الأقسام بنعومة + ٣ الكروت ورا بعض */
(function(){const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!RM)document.querySelectorAll("details").forEach(d=>{const s=d.querySelector(":scope>summary");if(!s)return;let an=null;
  s.addEventListener("click",e=>{if(e.defaultPrevented)return;e.preventDefault();if(an)an.cancel();d.style.overflow="hidden";const h0=d.offsetHeight;
   if(!d.open){d.open=true;const h1=d.offsetHeight;an=d.animate({height:[h0+"px",h1+"px"]},{duration:340,easing:"cubic-bezier(.2,.8,.2,1)"});d.classList.add("opn")}
   else{const h1=s.offsetHeight+(parseFloat(getComputedStyle(d).paddingTop)||0)+(parseFloat(getComputedStyle(d).paddingBottom)||0)+(parseFloat(getComputedStyle(d).borderTopWidth)||0)*2;an=d.animate({height:[h0+"px",h1+"px"]},{duration:260,easing:"cubic-bezier(.4,0,.6,1)"});d.classList.remove("opn");an.onfinish=()=>{d.open=false}}
   an.addEventListener("finish",()=>{d.style.overflow="";an=null});an.addEventListener("cancel",()=>{d.style.overflow=""})})});
 if(RM||!("IntersectionObserver" in window))return;
 ["#gold","#notes","#cards",".ct tbody","#other"].forEach(sel=>{const el=document.querySelector(sel);if(!el||el.dataset.stg)return;el.dataset.stg=1;el.classList.add("stw");
  new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();[...el.children].forEach((c,i)=>c.style.setProperty("--si",Math.min(i,8)));el.classList.remove("stw");el.classList.add("stg");setTimeout(()=>{el.classList.remove("stg")},1600)}},{threshold:.15,rootMargin:"0px 0px -8% 0px"}).observe(el)})})();

// حركة ناعمة للأرقام لما تتبدّل الليرة الجديدة/القديمة
(function(){const SEL="#hUsd,#hBuy,.tiles b,#cards .bs b,#cards .ofr b,#other td b,#gold .bs b,.oout b";
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const RX=/\d[\d,]*(\.\d+)?/;
const num=t=>{const m=t.match(RX);return m?+m[0].replace(/,/g,""):NaN};
let G=0;document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("#uNew,#uOld");if(!b||b.getAttribute("aria-pressed")==="true")return;const g=++G;window.SWT=performance.now();
 const before=[...document.querySelectorAll(SEL)].map(e=>num(e.textContent));
 requestAnimationFrame(()=>{if(g!==G)return;const els=[...document.querySelectorAll(SEL)];const t0=performance.now(),D=650;
  els.forEach((e,i)=>{const t=e.textContent,m=t.match(RX);if(!m)return;const to=+m[0].replace(/,/g,""),fr=before[i];if(!(fr>0)||!(to>0)||fr===to)return;
   const dec=m[1]?m[1].length-1:0,fmt=v=>v.toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec});let last=null;
   const st=()=>{if(g!==G||e.textContent!==(last===null?t:last))return;const q=Math.min(1,Math.max(0,performance.now()-t0)/D),k=1-Math.pow(1-q,3);
    const s=q<1?t.replace(m[0],fmt(Math.exp(Math.log(fr)+(Math.log(to)-Math.log(fr))*k))):t;
    if(e.id==="hUsd"&&window.setBig)setBig(e,s);else e.textContent=s;last=e.textContent;if(q<1)requestAnimationFrame(st)};
   requestAnimationFrame(st)})})},true)})();

// نسخ السعر بكبسة
(function(){const SEL="#hUsd,#res,#other td b,#gold .bs b,#cards .bs b,#cards .ofr b,.oout b";
let tw=null,tm=0;const toast=v=>{if(!tw){tw=document.createElement("div");tw.className="cptst";tw.setAttribute("role","status");tw.setAttribute("aria-live","polite");document.body.appendChild(tw)}
 tw.textContent=(RTL?"انتسخ ✓ ":"Copied ✓ ")+v;tw.classList.remove("on");void tw.offsetWidth;tw.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>tw.classList.remove("on"),1600)};
const cp=v=>{if(navigator.clipboard&&isSecureContext)return navigator.clipboard.writeText(v);return new Promise((ok,no)=>{const a=document.createElement("textarea");a.value=v;a.setAttribute("readonly","");a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy")?ok():no()}catch(e){no(e)}a.remove()})};
const mark=()=>document.querySelectorAll(SEL).forEach(e=>{if(!e.dataset.cp){e.dataset.cp="1";e.title=RTL?"اكبس لتنسخ الرقم":"Tap to copy";e.classList.add("cpn")}});
mark();new MutationObserver(()=>{if(!mark.q){mark.q=1;requestAnimationFrame(()=>{mark.q=0;mark()})}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",ev=>{const e=ev.target.closest&&ev.target.closest(SEL);if(!e||getSelection().toString())return;const m=e.textContent.match(/\d[\d,]*(\.\d+)?/);if(!m)return;
 const v=m[0].replace(/,/g,"");cp(v).then(()=>{toast(m[0]);e.classList.remove("cpf");void e.offsetWidth;e.classList.add("cpf")}).catch(()=>{})})})();

// شو يعني 875؟ لوحة الدمغات
(function(){const b=document.getElementById("g875"),s=document.getElementById("gsh"),d=document.getElementById("gshd");if(!b||!s)return;let last=null;
const open=()=>{last=document.activeElement;d.hidden=false;s.hidden=false;requestAnimationFrame(()=>{d.classList.add("on");s.classList.add("on")});setTimeout(()=>s.querySelector("a").focus({preventScroll:true}),300)};
const close=()=>{d.classList.remove("on");s.classList.remove("on");setTimeout(()=>{d.hidden=true;s.hidden=true},320);last&&last.focus&&last.focus({preventScroll:true})};
b.onclick=open;d.onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape"&&!s.hidden)close()});
let y0=null;s.addEventListener("touchstart",e=>{y0=e.touches[0].clientY},{passive:true});s.addEventListener("touchend",e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>70)close();y0=null},{passive:true})})();
(function(){const m=document.querySelector(".gshm"),d=document.getElementById("gshD");if(!m||!d)return;
m.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;m.querySelectorAll("button").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on)});d.textContent=b.dataset.d;d.style.animation="none";void d.offsetWidth;d.style.animation=""})})();

/* v52 top ticker: sell rates scrolling above the nav, rebuilt when live data changes */
(()=>{const R=document.getElementById("tkrR");if(!R||!window.LS)return;
const N=RTL?{USD:"الدولار",EUR:"اليورو",TRY:"التركي",SAR:"الريال السعودي",AED:"الدرهم",GBP:"الإسترليني",JOD:"الدينار الأردني",QAR:"الريال القطري",KWD:"الدينار الكويتي",EGP:"المصري",IQD:"العراقي",CAD:"الكندي",SEK:"السويدي",CHF:"الفرنك",G21:"غرام 21",G18:"غرام 18",G24:"غرام 24",GLR:"الليرة الدهب"}
 :{USD:"Dollar",EUR:"Euro",TRY:"Turkish lira",SAR:"Saudi riyal",AED:"UAE dirham",GBP:"Sterling",JOD:"Jordan dinar",QAR:"Qatar riyal",KWD:"Kuwait dinar",EGP:"Egypt pound",IQD:"Iraq dinar",CAD:"Canada dollar",SEK:"Swedish krona",CHF:"Swiss franc",G21:"Gold 21K",G18:"Gold 18K",G24:"Gold 24K",GLR:"Gold lira"};
const C=["USD","EUR","G21","TRY","SAR","AED","GBP","G18","G24","JOD","QAR","KWD","EGP","IQD","CAD","SEK","CHF","GLR"];let key="";
const it=(c,r)=>{const g=/^G(\d|LR)/.test(c),v=+r[1],ch=+r[2]||0,d=g||v>=1000?0:v<1?4:v<10?3:2;
 return `<span class="ti"><i class="fg ${g?"ing":"fg-"+c}">${g?(c==="GLR"?"L":c.slice(1)):""}</i><span class="tn">${N[c]}</span><span class="tv">${LF(v,d)}</span>${Math.abs(ch)>=.05?`<span class="tc ${ch>0?"u":"d"}">${ch>0?"▲":"▼"} ${LF(Math.abs(ch),1)}%</span>`:""}</span>`};
const fill=()=>{const S=LS(),rows=C.map(c=>[c,(/^G(\d|LR)/.test(c)?S.gold:S.cur)[c]]).filter(x=>x[1]&&+x[1][1]>0),k=JSON.stringify(rows);if(k===key)return;key=k;
 const g=rows.map(x=>it(x[0],x[1])).join("");R.innerHTML=g+g+g+g;run()};
let A=null;const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const run=()=>{if(still)return;const p=A?(A.currentTime||0)/A.effect.getTiming().duration%1:0;if(A)A.cancel();
 const w=R.scrollWidth/2;if(!w)return;const dur=Math.max(30,w/45)*1000;
 A=R.animate([{transform:"translateX(0)"},{transform:`translateX(${RTL?50:-50}%)`}],{duration:dur,iterations:Infinity,easing:"linear"});A.currentTime=p*dur};
const T=document.getElementById("tkr");T.addEventListener("mouseenter",()=>A&&A.pause());T.addEventListener("mouseleave",()=>A&&A.play());
addEventListener("pageshow",()=>A&&A.play());document.addEventListener("visibilitychange",()=>{if(!document.hidden&&A)A.play()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(key)run()});
window.TKR=fill;requestAnimationFrame(()=>setTimeout(fill,0));setInterval(fill,4000)})();

/* v59 graphics 2: skyline in share image, gold drawings, 7-day lines in currency table */
{
const GILL={G21:'<ellipse cx="24" cy="26" rx="16" ry="7"/><ellipse cx="24" cy="22" rx="16" ry="7"/><path d="M8 22v4M40 22v4"/>',
 G18:'<circle cx="24" cy="29" r="11"/><circle cx="24" cy="29" r="7.5" opacity=".55"/><path d="M19 14l5-6 5 6-5 5z"/><path d="M21.5 18.5 24 19l2.5-.5"/>',
 G24:'<path d="M6 34l6-14h24l6 14z"/><path d="M12 20l4-6h16l4 6"/><path d="M14 28h20" opacity=".55"/>',
 GLR:'<ellipse cx="24" cy="34" rx="14" ry="5"/><path d="M10 34v-5M38 34v-5"/><ellipse cx="24" cy="29" rx="14" ry="5"/><circle cx="24" cy="17" r="10"/><circle cx="24" cy="17" r="6.5" opacity=".55"/>'};
const gs=document.getElementById("gold");const addG=()=>{const codes=["G21","G18","G24","GLR"].filter(x=>window.LS&&window.LS().gold&&window.LS().gold[x]);gs.querySelectorAll(".c").forEach((c,i)=>{const k=codes[i];if(!k||c.querySelector(".gil"))return;c.insertAdjacentHTML("beforeend",`<svg class="gil" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="gg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e7c2"/><stop offset=".55" stop-color="#c9b88a"/><stop offset="1" stop-color="#988561"/></linearGradient></defs><g fill="none" stroke="url(#gg${i})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GILL[k]}</g></svg>`)})};
if(gs){addG();new MutationObserver(addG).observe(gs,{childList:true})}
const F7=Object.assign({},typeof SPK7==="object"?{USD:SPK7.USD,EUR:SPK7.EUR,TRY:SPK7.TRY}:{});window.F7=F7;let asked=false;
const tb=document.getElementById("other");const drawF=()=>{if(!tb)return;tb.querySelectorAll("tr").forEach(tr=>{const b=tr.querySelector(".shr"),c=b&&b.dataset.c,td=tr.children[3];if(!c||!td)return;const v=(F7[c]||[]).filter(x=>x>0);let sv=td.querySelector(".fx7");if(v.length<3){if(sv)sv.remove();return}
  const W=54,H=18,lo=Math.min(...v),hi=Math.max(...v),pts=v.map((y,i)=>(i*W/(v.length-1)).toFixed(1)+","+(hi>lo?(H-2-(y-lo)/(hi-lo)*(H-4)).toFixed(1):H/2)).join(" "),cl=v[v.length-1]>v[0]?"up":v[v.length-1]<v[0]?"dn":"eq",key=c+pts;
  if(sv&&sv.dataset.k===key)return;if(sv)sv.remove();td.insertAdjacentHTML("afterbegin",`<svg class="fx7 ${cl}" data-k="${key}" viewBox="-2 -2 ${W+4} ${H+4}" aria-hidden="true"><polyline points="${pts}"/><circle cx="${W}" cy="${pts.split(" ").pop().split(",")[1]}" r="2.2"/></svg>`)})};
if(tb){drawF();new MutationObserver(()=>drawF()).observe(tb,{childList:true});
 const go=async()=>{if(asked||location.protocol==="file:"||window.self!==window.top&&!/github\.io|lira963\.com|localhost/.test(location.host))return;asked=true;
  const codes=[...tb.querySelectorAll(".shr")].map(b=>b.dataset.c).filter(c=>c!=="USD"&&c!=="EUR"&&c!=="TRY"||!F7[c]);
  await Promise.all(codes.map(async c=>{try{const h=await window.R963("history?code="+c+"&city=damascus&range=7d"),byDay={};for(const p of h.points||[])byDay[String(p.t).slice(0,10)]=+p.sell;const a=Object.keys(byDay).sort().map(d=>byDay[d]).slice(-7);if(a.length>=3)F7[c]=a}catch(_){}}));drawF()};
 const sec=document.getElementById("fxsec");if(sec&&"IntersectionObserver" in window)new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();go()}},{rootMargin:"300px"}).observe(sec)}
}

/* v60: eagle draw, flip cards, market heat, night shop screen */
{
const G=id=>document.getElementById(id),L=(a,e)=>RTL?a:e;
/* 3. eagle draws itself on first visit */

/* 4. flip USD/EUR cards */
const cs=G("cards"),BK=[L("آخر 30 يوم","Last 30 days"),L("أعلى سعر","Highest"),L("أوطى سعر","Lowest"),L("المعدّل","Average"),L("اكبس لترجع","Tap to flip back"),L("اكبس لتشوف الشهر","Tap for the month"),L("اليوم بين الأدنى والأعلى","Today in the 30-day range")];
const addBk=()=>{if(!cs)return;cs.querySelectorAll(".c2").forEach((el,i)=>{const code=i?"EUR":"USD",h=(window.LH&&window.LH()[code]||[]).slice(-30).map(p=>+p.s).filter(v=>v>0);if(h.length<3)return;
  const now=+window.LS().cur[code][1],hi=Math.max(...h,now),lo=Math.min(...h,now),av=h.reduce((a,b)=>a+b,0)/h.length,pos=hi>lo?Math.max(0,Math.min(100,((now-lo)/(hi-lo))*100)):50,fm=v=>window.LFK(v),old=el.querySelector(".bk");
  if(old){old.querySelectorAll(".bkr b").forEach((b,j)=>{b.textContent=fm([hi,lo,av][j])});const dot=old.querySelector(".bkrg i");if(dot)dot.style.insetInlineStart=pos.toFixed(1)+"%";return}
  el.insertAdjacentHTML("beforeend",`<div class="bk"><span class="kk">${BK[0]}</span><div class="bkr"><span>${BK[1]}</span><b class="up">${fm(hi)}</b></div><div class="bkr"><span>${BK[2]}</span><b class="dn">${fm(lo)}</b></div><div class="bkr"><span>${BK[3]}</span><b>${fm(av)}</b></div><div class="bkrg" aria-label="${BK[6]}"><i style="inset-inline-start:${pos.toFixed(1)}%"></i></div><small>${BK[4]}</small></div><button type="button" class="flb" aria-label="${BK[5]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/></svg></button>`)})};
if(cs){addBk();window.CBK=addBk;new MutationObserver(addBk).observe(cs,{childList:true});
 cs.addEventListener("click",e=>{const c=e.target.closest(".c2");if(!c||!c.querySelector(".bk")||e.target.closest("a"))return;const RMf=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(RMf||!c.animate){c.classList.toggle("flp");return}const up=matchMedia("(hover:hover)").matches&&c.matches(":hover")?"translateY(-5px) ":"",rY=d=>({transform:up+"perspective(900px) rotateY("+d+")"});c.classList.add("flg");c._f=(c._f||0)+1;const a=c.animate([rY("0deg"),rY("90deg")],{duration:170,easing:"ease-in",fill:up?"forwards":"none"});a.onfinish=()=>{c.classList.toggle("flp");const z=c.animate([rY("-90deg"),rY("0deg")],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)",fill:up?"forwards":"none"});a.cancel();z.onfinish=()=>{if(!--c._f)c.classList.remove("flg");z.cancel()}}})}
/* 5. market heat */
const HT=[L("السوق هادي","Calm market"),L("السوق متحرك","Active market"),L("السوق مضطرب","Volatile market")];
const MI=['<path d="M4 14c3-4 5-4 8 0s5 4 8 0"/>','<path d="M3 15l4-5 4 4 4-7 4 5"/>','<path d="M13 3L5 13h6l-1 8 8-11h-6z"/>'];
const heat=()=>{const u=window.LS&&window.LS().cur&&window.LS().cur.USD;if(!u)return;const ch=Math.abs(+u[2]||0),lv=ch<.3?0:ch<1?1:2,upd=document.querySelector(".hero .upd");if(!upd)return;let h=G("mht");if(!h){h=document.createElement("span");h.id="mht";upd.appendChild(h)}h.className="mht l"+lv;h.innerHTML=`<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${MI[lv]}</svg></i>${HT[lv]}`};
heat();{const hu=G("hUpd");if(hu)new MutationObserver(heat).observe(hu,{childList:true,subtree:true,characterData:true})}
/* 6. night shop screen */
const scr=G("scrm");if(scr){const DN=new Intl.DateTimeFormat(RTL?"ar-SY-u-nu-latn":"en-GB",{timeZone:"Asia/Damascus",weekday:"long",day:"numeric",month:"long"});
 const night=()=>{const q=new URLSearchParams(location.search).get("night");const h=+new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",hourCycle:"h23"}).format(new Date());const n=q?q==="1":(h>=18||h<6);scr.classList.toggle("nite",n);let d=G("scDate");if(!d){d=document.createElement("span");d.id="scDate";d.className="scd";const ck=G("scClock");ck&&ck.after(d)}d.textContent=DN.format(new Date())};
 new MutationObserver(()=>{if(!scr.hidden)night()}).observe(scr,{attributes:true,attributeFilter:["hidden"]});setInterval(()=>{if(!scr.hidden)night()},60000)}
}

/* v61 graphics 4: map glow, ripple */
{
const mc=document.getElementById("mapc");const tint=()=>{const S0=window.LS&&window.LS();if(!mc||!S0||!S0.cities)return;const dm=S0.cities.find(c=>c[0]==="damascus"),dv=dm?+dm[2]:0;let i=0;mc.querySelectorAll(".mc").forEach((g,j)=>{const cs=S0.cities.filter(c=>window.CPXK?window.CPXK(c[0]):1),c=cs[j];if(!c)return;g.classList.remove("cu","cd");if(c[0]!=="damascus"&&dv){const d=+c[2]-dv;if(d>0)g.classList.add("cu");else if(d<0)g.classList.add("cd")}g.style.setProperty("--i",i++)})};
if(mc){tint();new MutationObserver(tint).observe(mc,{childList:true})}
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.addEventListener("pointerdown",e=>{const b=e.target.closest(".btn,.cpk,#tiles .tl,.chips button,.spb,.g875,.shb,.seg button,.seg2 button,.allc,.shr,.swap");if(!b)return;const cs=getComputedStyle(b);if(cs.position==="static")b.style.position="relative";b.classList.add("rph");const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,sp=document.createElement("span");sp.className="rpl";sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(sp);const a=sp.animate([{transform:"scale(0)",opacity:.7},{transform:"scale(.75)",opacity:.5,offset:.55},{transform:"scale(1)",opacity:0}],{duration:650,easing:"ease-out"});a.onfinish=()=>sp.remove()},{passive:true});
}

/* v63 modern: mesh, spotlight, tilt, currency sheet, haptics */
{
const G=id=>document.getElementById(id),L=(a,e)=>RTL?a:e,RMm=matchMedia("(prefers-reduced-motion: reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const S0=()=>window.LS&&window.LS()||{},FM=v=>window.LFK?window.LFK(v):v;
/* 2. mesh blobs */
const hg=document.querySelector(".hero .hglow");if(hg&&!hg.querySelector(".mb"))hg.insertAdjacentHTML("beforeend",'<i class="mb mb1"></i><i class="mb mb2"></i><i class="mb mb3"></i>');
/* 3. spotlight border (desktop) */
if(fine&&!RMm){const SEL="#cards .c2,#gold .c,details.rdet,.shc,#tiles .tl";document.addEventListener("pointermove",e=>{const el=e.target.closest&&e.target.closest(SEL);if(!el)return;if(!el.querySelector(":scope>.spot")){if(getComputedStyle(el).position==="static")el.style.position="relative";el.insertAdjacentHTML("beforeend",'<span class="spot" aria-hidden="true"></span>')}const r=el.getBoundingClientRect();el.style.setProperty("--sx",(e.clientX-r.left)+"px");el.style.setProperty("--sy",(e.clientY-r.top)+"px");el.classList.add("spon")},{passive:true});
 document.addEventListener("pointerout",e=>{const el=e.target.closest&&e.target.closest(SEL);if(el&&!el.contains(e.relatedTarget))el.classList.remove("spon")},{passive:true})}
/* 4. tilt: pointer on desktop, device motion on phones */
if(!RMm){const cs=G("cards");const tilt=(x,y)=>{if(!cs)return;cs.querySelectorAll(".c2").forEach(c=>{c.style.setProperty("--tx",x.toFixed(2)+"deg");c.style.setProperty("--ty",y.toFixed(2)+"deg");c.style.setProperty("--gx",(50+y*6)+"%");c.style.setProperty("--gy",(50-x*6)+"%")})};
 if(fine&&cs){cs.addEventListener("pointermove",e=>{const c=e.target.closest(".c2");if(!c)return;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.setProperty("--tx",(-py*8).toFixed(2)+"deg");c.style.setProperty("--ty",(px*8).toFixed(2)+"deg");c.style.setProperty("--gx",(50+px*80)+"%");c.style.setProperty("--gy",(50+py*80)+"%")});cs.addEventListener("pointerleave",()=>tilt(0,0))}
 else if(cs&&"DeviceOrientationEvent" in window){let b0=null,raf=0,lx=0,ly=0;const on=ev=>{if(ev.beta==null)return;if(b0==null)b0=ev.beta;lx=Math.max(-7,Math.min(7,(ev.beta-b0)*.35));ly=Math.max(-7,Math.min(7,ev.gamma*.35));if(!raf)raf=requestAnimationFrame(()=>{raf=0;tilt(-lx,ly)})};
  const start=()=>addEventListener("deviceorientation",on);if(typeof DeviceOrientationEvent.requestPermission==="function"){const ask=()=>{DeviceOrientationEvent.requestPermission().then(r=>{if(r==="granted")start()}).catch(()=>{});cs.removeEventListener("click",ask)};cs.addEventListener("click",ask)}else start()}}
/* 5. currency sheet */
const nmOf=c=>{const b=document.querySelector(`#other .shr[data-c="${c}"],#otherU .shr[data-c="${c}"]`),cn=b&&b.closest("tr").querySelector(".cn");if(!cn)return c;const t=cn.cloneNode(true);t.querySelectorAll(".cd,i,.tag").forEach(x=>x.remove());return t.textContent.trim()};const sd=document.createElement("div");sd.className="shd";sd.hidden=true;const sh=document.createElement("div");sh.className="shs cxs";sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");sh.hidden=true;document.body.append(sd,sh);
const CL=[L("شراء","Buy"),L("مبيع","Sell"),L("آخر 30 يوم","Last 30 days"),L("أعلى","High"),L("أوطى","Low"),L("المعدّل","Average"),L("حوّل بالحاسبة","Convert"),L("سعر السوق بدمشق","Damascus market rate")];
const spark=(v,W,H)=>{const lo=Math.min(...v),hi=Math.max(...v),P=v.map((y,i)=>[(RTL?1-i/(v.length-1):i/(v.length-1))*(W-8)+4,6+(1-(y-lo)/((hi-lo)||1))*(H-14)]),d="M"+P.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L"),up=v[v.length-1]>=v[0],col=up?"#e0705f":"#4cbe82";return `<svg viewBox="0 0 ${W} ${H}" class="cxc"><defs><linearGradient id="cxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${P[P.length-1][0]} ${H}L${P[0][0]} ${H}Z" fill="url(#cxg)"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${P[P.length-1][0]}" cy="${P[P.length-1][1]}" r="4" fill="${col}"/></svg>`};
let last=null;const fill=(c,arr)=>{const r=c==="USDT"?window.UTR&&window.UTR():S0().cur&&S0().cur[c];if(!r)return;const v=(arr||[]).filter(x=>x>0);const st=v.length>2?`<div class="cxst"><div><span>${CL[3]}</span><b dir="ltr">${FM(Math.max(...v))}</b></div><div><span>${CL[4]}</span><b dir="ltr">${FM(Math.min(...v))}</b></div><div><span>${CL[5]}</span><b dir="ltr">${FM(v.reduce((a,b)=>a+b,0)/v.length)}</b></div></div>`:"";
 sh.innerHTML=`<div class="gr" aria-hidden="true"></div><div class="cxh"><i class="fg fg-${c}"></i><div><p class="hh" role="heading" aria-level="2">${nmOf(c)} <span class="cd">${c}</span></p><small>${CL[7]}</small></div></div><div class="cxbs"><div><span>${CL[0]}</span><b dir="ltr">${FM(+r[0])}</b></div><div><span>${CL[1]}</span><b dir="ltr">${FM(+r[1])}</b></div></div>${v.length>2?`<p class="cxl">${CL[2]}</p>`+spark(v,440,120):""}${st}${c==="USDT"?"":`<button type="button" class="btn cxgo">${CL[6]}</button>`}`;
 const gb=sh.querySelector(".cxgo");if(gb)gb.onclick=()=>{close();const fr=G("from");if(fr){fr.value=c;fr.dispatchEvent(new Event("input",{bubbles:true}))}const cv=G("conv");cv&&cv.scrollIntoView({behavior:RMm?"auto":"smooth",block:"center"})}};
const open=c=>{last=document.activeElement;const f7=window.F7&&window.F7[c];fill(c,f7);sd.hidden=false;sh.hidden=false;requestAnimationFrame(()=>{sd.classList.add("on");sh.classList.add("on")});document.documentElement.classList.add("shon");
 const sc=c==="USDT"?(window.UTR&&window.UTR()?window.UTR()[1]/(S0().cur.USD[1]||1):1):1;window.R963("history?code="+(c==="USDT"?"USD":c)+"&city=damascus&range=30d").then(h=>{if(!h||sh.hidden)return;const by={};for(const p of h.points||[])by[String(p.t).slice(0,10)]=+p.sell*sc;const a=Object.keys(by).sort().map(d=>by[d]);if(a.length>2)fill(c,a)}).catch(()=>{})};
const close=()=>{sd.classList.remove("on");sh.classList.remove("on");document.documentElement.classList.remove("shon");setTimeout(()=>{sd.hidden=true;sh.hidden=true},320);last&&last.focus&&last.focus({preventScroll:true})};
sd.onclick=close;addEventListener("keydown",e=>{if(e.key==="Escape"&&!sh.hidden)close()});
{let y0=null;sh.addEventListener("touchstart",e=>{y0=e.touches[0].clientY;sh.style.transition="none"},{passive:true});sh.addEventListener("touchmove",e=>{if(y0==null)return;sh.style.transform="translateY("+Math.max(0,e.touches[0].clientY-y0)+"px)"},{passive:true});sh.addEventListener("touchend",e=>{if(y0==null)return;const d=e.changedTouches[0].clientY-y0;y0=null;sh.style.transition="";sh.style.transform="";if(d>80)close()})}
[G("other"),G("otherU")].forEach(ot=>{if(ot){ot.addEventListener("click",e=>{if(e.target.closest(".shr,a,button"))return;const tr=e.target.closest("tr"),b=tr&&tr.querySelector(".shr");if(b)open(b.dataset.c)});ot.classList.add("cxon")}});
window.openCx=open;
/* 6. haptics */
/* haptics now in Base.astro (window.HAP, Android + iOS 18) */
}
/* v74 zakat calculator, market activity clock, animated status video */
{const D=document,G=id=>D.getElementById(id),RT=D.documentElement.dir==="rtl",L=(a,e)=>RT?a:e,S=()=>window.LS&&window.LS()||{};
const n2=(v,d=0)=>(+v).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}),sl=(o,c)=>o&&o[c]&&+o[c][1]||0;
const onLive=fn=>{const h=G("hUsd");if(h)obsTxt(h,()=>{clearTimeout(onLive.t);onLive.t=setTimeout(fn,400)})};
/* zakat */
{const ids=["zSyp","zUsd","zEur","zTry","zG21","zG18","zG24","zGlr"];
 if(G("zRes")){const nv=id=>Math.max(0,parseFloat(G(id).value)||0);
  try{const sv=JSON.parse(localStorage.getItem("syp-zk1")||"null");if(sv)ids.forEach(i=>{if(sv[i]!=null&&sv[i]!=="")G(i).value=sv[i]})}catch(e){}
  const zk=()=>{const s=S(),c=s.cur||{},g=s.gold||{},g24=sl(g,"G24"),g21=sl(g,"G21"),usd=sl(c,"USD");if(!g24||!usd||!g21)return;
   const t=nv("zSyp")+nv("zUsd")*usd+nv("zEur")*sl(c,"EUR")+nv("zTry")*sl(c,"TRY")+nv("zG21")*g21+nv("zG18")*sl(g,"G18")+nv("zG24")*g24+nv("zGlr")*8*g21;
   const nis=85*g24,ok=t>=nis&&t>0,u=L(" ل.س"," SYP");
   G("zTot").textContent=L("مجموع مالك: ","Your total: ")+n2(t)+u;G("zNis").textContent=L("النصاب: ","Nisab: ")+n2(nis)+u;
   const b=G("zBar");b.style.width=Math.min(100,t/nis*100)+"%";b.classList.toggle("ok",ok);
   const r=G("zRes");
   if(ok){const z=t*.025;r.innerHTML=`<small>${L("زكاتك هالسنة","Your zakat this year")}</small><div class="zbig">${n2(z)}<span>${u}</span></div><div class="zsub">${L("يعني تقريباً ","About ")}${n2(z/usd,2)}${L(" دولار"," USD")} · ${n2(z/g21,2)} ${L("غرام عيار 21","g of 21K gold")}</div>`}
   else r.innerHTML=`<small>${L("ما عليك زكاة هالسنة","No zakat due this year")}</small><div class="zbig zsm">${L("ناقصك ","Short by ")}${n2(nis-t)}<span>${u}</span></div><div class="zsub">${L("لتوصل للنصاب، يعني تقريباً ","to reach the nisab, about ")}${n2((nis-t)/usd)}${L(" دولار"," USD")}</div>`;
   try{const o={};ids.forEach(i=>o[i]=G(i).value);localStorage.setItem("syp-zk1",JSON.stringify(o))}catch(e){}};
  ids.forEach(i=>G(i).addEventListener("input",zk));zk();onLive(zk)}}
/* market activity clock */
{const sec=G("mclk"),sv=G("mcv");
 if(sec&&sv){const hf=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Damascus",hour:"2-digit",hourCycle:"h23"}),df=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Damascus"});
  const pt=(r,a)=>[+(r*Math.sin(a)).toFixed(2),+(-r*Math.cos(a)).toFixed(2)],hh=h=>String(h).padStart(2,"0")+":00";
  const part=h=>RT?(h<5?"بالليل":h<12?"الصبح":h<15?"الضهر":h<18?"العصر":"المسا"):(h<5?"at night":h<12?"in the morning":h<17?"in the afternoon":"in the evening");
  const drawC=(A,nd)=>{const ready=nd>=3,mx=Math.max(...A,1e-9),now=+hf.format(new Date());
   const col=v=>{if(!ready)return "var(--mcq)";const t=v/mx;return t<.25?"var(--mc0)":t<.55?"var(--mc1)":t<.8?"var(--mc2)":"var(--mc3)"};
   let g=`<circle class="mco" r="152"/><circle class="mcc" r="58"/>`;
   A.forEach((v,h)=>{const a0=h/24*2*Math.PI+.022,a1=(h+1)/24*2*Math.PI-.022,r0=64,r1=ready?64+14+(v/mx)*72:64+14+(h%3)*4;
    const [x0,y0]=pt(r0,a0),[x1,y1]=pt(r1,a0),[x2,y2]=pt(r1,a1),[x3,y3]=pt(r0,a1);
    g+=`<path class="mcs${h===now?" now":""}" data-h="${h}" style="--d:${h*25}ms" d="M${x0},${y0}L${x1},${y1}A${r1},${r1} 0 0 1 ${x2},${y2}L${x3},${y3}A${r0},${r0} 0 0 0 ${x0},${y0}Z" fill="${col(v)}"/>`});
   for(const h of [0,6,12,18]){const [x,y]=pt(164,h/24*2*Math.PI);g+=`<text class="mcl" x="${x}" y="${y+4}" text-anchor="middle">${hh(h)}</text>`}
   if(ready){const top=A.indexOf(Math.max(...A));g+=`<text class="mck" y="-15" text-anchor="middle">${L("أنشط ساعة","Busiest hour")}</text><text class="mcn" y="9" text-anchor="middle" direction="ltr">${hh(top)}</text><text class="mck" y="28" text-anchor="middle">${part(top)}</text>`}
   else g+=`<text class="mck" y="-4" text-anchor="middle">${L("عم نجمع","Collecting")}</text><text class="mck" y="14" text-anchor="middle">${L("الأسعار","data")}</text>`;
   sv.innerHTML=g;
   const tip=G("mcT"),show=h=>{tip.innerHTML=`<span dir="ltr">${hh(h)} – ${hh((h+1)%24)}</span> · `+(ready?L("متوسط الحركة ","average move ")+n2(A[h],2)+L(" ل.س"," SYP"):L("لسا ما في بيانات كافية","not enough data yet"))+(h===now?L(" · هلق"," · now"):"")};
   tip.textContent=ready?L("مرّق أو اكبس على أي ساعة","Hover or tap an hour"):L(`عم نسجّل السعر كل ساعة، والساعة بتصير جاهزة بعد كم يوم (جمعنا ${nd} من 3 أيام).`,`We record the rate every hour; the clock is ready after a few days (${nd} of 3 days so far).`);
   sv.querySelectorAll(".mcs").forEach(p=>{p.addEventListener("mouseenter",()=>show(+p.dataset.h));p.addEventListener("click",()=>show(+p.dataset.h))});
   if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){sv.classList.add("in");io.disconnect()}},{threshold:.3});io.observe(sv)}else sv.classList.add("in")};
  fetch("https://data.lira963.com/hourly.csv",{cache:"no-cache"}).then(r=>r.ok?r.text():"").catch(()=>"").then(tx=>{
   const rows=(tx||"").trim().split("\n").slice(1).map(l=>l.split(",")).map(a=>({t:Date.parse(a[0]),s:+a[2]})).filter(p=>p.t&&p.s>0).sort((a,b)=>a.t-b.t);
   const sum=Array(24).fill(0),days=new Set();
   for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i];if(b.t===a.t||b.t-a.t>3*36e5)continue;const d=new Date(b.t);sum[+hf.format(d)]+=Math.abs(b.s-a.s);days.add(df.format(d))}
   for(const p of rows)days.add(df.format(new Date(p.t)));
   const nd=days.size;sec.hidden=false;drawC(sum.map(v=>v/Math.max(1,nd)),nd)})}}
/* animated status video: the gold card of the rate picture, story size, drawn frame by frame */
{const vb=G("vid");
 if(vb&&window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream){vb.hidden=false;
  const W=720,H=1280;
  let busy=false;
  vb.onclick=async()=>{if(busy)return;busy=true;const shd=G("shd");if(shd)shd.click();
   if(!sl(S().cur||{},"USD")){busy=false;return}
   const md=D.createElement("div");md.className="vmod";md.setAttribute("role","dialog");md.setAttribute("aria-modal","true");
   md.innerHTML=`<div class="vbox"><button class="vx" aria-label="${L("سكّر","Close")}">✕</button><canvas width="${W}" height="${H}"></canvas><p class="vst">${L("عم نجهّز الفيديو…","Making the video…")}</p><div class="vac" hidden></div></div>`;
   D.body.append(md);requestAnimationFrame(()=>md.classList.add("on"));
   let url="",stop=false;const close=()=>{stop=true;md.classList.remove("on");setTimeout(()=>{md.remove();if(url)URL.revokeObjectURL(url)},300);busy=false};
   md.querySelector(".vx").onclick=close;md.addEventListener("click",e=>{if(e.target===md)close()});
   const cv=md.querySelector("canvas"),x=cv.getContext("2d");x.scale(W/CARD_W,H/cardHeight(true));
   const data=await window.CARDX(true),cache={};
   if(stop)return;
   const frame=t=>drawCard(x,{...data,t,cache});
   const mt=["video/mp4;codecs=avc1.42E01E","video/mp4","video/webm;codecs=vp9","video/webm"].find(m=>{try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}});
   const st=cv.captureStream(30),rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:5e6}:{videoBitsPerSecond:5e6}),ck=[];
   rec.ondataavailable=e=>{if(e.data&&e.data.size)ck.push(e.data)};
   rec.onstop=()=>{if(stop)return;const ty=(rec.mimeType||mt||"video/webm").split(";")[0],ext=ty.includes("mp4")?"mp4":"webm",blob=new Blob(ck,{type:ty});url=URL.createObjectURL(blob);
    const nm="lira963-"+new Date().toISOString().slice(0,10)+"."+ext,file=new File([blob],nm,{type:ty});
    md.querySelector(".vst").textContent=L("الفيديو جاهز","Your video is ready");const ac=md.querySelector(".vac");ac.hidden=false;
    const cs=navigator.canShare&&navigator.canShare({files:[file]});
    ac.innerHTML=(cs?`<button class="vsh">${L("شارك","Share")}</button>`:"")+`<a class="vdl${cs?"":" vsh"}" href="${url}" download="${nm}">${L("نزّل الفيديو","Download")}</a>`;
    const b=ac.querySelector("button.vsh");if(b)b.onclick=()=>navigator.share({files:[file]}).catch(()=>{});
    let t1=performance.now();const loop=n=>{if(stop||!D.body.contains(md))return;frame(((n-t1)/1000)%(CARD_ANIM_END+2));requestAnimationFrame(loop)};requestAnimationFrame(loop)};
   frame(0);rec.start(200);const t0=performance.now(),DUR=CARD_ANIM_END+.6;
   const tick=n=>{if(stop){try{rec.stop()}catch(e){}return}const t=(n-t0)/1000;frame(Math.min(t,DUR));if(t<DUR)requestAnimationFrame(tick);else rec.stop()};requestAnimationFrame(tick)};
 }}
}
/* v75 market tabs: chart | market clock | map in one section */
{const tl=document.querySelector(".mtabs");
 if(tl){const bs=[...tl.querySelectorAll("button")],pill=tl.querySelector(".mtpill"),ps=bs.map(b=>document.getElementById(b.getAttribute("aria-controls")));
  const place=()=>{const b=bs.find(x=>x.getAttribute("aria-selected")==="true");if(b&&pill){pill.style.width=b.offsetWidth+"px";pill.style.transform=`translateX(${b.offsetLeft}px)`}};
  const sel=(i,focus)=>{bs.forEach((b,j)=>{const on=j===i;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1;if(ps[j])ps[j].classList.toggle("on",on)});place();const mv=ps[i]&&ps[i].querySelector("#mcv");if(mv){mv.classList.remove("in");requestAnimationFrame(()=>requestAnimationFrame(()=>mv.classList.add("in")))}if(focus)bs[i].focus();
   dispatchEvent(new Event("resize"))};
  tl.addEventListener("click",e=>{const b=e.target.closest("button");if(b)sel(bs.indexOf(b))});
  tl.addEventListener("keydown",e=>{const i=bs.findIndex(b=>b.getAttribute("aria-selected")==="true");let n=-1;const fw=document.documentElement.dir==="rtl"?"ArrowLeft":"ArrowRight",bw=document.documentElement.dir==="rtl"?"ArrowRight":"ArrowLeft";
   if(e.key===fw)n=(i+1)%bs.length;else if(e.key===bw)n=(i+bs.length-1)%bs.length;else if(e.key==="Home")n=0;else if(e.key==="End")n=bs.length-1;if(n>=0){e.preventDefault();sel(n,true)}});
  place();addEventListener("resize",()=>requestAnimationFrame(place));if(document.fonts)document.fonts.ready.then(place);
  /* v76 auto-advance so people notice the tabs: while the section is on screen, stops for good on any interaction or after 2 rounds */
  const sec=document.getElementById("mkt"),RMx=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(sec&&!RMx&&"IntersectionObserver" in window){let tm=0,vis=false,done=false,steps=0;const STEP=5500;
   const stopA=()=>{done=true;clearTimeout(tm);tl.classList.remove("auto")};
   const arm=()=>{clearTimeout(tm);if(done||!vis){tl.classList.remove("auto");return}tl.classList.remove("auto");void tl.offsetWidth;tl.style.setProperty("--st",STEP+"ms");tl.classList.add("auto");
    tm=setTimeout(()=>{if(done||!vis)return;const i=bs.findIndex(b=>b.getAttribute("aria-selected")==="true");sel((i+1)%bs.length);steps++;if(steps>=bs.length*2)stopA();else arm()},STEP)};
   new IntersectionObserver(es=>{const v=es.some(e=>e.isIntersecting);if(v!==vis){vis=v;arm()}},{threshold:.55}).observe(sec);
   sec.addEventListener("pointerdown",stopA,{passive:true});sec.addEventListener("keydown",stopA);sec.addEventListener("wheel",e=>{if(e.target.closest(".mtp svg"))stopA()},{passive:true})}}}
/* v77 aesthetics: aurora layer, odometer on live price change, shared-element names for page transitions */
{const D=document;const hg=D.querySelector(".hero .hglow");if(hg&&!hg.querySelector(".aur"))hg.insertAdjacentHTML("afterbegin",'<div class="aur"></div>');
 /* v108 speed: the aurora used a live 64px CSS blur on a huge layer, which made scrolling stutter on phones.
    Draw the same blurred gradient once into a small picture (blur is soft, so a quarter-size picture scaled up looks the same)
    and show that picture instead. Browsers without canvas conic gradients keep the CSS blur. */
 if(hg){const au=hg.querySelector(".aur");let urls=[],lw=0,lh=0,tm=0;
  const cv=(w,h)=>{const c=D.createElement("canvas");c.width=w;c.height=h;return c};
  /* v110: wait until the picture is decoded before swapping it in, otherwise the glow went dark for a moment (a flash at the end of loading) */
  const blob=(c,f)=>c.toBlob(b=>{if(b){const u=URL.createObjectURL(b);urls.push(u);const im=new Image();im.src=u;(im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>f(u))}},"image/png");
  const bake=()=>{try{
   /* E: extra room on every side (the CSS gives the home .aur 192px padding on every side from the start) so the soft edge of the blur is not cut */
   const E=192,w=au.offsetWidth-2*E,h=au.offsetHeight-2*E;if(w<=0||h<=0)return;if(lw&&Math.abs(w-lw)<lw*.08&&Math.abs(h-lh)<lh*.08)return;
   const S=.25,e=E*S,iw=w*S,ih=h*S,W=Math.ceil(iw+2*e),H=Math.ceil(ih+2*e),t=cv(W,H),tx=t.getContext("2d");if(!tx||!tx.createConicGradient||!("filter" in tx))return;
   const g=tx.createConicGradient(Math.PI*2/3,e+iw*.55,e+ih*.45),G="47,158,99",T="66,129,119",K="185,167,121",F="15,106,89";
   [[0,G,0],[35,G,.34],[75,T,.42],[120,K,.26],[165,K,0],[165,F,0],[235,F,.38],[290,K,.14],[330,K,0],[330,G,0],[360,G,0]].forEach(([d,c,a])=>g.addColorStop(d/360,`rgba(${c},${a})`));
   tx.fillStyle=g;tx.fillRect(e,e,iw,ih);
   const o=cv(W,H),ox=o.getContext("2d");ox.filter=`blur(${64*S}px) saturate(135%)`;ox.drawImage(t,0,0);
   /* the moving light band (::after): drawn with room around it so its soft edge is not cut */
   const P=90,bw=w*.8+2*P,bh=h*.18+2*P,BW=Math.ceil(bw*S),BH=Math.ceil(bh*S),b=cv(BW,BH),bx=b.getContext("2d"),q=cv(BW,BH),qx=q.getContext("2d"),
    lg=qx.createLinearGradient(P*S,0,BW-P*S,0);lg.addColorStop(0,"rgba(127,214,162,0)");lg.addColorStop(1/3,"rgba(127,214,162,.28)");lg.addColorStop(2/3,"rgba(233,220,178,.22)");lg.addColorStop(1,"rgba(233,220,178,0)");
   qx.fillStyle=lg;qx.beginPath();qx.ellipse(BW/2,BH/2,(BW-2*P*S)/2,(BH-2*P*S)/2,0,0,Math.PI*2);qx.fill();
   bx.filter=`blur(${30*S}px)`;bx.drawImage(q,0,0);
   lw=w;lh=h;let n=0;const old=urls;urls=[];const done=()=>{if(++n<2)return;au.classList.add("bk");setTimeout(()=>old.forEach(u=>URL.revokeObjectURL(u)),1000)};
   blob(o,u=>{au.style.backgroundImage=`url(${u})`;done()});blob(b,u=>{au.style.setProperty("--aurb",`url(${u})`);done()});
  }catch(e){}};
  if(au){bake();if("ResizeObserver" in window)new ResizeObserver(()=>{clearTimeout(tm);tm=setTimeout(bake,400)}).observe(au)}}
 const e=D.getElementById("hUsd");if(e){let last=e.textContent,lc=window.LHC&&window.LHC(),busy=false;
  obsTxt(e,()=>{if(busy||window.SCRUB||e.classList.contains("odo")||performance.now()-(window.SWT||-1e4)<2000){last=e.textContent;return}const t=e.textContent,c=window.LHC&&window.LHC();
   if(c===lc&&t!==last&&performance.now()>8000&&/^[\d,.]+$/.test(t)&&/^[\d,.]+$/.test(last)){busy=true;window.ODO(e,last,t);setTimeout(()=>busy=false,1900)}last=t;lc=c});
  const nm=()=>{const c=window.LHC&&window.LHC();if(c)e.style.viewTransitionName="px-"+c};nm();D.getElementById("tiles")&&D.getElementById("tiles").addEventListener("click",()=>setTimeout(nm,0));
  D.querySelectorAll("#tiles .tl").forEach(t=>{t.style.viewTransitionName="cd-"+t.dataset.c})}}
/* v80 graphics: drawing icons, eagle draw (rotating tile edge is CSS) */
{const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!RM&&"IntersectionObserver"in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add(e.target.classList.contains("hic")?"on":"bzin");io.unobserve(e.target)}),{rootMargin:"0px 0px -12% 0px"});
  const icons=()=>document.querySelectorAll(".hic:not(.drw)").forEach(h=>{const r=h.getBoundingClientRect();if(r.top<innerHeight)return;h.querySelectorAll("svg *").forEach(p=>p.setAttribute("pathLength","1"));h.classList.add("drw");io.observe(h)});
  setTimeout(icons,400);
  const eg=document.querySelector(".logo svg.eg"),dk=new Date().toDateString();try{if(eg&&(localStorage.getItem("syp-egd")!==dk||/egd=1/.test(location.search))){localStorage.setItem("syp-egd",dk);eg.classList.add("egd");setTimeout(()=>eg.classList.remove("egd"),3300)}}catch(e){}}
}
/* v82 aesthetics: bottom-nav icon pop, press tilt, table cascade (result roll is CSS on the existing digit flip) */
{const D=document,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!RM){
  D.querySelectorAll(".bnav a").forEach(a=>{const s=a.querySelector("svg");if(!s)return;s.querySelectorAll("*").forEach(p=>p.setAttribute("pathLength","1"));a.addEventListener("click",()=>{s.classList.remove("bpop");void s.getBoundingClientRect();s.classList.add("bpop")})});
  const TS="#cards .c2,#gold .c,#tiles .tl,.shc,.sp-card";let cur=null;
  const off=()=>{if(cur){cur.classList.remove("pton");cur=null}};
  D.addEventListener("pointerdown",e=>{const el=e.target.closest&&e.target.closest(TS);if(!el)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.classList.add("ptl");el.style.setProperty("--rx",(-y*8).toFixed(2)+"deg");el.style.setProperty("--ry",(x*8).toFixed(2)+"deg");cur=el;el.classList.add("pton")},{passive:true});
  for(const ev of["pointerup","pointercancel","scroll"])addEventListener(ev,off,{passive:true});
  const ot=D.getElementById("other");if(ot&&"IntersectionObserver"in window){const r=ot.getBoundingClientRect();if(r.top>innerHeight){const prep=()=>ot.querySelectorAll("tr").forEach((tr,i)=>tr.style.setProperty("--i",Math.min(i,12)));prep();ot.classList.add("cas0");
   const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();prep();ot.classList.add("cas1");setTimeout(()=>ot.classList.remove("cas0","cas1"),1800)},{rootMargin:"0px 0px -15% 0px"});io.observe(ot)}}
 }}
/* v83 speed: pause hero background animations when the hero is off screen */
{const hs=document.querySelectorAll(".hero,.sp-hero,.rzh");if("IntersectionObserver"in window&&hs.length){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("hoff",!e.isIntersecting)));hs.forEach(h=>io.observe(h))}}
/* v85 graphics */
(function(){
const NS="http://www.w3.org/2000/svg";
// curved bands
const crv=()=>document.querySelectorAll("section.alt").forEach(s=>{if(!s.querySelector(":scope>.crv")){const i=document.createElement("i");i.className="crv";i.setAttribute("aria-hidden","true");s.prepend(i)}});
crv();setTimeout(crv,1500);setTimeout(crv,4000);
// chart light pulse
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const ch=document.getElementById("ch");if(!ch)return;let vis=false,busy=false;
new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.3}).observe(ch);
function run(){if(!vis||busy||document.hidden)return;const ln=ch.querySelector(".cln");if(!ln||!ln.getTotalLength)return;let L;try{L=ln.getTotalLength()}catch(e){return}if(!L)return;
busy=true;let g=ch.querySelector(".pulse");if(!g){g=document.createElementNS(NS,"g");g.setAttribute("class","pulse");g.innerHTML='<circle r="12" fill="#b9a779" opacity=".22"/><circle r="6" fill="#d6c89c" opacity=".6"/><circle r="3" fill="#fff" stroke="#988561" stroke-width="1"/>';ch.append(g)}
const t0=performance.now(),D=1700;g.classList.add("on");
(function step(t){const k=Math.min(1,(t-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;let p;try{p=ln.getPointAtLength(e*L)}catch(x){busy=false;return}g.setAttribute("transform",`translate(${p.x},${p.y})`);if(k<1)requestAnimationFrame(step);else{g.classList.remove("on");busy=false}})(t0)}
setTimeout(run,2500);setInterval(run,6500);
})();

/* pause hero glow animations when off-screen or while scrolling (smoother scroll on Android) */
(function(){const D=document;let seen=new WeakSet(),vis=new Map(),scr=false,t=0;
 const ap=()=>D.querySelectorAll(".hglow").forEach(g=>g.classList.toggle("hgp",scr||vis.get(g)===false));
 const io="IntersectionObserver" in window?new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target,e.isIntersecting));ap()}):null;
 const watch=()=>{if(io)D.querySelectorAll(".hglow").forEach(g=>{if(!seen.has(g)){seen.add(g);io.observe(g)}})};
 watch();setTimeout(watch,1500);setTimeout(watch,5000);
 addEventListener("scroll",()=>{if(!scr){scr=true;ap();D.documentElement.classList.add("scr")}clearTimeout(t);t=setTimeout(()=>{scr=false;ap();D.documentElement.classList.remove("scr")},180)},{passive:true});
})();

/* gold weight inputs: small +/- steppers instead of the native spinner */
(()=>{const SEL=".gcf input[type=number],.gcv-in input[type=number]";
const mk=i=>{const p=i.parentElement;if(!p||p.querySelector(".stp"))return;p.classList.add("hasstp");const d=document.createElement("div");d.className="stp";d.innerHTML='<button type="button" tabindex="-1" aria-label="+" data-d="1"></button><button type="button" tabindex="-1" aria-label="-" data-d="-1"></button>';p.appendChild(d)};
const init=()=>document.querySelectorAll(SEL).forEach(mk);
init();addEventListener("load",init);document.addEventListener("pointerover",init,{passive:true,once:false});document.addEventListener("focusin",init);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".stp button");if(!b)return;const i=b.parentElement.parentElement.querySelector("input");const st=Math.max(1,parseFloat(i.step)||1),mn=i.min!==""?parseFloat(i.min):-Infinity;let v=(parseFloat(i.value)||0)+st*(+b.dataset.d);v=Math.max(mn,Math.round(v*1e4)/1e4);i.value=v;i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}))});
})();

/* soft motion: the market box glides to the height of the new tab, the chart fades on currency/range change, extra currency rows slide in */
(function(){if(!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const E="cubic-bezier(.22,1,.36,1)",box=document.querySelector(".mtp");
 if(box){let h=box.offsetHeight,an=null;
  const glide=()=>{const from=an?box.offsetHeight:h;if(an)an.cancel();h=box.offsetHeight;if(!from||!h||Math.abs(h-from)<=4)return;box.style.overflow="hidden";
   an=box.animate({height:[from+"px",h+"px"]},{duration:420,easing:E});an.onfinish=()=>{an=null;box.style.overflow=""}};
  const mo=new MutationObserver(glide);box.querySelectorAll(".tpn").forEach(p=>mo.observe(p,{attributes:true,attributeFilter:["class"]}));
  if("ResizeObserver" in window)new ResizeObserver(()=>{if(!an)h=box.offsetHeight}).observe(box)}
 ["cU","cE","rD","rM","rY"].forEach(id=>{const b=document.getElementById(id),v=document.getElementById("ch");b&&v&&b.addEventListener("click",()=>v.animate([{opacity:0},{opacity:1}],{duration:450,easing:"ease-out"}))});
 const all=document.getElementById("allc");
 if(all)all.addEventListener("click",()=>{if(all.getAttribute("aria-expanded")!=="true")return;let i=0;document.querySelectorAll(".ct tbody tr").forEach(r=>{const t=r.getBoundingClientRect().top;if(t>all.getBoundingClientRect().top-1500&&r.offsetHeight&&t<innerHeight)r.animate([{opacity:0,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],{duration:380,delay:Math.min(i++,10)*25,easing:E,fill:"backwards"})})})})();

/* banknote result: one light sweep when the amount changes */
{const r=document.getElementById("res");if(r){const b=r.parentElement;obsTxt(r,()=>{b.classList.remove("go");void b.offsetWidth;b.classList.add("go")})}}

/* phone Back button closes the open panel instead of leaving the site */
if(window.self===window.top){const SEL="#shs,#cpS,#kpS,.cxs,#gsh,#imod,#smod,#pmod,#scrm,#mod,.vmod";
 let held=!!(history.state&&history.state.lp),popping=false,stack=[];
 const open=()=>[...document.querySelectorAll(SEL)].filter(e=>!e.hidden);
 const sync=()=>{const now=open();stack=stack.filter(e=>now.includes(e)).concat(now.filter(e=>!stack.includes(e)));if(popping)return;
  if(stack.length&&!held){held=true;history.pushState({lp:1},"")}else if(!stack.length&&held){held=false;if(history.state&&history.state.lp){popping=true;history.back()}}};
 const shut=e=>{const b=e.querySelector("#iX,#sX,#pX,#scX,#mX,.vx")||e.previousElementSibling;if(b)b.click()};
 addEventListener("popstate",()=>{if(popping){popping=false;sync();return}if(!held)return;held=false;const top=stack.pop();if(!top)return;shut(top);
  if(stack.length){held=true;history.pushState({lp:1},"")}else{popping=true;setTimeout(()=>{popping=false;sync()},400)}});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["hidden"],childList:true,subtree:true})}
});
