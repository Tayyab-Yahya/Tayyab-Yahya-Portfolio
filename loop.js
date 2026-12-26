// One rAF loop. add(fn, el): runs while el is on screen; fn returning false sleeps it until wake().
window.Loop=(()=>{const jobs=new Set();let id=0;
const run=t=>{id=0;let live=false;for(const j of jobs)if(j.on&&j.seen){if(j.fn(t)===false)j.on=false;else live=true}if(live)kick()};
const kick=()=>{if(!id&&!document.hidden)id=requestAnimationFrame(run)};
document.addEventListener("visibilitychange",kick);
return{add(fn,el){const j={fn,on:true,seen:true,wake(){j.on=true;kick()}};jobs.add(j);
if(el)new IntersectionObserver(e=>{j.seen=e[e.length-1].isIntersecting;if(j.seen)j.wake()}).observe(el);kick();return j}}})();
// pause CSS animations in sections that are out of view
addEventListener("DOMContentLoaded",()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("anim-off",!e.isIntersecting)),{rootMargin:"120px"});
document.querySelectorAll("section,footer").forEach(s=>io.observe(s))});
