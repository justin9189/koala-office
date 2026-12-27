// Photos of the author, travelling round a small planet on a tilted orbit.
{
const ring=document.getElementById("ring"),orbit=ring.querySelector(".orbit"),hold=document.getElementById("hold"),{sin,cos,PI,round,max,min,exp,abs}=Math,N=RING.length,STEP=2*PI/N;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
orbit.innerHTML=`<svg class="far" aria-hidden="true"><path/><path/></svg><img class="planet" src="paint/planet.webp" alt="" draggable="false"><svg class="fore" aria-hidden="true"><path/><path/></svg><i class="moon"></i>`+RING.map(f=>`<img class="photo" src="photos/${f}" alt="" draggable="false">`).join("");
const pics=[...orbit.querySelectorAll(".photo")],planet=orbit.querySelector(".planet"),moon=orbit.querySelector(".moon"),svgs=[...orbit.querySelectorAll("svg")];
// a: how far the orbit has turned. v: its speed. Everything below pushes v; nothing sets a directly, so the motion never jumps.
let a=0,v=0,goal=null,stopped=calm,over=false,seen=false,drag=null,prev=0,front=-1,time=0,w=1,h=1,rx=1,ry=1,mid=1,world=1;
const EYE=1.9,ROLL=-.10,near=t=>(EYE-1)/(EYE-cos(t)); // size by distance: 1 in front, about a third behind
const track=t=>{const x=sin(t)*rx;return[w/2+x,mid+cos(t)*ry+x*ROLL]};
function size(){w=orbit.clientWidth;h=orbit.clientHeight;if(!w)return;mid=h*.415;ry=h*.265;
  // The widest orbit on which every photo stays inside the page, all the way round
  rx=w*.42;for(const p of pics)for(let t=.2;t<3;t+=.1)rx=min(rx,(w/2-2-p.offsetWidth*near(t)/2)/sin(t));
  world=min(h*.36,w*.40);planet.style.width=planet.style.height=world+"px";
  const arc=(s,e,k)=>{let d="";for(let i=0;i<=60;i++){const t=s+(e-s)*i/60,[x,y]=track(t),j=(sin(t*5+k*2)+sin(t*11+k))*.9;d+=(i?"L":"M")+(x+j).toFixed(1)+" "+(y+j*.8+k*2).toFixed(1)}return d};
  svgs.forEach((s,i)=>{const o=i?-PI/2:PI/2,[p,q]=s.children;p.setAttribute("d",arc(o,o+PI,0));q.setAttribute("d",arc(o+.5,o+PI-.7,1));p.setAttribute("stroke-width",i?2:1.3);q.setAttribute("stroke-width",i?1.1:.8);s.style.opacity=i?.62:.34;s.style.zIndex=i?51:49});planet.style.zIndex=50;place()}
function place(){let best=0;
  pics.forEach((p,i)=>{const t=a+i*STEP,z=cos(t),k=near(t),[x,y]=track(t),u=(z+1)/2,fade=min(1,.62+u*1.3),sway=calm?0:sin(time*.7+i*1.9);
    p.style.transform=`translate(-50%,-50%) translate(${(x-w/2).toFixed(2)}px,${(y+sway*3*k).toFixed(2)}px) rotate(${(sin(t)*2.4+sway*.5).toFixed(2)}deg) scale(${k.toFixed(4)})`;
    p.style.opacity=fade.toFixed(3);p.style.filter=`brightness(${(.50+.50*min(1,u*1.12)).toFixed(3)})`;p.style.zIndex=z<0?10+round(u*60):60+round(u*60);if(z>cos(a+best*STEP))best=i});
  planet.style.transform=`translate(-50%,0) translateY(${(mid-world/2).toFixed(1)}px) rotate(${(calm?0:sin(time*.16)*7).toFixed(2)}deg)`;
  const m=time*.55+1,mz=cos(m),mr=world*.74;moon.style.transform=`translate(-50%,-50%) translate(${(sin(m)*mr).toFixed(1)}px,${(mid+mz*mr*.24-sin(m)*mr*.34).toFixed(1)}px) scale(${(1+mz*.28).toFixed(3)})`;moon.style.zIndex=mz>0?52:48;
  if(best!==front){front=best;name()}}
function name(){const zh=Site.lang==="zh";pics.forEach((p,i)=>{p.alt=i===front?(zh?`薛小璐的照片，第 ${i+1} 张，共 ${N} 张`:`Photo of Fiona, ${i+1} of ${N}`):"";p.setAttribute("aria-hidden",i!==front)})}
function words(){const zh=Site.lang==="zh",[b,n]=ring.querySelectorAll("[data-go]");ring.setAttribute("aria-label",zh?"照片":"Photos");b.textContent=zh?"上一张":"Previous";n.textContent=zh?"下一张":"Next";hold.textContent=stopped?(zh?"转起来":"Turn"):(zh?"停一下":"Pause");name()}
Site.onRing=words;
function go(d){goal=(round((goal??a)/STEP)-d)*STEP;if(calm){a=goal;goal=null;place()}}
ring.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(+b.dataset.go));
hold.hidden=calm;hold.onclick=()=>{stopped=!stopped;goal=null;words()};
orbit.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")over=true});orbit.addEventListener("pointerleave",()=>over=false);
orbit.addEventListener("pointerdown",e=>{drag={x:e.clientX,at:e.timeStamp};goal=null;v=0;orbit.setPointerCapture(e.pointerId)});
orbit.addEventListener("pointermove",e=>{if(!drag)return;const d=(e.clientX-drag.x)/rx*.8,dt=max(.004,(e.timeStamp-drag.at)/1000);a+=d;v+=(max(-5,min(5,d/dt))-v)*.4;drag={x:e.clientX,at:e.timeStamp};place()});
for(const t of["pointerup","pointercancel"])orbit.addEventListener(t,e=>{if(!drag)return;if(e.timeStamp-drag.at>90)v=0;drag=null;if(calm){a=round(a/STEP)*STEP;v=0;place()}});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(ring);new ResizeObserver(size).observe(orbit);pics.forEach(p=>p.addEventListener("load",size));
// Always moving, slower while a photo passes the front. A push from the hand dies away into that same drift.
function tick(dt){time+=dt;if(!drag){
  if(goal!==null){v+=((goal-a)*9-v*6)*dt;if(abs(goal-a)<.004&&abs(v)<.02)goal=null}
  else{const off=a-round(a/STEP)*STEP,close=((1+cos(off*N))/2)**2,want=stopped?-off*1.6:-.34*(1-.80*close)*(over?.35:1);v+=(want-v)*(1-exp(-dt*(abs(v)>.6?1.3:2.4)))}
  a+=v*dt}place()}
words();size();Site.ring={tick,go,get front(){return front},get angle(){return a},get speed(){return v}};
if(!calm)requestAnimationFrame(function loop(now){requestAnimationFrame(loop);const dt=min(.05,(now-prev)/1000||0);prev=now;if(seen&&!document.getElementById("sheet").open&&!window.STOP)tick(dt)});
}
