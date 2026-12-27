// A black night sky and a hand-drawn study. The room is drawn line by line, then the desk lamp floods it with colour.
// Work is pinned to the board; the lamp, koala, laptop, globe, moon and books respond to the pointer.
(()=>{
const hero=document.querySelector(".hero"),cv=document.getElementById("sky"),$=i=>document.getElementById(i),T=window.THREE,{sin,cos,min,max,exp,PI}=Math;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch{hero.classList.add("nogl")}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const S=T&&R?new T.Scene():null,HT=7.5,WD=HT*16/9,D0=14,BX=(.4818-.5)*WD,BY=(.5-.3394)*HT;

// ---------- Pinned papers, drawn so that they follow the page language ----------
const pics={},load=f=>pics[f]??=new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src="photos/"+f});
const FONT='"Source Sans 3","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif',U=430,href=p=>p.href||PROJECTS.find(q=>q.id===p.id)?.href||"#p-"+p.id;
const HAND='Caveat,"Long Cang",'+FONT; // pen writing for everything on the board
function fitted(x,s,cx,y,w,size,weight=700,FONT_=FONT){x.textAlign="center";do{x.font=`${weight} ${size}px ${FONT_}`;size-=2}while(x.measureText(s).width>w&&size>16);x.fillText(s,cx,y);if(FONT_===HAND){x.strokeStyle=x.fillStyle;x.lineWidth=size*.010;x.lineJoin="round";x.strokeText(s,cx,y)}}
// Every scrap on the board is drawn twice, by day (gouache and dark ink) and by night (chalk on black), so the lamp can colour it like the room.
// PAD is the empty rim around the paper that leaves space for pins, clips and tape.
const PAD=70,INK=["#2a211c","#e9e0cf"],DAY={cream:"#f1e8d4",white:"#f7f2e6",yellow:"#efcf73",pink:"#dfa597",sage:"#aebd9f",kraft:"#c9a273"},PIN={red:"#a8393b",green:"#5f7d5c",gold:"#d9a441",cream:"#eee2c6"};
const jit=a=>(rnd()+rnd()-1)*a;
// A hand line through points: it wavers, and is gone over a second time
function pen(x,pts,w,c,twice=true){x.strokeStyle=c;x.lineCap=x.lineJoin="round";for(let k=0;k<(twice?2:1);k++){x.globalAlpha=k?.45:.92;x.lineWidth=k?w*.6:w;x.beginPath();pts.forEach(([a,b],i)=>{if(!i){x.moveTo(a+jit(2),b+jit(2));return}const[e,f]=pts[i-1],n=Math.max(1,Math.round(Math.hypot(a-e,b-f)/70));for(let j=1;j<=n;j++){const t=j/n,u=t-.5/n;x.quadraticCurveTo(e+(a-e)*u+jit(3.4),f+(b-f)*u+jit(3.4),e+(a-e)*t+jit(1.8+k*2),f+(b-f)*t+jit(1.8+k*2))}});x.stroke()}x.globalAlpha=1}
const trace=(x,pts)=>{x.beginPath();pts.forEach(q=>x.lineTo(...q));x.closePath()};
const hatch=(x,a,b,w,h,n,c,al=.32)=>{x.strokeStyle=c;x.lineCap="round";for(let i=0;i<n;i++){const u=a+rnd()*w,v=b+rnd()*h,l=12+rnd()*20;x.globalAlpha=al*(.6+rnd()*.5);x.lineWidth=2+rnd()*1.2;x.beginPath();x.moveTo(u,v+l*.8);x.lineTo(u+l*.62,v);x.stroke()}x.globalAlpha=1};
function pushpin(x,a,b,c,n){const col=n?"#0b0a09":PIN[c],i=INK[n],t=jit(.5);x.save();x.translate(a,b);if(!n){x.fillStyle="#2a170b50";x.beginPath();x.ellipse(13,17,19,9,.5,0,7);x.fill()}x.rotate(t);x.scale(1.3,1.3);
 x.strokeStyle=i;x.lineWidth=3.5;x.lineCap="round";x.beginPath();x.moveTo(0,4);x.lineTo(-3,20);x.stroke();
 for(const[y,q,h]of[[2,17,9],[-22,14,8]]){x.fillStyle=col;x.beginPath();x.ellipse(0,y,q,h,0,0,7);x.fill();x.lineWidth=3;x.stroke();if(y===2){x.beginPath();x.moveTo(-9,0);x.lineTo(-10,-22);x.lineTo(10,-22);x.lineTo(9,0);x.closePath();x.fill();x.beginPath();x.moveTo(-9,-1);x.lineTo(-10,-20);x.moveTo(9,-1);x.lineTo(10,-20);x.stroke()}}
 x.strokeStyle=n?i:"#fff9";x.lineWidth=2.5;x.beginPath();x.arc(-3,-23,7,3.4,4.7);x.stroke();x.restore()}
function clip(x,a,b,n){x.save();x.translate(a,b);x.rotate(.12+jit(.2));for(const[c,w,o]of n?[[INK[1],4.5,0]]:[["#2a170b40",7,4],[INK[0],9,0],["#c9c2b2",4.5,0]]){x.strokeStyle=c;x.lineWidth=w;x.lineCap="round";x.beginPath();x.moveTo(-13+o,34);x.lineTo(-13+o,-26);x.arc(0+o,-26,13,PI,0);x.lineTo(13+o,44);x.arc(3+o,44,10,0,PI);x.lineTo(-7+o,-14);x.stroke()}x.restore()}
function tape(x,a,b,l,rot,n,c="#e6d29a"){x.save();x.translate(a,b);x.rotate(rot);const h=19,e=[];for(let i=0;i<=5;i++)e.push([-l/2+(i%2?7:0)+jit(2),-h+i*h*.4]);const f=[];for(let i=5;i>=0;i--)f.push([l/2-(i%2?7:0)+jit(2),-h+i*h*.4]);trace(x,[...e,...f]);x.globalAlpha=n?.9:.78;x.fillStyle=n?"#12100e":c;x.fill();x.globalAlpha=1;pen(x,[...e,...f,e[0]],2.2,INK[n],false);hatch(x,-l/2+10,-h+4,l-40,h,5,INK[n],.22);x.restore()}
// Photos lose their screen gloss: warmer, a little flatter, with paint grain. By night they are chalk grey.
function picture(x,i,X,Y,W,H,ay,n){const k=max(W/i.width,H/i.height),sw=W/k,sh=H/k;x.drawImage(i,(i.width-sw)/2,(i.height-sh)*ay,sw,sh,X,Y,W,H);
 const m=x.getImageData(X,Y,W,H),d=m.data,w=m.width,row=new Float32Array(m.height).map(()=>rnd()-.5),col=new Float32Array(w).map(()=>rnd()-.5);
 for(let q=0,y=0;y<m.height;y++)for(let u=0;u<w;u++,q+=4){const R_=d[q],G=d[q+1],B=d[q+2],l=.3*R_+.59*G+.11*B;if(n){const v=l*.46+row[y]*9+8;d[q]=v*1.05;d[q+1]=v;d[q+2]=v*.9;continue}
  const g=1+row[y]*.05+col[u]*.01,t=(a,c)=>{let v=l+(a-l)*.80;v=v*.86+20;v=v*.72+Math.round(v/22)*22*.28;return v*c*g};d[q]=t(R_,1.05);d[q+1]=t(G,.985);d[q+2]=t(B,.86)}
 x.putImageData(m,X,Y);pen(x,[[X,Y],[X+W,Y],[X+W,Y+H],[X,Y+H],[X,Y]],2.6,INK[n])}
function sheetOf(x,w,h,c,n,o={}){const s=o.skew??7,q=[[PAD+jit(s),PAD+jit(s)],[PAD+w+jit(s),PAD+jit(s)],[PAD+w+jit(s),PAD+h+jit(s)],[PAD+jit(s),PAD+h+jit(s)]];let pts=[...q];
 if(o.torn){const b=[];for(let i=0;i<=26;i++){const t=i/26;b.push([q[2][0]+(q[3][0]-q[2][0])*t,q[2][1]+(q[3][1]-q[2][1])*t+(i%2?-1:1)*(3+rnd()*7)])}pts=[q[0],q[1],...b]}
 if(o.fold){const f=46;pts=[q[0],q[1],[q[2][0],q[2][1]-f],[q[2][0]-f,q[2][1]],q[3]]}
 if(!n){x.save();x.translate(9,12);trace(x,pts);x.fillStyle="#2a170b3a";x.fill();x.restore()}hatch(x,PAD+w-4,PAD+h*.25,8,h*.72,9,INK[n],.3);hatch(x,PAD+w*.2,PAD+h-4,w*.75,10,12,INK[n],.3);
 trace(x,pts);x.fillStyle=n?"#0c0b0a":DAY[c];x.fill();x.save();x.clip();if(!n){for(let k=0;k<w*h/900;k++){x.fillStyle=rnd()>.5?"#5a40200e":"#ffffff26";x.fillRect(PAD+rnd()*w,PAD+rnd()*h,8+rnd()*46,1.6)}const g=x.createLinearGradient(PAD,PAD,PAD+w,PAD+h);g.addColorStop(0,"#fff0");g.addColorStop(1,"#6b45201f");x.fillStyle=g;x.fillRect(0,0,w+2*PAD,h+2*PAD)}
 if(o.lines){x.globalAlpha=n?.3:.4;for(let y=PAD+58;y<PAD+h-10;y+=42)pen(x,[[PAD-5,y],[PAD+w+5,y+jit(3)]],1.6,n?INK[1]:"#7f95a0",false);pen(x,[[PAD+40,PAD],[PAD+40,PAD+h]],2,n?INK[1]:"#b5564f",false)}x.restore();x.globalAlpha=1;
 pen(x,[...pts,pts[0]],3.4,INK[n]);if(o.fold){const[a,b]=q[2],f=46;trace(x,[[a,b-f],[a-f,b],[a-f+7,b-f+6]]);x.fillStyle=n?"#1a1816":"#00000022";x.fill();pen(x,[[a,b-f],[a-f+7,b-f+6],[a-f,b]],2.4,INK[n],false)}}
const board=(p)=>{const w=Math.round(p.w*U),h=Math.round(p.h*U),c=document.createElement("canvas");c.width=w+2*PAD;c.height=h+2*PAD;return[c,c.getContext("2d",{willReadFrequently:!!p.id}),w,h]};
let big=1; // larger pen writing on phones
async function card(p){const pr=PROJECTS.find(q=>q.id===p.id),f=p.img||pr?.img,i=f?await load(f):null,l=Site.lang,zh=l==="zh",name=p[l]||pr?.[l].pin;
 return[0,1].map(n=>{const[c,x,w,h]=board(p),ink=INK[n],mid=PAD+w/2,label=(y,size,W=w-34)=>{x.fillStyle=ink;fitted(x,name,mid,y,W,size*big,700,HAND)};seed=p.id.charCodeAt(0)*977+p.id.length;
  if(p.id==="hello"){sheetOf(x,w,h,"yellow",n,{fold:1});x.fillStyle=ink;fitted(x,name,mid,PAD+h*.44,w-40,116,700,HAND);pen(x,[[mid-w*.3,PAD+h*.53],[mid+w*.3,PAD+h*.515]],3.5,n?ink:"#a8393b");x.fillStyle=ink;fitted(x,zh?"电话 / 邮箱":"Phone / Email",mid,PAD+h*.76,w-60,70*big,700,HAND)}
  else if(!i){sheetOf(x,w,h,"cream",n,{lines:1,torn:1});x.fillStyle=n?ink:"#a8393b";fitted(x,pr[l].stats[0][0],mid+14,PAD+h*.42,w-110,150,700,HAND);pen(x,[[mid-w*.27,PAD+h*.485],[mid+w*.3,PAD+h*.475]],4,n?ink:"#a8393b");x.fillStyle=ink;fitted(x,zh?"自己写的文章":"articles written",mid+14,PAD+h*.645,w-90,70*big,700,HAND);x.save();x.translate(14,0);label(PAD+h*.88,84,w-70);x.restore()}
  else{const m=p.frame??24,foot=big>1?132:104;sheetOf(x,w,h,p.paper||"white",n,{fold:p.fold});picture(x,i,PAD+m,PAD+m,w-2*m,h-m-foot,p.ay??.5,n);x.save();x.translate(mid,PAD+h-30);x.rotate(jit(.03));x.translate(-mid,-(PAD+h-30));label(PAD+h-30,84,w-(big>1&&p.id==="me"?96:26));x.restore()}
  for(const[k,u,v,a,b]of p.fix)k==="pin"?pushpin(x,PAD+w*u,PAD+h*v,a,n):k==="clip"?clip(x,PAD+w*u,PAD+h*v,n):tape(x,PAD+w*u,PAD+h*v,a,b,n);
  return c})}
// Loose scraps that only dress the board
function scrap(p){return[0,1].map(n=>{const[c,x,w,h]=board(p),ink=INK[n],m=PAD+w/2,q=PAD+h/2,ring=(a,b,r,s=1,k=0,e=2*PI,W=3.4)=>pen(x,Array.from({length:15},(_,i)=>[a+cos(k+(e-k)*i/14)*r,b+sin(k+(e-k)*i/14)*r*s]),W,ink,false);seed=p.seed;
  if(p.what!=="tag")sheetOf(x,w,h,p.paper,n,{fold:p.what==="koala",lines:p.what==="list",torn:p.what==="map"});
  if(p.what==="koala"){ring(m,q+4,w*.24,.92);for(const s of[-1,1]){ring(m+s*w*.27,q-w*.16,w*.13,1);x.fillStyle=ink;x.beginPath();x.arc(m+s*w*.1,q-4,5,0,7);x.fill()}x.beginPath();x.ellipse(m,q+w*.05,w*.05,w*.085,0,0,7);x.fill();ring(m,q+w*.12,w*.07,.6,.3,PI-.3)}
  if(p.what==="note"){ring(m,q+6,w*.13);ring(m,q+6,w*.27,.28,.5,2*PI-.25);for(const[a,b]of[[-.3,-.2],[.28,-.24],[.32,.24]])pen(x,[[m+a*w-6,q+b*w],[m+a*w+6,q+b*w]],3,ink,false)}
  if(p.what==="stars"){ring(m-w*.08,q,w*.17,1,.9,2*PI-.9);ring(m-w*.0,q,w*.12,1.05,1.3,2*PI-1.3);for(const[a,b,r]of[[.24,-.22,.09],[.3,.16,.06],[-.3,-.3,.05]])for(const t of[0,PI/2,PI/4,-PI/4])pen(x,[[m+a*w-cos(t)*r*w,q+b*w-sin(t)*r*w],[m+a*w+cos(t)*r*w,q+b*w+sin(t)*r*w]],t%(PI/2)?1.8:3,ink,false)}
  if(p.what==="map"){for(let k=0;k<4;k++)pen(x,Array.from({length:9},(_,i)=>[PAD+14+i*(w-28)/8,PAD+h*(.2+k*.2)+sin(i*.9+k*1.7)*17]),1.8,n?ink:"#6b7d68",false);x.setLineDash([10,11]);pen(x,[[PAD+w*.16,PAD+h*.76],[PAD+w*.38,PAD+h*.5],[PAD+w*.6,PAD+h*.6],[PAD+w*.82,PAD+h*.26]],4,n?ink:"#a8393b",false);x.setLineDash([])}
  for(const[k,u,v,a,b,t]of p.fix)k==="pin"?pushpin(x,PAD+w*u,PAD+h*v,a,n):k==="clip"?clip(x,PAD+w*u,PAD+h*v,n):tape(x,PAD+w*u,PAD+h*v,a,b,n,t);return c})}
if(!R)return;

R.setPixelRatio(min(devicePixelRatio,innerWidth<700?1.75:2));R.setClearColor(0,1);
const C=new T.PerspectiveCamera(30,1,.1,600);
new T.TextureLoader().load("paint/sky.webp",t=>{t.colorSpace=T.SRGBColorSpace;S.background=t;cover();if(calm)draw(0)});
// ---------- Sky ----------
const starMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},px:{value:1},k:{value:1}},vertexColors:true,
 vertexShader:"attribute float s;varying vec3 c;uniform float t,px,k;void main(){float w=.78+.22*sin(t*(.4+fract(s*7.)*1.1)+s*90.);c=color*w*k;gl_PointSize=s*px*(.6+.4*k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(1.,0.,d)*.35+smoothstep(.5,0.,d)),1.);}"});
{const p=[],c=[],s=[],n=new T.Vector3(-.5,.86,.1).normalize(),v=new T.Vector3(),gauss=()=>(rnd()+rnd()+rnd()+rnd()-2)*.6;
 for(let i=0;i<9000;i++){const band=i>4200;v.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);if(v.length()>1||v.length()<.1){i--;continue}v.normalize();
  if(band)v.addScaledVector(n,-v.dot(n)).normalize().addScaledVector(n,gauss()*.32).normalize();
  v.multiplyScalar(260+rnd()*120);p.push(v.x,v.y,v.z);const big=rnd();s.push(band?1.3+rnd()*1.4:big>.985?7+rnd()*4:big>.88?3.6+rnd()*2:1.8+rnd()*1.6);
  const b=band?.25+rnd()*.55:.55+rnd()*.6,w=rnd();c.push(b,b*(w>.7?.93:1),b*(w>.7?.82:1))}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.setAttribute("s",new T.Float32BufferAttribute(s,1));S.add(new T.Points(g,starMat))}
const galaxy=(()=>{const p=[],c=[],s=[];for(let i=0;i<5200;i++){const r=Math.pow(rnd(),1.7)*30,arm=i%2*PI,a=arm+Math.log(1+r)*2.5+(rnd()+rnd()-1)*(.5+3/(r+2)),b=.16+.5*exp(-r/7)+rnd()*.14;p.push(cos(a)*r,sin(a)*r,(rnd()-.5)*2.4*exp(-r/9));c.push(b,b*.94,b*.84);s.push(1.1+rnd()*1.3+(rnd()>.985?2.4:0))}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.setAttribute("s",new T.Float32BufferAttribute(s,1));const o=new T.Points(g,starMat),tilt=new T.Group();tilt.rotation.set(-1.08,.32,0);tilt.add(o);S.add(tilt);return{o,tilt}})();
const line=(()=>{const c=document.createElement("canvas");c.width=128;c.height=4;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,"#fff0");g.addColorStop(1,"#fff");x.fillStyle=g;x.fillRect(0,0,128,4);return new T.CanvasTexture(c)})();
const meteors=[0,1,2,3,4,5,6].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(22,.18),new T.MeshBasicMaterial({map:line,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.visible=false;S.add(m);return m});

// ---------- Painted layers ----------
const W=new T.Group();S.add(W);const tl=new T.TextureLoader(),soft=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#fff");g.addColorStop(.45,"#fff5");g.addColorStop(1,"#fff0");x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const at=(u,v,z)=>[(u-.5)*WD*(D0-z)/D0,(.5-v)*HT*(D0-z)/D0,z];
// Daylight: lifts the darker paint most, a little more in the reds, and leaves white alone
const SUN="vec3 sun(vec3 c,float k){return 1.-pow(1.-clamp(c,0.,1.),1.+vec3(1.06,.91,.64)*k);}";
const drawn={ink:{value:0},lit:{value:calm?1:0}},LAMP=[0.2592,0.5160];let waiting=12;
// One drawn layer: a colour wash, its ink lines, and the moment at which each line is drawn. `box` is the part of the picture it covers.
const layer=(f,z,box=[0,0,1,1])=>{const k=(D0-z)/D0,[a,b,c,d]=box,w=(c-a)*WD*k,h=(d-b)*HT*k,t=(n,s)=>tl.load(`paint/${f}${n}.webp`,x=>{x.anisotropy=8;waiting--;if(calm)draw(0)});
  const m=new T.Mesh(new T.PlaneGeometry(w,h).translate(0,h/2,0),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{fill:{value:t("")},line:{value:t("-line")},time:{value:t("-time")},ink:drawn.ink,lit:drawn.lit,op:{value:1},day:{value:f==="her"?.52:.86},hot:{value:0},back:{value:z===0?1:0},box:{value:new T.Vector4(a,1-d,c-a,d-b)}},
    vertexShader:"varying vec2 q,p;uniform vec4 box;void main(){q=uv;p=box.xy+uv*box.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:SUN+`varying vec2 q,p;uniform sampler2D fill,line,time;uniform float ink,lit,op,hot,back,day;
float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec4 c=texture2D(fill,q);c.rgb=sun(c.rgb,day*(.80+.30*smoothstep(.35,.95,p.x)));float l=texture2D(line,q).r,t=texture2D(time,q).r;l*=smoothstep(t-.02,t+.02,ink*1.08-.03);
vec2 o=mix(vec2(${LAMP[0]},${1-LAMP[1]}),vec2(.54,.53),lit),e=(p-o)/vec2(.60,.60);float rough=(n(p*vec2(9.,6.))-.5)*.13+(n(p*vec2(34.,17.))-.5)*.07+(n(p*vec2(150.,22.))-.5)*.035,d=length(e)+rough;
float m=smoothstep(.0,.13,p.x+rough*.4)*smoothstep(.0,.06,1.-p.y+rough*.15)*smoothstep(0.,.04,p.y)*smoothstep(0.,.035,1.-p.x+rough*.06);m=mix(1.,m,back);float w=smoothstep(0.,.17,lit*1.07-d)*smoothstep(0.,.05,lit)*m;l*=m;vec3 dark=vec3(.13,.105,.095),chalk=vec3(.95,.91,.83);
vec3 fillc=c.rgb*w*(1.+hot*.14),pen=mix(chalk*(.86+hot*.14),dark,smoothstep(.15,.6,w));float body=mix(c.a,w*c.a,back)*smoothstep(0.,.12,ink);l*=.94;
gl_FragColor=vec4(mix(fillc*mix(1.,step(.001,w),back)/max(mix(1.,1.,back),.001),pen,l),max(back>.5?max(w,l):max(body,l),0.)*op);
if(back>.5){float A=max(w,l);gl_FragColor=vec4(mix(c.rgb*(1.+hot*.1),pen,l/max(A,.001)),A*op);}}`}));
  m.position.set(...at((a+c)/2,d,z));m.renderOrder=10+z*10;W.add(m);return m};
const room=layer("room",0),desk=layer("desk",.9),koala=layer("koala",.95,[.667,.471,.787,.665]),her=layer("her",1.7);koala.userData.y=koala.position.y;
const glowAt=(u,v,z,w,h,o)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft,color:"#ffc27a",transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,depthTest:false}));s.position.set(...at(u,v,z));s.scale.set(w,h,1);s.renderOrder=o;W.add(s);return s};
const lamp=glowAt(LAMP[0]+.004,LAMP[1]+.02,.9,3.2,2.4,22),moonGlow=glowAt(.9365,.258,0,1.7,1.7,12),bulbs=[[.24222,.07158],[.27233,.08535],[.30242,.0976],[.33249,.10531],[.36252,.10509],[.39253,.09511],[.42256,.08059],[.4526,.0675],[.48266,.06181],[.51272,.0675],[.54277,.08059],[.5728,.09511],[.60282,.10509],[.63286,.10531],[.66292,.0976],[.693,.08535],[.72311,.07158]].map(([u,v])=>glowAt(u,v,0,.5,.5,12));
const steam=[0,1,2,3].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,opacity:0,depthWrite:false,depthTest:false,color:"#fff6e6"}));s.renderOrder=23;W.add(s);return s});
const live=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{c,x:c.getContext("2d"),t,m:new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,depthTest:false,opacity:0})}};
// Laptop screen: her figures, one at a time
const lap=live(468,292),lapMesh=(()=>{const g=new T.PlaneGeometry(1,1),q=[[.51745,.5821],[.58737,.58412],[.51536,.6594],[.58589,.66249]].flatMap(([u,v])=>at(u,v,.9));g.setAttribute("position",new T.Float32BufferAttribute(q,3));const m=new T.Mesh(g,lap.m);m.renderOrder=19.2;W.add(m);return m})();
const quad=(q,mat,o)=>{const g=new T.PlaneGeometry(1,1);g.setAttribute("position",new T.Float32BufferAttribute(q.flatMap(([u,v])=>at(u,v,.9)),3));const m=new T.Mesh(g,mat);m.renderOrder=o;W.add(m);return m};
let slide=-1,typed=-1;function type(){const n=NUMS[Site.lang],i=Math.floor(clock/4.5)%n.length,u=min(1,(clock/4.5%1)*4.5/.9),k=i*100+Math.floor(u*24);if(k===typed)return;typed=k;const{x}=lap;x.fillStyle="#f3ecdc";x.fillRect(0,0,468,292);x.fillStyle="#7a3038";x.fillRect(0,0,468,34);x.fillStyle="#f3ecdc";for(const a of[22,42,62]){x.beginPath();x.arc(a,17,6,0,7);x.fill()}
  x.save();x.beginPath();x.rect(0,40,468*(1-Math.pow(1-u,3)),250);x.clip();x.fillStyle="#2a2320";fitted(x,n[i][0],234,170,410,104);x.fillStyle="#5d534b";fitted(x,n[i][1],234,232,410,40,500);x.restore();lap.t.needsUpdate=true}
// Globe: turned by hand
const orb=live(180,180),orbMesh=new T.Mesh(new T.PlaneGeometry(.02098*2*WD*1.04,.02098*2*WD*1.04),orb.m);orbMesh.position.set(...at(.81254,.64349,0));orbMesh.renderOrder=10.6;W.add(orbMesh);
const land=[[.2,.5,.42,.5],[.75,-.1,.3,.55],[2.3,.45,.62,.42],[2.75,-.05,.36,.3],[3.7,-.55,.36,.22],[4.9,.55,.5,.36],[5.3,-.35,.32,.55]];
let spin=0,speed=0;function turnGlobe(){const{x}=orb,lit=min(1,drawn.lit.value*1.6),mixc=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*lit))})`,pen=mixc([225,215,196],[44,37,33]);x.clearRect(0,0,180,180);x.save();x.translate(90,90);x.beginPath();x.arc(0,0,82,0,7);x.fillStyle=mixc([0,0,0],[150,166,146]);x.fill();x.clip();x.fillStyle=mixc([30,28,25],[196,176,128]);x.strokeStyle=pen;x.lineWidth=2.2;
  for(const[lo,la,w,h]of land){x.beginPath();let on=0;for(let i=0;i<=26;i++){const t=i/26*2*PI,j=1+.18*sin(t*3+lo*5)+.1*sin(t*5+lo),L=lo+spin+cos(t)*w*j,B=la+sin(t)*h*j,z=cos(B)*cos(L);const X=z>0?cos(B)*sin(L):Math.sign(sin(L))*cos(B);if(z>0)on=1;x.lineTo(X*82,-sin(B)*82)}if(on){x.closePath();x.fill();x.stroke()}}
  x.globalAlpha=.5;x.lineWidth=1.6;for(let i=0;i<6;i++){const L=spin+i*PI/3;if(cos(L)<0)continue;x.beginPath();x.ellipse(0,0,Math.abs(sin(L))*82,82,0,sin(L)<0?PI/2:-PI/2,sin(L)<0?PI*1.5:PI/2);x.stroke()}for(const y of[-.5,0,.5]){x.beginPath();x.moveTo(-82,y*82);x.quadraticCurveTo(0,y*82+9,82,y*82);x.stroke()}
  x.restore();x.strokeStyle=pen;x.lineWidth=4.5;x.beginPath();x.arc(90,90,82,0,7);x.stroke();orb.t.needsUpdate=true}
// Record player: the disc turns and the arm swings in while music plays
const deck=live(480,334),deckMesh=quad([[.59346,.57321],[.6772,.57433],[.59296,.66847],[.67885,.6704]],deck.m,19.3);let turned=0,arm=0;
function drawDeck(){const{x}=deck,lit=min(1,drawn.lit.value*1.6),mixc=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*lit))})`,pen=mixc([225,215,196],[38,30,26]);x.clearRect(0,0,480,334);x.lineCap="round";
 x.save();x.translate(192,167);x.fillStyle=mixc([10,9,8],[74,44,28]);x.beginPath();x.arc(4,6,146,0,7);x.fill();x.fillStyle=mixc([4,4,4],[36,32,31]);x.beginPath();x.arc(0,0,142,0,7);x.fill();x.strokeStyle=pen;x.lineWidth=5;x.stroke();
 x.strokeStyle=mixc([120,114,104],[92,84,78]);x.lineWidth=1.6;for(const q of[126,112,98,84,70]){x.beginPath();x.arc(0,0,q,.2+q,5.6+q);x.stroke()}
 x.rotate(turned);x.globalAlpha=.34;x.strokeStyle=mixc([200,190,170],[214,196,168]);x.lineWidth=5;for(const a of[0,PI])for(const q of[122,104,86,70]){x.beginPath();x.arc(0,0,q,a-.16,a+.2);x.stroke()}x.globalAlpha=1;
 x.fillStyle=mixc([20,18,16],[178,66,58]);x.beginPath();x.arc(0,0,52,0,7);x.fill();x.strokeStyle=pen;x.lineWidth=3.5;x.stroke();x.fillStyle=mixc([225,215,196],[244,232,206]);for(const k of[-1,1]){x.beginPath();x.arc(k*17,-12,10,0,7);x.fill()}x.beginPath();x.ellipse(0,0,20,19,0,0,7);x.fill();x.fillStyle=mixc([10,9,8],[60,30,26]);x.beginPath();x.ellipse(0,3,5,8,0,0,7);x.fill();x.fillRect(-24,29,48,4);x.restore();
 x.save();x.translate(418,58);x.fillStyle=mixc([10,9,8],[206,196,176]);x.strokeStyle=pen;x.lineWidth=4;x.beginPath();x.arc(0,0,25,0,7);x.fill();x.stroke();x.rotate(.02+arm*.44);for(const[c,w]of[[pen,15],[mixc([10,9,8],[222,212,192]),8]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(0,-22);x.lineTo(0,150);x.lineTo(-20,192);x.stroke()}x.fillStyle=pen;x.translate(-20,192);x.rotate(.42);x.fillRect(-9,-4,18,30);x.restore();
 x.fillStyle=mixc([10,9,8],[195,154,85]);x.strokeStyle=pen;x.lineWidth=3.5;for(const y of[278]){x.beginPath();x.arc(430,y,17,0,7);x.fill();x.stroke()}x.beginPath();x.moveTo(430,278);x.lineTo(430+cos(-2+arm*2)*14,278+sin(-2+arm*2)*14);x.stroke();deck.t.needsUpdate=true}
const glyphs=["♪","♫","♪"].map(g=>{const{c,x,t}=live(96,96);x.font="76px serif";x.textAlign="center";x.fillStyle="#f6dfae";x.fillText(g,48,74);t.needsUpdate=true;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,opacity:0,depthWrite:false,depthTest:false}));s.renderOrder=23;W.add(s);return s});
// Candle: a flame that flickers, and a curl of smoke when it is put out
const flame=(()=>{const{c,x,t}=live(64,110),g=x.createRadialGradient(32,80,3,32,66,46);g.addColorStop(0,"#fffbe6");g.addColorStop(.4,"#ffd873");g.addColorStop(1,"#f08a2c");x.fillStyle=g;x.beginPath();x.moveTo(32,6);x.bezierCurveTo(40,40,58,58,50,84);x.bezierCurveTo(44,104,20,104,14,84);x.bezierCurveTo(8,60,26,42,32,6);x.fill();x.strokeStyle="#7a3a16";x.lineWidth=3;x.stroke();t.needsUpdate=true;const s=new T.Mesh(new T.PlaneGeometry(.1,.175).translate(0,.08,0),new T.MeshBasicMaterial({map:t,transparent:true,opacity:0,depthWrite:false,depthTest:false}));s.position.set(...at(.2404,.6295,.92));s.renderOrder=19.5;W.add(s);return s})(),flameGlow=glowAt(.2404,.615,.9,1.3,1.2,19.4),smoke=[0,1,2,3].map(()=>{const s=new T.Sprite(steam[0].material.clone());s.renderOrder=23;W.add(s);return s});
// Paper takes the lamp light the way the room does: chalk at night, colour once the wash reaches it, warmer near the lamp
const paperMat=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{day:{value:null},night:{value:null},lit:drawn.lit,op:{value:0},up:{value:0}},
 vertexShader:`varying vec2 q,p;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);p=vec2(w.x/${WD.toFixed(4)}+.5,w.y/${HT.toFixed(4)}+.5);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:SUN+`varying vec2 q,p;uniform sampler2D day,night;uniform float lit,op,up;void main(){vec4 a=texture2D(day,q),b=texture2D(night,q);vec2 l=vec2(${LAMP[0]},${1-LAMP[1]}),o=mix(l,vec2(.54,.53),lit),e=(p-o)/.6;float r=(sin(p.x*61.)+sin(p.y*83.+p.x*20.))*.018;
 float w=max(smoothstep(0.,.17,lit*1.07-length(e)-r)*smoothstep(0.,.05,lit),up);float d=length((p-l)*vec2(1.,.62));vec3 warm=mix(vec3(1.03,.95,.80),vec3(.84,.79,.71),smoothstep(.04,.46,d));a.rgb*=mix(warm,vec3(1.,.97,.92),up*.7);
 a.rgb=sun(a.rgb,.38);vec4 c=mix(b,a,w);gl_FragColor=vec4(c.rgb,c.a*op);}`});
const tex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
function wear(m,[a,b]){const u=m.material.uniforms;u.day.value?.dispose();u.night.value?.dispose();u.day.value=tex(a);u.night.value=tex(b)}
const sheetMesh=p=>new T.Mesh(new T.PlaneGeometry(p.w+2*PAD/U,p.h+2*PAD/U),paperMat());
const scraps=SCRAPS.map((p,i)=>{const m=sheetMesh(p);m.position.set(BX+p.x,BY+p.y,.02);m.rotation.z=p.r;m.renderOrder=10.7+i*.01;W.add(m);wear(m,scrap(p));return m});
const pins=PINS.map((p,i)=>{const g=new T.Group();g.position.set(BX+p.x,BY+p.y,.04);g.rotation.z=p.r;W.add(g);const m=sheetMesh(p);m.renderOrder=11.01+i*.02;m.userData.id=p.id;g.add(m);return{p,g,m,up:0,turn:1,fall:0}});
// Thread from pin to pin, hanging a little
const thread=(()=>{const w=6.9,h=3.5,q=300,c=[0,1].map(n=>{const c=document.createElement("canvas");c.width=w*q;c.height=h*q;const x=c.getContext("2d");seed=77;
  const end=(id,k=0)=>{const p=PINS.find(a=>a.id===id),[,u,v]=p.fix[k],a=(u-.5)*p.w,b=(.5-v)*p.h+.03;return[(p.x+a*cos(p.r)-b*sin(p.r)+w/2)*q,(h/2-p.y-a*sin(p.r)-b*cos(p.r))*q]};
  for(const[a,b,sag]of THREADS){const A=end(...a),B=end(...b),M=[(A[0]+B[0])/2,(A[1]+B[1])/2+sag*q];for(const[o,col,lw]of n?[[0,INK[1],2.4]]:[[5,"#2a170b45",4],[0,"#3a1a18",5],[0,"#b5423f",2.8]]){x.strokeStyle=col;x.lineWidth=lw;x.lineCap="round";x.beginPath();x.moveTo(A[0]+o,A[1]+o);x.quadraticCurveTo(M[0]+o,M[1]+o,B[0]+o,B[1]+o);x.stroke()}
   for(const[X,Y]of[A,B]){x.strokeStyle=n?INK[1]:"#b5423f";x.lineWidth=3;x.beginPath();x.ellipse(X,Y,6,4,0,0,7);x.stroke()}}return c});
 const m=new T.Mesh(new T.PlaneGeometry(w,h),paperMat());m.position.set(BX,BY,.05);m.renderOrder=11.4;W.add(m);wear(m,c);return m})();
let first=true;
// Instant photo on the desk: small drawings, one after another
const quadPhoto=quad([[.6767,.61744],[.70736,.6187],[.6763,.67115],[.70706,.67267]],paperMat(),19.6);let shot=-1,fresh=-9;
const oval=(x,a,b,p,q,c,n,w=4,s=0,e=2*PI)=>{const L=Array.from({length:17},(_,i)=>[a+cos(s+(e-s)*i/16)*p,b+sin(s+(e-s)*i/16)*q]);if(c){trace(x,L);x.fillStyle=n?"#12100e":c;x.fill()}pen(x,L,w,INK[n],false)};
const VIEWS=[["#a9c0b4",(x,n)=>{for(const k of[-1,1])oval(x,150+k*74,104,42,42,"#a9a59c",n);oval(x,150,160,84,78,"#b5b1a8",n);oval(x,150,172,17,28,"#2f2925",n);for(const k of[-1,1]){x.fillStyle=n?INK[1]:"#2f2925";x.beginPath();x.arc(150+k*40,146,8,0,7);x.fill()}pen(x,[[130,212],[150,220],[170,212]],4,INK[n],false);trace(x,[[80,300],[104,236],[150,250],[196,236],[220,300]]);x.fillStyle=n?"#12100e":"#7a3038";x.fill();pen(x,[[80,300],[104,236],[150,250],[196,236],[220,300]],4,INK[n],false)}],
 ["#e9b27c",(x,n)=>{oval(x,150,150,52,52,"#d8674a",n);x.fillStyle=n?"#0c0b0a":"#5f8078";x.fillRect(0,168,300,132);for(let k=0;k<6;k++)pen(x,Array.from({length:9},(_,i)=>[i*38,176+k*22+sin(i*1.3+k*2)*5]),k?2.4:4,INK[n],false);for(const[a,b]of[[70,70],[104,54],[222,82]])pen(x,[[a-16,b-7],[a,b+3],[a+16,b-8]],3.4,INK[n],false)}],
 ["#2b2724",(x,n)=>{x.fillStyle="#f2e2b4";for(let k=0;k<26;k++){x.beginPath();x.arc(rnd()*300,rnd()*190,1.5+rnd()*2.2,0,7);x.fill()}oval(x,205,86,36,36,n?0:"#f3dd9c",1);trace(x,[[0,250],[60,176],[112,228],[176,150],[250,224],[300,190],[300,300],[0,300]]);x.fillStyle=n?"#0c0b0a":"#6d7c68";x.fill();pen(x,[[0,250],[60,176],[112,228],[176,150],[250,224],[300,190]],4,INK[1],false)}]];
function develop(){shot=(shot+1)%VIEWS.length;const[bg,art]=VIEWS[shot];wear(quadPhoto,[0,1].map(n=>{const c=document.createElement("canvas");c.width=c.height=300;const x=c.getContext("2d");seed=5+shot;x.fillStyle=n?"#0c0b0a":bg;x.fillRect(0,0,300,300);art(x,n);pen(x,[[3,3],[297,3],[297,297],[3,297],[3,3]],6,INK[n],false);return c}));fresh=clock;if(calm)draw(0)}

async function paper(quiet){big=min(innerWidth,innerHeight)<=640?1.34:1;const l=Site.lang;try{const words=[...PROJECTS.map(p=>p[l].pin+(p[l].stats?.[0][0]||"")),...PINS.map(p=>p[l]||""),"自己写的文章电话邮箱 / articles written0123456789+"].join("");await Promise.allSettled([document.fonts.load('400 40px "Long Cang"',words),document.fonts.load('700 40px Caveat',words),...[500,700].flatMap(w=>["Source Sans 3","Noto Sans SC"].map(f=>document.fonts.load(`${w} 40px "${f}"`,words)))])}catch{}
  const cs=await Promise.all(PINS.map(card));if(l!==Site.lang)return;
  pins.forEach((o,i)=>{const put=()=>wear(o.m,cs[i]);if(first||calm||quiet===true)put();else{o.turn=-i*.07;o.swap=put}});first=false;if(calm)draw(0)}

// Labels drawn before their font arrived are drawn again once it has
let late;document.fonts?.addEventListener("loadingdone",()=>{clearTimeout(late);late=setTimeout(()=>{if(pins.every(o=>o.turn>=1&&!o.swap))paper(true)},350)});

// ---------- Camera: 0 behind her at the desk, 1 leaning in to the board ----------
let clockStart=null,where=0,mix=0,pan=0,panTo=0,mx=0,my=0,wd=1,hg=1,near=calm?1:0,clock=0,shiftAt=-9,hot=null;
const ease=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t;
// Both views fit whole into the free part of the opening screen, whatever its shape: beside the introduction, or under it.
const ROOM=[-4.73,-3.62,6.58,3.5],BOARD=[BX-3.45,BY-1.68,BX+3.45,BY+1.68];let free=[0,0,1,1],open_=[0,0,1,1];
function pose(i){const[x0,y0,x1,y1]=i?BOARD:ROOM,[l,t,r,b]=i?open_:free,k=min((r-l)/(x1-x0),(b-t)/(y1-y0));
  return{x:(x0+x1)/2-((l+r)/2-wd/2)/k,y:(y0+y1)/2+((t+b)/2-hg/2)/k,d:hg/k/(2*Math.tan(PI/12))}}
function measure(){const n=hero.querySelector(".intro"),u=hero.querySelector(".tools"),side=getComputedStyle(n).position==="absolute",foot=hg-u.offsetTop+8,edge=max(0,(wd-1560)/2);
  free=side?[n.offsetLeft+n.offsetWidth+16,8,wd-edge,hg-(hg<560?foot:14)]:[4,n.offsetTop+n.offsetHeight+10,wd-4,hg-foot];open_=[10,12,wd-10,hg-foot]}
function view(){const e=ease(mix),A=pose(0),B=pose(1),z=1-Math.pow(1-near,3);
  panTo=max(-1,min(1,panTo));const x=lerp(A.x,B.x,e)+pan*.12+mx*.22,y=lerp(A.y,B.y,e)-my*.12,d=lerp(A.d,B.d,e)*(1+(1-z)*.3);
  C.position.set(x,y,d);C.rotation.set(0,0,0);C.updateMatrixWorld();}
function cover(){const t=S.background;if(!t)return;const k=wd/hg/(2200/1240);t.repeat.set(min(1,k),min(1,1/k));t.offset.set((1-t.repeat.x)/2,(1-t.repeat.y)/2)}
function size(){const r=hero.getBoundingClientRect();wd=max(1,r.width);hg=max(1,r.height);R.setSize(wd,hg,false);measure();C.aspect=wd/hg;C.updateProjectionMatrix();cover();starMat.uniforms.px.value=R.getPixelRatio()*min(1.15,.75+hg/2200);if(calm)draw(0)}
function names(){say();paper()}
function say(){const zh=Site.lang==="zh",pan=hero.classList.contains("pan");$("lean").textContent=where?(zh?"返回":"Back"):(zh?"凑近看板":"Zoom in");$("lamp").textContent=lampOn?(zh?"关灯":"Lamp off"):(zh?"开灯":"Lamp on");$("music").textContent=Music.on?(zh?"停音乐":"Stop music"):(zh?"放音乐":"Play music");$("bubble").classList.remove("on");typed=-1;$("hint").textContent=where&&pan?(zh?"左右滑，点开看":"Drag sideways, tap to open"):where?(zh?"点开看看":"Open any of these"):zh?"板上和桌上的东西都能点":"Everything here can be clicked"}
Site.onLang=names;Site.onShift=()=>{shiftAt=clock};

// ---------- Input ----------
const ray=new T.Raycaster(),pt=new T.Vector2();let drag=null;
function hit(e){const r=cv.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pt,C);const near=item();if(near)return"i:"+near;
  const h=ray.intersectObjects(pins.map(o=>o.m)).sort((a,b)=>b.object.renderOrder-a.object.renderOrder)[0];
  return h&&!(where===0&&ray.intersectObject(her)[0]&&blocked(h.point))?h.object.userData.id:null}
// Behind the head a pin cannot be pressed until the view leans in
const blocked=p=>Math.abs(p.x-BX+1.26)<.34&&p.y<BY-1.0;
// Things in the room: centre and half size in the picture, layer depth, name shown on hover, and what a click does
const ITEMS={candle:{u:.2404,v:.64,a:.021,b:.05,z:.9,zh:()=>flameOn?"吹灭蜡烛":"点蜡烛",en:()=>flameOn?"Blow out":"Light the candle",do:()=>{flameOn=!flameOn;puffed=flameOn?-9:clock;if(calm)draw(0)}},
 lamp:{u:.231,v:.58,a:.058,b:.115,z:.9,zh:()=>lampOn?"关灯":"开灯",en:()=>lampOn?"Lamp off":"Lamp on",do:()=>toggle()},
 record:{u:.636,v:.621,a:.043,b:.052,z:.9,zh:()=>Music.on?"停音乐":"放音乐",en:()=>Music.on?"Stop music":"Play music",do:()=>tune()},
 photo:{u:.6918,v:.645,a:.018,b:.037,z:.9,zh:"换一张",en:"Next photo",do:()=>develop()},
 koala:{u:.727,v:.575,a:.038,b:.078,z:.95,zh:"考拉",en:"Koala",do:()=>{hop=clock;chat()}},
 laptop:{u:0.5515,v:.622,a:.037,b:.045,z:.9,zh:"公众号文章",en:"Writing",do:()=>location.hash="#writing"},
 camera:{u:.883,v:.508,a:.021,b:.03,z:0,zh:"拍一张",en:"Take a picture",do:()=>{const f=$("flash");if(!calm)f.animate([{opacity:.85},{opacity:0}],{duration:520,easing:"ease-out"});develop()}},
 globe:{u:.8125,v:.65,a:.026,b:.06,z:0,zh:"转一下",en:"Spin the globe",do:()=>{speed=9}},
 moon:{u:.94,v:.258,a:.03,b:.05,z:0,zh:"看流星",en:"Shooting stars",do:()=>{shower=clock}},
 books:{u:.925,v:.40,a:.055,b:.06,z:0,zh:"关于我",en:"About me",do:()=>location.hash="#about"}};
let flameOn=true,puffed=-9;
function tune(){Music.on?Music.stop():Music.play();say();if(calm){arm=Music.on?1:0;draw(0)}}
const item=()=>{if(mix>.25)return null;for(const k in ITEMS){const i=ITEMS[k],p=ray.ray.origin.clone().addScaledVector(ray.ray.direction,(i.z-C.position.z)/ray.ray.direction.z),[x,y]=at(i.u,i.v,i.z),s=(D0-i.z)/D0;if(Math.abs(p.x-x)<i.a*WD*s&&Math.abs(p.y-y)<i.b*HT*s)return k}return null};
let lampOn=calm,hop=-9,shower=-99,line2=-1,bubbleTill=0;
function toggle(v=!lampOn){lampOn=v;lampSet=true;say();if(calm){drawn.lit.value=v?1:0;draw(0)}}
let lampSet=calm;
const LINES={zh:["来啦，随便坐。","唱片机能放歌，你点一下。","晚上记得看看月亮。"],en:["Hey, have a seat.","The record player works. Try it.","Click the moon, too."]};
function chat(){line2=(line2+1)%3;$("bubble").textContent=LINES[Site.lang][line2];$("bubble").classList.add("on");bubbleTill=clock+4.5;if(calm)draw(0)}
const spot=(u,v,z)=>{const p=new T.Vector3(...at(u,v,z)).project(C);return[(p.x*.5+.5)*wd,(.5-p.y*.5)*hg]};
cv.addEventListener("pointerdown",e=>drag={x:e.clientX,pan:panTo,moved:false});
addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}
  if(drag){const d=e.clientX-drag.x;if(Math.abs(d)>6)drag.moved=true;panTo=max(-1,min(1,drag.pan-d/wd*1.6));if(calm){pan=panTo;draw(0)}}
  else if(e.target===cv){hot=hit(e);cv.style.cursor=hot?"pointer":"default"}else hot=null});
addEventListener("pointerup",e=>{if(drag&&!drag.moved&&e.target===cv){const h=hit(e);if(h?.startsWith("i:"))ITEMS[h.slice(2)].do();else if(h)location.hash=href(PINS.find(p=>p.id===h))}drag=null});addEventListener("pointercancel",()=>drag=null);
function go(v){where=v;panTo=0;hero.classList.toggle("in",v>0);if(calm){mix=v;pan=0;draw(0)}view();say()}
$("lean").onclick=()=>go(where?0:1);$("lamp").onclick=()=>toggle();$("music").onclick=()=>tune();
addEventListener("keydown",e=>{if($("sheet").open)return;if(e.key==="Escape"&&where)go(where-1);if(where&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)&&/^Arrow(Left|Right)$/.test(e.key))panTo+=e.key==="ArrowLeft"?-.35:.35});

// ---------- Frame ----------
let shown=0;
function draw(dt){
  clock+=dt;const f=1-exp(-dt*5);mix+=Math.sign(where-mix)*min(Math.abs(where-mix),dt/1.5);near=min(1,near+dt/2.2);pan+=(panTo-pan)*(calm?1:f);
  const su=(clock-shiftAt)/1.5;starMat.uniforms.k.value=1+(su<1?sin(max(0,su)*PI)**2*1.6:0);starMat.uniforms.t.value=clock;
  if(waiting<=0)shown+=calm?9:dt;const lean=max(0,min(1,(mix-.3)/.55)),U=drawn;
  U.ink.value=calm?1:min(1,shown/2.6);if(!lampSet&&shown>2.1)toggle(true);
  const goal=lampOn?1:0,was=U.lit.value;if(!calm)U.lit.value+=Math.sign(goal-was)*min(Math.abs(goal-was),dt/(goal?1.7:.7));const lit=ease(U.lit.value),flick=lampOn&&U.lit.value<.3?.6+.4*Math.sign(sin(clock*46)):1;
  for(const m of[deck.m,orb.m])m.color.setScalar(1+.24*lit);const isHot=k=>hot==="i:"+k?1:0;for(const[m,h]of[[koala,isHot("koala")]])m.material.uniforms.hot.value+=(h-m.material.uniforms.hot.value)*(calm?1:min(1,dt*9));
  for(const m of[desk,her,koala]){m.material.uniforms.op.value=1-lean;m.visible=lean<1}
  her.position.y=at(0,1,1.7)[1]+sin(clock*1.3)*.01;her.scale.y=1+sin(clock*1.3)*.0016;W.position.y=0;
  {const t=(clock-hop)/.75,j=t<1?Math.abs(sin(t*PI*2))*(1-t):0,b=1+sin(clock*1.7)*.004+(isHot("koala")?.012*sin(clock*9):0);koala.position.y=koala.userData.y+j*.34;koala.scale.set(1+(t<1?.07*cos(t*PI*4)*(1-t):0),b-(t<1?.09*cos(t*PI*4)*(1-t):0),1);koala.rotation.z=t<1?sin(t*PI*4)*.05*(1-t):0}
  lamp.material.opacity=lit*flick*(.2+.012*sin(clock*2.1)+.01*sin(clock*7.3))*(1-lean*.6);moonGlow.material.opacity=lit*(.16+.03*sin(clock*1.1)+.2*isHot("moon"));
  bulbs.forEach((b,i)=>b.material.opacity=lit*(.3+.22*sin(clock*(1.1+i%4*.3)+i*2.1)));
  steam.forEach((s,i)=>{const u=(clock*.2+i/4)%1,[x,y]=at(0.5952,0.6491,.95);s.position.set(x+sin(u*6+i)*.05,y+u*.55,.95);s.scale.setScalar(.1+u*.22);s.material.opacity=min(1,shown/3)*(.08+.2*lit)*sin(u*PI)*(1-lean)});
  const up=max(0,min(1,(shown-1.6)/.8));lap.m.opacity=up*(.72+.28*lit)*(1-lean);lapMesh.visible=lean<1&&up>0;if(up)type();
  {const on=Music.on,o=up*(1-lean),before=arm;arm+=((on?1:0)-arm)*(calm?1:min(1,dt*3.2));if(on&&arm>.8&&!calm)turned+=dt*3.49;deck.m.opacity=o;deckMesh.visible=o>0;if(o&&(on||Math.abs(before-arm)>.0005||was!==U.lit.value||!deck.done||calm)){deck.done=1;drawDeck()}
   glyphs.forEach((g,i)=>{const u=(clock*.28+i/3)%1,[x,y]=at(.625+i*.012,.56,.95);g.position.set(x+sin(u*7+i*2)*.12,y+u*.95,.95);g.scale.setScalar(.2+u*.06);g.material.opacity=on&&!calm?o*sin(u*PI)*.9:0});
   quadPhoto.material.uniforms.op.value=quadPhoto.material.uniforms.day.value?o*min(1,.25+(clock-fresh)*1.4):0;quadPhoto.material.uniforms.up.value=isHot("photo")*.6;
   const f=flameOn?o:0;flame.material.opacity+=(f-flame.material.opacity)*(calm?1:min(1,dt*10));flame.scale.set(1+sin(clock*11)*.05,1+sin(clock*7.3)*.09+sin(clock*17)*.05,1);flame.rotation.z=sin(clock*3.1)*.05;flameGlow.material.opacity=flame.material.opacity*(.42+.05*sin(clock*9)+.03*sin(clock*23));
   smoke.forEach((s,i)=>{const u=(clock-puffed)*.45-i*.12,[x,y]=at(.2404,.62,.95);s.position.set(x+sin(u*8+i)*.05*u*2,y+u*.8,.95);s.scale.setScalar(.07+max(0,u)*.2);s.material.opacity=u>0&&u<1?.34*sin(u*PI)*o:0})}
  orb.m.opacity=up;if(up&&(speed>.02||was!==U.lit.value||!orb.done||calm)){spin+=speed*dt;speed*=exp(-dt*.9);orb.done=1;turnGlobe()}
  for(const o of pins){o.up+=((hot===o.p.id?1:0)-o.up)*(calm?1:min(1,dt*9));
    if(o.turn<1){const b=o.turn;o.turn=min(1,o.turn+dt/.75);if(b<.5&&o.turn>=.5){o.swap?.();o.swap=null}}
    const t=max(0,o.turn),fold=t<.5?cos(t*PI):cos((1-t)*PI);o.m.scale.set(max(.02,Math.abs(fold))*(1+o.up*.05),1+o.up*.05,1);const i=pins.indexOf(o);o.fall=calm?1:max(0,min(1,(shown-1.1-i*.13)/.6));const f=1-Math.pow(1-o.fall,3);o.g.rotation.z=o.p.r*(1-o.up)+(1-f)*(i%2?.16:-.16);o.m.position.y=o.up*.03+(1-f)*.5;o.m.material.uniforms.up.value=o.up;
    o.m.material.uniforms.op.value=o.m.material.uniforms.day.value?f:0}
  scraps.forEach((m,i)=>m.material.uniforms.op.value=calm?1:max(0,min(1,(shown-.9-i*.12)/.5)));thread.material.uniforms.op.value=calm?1:max(0,min(1,(shown-2.3)/.6));
  meteors.forEach((q,i)=>{const s=i?(clock-shower-(i-1)*.32):clock%15;q.visible=i?s>0&&s<.9:s<.9;if(!q.visible)return;const n=i?i*3:Math.floor(clock/15);q.position.set(-84+n*47%74+s*80,66-n*13%26-s*32,-190);q.rotation.z=-.38;q.material.opacity=sin(s/.9*PI)});
  galaxy.o.rotation.z=clock*.012;
  view();
  {const k=80/HT/2,a=wd/hg,g=galaxy.tilt,fov=Math.tan(PI/12),phone=wd<=1000;g.position.set(C.position.x-70*fov*a*(phone?-.45:.62),C.position.y+70*fov*(phone?.72:.5),C.position.z-70);g.scale.setScalar(phone?.42:.62)}
  const tag=$("tag"),it=hot?.startsWith("i:")&&!drag?ITEMS[hot.slice(2)]:null;tag.classList.toggle("on",!!it);if(it){const n=it[Site.lang],[x,y]=spot(it.u,it.v-it.b,it.z);tag.textContent=typeof n==="function"?n():n;const half=tag.offsetWidth/2+6;tag.style.translate=`calc(${max(half,min(wd-half,x)).toFixed(1)}px - 50%) calc(${y.toFixed(1)}px - 120%)`}
  const bb=$("bubble");if(clock>bubbleTill||mix>.25)bb.classList.remove("on");if(bb.classList.contains("on")){tag.classList.remove("on");const[x,y]=spot(.727,.495,.95),half=bb.offsetWidth/2+10;bb.style.translate=`calc(${max(half,min(wd-half,x)).toFixed(1)}px - 50%) calc(${y.toFixed(1)}px - 118%)`}
  R.render(S,C)}
let seen=true,prev=0;const eye=new IntersectionObserver(e=>seen=e[0].isIntersecting);eye.observe(hero);
names();size();develop();const fit=new ResizeObserver(size);fit.observe(hero);
Site.debug={draw,go,spot,ITEMS,toggle,state:()=>({flameOn,shot,music:Music.on,arm,lampOn,lit:drawn.lit.value,spin,hop,shower,clock})};
if(calm){draw(1);return}
requestAnimationFrame(function loop(now){requestAnimationFrame(loop);if(window.STOP)return;const dt=min(.05,(now-prev)/1000||0);prev=now;if(seen&&!$("sheet").open)draw(dt)});
})();
