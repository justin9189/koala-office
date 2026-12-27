// Photos of the author on a slowly turning ring. Each fades in as it comes round to the front and out as it leaves.
{
const ring=document.getElementById("ring"),orbit=ring.querySelector(".orbit"),hold=document.getElementById("hold"),{sin,cos,PI,round,max,min,exp}=Math,N=RING.length,STEP=2*PI/N;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
orbit.innerHTML=RING.map(f=>`<img src="photos/${f}" alt="" draggable="false">`).join("");
const pics=[...orbit.children];let a=0,goal=null,stopped=calm,over=false,seen=false,drag=null,prev=0,front=-1;
function place(){const w=orbit.clientWidth,r=min(w*.40,470);let best=0;
  pics.forEach((p,i)=>{const t=a+i*STEP,z=cos(t),near=(z+1)/2,o=max(0,min(1,(z+.35)/1.05));const k=w<860?.3+.7*near**3:.42+.58*near**1.4,room=max(0,(w-p.offsetWidth*k)/2),x=max(-room,min(room,sin(t)*r));p.style.transform=`translate(-50%,-50%) translateX(${x.toFixed(1)}px) scale(${k.toFixed(4)})`;p.style.opacity=(o*o*(3-2*o)).toFixed(3);p.style.zIndex=round(near*100);p.style.visibility=o>0?"visible":"hidden";if(z>cos(a+best*STEP))best=i});
  if(best!==front){front=best;name()}}
function name(){const zh=Site.lang==="zh";pics.forEach((p,i)=>{p.alt=i===front?(zh?`薛小璐的照片，第 ${i+1} 张，共 ${N} 张`:`Photo of Fiona, ${i+1} of ${N}`):"";p.setAttribute("aria-hidden",i!==front)})}
function words(){const zh=Site.lang==="zh",[b,n]=ring.querySelectorAll("[data-go]");ring.setAttribute("aria-label",zh?"照片":"Photos");b.textContent=zh?"上一张":"Previous";n.textContent=zh?"下一张":"Next";hold.textContent=stopped?(zh?"转起来":"Turn"):(zh?"停一下":"Pause");name()}
Site.onRing=words;
function go(d){goal=(round((goal??a)/STEP)-d)*STEP;if(calm){a=goal;goal=null;place()}}
ring.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(+b.dataset.go));
hold.hidden=calm;hold.onclick=()=>{stopped=!stopped;words()};
orbit.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")over=true});orbit.addEventListener("pointerleave",()=>over=false);
orbit.addEventListener("pointerdown",e=>{drag={x:e.clientX,a};goal=null;orbit.setPointerCapture(e.pointerId)});
orbit.addEventListener("pointermove",e=>{if(drag){a=drag.a+(e.clientX-drag.x)/max(260,orbit.clientWidth*.4);place()}});
for(const t of["pointerup","pointercancel"])orbit.addEventListener(t,()=>{if(drag){drag=null;goal=round(a/STEP)*STEP;if(calm){a=goal;goal=null;place()}}});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(ring);new ResizeObserver(place).observe(orbit);
// It rests a little on each photo, then moves on
let rest=0;
function tick(dt){if(drag)return;if(goal!==null){a+=(goal-a)*(1-exp(-dt*3.4));if(Math.abs(goal-a)<.002){a=goal;goal=null;rest=0}place()}else if(!stopped&&!over){rest+=dt;if(rest>1.5)goal=a-STEP}}
pics.forEach(p=>p.addEventListener("load",place));words();place();Site.ring={tick,get front(){return front},get angle(){return a}};
if(!calm)requestAnimationFrame(function loop(now){requestAnimationFrame(loop);const dt=min(.05,(now-prev)/1000||0);prev=now;if(seen&&!document.getElementById("sheet").open&&!window.STOP)tick(dt)});
}
