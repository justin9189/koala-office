// The starry sky, the office on its asteroid, camera moves, hotspots, and the turntable in project sheets.
(()=>{
const hero=document.querySelector(".hero"),cv=document.getElementById("sky"),$=i=>document.getElementById(i);
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let R;try{if(!Models)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch{hero.classList.add("nogl");return}
const M=Models,{T,PI,mat,metal,glow,add,rbox,box,cyl,ball,wire,rnd}=M,{sin,cos,min,max,exp}=Math;
const setup=r=>{r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.setPixelRatio(min(devicePixelRatio,2))};
setup(R);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),C=new T.PerspectiveCamera(30,1,.1,600);

// ---------- Sky ----------
const spot=(stops,n=128)=>{const c=document.createElement("canvas");c.width=c.height=n;const x=c.getContext("2d"),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(([o,v])=>g.addColorStop(o,v));x.fillStyle=g;x.fillRect(0,0,n,n);return new T.CanvasTexture(c)};
const soft=spot([[0,"rgba(255,255,255,1)"],[.4,"rgba(255,255,255,.28)"],[1,"rgba(255,255,255,0)"]]);
add(S,ball(500,32),new T.ShaderMaterial({side:1,depthWrite:false,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec3 p;void main(){vec3 n=normalize(vec3(-.556,.836,.006));float b=exp(-pow(dot(p,n)*4.6,2.));vec3 c=mix(vec3(.0012,.0042,.0065),vec3(.002,.010,.0145),smoothstep(-.5,.5,-p.y));float w=.75+.25*sin(p.x*9.+sin(p.z*7.)*2.);c+=b*w*mix(vec3(.006,.045,.05),vec3(.075,.022,.022),smoothstep(-.72,-.2,p.x));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}"}));
const starMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},px:{value:1}},vertexColors:true,
 vertexShader:"attribute float s;varying vec3 c;uniform float t,px;void main(){float w=.72+.28*sin(t*(.6+fract(s*7.)*1.8)+s*90.);c=color*w;gl_PointSize=s*px;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(1.,0.,d)*.5+smoothstep(.45,0.,d)),1.);}"});
{const p=[],c=[],s=[],n=new T.Vector3(-.556,.836,.006).normalize(),v=new T.Vector3(),k=new T.Color(),tint=["#ffffff","#dff3f1","#ffd9c4","#bfe3ee","#fff0d6"];
 const gauss=()=>(rnd()+rnd()+rnd()+rnd()-2)*.6;
 for(let i=0;i<13000;i++){const band=i>3000;v.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);if(v.length()>1||v.length()<.1){i--;continue}v.normalize();
  if(band){v.addScaledVector(n,-v.dot(n)).normalize().addScaledVector(n,gauss()*.34).normalize()}
  v.multiplyScalar(260+rnd()*120);p.push(v.x,v.y,v.z);const big=rnd();s.push(band?1.5+rnd()*1.7:big>.98?11+rnd()*7:big>.86?4.5+rnd()*2.5:2+rnd()*2);
  k.set(tint[i%5]).multiplyScalar(band?.4+rnd()*.7:.7+rnd()*.6);c.push(k.r,k.g,k.b)}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.setAttribute("s",new T.Float32BufferAttribute(s,1));S.add(new T.Points(g,starMat))}
// A ringed planet, seen through the round window
{const p=new T.Group();p.position.set(-13,-2,-150);p.scale.setScalar(.55);p.rotation.set(.42,0,-.35);S.add(p);
 const c=document.createElement("canvas");c.width=8;c.height=128;const x=c.getContext("2d");for(let i=0;i<128;i++){const v=sin(i*.21)+sin(i*.083)*1.4+sin(i*.57)*.4;x.fillStyle=`hsl(${14+v*5} ${62}% ${66+v*6}%)`;x.fillRect(0,i,8,1)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const b=add(p,ball(10,48),new T.MeshStandardMaterial({map:t,roughness:1}));b.castShadow=b.receiveShadow=false;
 [[13,16,.75],[16.5,18.3,.45]].forEach(([a,o,q])=>{add(p,new T.RingGeometry(a,o,90),new T.MeshBasicMaterial({color:"#f2cdb0",side:2,transparent:true,opacity:q}),0,0,0,PI/2)})}
const moon=add(S,ball(5.2,40),mat('#e9b9a2',{roughness:1}),-72,-10,-111);moon.castShadow=moon.receiveShadow=false;
const meteor=new T.Mesh(new T.PlaneGeometry(26,.35),new T.MeshBasicMaterial({map:(()=>{const c=document.createElement("canvas");c.width=128;c.height=4;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,"#fff0");g.addColorStop(1,"#fff");x.fillStyle=g;x.fillRect(0,0,128,4);return new T.CanvasTexture(c)})(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}));meteor.visible=false;S.add(meteor);

// ---------- Light ----------
S.add(new T.HemisphereLight("#8fd0d6","#7a4a3c",.85));
const key=new T.DirectionalLight("#ffe2c0",2.5);key.position.set(6,10,9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:32});key.shadow.bias=-.0006;key.shadow.normalBias=.025;S.add(key);
const rim=new T.DirectionalLight("#7fd6e6",.9);rim.position.set(-9,3,-8);S.add(rim);
const bulb=new T.PointLight("#ffb27a",14,8,1.8);bulb.position.set(-.95,2.75,.5);S.add(bulb);

// ---------- Asteroid ----------
const W=new T.Group();S.add(W);
{const g=new T.IcosahedronGeometry(1,5),p=g.attributes.position,v=new T.Vector3(),pits=[[.7,-.5,.6,.34],[-.5,-.45,.75,.4],[.1,-.85,.5,.3],[-.9,-.2,.3,.25],[.25,-.35,.92,.22],[.95,-.2,-.1,.3]].map(a=>[new T.Vector3(a[0],a[1],a[2]).normalize(),a[3]]);
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let r=1+.1*sin(v.x*4+1)*cos(v.z*3.4)+.06*sin(v.y*7+v.x*5)+.025*sin(v.x*17+v.z*13)*sin(v.y*15);
  for(const[q,s]of pits){const d=v.distanceTo(q)/s;if(d<1.25)r+=d<1?-.12*(1-d*d)*s*2:.05*(1.25-d)*2*s}
  v.multiplyScalar(r);v.y=v.y>0?v.y*.12:v.y;p.setXYZ(i,v.x*6.5,v.y*4.6,v.z*4.9)}
 g.computeVertexNormals();const o=add(W,g,mat("#7d7a7c",{metalness:.1,roughness:.95,flatShading:true}),0,-.75,.2);o.castShadow=false}

// ---------- Room ----------
const wall=mat("#2f6d72"),trim=mat("#ead9b9"),wood=mat("#c98d63"),dark=mat("#26343a");
add(W,rbox(9.4,.3,6.6,.5,.06),trim,0,-.3,0);
for(let i=0;i<11;i++)add(W,box(.8,.05,6.1),mat(i%3?i%2?"#bd8159":"#c78c63":"#b57850"),-4.05+i*.81,-.02,0).castShadow=false;
{const s=new T.Shape();s.moveTo(-4.5,0);s.lineTo(4.5,0);s.lineTo(4.5,3.7);s.quadraticCurveTo(4.5,4.5,3.7,4.5);s.lineTo(-3.7,4.5);s.quadraticCurveTo(-4.5,4.5,-4.5,3.7);s.lineTo(-4.5,0);
 const h=new T.Path();h.absarc(0,2.75,1.45,0,2*PI,true);s.holes.push(h);
 add(W,new T.ExtrudeGeometry(s,{depth:.2,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:48}),wall,0,0,-3.1);
 add(W,new T.TorusGeometry(1.47,.09,14,72),trim,0,2.75,-2.86);
 add(W,box(.05,2.9,.05),trim,0,1.3,-3);add(W,box(2.9,.05,.05),trim,0,2.73,-3);
 add(W,box(8.9,.22,.06),trim,0,.03,-2.86)}
// Rug
{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");[["#f0ddbf",128],["#ff7a66",112],["#f0ddbf",92],["#2f6d72",84]].forEach(([k,r])=>{x.fillStyle=k;x.beginPath();x.arc(128,128,r,0,7);x.fill()});x.fillStyle="#f0ddbf";for(let i=0;i<12;i++){const a=i/12*2*PI;x.beginPath();x.arc(128+cos(a)*58,128+sin(a)*58,i%3?4:8,0,7);x.fill()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(W,new T.CircleGeometry(1.65,56),new T.MeshStandardMaterial({map:t,roughness:1,alphaTest:.5}),.3,.045,1.75,-PI/2).castShadow=false}
// Desk
add(W,rbox(5.3,.13,1.9,.14,.03),mat("#ecd2a6",{roughness:.5}),0,1.25,.05);
for(const x of[-2.35,2.35])for(const z of[-.65,.75])add(W,cyl(.05,1.26,.08,14),wood,x,.02,z);
add(W,rbox(1.1,.85,1.4,.05,.02),mat("#3f8085"),1.75,.35,.02);for(let i=0;i<3;i++){add(W,box(.98,.24,.03),mat("#4b9094"),1.75,.41+i*.265,.72);add(W,box(.24,.03,.04),trim,1.75,.54+i*.265,.75)}
// Shelves with books and parts bins
for(const y of[2.35,3.3]){add(W,rbox(2.1,.08,.5,.03,.015),wood,-3.05,y,-2.6);for(const x of[-3.8,-2.3])add(W,box(.05,.2,.3),dark,x,y-.2,-2.7)}
[["#ff7a66",.1,.5],["#f0ddbf",.13,.44],["#8fc1ae",.09,.55],["#173f47",.14,.48],["#f0c25a",.08,.42],["#ff9b84",.12,.52]].reduce((x,[c,w,h])=>(add(W,box(w-.01,h,.34),mat(c),x+w/2,3.38,-2.6),x+w),-3.98);
add(W,ball(.2),mat("#f0c25a"),-2.4,3.62,-2.6);add(W,cyl(.12,.06),dark,-2.4,3.38,-2.6);add(W,new T.TorusGeometry(.32,.02,8,40),metal("#ead9b9"),-2.4,3.62,-2.6,1.2,.3);
["#ff7a66","#f0c25a","#8fc1ae","#f0ddbf"].forEach((c,i)=>{add(W,box(.42,.3,.36),mat(c),-3.77+i*.48,2.43,-2.58);add(W,box(.2,.09,.01),mat("#fffaf0"),-3.77+i*.48,2.56,-2.395)});
// Pinboard: a schematic, a photo, a note
{const s=M.screen(720,560,(x,w,h)=>{x.fillStyle="#c79a6b";x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=i%2?"#b98a5b":"#d3a97c";x.fillRect(rnd()*w,rnd()*h,3,3)}
 const paper=(X,Y,W,H,r,c,f)=>{x.save();x.translate(X,Y);x.rotate(r);x.fillStyle="#0003";x.fillRect(5,7,W,H);x.fillStyle=c;x.fillRect(0,0,W,H);f?.();x.fillStyle="#ff5f49";x.beginPath();x.arc(W/2,14,9,0,7);x.fill();x.restore()};
 paper(40,50,360,250,-.03,"#fbf5e6",()=>{x.strokeStyle="#1b5a62";x.lineWidth=4;x.beginPath();x.rect(140,75,90,110);x.moveTo(30,100);x.lineTo(60,100);x.lineTo(66,88);x.lineTo(78,112);x.lineTo(90,88);x.lineTo(102,112);x.lineTo(108,100);x.lineTo(140,100);x.moveTo(230,100);x.lineTo(320,100);x.lineTo(320,140);x.moveTo(300,140);x.lineTo(340,140);x.moveTo(300,152);x.lineTo(340,152);x.moveTo(320,152);x.lineTo(320,205);x.moveTo(298,205);x.lineTo(342,205);x.moveTo(306,215);x.lineTo(334,215);x.moveTo(140,160);x.lineTo(70,160);x.lineTo(70,205);x.moveTo(48,205);x.lineTo(92,205);x.stroke()});
 paper(450,40,220,230,.05,"#173f47",()=>{x.fillStyle="#fff";for(let i=0;i<40;i++)x.fillRect(rnd()*216,rnd()*220,3,3);x.fillStyle="#ff9b84";x.beginPath();x.arc(110,130,42,0,7);x.fill();x.strokeStyle="#f0ddbf";x.lineWidth=7;x.beginPath();x.ellipse(110,130,76,18,-.35,0,7);x.stroke()});
 paper(80,340,180,170,.04,"#f7cf73",()=>{x.fillStyle="#5a3f12";[60,88,116].forEach((y,i)=>x.fillRect(26,y,[128,104,70][i],8))});
 paper(320,330,330,180,-.02,"#a9d3b5",()=>{x.strokeStyle="#143c3a";x.lineWidth=5;x.beginPath();for(let i=0;i<=280;i+=4)x.lineTo(25+i,105-50*sin(i/280*4*PI)*exp(-i/200));x.stroke()})});
 add(W,rbox(2.2,1.74,.1,.05,.02),wood,3.05,2.2,-2.8);add(W,new T.PlaneGeometry(2.04,1.58),new T.MeshStandardMaterial({map:s.map,roughness:1}),3.05,3.07,-2.735)}
// String of bulbs across the wall
{const n=13,pt=i=>{const u=i/(n-1);return[-4.2+u*8.4,4.36-Math.abs(sin(u*3*PI))*.34,-2.76]};wire(W,Array.from({length:n*3-2},(_,i)=>pt(i/3)),"#142227",.012);
 for(let i=0;i<n;i++){const p=pt(i);add(W,ball(.055,12),glow(i%2?"#ffd9a0":"#ff9b84",1.1),p[0],p[1]-.06,p[2]).castShadow=false}}
// Eucalyptus, naturally
{const g=new T.Group();g.position.set(3.75,.03,-1.75);W.add(g);add(g,cyl(.28,.52,.38),mat("#ead9b9"));add(g,cyl(.35,.03),mat("#4a3228"),0,.49,0);
 [[.1,1.75,0],[-.25,1.5,.12],[.3,1.35,.15],[-.05,1.25,-.25]].forEach(([x,y,z],b)=>{wire(g,[[0,.45,0],[x*.3,y*.6,z*.3],[x*1.6,y,z*1.6]],"#7d6a55",.02);
  for(let i=2;i<9;i++){const u=i/8,s=i%2?1:-1,l=add(g,ball(.12,12),mat(b%2?"#7fb39a":"#98c7a8"),x*1.6*u*u+s*.11,.45+(y-.45)*u,z*1.6*u*u+cos(i*2+b)*.09,cos(i)*.5,i,s*.7);l.scale.set(1,.16,.62)}})}
// Lamp, mug, tools
{const g=new T.Group();g.position.set(-.86,1.38,-.55);W.add(g);add(g,cyl(.17,.04),dark);wire(g,[[0,.02,0],[-.02,.6,0],[.0,1.1,.1],[-.05,1.42,.5]],"#26343a",.024);const s=add(g,new T.CylinderGeometry(.09,.27,.28,30,1,true),mat("#ff7a66",{side:2,roughness:.4}),-.07,1.36,.68,-.2);s.castShadow=false;add(g,ball(.09,16),glow("#ffd9a0",4),-.07,1.31,.69).castShadow=false}
add(W,cyl(.1,.2,.11),mat("#f5eddd"),.72,1.38,.66);add(W,new T.TorusGeometry(.065,.018,8,20),mat("#f5eddd"),.84,1.48,.66);add(W,cyl(.095,.01),mat("#4a2a1c"),.72,1.565,.66);
add(W,rbox(1.75,.015,1.02,.05,.004),mat("#27626a"),-.02,1.38,.42).castShadow=false;
// Low cabinet for the motor, crate for spare parts
add(W,rbox(1.7,.95,1.1,.06,.02),mat("#ff7a66"),-3.55,.03,.75);for(const x of[-3.95,-3.15]){add(W,box(.74,.78,.03),mat("#ff917f"),x,.12,1.3);add(W,ball(.04,12),trim,x+(x<-3.5?.27:-.27),.55,1.34)}

// ---------- Interactive objects ----------
const things=[];
const put=(id,build,x,y,z,ry,s,lift)=>{const g=build();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);g.userData.id=id;if(id==="board")g.rotation.x=.5;W.add(g);things.push({id,g,s,at:new T.Vector3(x,y+lift,z)});return g};
put("scope",M.scope,-1.85,1.38,-.1,.3,.98,1.2);put("plot",M.plot,1.75,1.38,-.08,-.3,.95,1.5);add(W,box(.5,.16,.1),dark,-.02,1.39,.28);put("board",M.board,-.02,1.53,.44,0,.8,-.36);
put("motor",M.motor,-3.55,.98,.72,.22,1.05,1.0);put("node",M.node,3.85,.03,.9,-.35,1.25,2.2);const rv=put("rover",M.rover,.35,.05,1.95,.55,.95,.72);
const K=M.koala();K.position.set(0,.55,-.72);K.scale.setScalar(.92);W.add(K);add(W,cyl(.42,.5,.34),dark,0,.03,-.72);
const smoke=Array.from({length:5},(_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,opacity:0,depthWrite:false,color:"#dfeceb"}));W.add(s);return s});
const halo=(x,y,z,c,s,o)=>{const h=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(x,y,z);h.scale.setScalar(s);W.add(h)};
halo(-.93,2.65,.2,"#ffb27a",1.7,.32);

// ---------- Camera ----------
let inside=0,mix=0,yaw=0,yawTo=0,mx=0,my=0,wd=1,hg=1,zoom=calm?1:0;
const tgt=new T.Vector3(),dir=new T.Vector3(),A={t:new T.Vector3(0,.6,0),d:new T.Vector3(.5,.32,1).normalize(),w:8.6,h:5.6},B={t:new T.Vector3(0,1.75,0),d:new T.Vector3(.06,.2,1).normalize(),w:5,h:2.75};
function view(){
  const e=mix*mix*(3-2*mix),a=wd/hg,k=Math.tan(C.fov*PI/360),narrow=wd<=640,mid=wd<1000;
  const need=(p,ow,oh)=>max(p.h*oh/k,p.w*ow/(k*a));
  const dA=narrow?need(A,.82,1):need(A,mid?1.45:1.5,1),dB=narrow?need(B,.8,1):need(B,1,1);
  const z=1-Math.pow(1-zoom,3),d=(dA+(dB-dA)*e)*(1+(1-z)*1.6);
  tgt.lerpVectors(A.t,B.t,e);dir.lerpVectors(A.d,B.d,e).normalize();
  const y=yaw+mx*.07*(1-e*.4)+(1-e)*sin(clock*.12)*.09;dir.applyAxisAngle(up,y);
  C.position.copy(tgt).addScaledVector(dir,d);C.position.y+=my*-.35;C.lookAt(tgt);
  const ox=narrow?0:-(mid?.2:.2)*wd*(1-e),oy=narrow?-(.19*(1-e))*hg:(e*.03)*hg;
  C.setViewOffset(wd,hg,ox,oy,wd,hg);C.updateMatrixWorld()}
const up=new T.Vector3(0,1,0);let clock=0;
function size(){const r=hero.getBoundingClientRect();wd=max(1,r.width);hg=max(1,r.height);R.setSize(wd,hg,false);C.aspect=wd/hg;moon.visible=wd>640;starMat.uniforms.px.value=R.getPixelRatio()*min(1.15,.75+hg/2200);if(calm)draw(0)}

// ---------- Labels ----------
const labels=$("labels"),dock=$("dock"),q=new T.Vector3();
function names(){const h=PROJECTS.map(p=>`<button type="button" data-id="${p.id}">${p[Site.lang].short}</button>`).join("");labels.innerHTML=h;dock.innerHTML=h;for(const o of things)o.el=labels.querySelector(`[data-id=${o.id}]`);if(calm)draw(0)}
hero.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)location.hash="p-"+b.dataset.id});
Site.onLang=names;
function place(){for(const o of things){q.copy(o.at);if(wd<=640&&o.id!=='board')q.y-=o.id==='node'?.7:.5;q.project(C);const w=o.el.offsetWidth/2,x=min(wd-w-6,max(w+6,(q.x*.5+.5)*wd)),y=(-q.y*.5+.5)*hg;o.el.style.transform=`translate(${x-w}px,${y-44}px)`}}

// ---------- Input ----------
const ray=new T.Raycaster(),pt=new T.Vector2();let drag=null,hot=null;
function hit(e){const r=cv.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pt,C);
  if(!inside)return ray.intersectObject(W,true).length?"office":null;
  let o=ray.intersectObjects(things.map(t=>t.g),true)[0]?.object;while(o&&!o.userData.id)o=o.parent;return o?.userData.id||null}
cv.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,yaw:yawTo,moved:false}});
addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}
  if(drag){const d=e.clientX-drag.x;if(Math.abs(d)>6)drag.moved=true;yawTo=min(.75,max(-.75,drag.yaw-d*.0035));if(calm){yaw=yawTo;draw(0)}}
  else if(e.target===cv){const h=hit(e);cv.style.cursor=h?"pointer":"grab";if(h!==hot){hot=h;for(const o of things)o.el.classList.toggle("on",o.id===h)}}});
addEventListener("pointerup",e=>{if(drag&&!drag.moved&&e.target===cv){const h=hit(e);if(h==="office")go(1);else if(h)location.hash="p-"+h}drag=null});addEventListener("pointercancel",()=>drag=null);
labels.addEventListener("pointerover",e=>hot=e.target.dataset.id||null);labels.addEventListener("pointerout",()=>hot=null);
function go(v){inside=v;yawTo=0;hero.classList.toggle("in",!!v);(v?$("leave"):$("enter")).focus({preventScroll:true});if(calm){mix=v;yaw=0;draw(0)}}
$("enter").onclick=()=>go(1);$("leave").onclick=()=>go(0);
addEventListener("keydown",e=>{if(e.key==="Escape"&&inside&&!$("sheet").open)go(0)});

// ---------- Frame ----------
function draw(dt){
  clock+=dt;const f=1-exp(-dt*5);
  mix+=Math.sign(inside-mix)*min(Math.abs(inside-mix),dt/2.1);zoom=min(1,zoom+dt/2.6);yaw+=(yawTo-yaw)*f;
  W.position.y=sin(clock*.5)*.06*(1-mix);starMat.uniforms.t.value=clock;
  for(const o of things){o.g.userData.tick?.(clock);const s=o.s*(hot===o.id&&inside?1.07:1);o.g.scale.setScalar(o.g.scale.x+(s-o.g.scale.x)*(f||1))}
  rv.position.z=1.95+sin(clock*.7)*.22;rv.position.x=.35+sin(clock*.7)*.13;
  K.userData.tick(clock,mx,my);
  smoke.forEach((s,i)=>{const u=(clock*.28+i/5)%1;s.position.set(.1+sin(u*5+i)*.06*u,1.62+u*.75,.36);s.scale.setScalar(.06+u*.26);s.material.opacity=.3*sin(u*PI)});
  const m=clock%9;meteor.visible=m<.9;if(meteor.visible){const n=Math.floor(clock/9);meteor.position.set(-70+n*47%90+m*90,75-n*13%25-m*38,-190);meteor.rotation.z=-.4;meteor.material.opacity=sin(m/.9*PI)}
  view();if(mix>.4)place();R.render(S,C)}
let seen=true,prev=0,slow=0;const eye=new IntersectionObserver(e=>seen=e[0].isIntersecting);eye.observe(hero);
names();size();const fit=new ResizeObserver(size);fit.observe(hero);

// ---------- Turntable for thumbnails and project sheets ----------
let V=null,stage=null;
{const c=document.createElement("canvas"),r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});setup(r);
 const s=new T.Scene(),cam=new T.PerspectiveCamera(26,1.5,.1,50),spin=new T.Group();s.add(spin,new T.HemisphereLight("#c9eef0","#8a5a48",1.5));
 const k=new T.DirectionalLight("#ffe7cd",3);k.position.set(3,5,4);const b=new T.DirectionalLight("#7fe0ee",2);b.position.set(-4,2,-3);s.add(k,b);
 const tilt={board:.85,node:.22,scope:.3,plot:.28,motor:.42,rover:.5};
 const show=id=>{spin.clear();const g=M[id]();spin.add(g);g.userData.tick?.(1.2);const bb=new T.Box3().setFromObject(g),ce=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3());g.position.sub(ce);
  V.g=g;V.r=Math.hypot(sz.x,sz.y,sz.z)/2;V.a=-.5;V.id=id};
 const render=(w,h)=>{const t=Math.tan(cam.fov*PI/360),d=V.r*.84/t/min(1,w/h);cam.aspect=w/h;const e=tilt[V.id];cam.position.set(0,sin(e)*d,cos(e)*d);cam.lookAt(0,0,0);cam.updateProjectionMatrix();spin.rotation.y=V.a;r.render(s,cam)};
 V={r:1,a:0};r.setPixelRatio(1);r.setSize(720,480,false);
 const shoot=()=>{for(const p of PROJECTS){if(p.photo)continue;show(p.id);render(720,480);Site.thumbs[p.id]=c.toDataURL("image/png")}Site.list();r.setPixelRatio(min(devicePixelRatio,2))};
 (document.fonts?.ready||Promise.resolve()).then(()=>{if(!stage)shoot()});
 Site.onOpen=(id,el)=>{show(id);el.prepend(c);stage=el;V.hold=0;V.draw=()=>{const w=el.clientWidth,h=el.clientHeight;if(V.w!==w||V.h!==h){V.w=w;V.h=h;r.setSize(w,h,false)}render(w,h)};V.w=0;V.draw()};
 Site.onClose=()=>{stage=null;c.remove()};
 let d=null;c.addEventListener("pointerdown",e=>{d={x:e.clientX,a:V.a};c.setPointerCapture(e.pointerId)});c.addEventListener("pointermove",e=>{if(d&&stage){V.a=d.a+(e.clientX-d.x)*.01;V.hold=2;V.draw()}});for(const n of["pointerup","pointercancel"])c.addEventListener(n,()=>d=null)}

if(calm){draw(1);return}
requestAnimationFrame(function loop(now){requestAnimationFrame(loop);if(window.STOP)return;const dt=min(.05,(now-prev)/1000||0);prev=now;
  if(stage){V.hold=max(0,V.hold-dt);if(!V.hold)V.a+=dt*.35;V.t=(V.t||0)+dt;V.g.userData.tick?.(V.t);V.draw()}
  else if(seen){draw(dt);
    // Slow device: drop to a lower resolution once
    if(dt>=.04&&++slow===50&&R.getPixelRatio()>1){R.setPixelRatio(1);size()}}});
})();
