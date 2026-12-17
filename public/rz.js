/* روزنامة ليرة 963: التاريخ الميلادي والهجري والعطل الرسمية بسوريا (المرسوم 188 لعام 2025). */
(function(){
const TZ="Asia/Damascus";
const MO_AR=["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"];
const MO_EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_AR=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const DAY_EN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const HM_AR=["محرّم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوّال","ذو القعدة","ذو الحجة"];
const HM_EN=["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Ula","Jumada al-Akhira","Rajab","Shaban","Ramadan","Shawwal","Dhu al-Qadah","Dhu al-Hijjah"];
const dmf=new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"});
let hjf=null;try{hjf=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"})}catch(e){}
// Damascus "today" as YYYY-MM-DD
const today=()=>dmf.format(new Date());
const D=s=>new Date(s+"T12:00:00Z");
const iso=d=>d.toISOString().slice(0,10);
const add=(s,n)=>iso(new Date(D(s).getTime()+n*864e5));
const diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
function hijri(s){if(!hjf)return null;const p={};for(const x of hjf.formatToParts(D(s)))p[x.type]=x.value;return {d:+p.day,m:+p.month,y:parseInt(p.year)}}
function easterW(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return iso(new Date(Date.UTC(y,mo-1,da,12)))}
function easterE(y){const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,mo=Math.floor((d+e+114)/31),da=(d+e+114)%31+1;return add(iso(new Date(Date.UTC(y,mo-1,da,12))),13)}
function findHijri(y,hm,hd){if(!hjf)return null;for(let s=y+"-01-01";s<=y+"-12-31";s=add(s,1)){const h=hijri(s);if(h.m===hm&&h.d===hd)return s}return null}
// official dates already announced (override the calendar estimate)
const OVR={"2026-mawlid":"2026-08-26"};
function holidays(y){
 const H=[];const P=(d,k,ar,en,days,est,note_ar,note_en)=>{if(d)H.push({d,k,ar,en,days:days||1,est:!!est,note_ar,note_en})};
 const pad=n=>String(n).padStart(2,"0"),F=(m,d)=>y+"-"+pad(m)+"-"+pad(d);
 const isl=(k,hm,hd)=>{const o=OVR[y+"-"+k];return o?[o,false]:[findHijri(y,hm,hd),true]};
 P(F(1,1),"ny","رأس السنة الميلادية","New Year's Day",1,0,"بداية السنة الميلادية الجديدة.","Start of the new year.");
 P(F(3,18),"rev","عيد الثورة السورية","Syrian Revolution Day",1,0,"ذكرى انطلاق الثورة السورية سنة 2011.","Anniversary of the 2011 Syrian revolution.");
 let [fd,fe]=isl("fitr",10,1);P(fd,"fitr","عيد الفطر","Eid al-Fitr",3,fe,"3 أيام عطلة.","3 days off.");
 P(F(3,21),"mom","عيد الأم","Mother's Day",1,0,"","");
 P(easterW(y),"ew","عيد الفصح (غربي)","Easter (Western)",1,0,"حسب التقويم الغربي.","Western calendar.");
 P(easterE(y),"ee","عيد الفصح (شرقي)","Easter (Eastern)",1,0,"حسب التقويم الشرقي.","Eastern calendar.");
 P(F(4,17),"jal","عيد الجلاء","Evacuation Day",1,0,"ذكرى جلاء آخر جندي فرنسي سنة 1946.","Anniversary of the French withdrawal in 1946.");
 P(F(5,1),"lab","عيد العمال","Labour Day",1,0,"","");
 let [ad,ae]=isl("adha",12,10);P(ad,"adha","عيد الأضحى","Eid al-Adha",4,ae,"4 أيام عطلة.","4 days off.");
 let [nd,ne]=isl("hny",1,1);P(nd,"hny","رأس السنة الهجرية","Islamic New Year",1,ne,"","");
 let [md,me]=isl("mawlid",3,12);P(md,"mawlid","المولد النبوي","Prophet's Birthday",1,me,"","");
 P(F(12,8),"lib","عيد التحرير الوطني","National Liberation Day",1,0,"ذكرى سقوط النظام البائد في 8 كانون الأول 2024.","Anniversary of the fall of the former regime on 8 December 2024.");
 P(F(12,25),"xmas","عيد الميلاد المجيد","Christmas",1,0,"","");
 return H.sort((a,b)=>a.d<b.d?-1:1)}
function upcoming(from){from=from||today();const y=+from.slice(0,4);const all=[...holidays(y),...holidays(y+1)];
 const cur=all.find(h=>from>=h.d&&from<=add(h.d,h.days-1));const next=all.find(h=>h.d>from);return {cur,next,inDays:next?diff(from,next.d):null}}
function ramadan(from){from=from||today();const y=+from.slice(0,4);for(const yy of[y,y+1]){const s=findHijri(yy,9,1);if(s&&s>=from)return {d:s,inDays:diff(from,s),hy:hijri(s).y}}return null}
function fmt(s,lang){const d=D(s),w=d.getUTCDay(),dd=d.getUTCDate(),m=d.getUTCMonth(),y=d.getUTCFullYear();return lang==="en"?`${DAY_EN[w]} ${dd} ${MO_EN[m]} ${y}`:`${DAY_AR[w]} ${dd} ${MO_AR[m]} ${y}`}
function fmtH(s,lang){const h=hijri(s);if(!h)return "";return lang==="en"?`${h.d} ${HM_EN[h.m-1]} ${h.y} AH`:`${h.d} ${HM_AR[h.m-1]} ${h.y} هـ`}
window.RZ={TZ,today,add,diff,hijri,holidays,upcoming,ramadan,fmt,fmtH,MO_AR,MO_EN,DAY_AR,DAY_EN,HM_AR,HM_EN};

// thin bar on the rates pages
function bar(){const el=document.getElementById("rzbar");if(!el)return;const en=document.documentElement.lang==="en";const t=today(),u=upcoming(t);
 const f0=fmt(t,en?"en":"ar").split(" "),parts=[`<b><span class="rzy">${f0[0]} </span>${f0.slice(1,-1).join(" ")}<span class="rzy"> ${f0[f0.length-1]}</span></b>`,`<span class="rzh">${fmtH(t,en?"en":"ar")}</span>`];
 if(u.cur)parts.push(en?`<em>Today is a public holiday: ${u.cur.en}. Exchange offices may be closed.</em>`:`<em>اليوم عطلة رسمية: ${u.cur.ar}، ممكن الصرافين يكونو مسكّرين.</em>`);
 else if(u.next)parts.push(en?`<span>${u.next.en} ${u.inDays===1?"tomorrow":"in "+u.inDays+" days"}</span>`:`<span>${u.next.ar} ${u.inDays===1?"بكرا":u.inDays===2?"بعد يومين":"بعد "+u.inDays+" يوم"}</span>`);
 el.innerHTML=`<div class="w"><a href="${el.dataset.href}">${parts.join('<i aria-hidden="true">·</i>')}<span class="rzgo"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/></svg><span>${en?"Calendar":"الروزنامة"}</span></span></a></div>`;el.hidden=false}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bar);else bar();
setInterval(bar,60*1000);
})();
