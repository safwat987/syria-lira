/* قصة اليوم: a gold ring around the header logo (home page only) opens full-screen story screens.
   Plain script appended after app.js, so it reads the same live numbers (S, HIST, f, k, unit). */
{const logo=document.querySelector("nav .logo"),mark=logo&&logo.querySelector("svg.lm");
if(mark&&window.STORY&&document.getElementById("hUsd")&&window.self===window.top){
const A=()=>window.STORY();
const L=(a,e)=>RTL?a:e,RM=matchMedia("(prefers-reduced-motion: reduce)").matches,KEY="syp-story",DUR=6000,N=3;
const dayOf=t=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Damascus"}).format(t);
const css=document.createElement("style");css.textContent=`
nav .logo{position:relative}
nav .logo svg.lm{margin-inline:6px}
.dsr{position:absolute;z-index:3;padding:0;border:0;background:none;cursor:pointer;border-radius:50%;width:60px;height:60px;-webkit-tap-highlight-color:transparent}
.dsr::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#f5e3ac,#b8924a,#4fd1a5,#f5e3ac);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px))}
.dsr i{position:absolute;bottom:-5px;left:50%;transform:translateX(-50%);font:700 9px/15px "HayyakumAllah",sans-serif;font-style:normal;white-space:nowrap;padding:0 7px;border-radius:9px;background:#e8d49a;color:#08332c}
.dsr.seen::before{background:rgba(185,167,121,.5)}.dsr.seen i{display:none}
.dsr:focus-visible{outline:2px solid #e8d49a;outline-offset:2px}
.dst{position:fixed;inset:0;z-index:200;display:flex;justify-content:center;background:#021411;font-family:"HayyakumAllah",sans-serif;color:#f3ead0;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.dst[hidden]{display:none}
.dsw{width:100%;max-width:440px;display:flex;flex-direction:column;padding:calc(14px + env(safe-area-inset-top)) 22px calc(16px + env(safe-area-inset-bottom));background:radial-gradient(120% 70% at 50% 0,#12655a,#06312b 55%,#031c19)}
.dsp{display:flex;gap:5px}.dsp i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.22);overflow:hidden}.dsp b{display:block;height:100%;width:0;background:#f0dca4}
.dsh{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;font-size:14px}
.dsh .vx{position:static;flex:none;width:44px;height:44px;margin-inline-end:-10px;border:0;background:none;color:inherit;font:300 30px/1 sans-serif;cursor:pointer}
.dsb{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;cursor:pointer;touch-action:manipulation}
.dsb>*{flex:none}
.dst h4{margin:0;font-size:24px;font-weight:700;opacity:.88}
.dsn{font-size:min(118px,30vw);line-height:1.1;font-weight:700;background:linear-gradient(#fdf1c4,#c4a35c);-webkit-background-clip:text;background-clip:text;color:transparent;align-self:flex-start}
.dsu{font-size:19px}
.dsc{align-self:flex-start;margin-top:20px;padding:7px 18px;border-radius:30px;font-size:19px;background:rgba(255,255,255,.08)}
.dsc.dn{background:rgba(79,209,165,.18);color:#6fe3b8}.dsc.up{background:rgba(255,120,130,.18);color:#ff9aa2}
.dsw .pct{font-size:58px;line-height:1.25;font-weight:700}.pct.dn{color:#6fe3b8}.pct.up{color:#ff9aa2}
.dsg{direction:ltr;display:flex;gap:7px;align-items:flex-end;margin-top:22px}
.dsg div{flex:1;min-width:0;text-align:center}.dsg span{display:block;font-size:12px;margin-bottom:5px}.dsg em{display:block;font-style:normal;font-size:12px;opacity:.6;margin-top:6px}
.dsg i{display:block;border-radius:9px;background:linear-gradient(#2f8d7a,#135246)}.dsg div:last-child i{background:linear-gradient(#fdf1c4,#c4a35c)}
.dsk{padding:12px 20px;border-radius:22px;border:1px solid rgba(214,190,130,.35);background:rgba(255,255,255,.05);margin-top:12px}
.dsk h4{font-size:17px}.dsk b{display:block;font-size:44px;line-height:1.3;color:#f3dfa6}.dsk small{font-size:13px;opacity:.65}
.dsf{align-self:center;margin-top:10px;min-height:46px;padding:0 28px;border:0;border-radius:30px;background:linear-gradient(#f5e3ac,#c7a760);color:#08332c;font:700 17px "HayyakumAllah",sans-serif;cursor:pointer}
@media(max-height:620px){.dsk{margin-top:8px;padding:8px 18px}.dsk b{font-size:34px}.dsn{font-size:88px}}`;
document.head.append(css);

const ring=document.createElement("button");ring.type="button";ring.className="dsr";ring.setAttribute("aria-label",L("قصة اليوم","Today's story"));
ring.innerHTML=`<i aria-hidden="true">${L("قصة اليوم","Today")}</i>`;logo.append(ring);
/* sits centred on the logo mark, whatever size the header gives it */
const place=()=>{const r=mark.getBoundingClientRect(),p=logo.getBoundingClientRect();if(!r.width)return;const z=Math.max(r.width,r.height)+3;
 ring.style.cssText=`width:${z}px;height:${z}px;left:${r.left-p.left+r.width/2-z/2}px;top:${r.top-p.top+r.height/2-z/2}px`};
place();addEventListener("load",place);addEventListener("resize",place);
if("ResizeObserver" in window)new ResizeObserver(place).observe(logo);
logo.addEventListener("transitionend",place);
const seen=()=>{try{return localStorage.getItem(KEY)===dayOf(new Date())}catch(e){return false}};
const mk=()=>ring.classList.toggle("seen",seen());mk();

const el=document.createElement("div");el.className="dst vmod";el.hidden=true;el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label",L("قصة اليوم","Today's story"));
el.innerHTML=`<div class="dsw"><div class="dsp">${"<i><b></b></i>".repeat(N)}</div><div class="dsh"><span></span><button type="button" class="vx" aria-label="${L("سكّر","Close")}">×</button></div><div class="dsb" tabindex="0" aria-live="polite"></div><button type="button" class="dsf">${L("شارك صورة السعر","Share the rate picture")}</button></div>`;
/* .vmod is only here so the phone Back button closes the story; undo its centred fade-in styling */
el.style.cssText="opacity:1;display:flex;place-items:stretch;-webkit-backdrop-filter:none;backdrop-filter:none;background:#021411;z-index:200";
const hide=()=>{el.style.display="none"};hide();
document.body.append(el);
const body=el.querySelector(".dsb"),bars=[...el.querySelectorAll(".dsp b")],when=el.querySelector(".dsh span");
const price=v=>{const{f,k}=A();return f(k(+v),2)};
/* daily sells before today, oldest first */
const past=()=>{const{S,HIST}=A(),t=dayOf(new Date(S.upd));return (HIST.USD||[]).filter(p=>p.d<t&&p.s>0)};
const screens=[
 ()=>{const{S,unit}=A(),now=+S.cur.USD[1],p=past().pop();let chip="";
  if(p){const d=now-p.s,y=dayOf(new Date(new Date(S.upd)-864e5)),since=p.d===y?L("عن مبارح","since yesterday"):L("عن آخر سعر محفوظ","since the last saved rate");
   chip=Math.abs(d)<.005?`<div class="dsc">${L("متل ","Same as ")}${p.d===y?L("مبارح","yesterday"):L("آخر سعر محفوظ","the last saved rate")}</div>`:`<div class="dsc ${d<0?"dn":"up"}">${d<0?L("▼ نزل","▼ Down"):L("▲ طلع","▲ Up")} ${price(Math.abs(d))} ${since}</div>`}
  return `<h4>${L("الدولار اليوم بدمشق","The dollar in Damascus today")}</h4><div class="dsn">${price(now)}</div><div class="dsu">${unit()} · ${L("مبيع","sell")}</div>${chip}<div class="dsu" style="margin-top:14px;opacity:.7">${L("شراء","Buy")} ${price(S.cur.USD[0])}</div>`},
 ()=>{const{S}=A(),w=past().slice(-6).map(p=>({d:p.d,v:p.s}));w.push({d:dayOf(new Date(S.upd)),v:+S.cur.USD[1]});
  const vs=w.map(x=>x.v),lo=Math.min(...vs),hi=Math.max(...vs),pc=(vs[vs.length-1]-vs[0])/vs[0]*100,c=Math.abs(pc)<.05?"":pc<0?"dn":"up";
  const hmax=Math.max(90,Math.min(220,innerHeight-430));
  return `<h4>${L("آخر "+w.length+" أيام","Last "+w.length+" days")}</h4><div class="pct ${c}" dir="ltr" style="align-self:flex-start">${c==="dn"?"▼ ":c==="up"?"▲ ":""}${Math.abs(pc).toFixed(1)}%</div><div class="dsg">${w.map(x=>`<div><span>${price(x.v)}</span><i style="height:${Math.round(34+hmax*(hi>lo?(x.v-lo)/(hi-lo):.5))}px"></i><em>${+x.d.slice(8)}</em></div>`).join("")}</div>`},
 ()=>{const{S,f,k,unit}=A(),card=(t,v,s)=>`<div class="dsk"><h4>${t}</h4><b>${v}</b><small>${s}</small></div>`,g=S.gold&&S.gold.G21,e=S.cur.EUR,o=S.off&&S.off.USD;
  return (g?card(L("غرام الدهب عيار 21","21K gold, per gram"),f(k(+g[1]),0),unit()+" · "+L("مبيع","sell")):"")+(e?card(L("اليورو","Euro"),price(e[1]),unit()+" · "+L("مبيع","sell")):"")+(o?card(L("الدولار بالمصرف المركزي","Central bank dollar"),price(o[1]),unit()+" · "+L("مبيع","sell")):"")}];

/* playback: six seconds a screen, held finger pauses, reduced motion waits for taps */
let i=0,t=0,last=0,raf=0,held=false,down=0,ret=null;
const paint=()=>bars.forEach((b,j)=>b.style.width=(j<i?100:j>i?0:RM?100:Math.min(100,t/DUR*100))+"%");
const show=n=>{i=n;t=0;body.innerHTML=screens[i]();paint()};
const step=n=>{if(n>=N)return close();show(Math.max(0,n))};
const loop=ts=>{if(el.hidden)return;if(!held&&!document.hidden&&last){t+=Math.min(100,ts-last);if(!RM&&t>=DUR){step(i+1);if(el.hidden)return}}last=ts;paint();raf=requestAnimationFrame(loop)};
const open=()=>{ret=document.activeElement;when.textContent=A().updLabel();el.hidden=false;el.style.display="flex";document.documentElement.style.overflow="hidden";held=false;show(0);last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);el.querySelector(".vx").focus({preventScroll:true});
 try{localStorage.setItem(KEY,dayOf(new Date()))}catch(e){}mk()};
const close=()=>{el.hidden=true;hide();document.documentElement.style.overflow="";cancelAnimationFrame(raf);ret&&ret.focus&&ret.focus({preventScroll:true})};
/* the whole logo opens it (it still replays its animation, as before) */
logo.style.cursor="pointer";logo.addEventListener("click",open);
el.querySelector(".vx").onclick=close;
/* wide screens: a click beside the column closes it */
el.addEventListener("click",e=>{if(e.target===el)close()});
body.addEventListener("pointerdown",()=>{held=true;down=performance.now()});
for(const ev of["pointerup","pointercancel","pointerleave"])body.addEventListener(ev,()=>{held=false});
/* tap: onward, except the quarter on the side reading starts from, which goes back */
body.addEventListener("click",e=>{if(performance.now()-down>350)return;const r=body.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;step(i+((RTL?x>.75:x<.25)?-1:1))});
addEventListener("keydown",e=>{if(el.hidden)return;if(e.key==="Escape")close();else if(e.key===(RTL?"ArrowLeft":"ArrowRight"))step(i+1);else if(e.key===(RTL?"ArrowRight":"ArrowLeft"))step(i-1)});
el.querySelector(".dsf").onclick=async()=>{held=true;try{const c=document.createElement("canvas");c.width=CARD_W;c.height=cardHeight(true);
  const{cardData}=A();drawCard(c.getContext("2d"),await cardData("USD",true));await window.SENDPIC(c,"lira963-"+dayOf(new Date())+".png")}finally{held=false}};
}}
