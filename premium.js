(()=>{const track=(el,e)=>{const r=el.getBoundingClientRect();el.style.setProperty("--x",e.clientX-r.left+"px");el.style.setProperty("--y",e.clientY-r.top+"px")};
document.querySelectorAll("#projects .card,.cert-card").forEach(c=>c.insertAdjacentHTML("beforeend",'<i class="glow" aria-hidden="true"></i>'));
document.addEventListener("pointermove",e=>{const c=e.target.closest("#projects .card,.cert-card");if(c)track(c,e)});
const o=document.querySelector(".fx-orb");if(o&&matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches){o.onpointermove=e=>{const r=o.getBoundingClientRect();o.style.translate=`${(e.clientX-r.left-75)*.25}px ${(e.clientY-r.top-75)*.25}px`};o.onpointerleave=()=>o.style.translate=""}})();
(()=>{const c=[...document.querySelectorAll("#projects .card")];if(!c.length)return;const g=c[0].parentElement;c.forEach(x=>{const old=x.parentElement;if(old!==g){g.append(x);if(!old.children.length)old.remove()}})})();

(()=>{ /* footer name: eased spotlight */
const n=document.querySelector(".fx-name");if(!n)return;let x,t,raf;
const step=()=>{x+=(t-x)*.08;n.style.setProperty("--x",x+"px");raf=Math.abs(t-x)>.5?requestAnimationFrame(step):0};
const go=v=>{if(x===undefined)x=n.clientWidth/2;t=v;raf||(raf=requestAnimationFrame(step))};
n.addEventListener("pointermove",e=>go(e.clientX-n.getBoundingClientRect().left));
n.addEventListener("pointerleave",()=>go(n.clientWidth/2))})();
(()=>{ /* 3D robot launcher */
const svg=`<svg class="bot" viewBox="0 0 100 118" aria-hidden="true"><defs><radialGradient id="bw" cx=".35" cy=".25" r=".9"><stop stop-color="#fff"/><stop offset=".6" stop-color="#cfdcff"/><stop offset="1" stop-color="#6f86d6"/></radialGradient><radialGradient id="bb" cx=".35" cy=".3" r=".9"><stop stop-color="#7dd3fc"/><stop offset="1" stop-color="#1d4ed8"/></radialGradient></defs>
<ellipse class="shadow" cx="50" cy="112" rx="24" ry="4" fill="#0006"/><path d="M50 16V6" stroke="#8da2e8" stroke-width="3"/><circle class="tip" cx="50" cy="6" r="5" fill="#38e1ff"/>
<rect x="14" y="68" width="13" height="28" rx="6.5" fill="url(#bw)" transform="rotate(14 20 70)"/><g class="arm"><rect x="72" y="42" width="13" height="30" rx="6.5" fill="url(#bw)" transform="rotate(32 78 70)"/></g>
<rect x="27" y="63" width="46" height="40" rx="19" fill="url(#bw)"/><circle cx="50" cy="81" r="8" fill="url(#bb)"/>
<circle cx="17" cy="39" r="8" fill="url(#bb)"/><circle cx="83" cy="39" r="8" fill="url(#bb)"/><rect x="17" y="14" width="66" height="50" rx="24" fill="url(#bw)"/><rect x="25" y="23" width="50" height="31" rx="14" fill="#0b1537"/>
<g class="eyes" fill="#5ee7ff"><ellipse cx="39" cy="36" rx="5" ry="6"/><ellipse cx="61" cy="36" rx="5" ry="6"/></g><path d="M42 46q8 6 16 0" fill="none" stroke="#5ee7ff" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const add=()=>{const l=document.querySelector(".tc-launch");if(!l)return setTimeout(add,300);l.insertAdjacentHTML("afterbegin",svg);l.setAttribute("title","Chat with my assistant");const b=l.querySelector(".bot");
if(matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches)addEventListener("pointermove",e=>{const r=l.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v/400));b.style.transform=`perspective(300px) rotateY(${c(e.clientX-r.left-42)*22}deg) rotateX(${-c(e.clientY-r.top-48)*14}deg)`})};add()})();
(()=>{ /* same pull-and-glow as the footer orb, on every button */
if(!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return;
const sel=".soc a";let cur;
const off=()=>{if(cur){cur.style.translate="";cur=null}};
document.addEventListener("pointermove",e=>{const b=e.target.closest?.(sel);if(b!==cur)off();if(!b)return;cur=b;b.classList.add("mag");const r=b.getBoundingClientRect(),c=v=>Math.max(-9,Math.min(9,v*.22));b.style.translate=`${c(e.clientX-r.left-r.width/2)}px ${c(e.clientY-r.top-r.height/2)}px`});
document.addEventListener("pointerleave",off)})();
(()=>{ /* imported hero: theme, links, first load */
const f=document.querySelector("#heroFrame");if(!f)return;const r=document.documentElement;
const theme=()=>f.contentWindow.postMessage({theme:r.dataset.theme||"dark",nocur:r.classList.contains("has-cursor")},"*");
const done=()=>{f.classList.remove("intro-full");r.classList.remove("hero-loading")};
if(location.hash)done();else{scrollTo(0,0);f.classList.add("intro-full");r.classList.add("hero-loading");setTimeout(done,8000)}
addEventListener("message",e=>{if(e.source!==f.contentWindow)return;if(e.data.hello)theme();if("px"in e.data){const b=f.getBoundingClientRect(),o={clientX:e.data.px+b.left,clientY:e.data.py+b.top,pointerType:"mouse",bubbles:true};["pointermove","mousemove","pointerover","mouseover"].forEach(t=>f.dispatchEvent(new (t[0]==="p"?PointerEvent:MouseEvent)(t,o)))}if(e.data.ready)done();if(e.data.go)document.getElementById(e.data.go).scrollIntoView({behavior:"smooth"})});
f.addEventListener("load",theme);new MutationObserver(theme).observe(r,{attributes:true,attributeFilter:["data-theme"]});
const calm=v=>f.contentWindow.postMessage({calm:v},"*");
document.querySelectorAll("#hd,.tc-launch").forEach(el=>{el.addEventListener("pointerenter",()=>calm(true));el.addEventListener("pointerleave",()=>calm(false))});
setTimeout(theme,1500);
const brand=document.querySelector("#hd .brand");
brand.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();scrollTo({top:0,behavior:"instant"});f.classList.add("intro-full");r.classList.add("hero-loading");f.contentWindow.postMessage({replay:1},"*");setTimeout(done,8000)},true)})();

(()=>{ /* navbar hides on the way down, on every page */
const r=document.documentElement,hd=document.querySelector("#hd");if(!hd)return;let last=scrollY,top=true;
const run=()=>{const y=scrollY,open=document.querySelector("#burger")?.getAttribute("aria-expanded")==="true";
if(document.querySelector("#heroFrame")){top=y<innerHeight*(top?.6:.45);r.classList.toggle("at-top",top)}
hd.classList.toggle("scrolled",y>10);if(Math.abs(y-last)>6){hd.classList.toggle("nav-hide",y>last&&y>120&&!open);last=y}};
addEventListener("scroll",run,{passive:true});run();hd.addEventListener("focusin",()=>hd.classList.remove("nav-hide"))})();
(()=>{ /* assistant: one dot that cross-fades into the robot */
const add=()=>{const l=document.querySelector(".tc-launch");if(!l)return setTimeout(add,300);l.insertAdjacentHTML("beforeend",'<span class="as-dot" aria-hidden="true"></span>')};add()})();
(()=>{ /* about: photo and card slide in on first scroll */
const pf=document.querySelector("#home .pf");if(!pf)return;const els=[...pf.parentElement.children];
els.forEach(e=>e.classList.add("ab-wait",e===pf?"ab-r":"ab-l"));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("ab-in");io.unobserve(x.target)}}),{threshold:.2});els.forEach(e=>io.observe(e))})();
