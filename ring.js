// Photos of the author, drifting round a glowing moon in a small galaxy.
{
const ring=document.getElementById("ring"),orbit=ring.querySelector(".orbit"),hold=document.getElementById("hold"),{sin,cos,PI,round,max,min,exp,abs}=Math,N=RING.length,STEP=2*PI/N;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
orbit.innerHTML=`<canvas aria-hidden="true"></canvas><canvas class="disc" aria-hidden="true"></canvas>`+RING.map(f=>`<img class="photo" src="photos/${f}" alt="" draggable="false">`).join("");
const pics=[...orbit.querySelectorAll(".photo")],[cv,disc]=orbit.querySelectorAll("canvas");
// a: how far the orbit has turned. v: its speed. Everything below pushes v; nothing sets a directly, so the motion never jumps.
let a=0,v=0,goal=null,stopped=calm,over=false,seen=false,drag=null,prev=0,front=-1,time=0,w=1,h=1,rx=1,ry=1,mid=1,world=1;
const EYE=1.9,ROLL=-.10,near=t=>(EYE-1)/(EYE-cos(t)); // size by distance: 1 in front, about a third behind
const track=t=>{const x=sin(t)*rx;return[w/2+x,mid+cos(t)*ry+x*ROLL]};
// ---------- The galaxy lies behind every photo. The moon's disc is copied to a second canvas, in front of the far photos ----------
const sky=(()=>{const T=window.THREE;if(!T)return null;let R;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:false,premultipliedAlpha:true})}catch{ring.classList.add("nogl");return null}
  R.setPixelRatio(min(devicePixelRatio,innerWidth<700?1.75:2));R.setClearColor(0,0);R.autoClear=false;
  const S=new T.Scene(),M=new T.Scene(),C=new T.Camera(),u={size:{value:new T.Vector2(1,1)},orbit:{value:new T.Vector4(1,1,1,1)},roll:{value:ROLL},t:{value:0},turn:{value:0},r:{value:1},px:{value:1},map:{value:null},ready:{value:0}};
  const X=disc.getContext("2d");let k=11;const rnd=()=>(k=(k*16807)%2147483647)/2147483647,g=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
  // Star dust: two long spiral arms, a loose haze between them, and a finer stream along the path of the photos
  const A=[],B=[],n=calm?9000:11000;for(let i=0;i<n;i++){const q=rnd();let rho,th,s=.7+rnd()*1.3,l=.10+rnd()*.32,warm=rnd();
    if(q<.56){rho=.20+Math.pow(rnd(),.75)*1.12;th=(i%2)*PI-Math.log(rho/.2)*2.35+g()*(.22+.34*rho);l*=1.25-rho*.35}
    else if(q<.80){rho=.18+Math.sqrt(rnd())*1.2;th=rnd()*2*PI;l*=.6}
    else{rho=1+g()*g()*.16*(rnd()>.5?1:-1);th=rnd()*2*PI;l*=1.15;warm=.75+rnd()*.25}
    if(rnd()>.985){s=3.2+rnd()*3.4;l=.75+rnd()*.35}A.push(th,rho,g()*(.05+.05*(1.2-min(1.2,rho))));B.push(s,l,warm)}
  const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(A,3));G.setAttribute("look",new T.Float32BufferAttribute(B,3));
  const blend={transparent:true,depthTest:false,depthWrite:false};
  const dust=new T.Points(G,new T.ShaderMaterial({...blend,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:u,
    vertexShader:`attribute vec3 look;varying vec3 c;uniform vec2 size;uniform vec4 orbit;uniform float roll,t,turn,r,px;void main(){
float rho=position.y,a=position.x+turn*(.55+.45/max(rho,.35))+t*.012/max(rho,.3),z=cos(a)*rho,x=sin(a)*orbit.x*rho*1.04;vec2 p=vec2(orbit.z+x,orbit.w+z*orbit.y+x*roll-position.z*size.y*.45);
float near=.9/(1.9-min(z,1.25)),hide=z<0.&&distance(p,orbit.zw)<r*.99?0.:1.,tw=.72+.28*sin(t*(.6+fract(position.x*7.)*1.3)+position.x*40.);
float edge=smoothstep(0.,.05,p.x/size.x)*smoothstep(0.,.05,1.-p.x/size.x);c=mix(vec3(1.,.98,.95),mix(vec3(1.,.80,.72),vec3(1.,.86,.60),step(.5,look.z)),.25+.5*abs(look.z-.5)*2.)*look.y*tw*hide*edge*(.45+.85*near)*(size.x>900.?1.75:1.15)*smoothstep(1.42,1.05,rho);
gl_PointSize=look.x*px*(.75+.75*near)*(size.x<600.?.85:size.x>900.?1.3:1.)*1.7;gl_Position=vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);}`,
    fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.,v=smoothstep(1.,0.,d)*.38+smoothstep(.45,0.,d);gl_FragColor=vec4(c*v,max(c.r,c.b)*v*.5);}"}));dust.frustumCulled=false;
  const full=()=>new T.PlaneGeometry(2,2),pass=(fragmentShader)=>{const m=new T.Mesh(full(),new T.ShaderMaterial({...blend,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:u,vertexShader:"varying vec2 q;uniform vec2 size;void main(){q=vec2(position.x*.5+.5,.5-position.y*.5)*size;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader}));m.frustumCulled=false;return m};
  const HEAD="varying vec2 q;uniform vec2 size;uniform vec4 orbit;uniform float roll,t,turn,r,ready;uniform sampler2D map;";
  // A soft cloud of light in the plane of the orbit, and the halo of the moon
  const haze=pass(HEAD+`float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 d=q-orbit.zw,e=vec2(d.x,d.y-d.x*roll)/orbit.xy;float R=length(e),a=atan(e.x,e.y),s=a-turn*.8-t*.012+log(max(R,.05)/.2)*2.35,arm=pow(.5+.5*cos(s*2.),2.);float c=n(e*3.2+3.)*.6+n(e*8.+9.)*.4;
float v=exp(-R*R*1.7)*(.10+.50*arm*c)+exp(-R*R*9.)*.18;v*=smoothstep(0.,.10,q.x/size.x)*smoothstep(0.,.10,1.-q.x/size.x)*smoothstep(0.,.06,q.y/size.y);float m=length(d)/r,halo=m>1.?.42*exp(-(m-1.)*5.5)+.15*exp(-(m-1.)*1.7):.4;
halo*=smoothstep(0.,.16,q.x/size.x)*smoothstep(0.,.16,1.-q.x/size.x)*smoothstep(0.,.10,q.y/size.y)*smoothstep(0.,.10,1.-q.y/size.y);halo*=.8+.35*dot(normalize(d+.001),vec2(-.64,-.62));vec3 k=v*mix(vec3(1.,.80,.68),vec3(1.,.93,.80),exp(-R*2.))+halo*vec3(1.,.92,.76);k*=1.+(h(q)-.5)*.05;gl_FragColor=vec4(k,min(1.,max(k.r,k.g)*.55));}`);
  const ball=pass(HEAD+`vec2 s(vec3 p){return texture2D(map,vec2(atan(p.z,p.x)/6.2831853+.5,asin(clamp(p.y,-1.,1.))/3.1415927+.5),-1.).rg;}
void main(){vec2 d=(q-orbit.zw)/r;float R=length(d);if(R>1.02||ready<.01){gl_FragColor=vec4(0.);return;}vec3 N=vec3(d.x,-d.y,sqrt(max(0.,1.-R*R)));float a=t*.045,c=cos(a),o=sin(a),w=-.22;
vec3 X=normalize(vec3(N.z+.0001,0.,-N.x)),Y=cross(N,X);mat3 tilt=mat3(cos(w),-sin(w),0.,sin(w),cos(w),0.,0.,0.,1.),spin=mat3(c,0.,o,0.,1.,0.,-o,0.,c);mat3 m=spin*tilt;float e=.0062;vec2 v=s(m*N);
float hx=s(m*normalize(N+X*e)).g-s(m*normalize(N-X*e)).g,hy=s(m*normalize(N+Y*e)).g-s(m*normalize(N-Y*e)).g;vec3 B=normalize(N-(X*hx+Y*hy)*3.4),L=normalize(vec3(-.60,.56,.62));
float day=dot(N,L),lit=smoothstep(-.10,.75,dot(B,L))*smoothstep(-.22,.18,day);float tone=.34+.78*v.r;vec3 k=tone*(mix(vec3(1.,.90,.74),vec3(1.,.985,.95),lit)*lit*1.16+vec3(.13,.105,.10)*(1.-lit));
k+=vec3(1.,.90,.70)*pow(1.-N.z,3.)*(.12+.55*smoothstep(-.2,.8,day));k=1.-exp(-k*1.7);k=pow(k,vec3(1.12))*1.10;float A=smoothstep(1.,1.-2.2/r,R)*ready;gl_FragColor=vec4(k*A,A);}`);
  haze.renderOrder=0;ball.renderOrder=1;dust.renderOrder=2;S.add(haze,ball,dust);
  new T.TextureLoader().load("paint/moon.webp",x=>{x.wrapS=T.RepeatWrapping;x.generateMipmaps=false;x.minFilter=T.LinearFilter;u.map.value=x;u.ready.value=1;draw()});
  function draw(){if(w<2)return;u.t.value=time;u.turn.value=a;R.clear();R.render(S,C);const k=R.getPixelRatio(),n=disc.width,q=world/2*1.004;X.globalCompositeOperation="copy";X.drawImage(cv,(w/2-q)*k,(mid-q)*k,2*q*k,2*q*k,0,0,n,n);X.globalCompositeOperation="destination-in";X.beginPath();X.arc(n/2,n/2,n/2-1,0,7);X.fill()}
  return{draw,size(){R.setSize(w,h,false);disc.width=disc.height=round(world*1.008*R.getPixelRatio());disc.style.cssText=`width:${world*1.008}px;height:${world*1.008}px;left:${w/2}px;top:${mid}px`;u.size.value.set(w,h);u.orbit.value.set(rx,ry,w/2,mid);u.r.value=world/2;u.px.value=R.getPixelRatio()}}})();
function size(){w=orbit.clientWidth;h=orbit.clientHeight;if(!w)return;mid=h*.415;ry=h*.265;
  // The widest orbit on which every photo stays inside the page, all the way round
  rx=w*.42;for(const p of pics)for(let t=.2;t<3;t+=.1)rx=min(rx,(w/2-2-p.offsetWidth*near(t)/2)/sin(t));
  world=min(h*.40,w*.46);sky?.size();place()}
function place(){let best=0;
  pics.forEach((p,i)=>{const t=a+i*STEP,z=cos(t),k=near(t),[x,y]=track(t),u=(z+1)/2,fade=min(1,.82+u*.9),sway=calm?0:sin(time*.7+i*1.9);
    p.style.transform=`translate(-50%,-50%) translate(${(x-w/2).toFixed(2)}px,${(y+sway*3*k).toFixed(2)}px) rotate(${(sin(t)*2.4+sway*.5).toFixed(2)}deg) scale(${k.toFixed(4)})`;
    p.style.opacity=fade.toFixed(3);p.style.filter=`brightness(${(.44+.56*min(1,u*1.12)).toFixed(3)})`;p.style.zIndex=z<-.12?10+round(u*60):80+round(u*60);if(z>cos(a+best*STEP))best=i});
  sky?.draw();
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
for(const t of["pointerup","pointercancel"])orbit.addEventListener(t,e=>{if(!drag)return;if(e.timeStamp-drag.at>160)v=0;drag=null;if(calm){a=round(a/STEP)*STEP;v=0;place()}});
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(ring);new ResizeObserver(size).observe(orbit);pics.forEach(p=>p.addEventListener("load",size));
// Always moving, slower while a photo passes the front. A push from the hand dies away into that same drift.
function tick(dt){time+=dt;if(!drag){
  if(goal!==null){v+=((goal-a)*9-v*6)*dt;if(abs(goal-a)<.004&&abs(v)<.02)goal=null}
  else{const off=a-round(a/STEP)*STEP,close=((1+cos(off*N))/2)**2,want=stopped?-off*1.6:-.34*(1-.80*close)*(over?.35:1);v+=(want-v)*(1-exp(-dt*(abs(v)>.6?1.3:2.4)))}
  a+=v*dt}place()}
words();size();Site.ring={tick,go,get front(){return front},get angle(){return a},get speed(){return v}};
if(!calm)requestAnimationFrame(function loop(now){requestAnimationFrame(loop);const dt=min(.05,(now-prev)/1000||0);prev=now;if(seen&&!document.getElementById("sheet").open&&!window.STOP)tick(dt)});
}
