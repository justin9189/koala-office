// Photos of the author on a tilted orbit round a painted moon. The visitor starts far out and drifts in.
{
const ring=document.getElementById("ring"),orbit=ring.querySelector(".orbit"),hold=document.getElementById("hold"),{sin,cos,PI,round,max,min,exp,abs,hypot,floor}=Math,N=RING.length,STEP=2*PI/N,STARS=9;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
orbit.innerHTML=`<canvas aria-hidden="true"></canvas><img class="moon" src="paint/moon.webp" alt="" draggable="false">`+RING.map(f=>`<div class="photo"><img src="photos/${f}" alt="" draggable="false">${Array.from({length:STARS},(_,i)=>`<i${i%3?' class="dot"':""}></i>`).join("")}</div>`).join("");
const cards=[...orbit.querySelectorAll(".photo")].map((el,n)=>({el,img:el.firstChild,n,rx:0,ry:0,vx:0,vy:0,up:0,w:1,h:1,
  stars:[...el.querySelectorAll("i")].map((s,i)=>{const r=k=>{const x=sin((n*31+i*7+k)*12.9898)*43758.5453;return x-floor(x)};return{s,at:(i+r(1)*.7)/STARS*2*PI,far:1.07+r(2)*.20,z:(r(3)-.35)*110,big:.45+r(4)*.75,beat:.5+r(5)*.9,go:.035+r(6)*.05}})})),cv=orbit.querySelector("canvas"),moon=orbit.querySelector(".moon");
// a: how far the orbit has turned. v: its speed. Everything below pushes v; nothing sets a directly, so the motion never jumps.
let a=0,v=0,goal=null,stopped=calm,seen=false,drag=null,prev=0,front=-1,time=0,w=1,h=1,held=null,px=0,py=0,trip=calm?1:0;
// The camera: how far away, how high above the orbit, how much the horizon leans, and where the moon sits on the page
let ROLL=-.17,WIDE=1,MOON=.215,NEAR=1.62,F=1,tilt=.3,cx=0,cy=0,D=NEAR,E=.3;
const project=(t,rho=1)=>{const d=cos(t)*rho,s=F/(D-d*cos(E)),x=sin(t)*rho*WIDE*s,y=d*sin(E)*s;return[cx+x*cos(ROLL)-y*sin(ROLL),cy+x*sin(ROLL)+y*cos(ROLL),(NEAR-cos(tilt))/(D-d*cos(E))]};
// ---------- Star dust and a brushed haze, both lying in the plane of the orbit ----------
const sky=(()=>{const T=window.THREE;if(!T)return null;let R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:false,premultipliedAlpha:true})}catch{return null}
  R.setPixelRatio(min(devicePixelRatio,innerWidth<700?1.5:1.75));R.setClearColor(0,0);
  const S=new T.Scene(),C=new T.Camera(),u={size:{value:new T.Vector2(1,1)},eye:{value:new T.Vector4()},cam:{value:new T.Vector2()},turn:{value:0},t:{value:0},px:{value:1},roll:{value:0}};
  let k=11;const rnd=()=>(k=(k*16807)%2147483647)/2147483647,g=()=>(rnd()+rnd()+rnd()-1.5)/1.5,A=[],B=[];
  for(let i=0;i<5200;i++){const q=rnd();let rho,th,s=.8+rnd()*.9,l=.18+rnd()*.46;
    if(q<.72){rho=.52+Math.pow(rnd(),.85)*1.7;th=(i%2)*PI-Math.log(rho/.2)*2.1+g()*(.20+.26*rho)}else{rho=.4+Math.sqrt(rnd())*2.6;th=rnd()*2*PI;l*=.6}
    if(rnd()>.988){s=2.4+rnd()*1.8;l=.7+rnd()*.3}A.push(th,rho,g()*.05);B.push(s,l)}
  const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(A,3));G.setAttribute("look",new T.Float32BufferAttribute(B,2));
  const HEAD=`uniform vec2 size,cam;uniform vec4 eye;uniform float turn,t,px,roll;
#define CR cos(roll)
#define SR sin(roll)
`,blend={transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:u};
  const dust=new T.Points(G,new T.ShaderMaterial({...blend,vertexShader:HEAD+`attribute vec2 look;varying float c;void main(){float rho=position.y,a=position.x+turn*(.5+.4/max(rho,.5)),d=cos(a)*rho,away=cam.x-d*cos(cam.y),s=eye.z/max(away,.05);
vec2 o=vec2(sin(a)*rho,d*sin(cam.y)-position.z*cos(cam.y))*s,p=eye.xy+vec2(o.x*CR-o.y*SR,o.x*SR+o.y*CR);float k=1.6/max(away,.05);
c=look.y*(.75+.25*sin(t*(.5+fract(position.x*7.))+position.x*40.))*smoothstep(.12,.7,away)*smoothstep(3.0,1.3,rho)*min(1.,.45+k*.45);gl_PointSize=min(look.x*px*(.8+.75*min(k,2.2)),7.*px);gl_Position=vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);}`,
    fragmentShader:"varying float c;void main(){float d=length(gl_PointCoord-.5)*2.,v=smoothstep(1.,.2,d);gl_FragColor=vec4(vec3(1.,.90,.74)*c*v,c*v*.5);}"}));
  const haze=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({...blend,vertexShader:HEAD+"varying vec2 q;void main(){q=vec2(position.x*.5+.5,.5-position.y*.5)*size;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:HEAD+`varying vec2 q;float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 o=q-eye.xy,e=vec2(o.x*CR+o.y*SR,-o.x*SR+o.y*CR)/eye.z;float m=length(o)/(eye.w+1.),k=sin(cam.y)+e.y*cos(cam.y),v=0.;
if(k>.012){float d=e.y*cam.x/k,x=e.x*(cam.x-d*cos(cam.y)),R=length(vec2(x,d)),a=atan(x,d)-turn*.62+log(max(R,.05)/.2)*2.1,arm=pow(.5+.5*cos(a*2.),1.6);vec2 b=vec2(cos(a),sin(a));
float brush=n(vec2(R*26.,1.)+b*2.2)*.5+n(vec2(R*60.,7.)+b*4.)*.3+n(vec2(R*7.,3.)+b*3.)*.2;v=(.06+.44*arm)*smoothstep(.25,.80,brush)*exp(-R*R*.50)*smoothstep(.34,.80,R)*smoothstep(.012,.10,k);}
float lit=.7-.5*dot(normalize(o+.001),vec2(.79,.61)),glow=.13*exp(-max(0.,m-1.)*2.6)*lit;vec3 c=v*mix(vec3(.70,.56,.50),vec3(.92,.80,.64),clamp(v*4.,0.,1.))+glow*vec3(1.,.84,.62);
float edge=smoothstep(0.,.16,q.y/size.y)*smoothstep(0.,.14,1.-q.y/size.y);c*=edge;c+=(h(q)-.5)*.008*step(.004,c.r);gl_FragColor=vec4(max(c,0.),max(c.r,0.)*.6);}`}));
  haze.frustumCulled=dust.frustumCulled=false;
  // The haze is soft, so it is painted at half size and stretched; only the stars need every pixel
  const small=new T.WebGLRenderTarget(2,2,{depthBuffer:false}),H=new T.Scene(),show=new T.Mesh(haze.geometry,new T.ShaderMaterial({...blend,uniforms:{map:{value:small.texture}},vertexShader:"varying vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 q;uniform sampler2D map;void main(){gl_FragColor=texture2D(map,q);}"}));
  show.frustumCulled=false;dust.renderOrder=1;H.add(haze);S.add(show,dust);
  return{draw(){if(w<2)return;u.t.value=time;u.roll.value=ROLL;u.turn.value=a;u.eye.value.set(cx,cy,F,F*MOON/D);u.cam.value.set(D,E);R.setRenderTarget(small);R.clear();R.render(H,C);R.setRenderTarget(null);R.render(S,C)},size(){R.setSize(w,h,false);small.setSize(max(2,round(w/2)),max(2,round(h/2)));u.size.value.set(w,h);u.px.value=R.getPixelRatio()}}})();
function camera(){const e=1-(1-trip)**3;D=NEAR*(1+2.9*(1-e));E=tilt*(1+.75*(1-e))}
function size(){w=orbit.clientWidth;h=orbit.clientHeight;if(!w)return;orbit.style.setProperty("--ph",round(h*(w<h*1.15?.52:.55))+"px");
  for(const c of cards){c.w=c.img.offsetWidth;c.h=c.img.offsetHeight}
  const keep=[D,E],tallPage=w<h*1.15;D=NEAR=tallPage?1.22:1.62;MOON=tallPage?.30:.215;ROLL=tallPage?-.09:-.17;WIDE=tallPage?.62:1;cx=w*(tallPage?.52:.56);cy=h*(tallPage?.22:.29);const tall=max(...cards.map(c=>c.h)),drop=h-cy-tall*.5*1.05-14;
  // Raise or lower the camera so the nearest photo stands just inside the bottom edge, then take the widest orbit on which every photo stays on the page
  let best=0;for(let e=.22;e<1.0;e+=.02){E=tilt=e;F=1;const f=F=drop*(D-cos(e))/sin(e)/cos(ROLL);let fit=f;
    for(const c of cards)for(let t=-PI;t<PI;t+=.12){const [x,,k]=project(t),half=c.w*k*.57+10,room=x>cx?w-half-cx:cx-half;if(abs(x-cx)>room)fit=min(fit,f*max(.05,room/abs(x-cx)))}F=fit;
    const score=F-abs(project(0)[1]-cy-drop)*(tallPage?3:.9);if(score>best||!best){best=score;cards.fit=[e,F]}}
  [tilt,F]=cards.fit;E=tilt;
  // Centre the whole orbit between the top and bottom edges, shrinking the photos' path if it is taller than the page
  const span=()=>{let t0=1e9,t1=-1e9;for(const c of cards)for(let t=-PI;t<PI;t+=.1){const[,y,k]=project(t),q=c.h*k*.60;t0=min(t0,y-q);t1=max(t1,y+q)}return[t0,t1]};
  for(let i=0;i<30;i++){const[t0,t1]=span();if(t1-t0>h-12)F*=.97;else break}const[t0,t1]=span();cy+=(h-t0-t1)/2;[D,E]=keep;camera();sky?.size();place(0)}
function place(dt){let best=0;camera();
  const r=F*MOON/D*2*1.163;moon.style.width=moon.style.height=r+"px";moon.style.transform=`translate(${cx-r/2}px,${cy-r/2}px) rotate(${(ROLL*30).toFixed(1)}deg)`;
  cards.forEach((c,i)=>{const t=a+i*STEP,z=cos(t),u=(z+1)/2,[x,y,k]=project(t),on=held===c&&!calm;if(z>cos(a+best*STEP))best=i;
    // The photo under the pointer leans towards it and rises; springs bring it back
    const wantY=on?px*20:0,wantX=on?-py*16:0;c.vy+=((wantY-c.ry)*90-c.vy*13)*dt;c.vx+=((wantX-c.rx)*90-c.vx*13)*dt;c.ry+=c.vy*dt;c.rx+=c.vx*dt;c.up+=((on?1:0)-c.up)*(1-exp(-dt*8));
    const idle=calm?0:1,turn=-sin(t)*30*(1-c.up*.8)+idle*sin(time*.6+i*1.7)*3+max(-14,min(14,v*7)),nod=idle*sin(time*.47+i*2.3)*1.6,s=k*(1+c.up*(.05+.30*(1-u)));
    c.el.style.transform=`translate(${(x-c.w/2).toFixed(2)}px,${(y-c.h/2).toFixed(2)}px) scale(${s.toFixed(4)}) perspective(1000px) rotateX(${(nod+c.rx).toFixed(2)}deg) rotateY(${(turn+c.ry).toFixed(2)}deg) rotate(${(sin(t)*1.6).toFixed(2)}deg)`;
    const lit=min(1,.26+.86*u**1.25+c.up*.5);c.img.style.filter=`brightness(${lit.toFixed(3)})`;c.el.style.zIndex=(z<-.05?10:80)+round(u*60);c.el.style.setProperty("--lift",c.up.toFixed(3));
    if(c.up>.01){c.el.style.setProperty("--lx",50+px*50+"%");c.el.style.setProperty("--ly",50+py*50+"%")}
    for(const q of c.stars){const b=q.at+time*q.go*(calm?0:1),C=cos(b),Z=sin(b),m=max(abs(C),abs(Z))**.72,far=q.far+c.up*.03;
      q.s.style.transform=`translate3d(${(C/m*c.w/2*far).toFixed(1)}px,${(Z/m*c.h/2*far).toFixed(1)}px,${(q.z*(1+c.up*.6)).toFixed(0)}px) scale(${(q.big/max(k,.45)*(.8+.2*k)).toFixed(3)})`;q.s.style.opacity=((.30+.60*u+c.up*.2)*(.68+.32*sin(time*q.beat+q.at*9))).toFixed(3)}});
  sky?.draw();if(best!==front){front=best;name()}}
function name(){const zh=Site.lang==="zh";cards.forEach((c,i)=>{c.img.alt=i===front?(zh?`薛小璐的照片，第 ${i+1} 张，共 ${N} 张`:`Photo of Fiona, ${i+1} of ${N}`):"";c.el.setAttribute("aria-hidden",i!==front)})}
function words(){const zh=Site.lang==="zh",[b,n]=ring.querySelectorAll("[data-go]");ring.setAttribute("aria-label",zh?"照片":"Photos");b.textContent=zh?"上一张":"Previous";n.textContent=zh?"下一张":"Next";hold.textContent=stopped?(zh?"转起来":"Turn"):(zh?"停一下":"Pause");name()}
Site.onRing=words;
function aim(to){goal=to;if(calm){a=goal;goal=null;place(0)}}
function go(d){aim((round((goal??a)/STEP)-d)*STEP)}
ring.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(+b.dataset.go));
hold.hidden=calm;hold.onclick=()=>{stopped=!stopped;goal=null;words()};
// ---------- Pointer: hover or press leans a photo, a drag turns the orbit, a click brings a photo to the front ----------
const cardAt=e=>{const el=e.target.closest?.(".photo");return el?cards.find(c=>c.el===el):null};
function lean(e){if(!held)return;const o=orbit.getBoundingClientRect(),[x,y,k]=project(a+held.n*STEP);px=max(-1,min(1,(e.clientX-o.left-x)/(held.w*k/2)));py=max(-1,min(1,(e.clientY-o.top-y)/(held.h*k/2)))}
orbit.addEventListener("pointerleave",()=>{if(!drag)held=null});
orbit.addEventListener("pointerdown",e=>{held=cardAt(e);lean(e);drag={x:e.clientX,at:e.timeStamp,far:0,card:held};goal=null;v=0;orbit.setPointerCapture(e.pointerId)});
orbit.addEventListener("pointermove",e=>{if(!drag){held=cardAt(e);lean(e);return}lean(e);const m=e.clientX-drag.x,d=m/(F*.75)*.8,dt=max(.004,(e.timeStamp-drag.at)/1000);drag.far+=abs(m);if(drag.far<6){drag.x=e.clientX;return}a+=d;v+=(max(-5,min(5,d/dt))-v)*.4;drag.x=e.clientX;drag.at=e.timeStamp;if(calm)place(0)});
for(const n of["pointerup","pointercancel"])orbit.addEventListener(n,e=>{if(!drag)return;const g=drag;drag=null;if(e.pointerType!=="mouse")held=null;if(e.timeStamp-g.at>160)v=0;
  if(n==="pointerup"&&g.far<6&&g.card&&g.card.n!==front){const t=a+g.card.n*STEP;aim(a-(t-round(t/(2*PI))*2*PI))}else if(calm){a=round(a/STEP)*STEP;v=0;place(0)}});
new IntersectionObserver(e=>{const r=e.at(-1).intersectionRatio;if(r>.25)seen=true;else if(!r){seen=false;if(!calm)trip=0}},{threshold:[0,.26]}).observe(orbit);
new ResizeObserver(size).observe(orbit);cards.forEach(c=>c.img.addEventListener("load",size));
// Always moving, slower while a photo passes the front or lies under the pointer. A push from the hand dies away into that same drift.
function tick(dt){time+=dt;trip=min(1,trip+dt/4.2);if(!drag){
  if(goal!==null){v+=((goal-a)*9-v*6)*dt;if(abs(goal-a)<.004&&abs(v)<.02)goal=null}
  else{const off=a-round(a/STEP)*STEP,close=((1+cos(off*N))/2)**2,want=stopped?-off*1.6:held?0:-.34*(1-.80*close)*trip-.5*(1-trip);v+=(want-v)*(1-exp(-dt*(held&&abs(v)<.6?6:abs(v)>.6?1.3:2.4)))}
  a+=v*dt}place(dt)}
words();size();Site.ring={tick,go,get front(){return front},get angle(){return a},get speed(){return v},get trip(){return trip},set trip(x){trip=x}};
if(!calm)requestAnimationFrame(function loop(now){requestAnimationFrame(loop);const dt=min(.05,(now-prev)/1000||0);prev=now;if(seen&&!document.getElementById("sheet").open&&!window.STOP)tick(dt)});
}
