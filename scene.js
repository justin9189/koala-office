// The starry sky, the office on its asteroid, camera moves, hotspots, and the turntable in project sheets.
(()=>{
const hero=document.querySelector(".hero"),cv=document.getElementById("sky"),$=i=>document.getElementById(i);
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let R;try{if(!Models)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch{hero.classList.add("nogl");return}
const M=Models,{T,PI,mat,metal,glow,add,rbox,box,cyl,ball,wire,rnd}=M,{sin,cos,min,max,exp}=Math;
const setup=r=>{r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.setPixelRatio(min(devicePixelRatio,2))};
setup(R);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),C=new T.PerspectiveCamera(30,1,.1,600);

// ---------- Sky: true black, white stars ----------
const spot=(stops,n=128)=>{const c=document.createElement("canvas");c.width=c.height=n;const x=c.getContext("2d"),g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(([o,v])=>g.addColorStop(o,v));x.fillStyle=g;x.fillRect(0,0,n,n);return new T.CanvasTexture(c)};
const soft=spot([[0,"rgba(255,255,255,1)"],[.4,"rgba(255,255,255,.28)"],[1,"rgba(255,255,255,0)"]]);
R.setClearColor("#000000",1);S.environment=M.studio(R);
const starMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},px:{value:1},k:{value:1}},vertexColors:true,
 vertexShader:"attribute float s;varying vec3 c;uniform float t,px,k;void main(){float w=.78+.22*sin(t*(.4+fract(s*7.)*1.1)+s*90.);c=color*w*k;gl_PointSize=s*px*(.6+.4*k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
 fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(1.,0.,d)*.35+smoothstep(.5,0.,d)),1.);}"});
{const p=[],c=[],s=[],n=new T.Vector3(-.556,.836,.006).normalize(),v=new T.Vector3(),gauss=()=>(rnd()+rnd()+rnd()+rnd()-2)*.6;
 for(let i=0;i<13000;i++){const band=i>4000;v.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);if(v.length()>1||v.length()<.1){i--;continue}v.normalize();
  if(band)v.addScaledVector(n,-v.dot(n)).normalize().addScaledVector(n,gauss()*.3).normalize();
  v.multiplyScalar(260+rnd()*120);p.push(v.x,v.y,v.z);const big=rnd();s.push(band?1.3+rnd()*1.3:big>.985?7+rnd()*4:big>.88?3.6+rnd()*2:1.8+rnd()*1.6);
  const b=band?.22+rnd()*.5:.55+rnd()*.6,w=rnd();c.push(b,b*(w>.8?.93:.98),b*(w>.8?.84:1))}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.setAttribute("s",new T.Float32BufferAttribute(s,1));S.add(new T.Points(g,starMat))}
// Asteroid Psyche: cratered, half in shadow
const rocks=[];
{const g=new T.IcosahedronGeometry(1,56),p=g.attributes.position,v=new T.Vector3(),pits=[];
 while(pits.length<130){v.set(rnd()*2-1,rnd()*2-1,rnd()*2-1);if(v.length()<1&&v.length()>.1)pits.push([v.x/v.length(),v.y/v.length(),v.z/v.length(),pits.length<7?.3+rnd()*.2:.05+rnd()*rnd()*.2])}
 const hash=(a,b,c)=>{const n=sin(a*127.1+b*311.7+c*74.7)*43758.5453;return n-Math.floor(n)},ease=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t;
 const noise=(x,y,z)=>{const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=ease(x-a),w=ease(y-b),q=ease(z-c),e=k=>lerp(lerp(hash(a,b,k),hash(a+1,b,k),u),lerp(hash(a,b+1,k),hash(a+1,b+1,k),u),w);return lerp(e(c),e(c+1),q)-.5};
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const{x,y,z}=v;
  let r=1+.3*noise(x*1.6+9,y*1.6,z*1.6)+.1*noise(x*4,y*4+5,z*4)+.035*noise(x*10,y*10,z*10+3)+.014*noise(x*24,y*24,z*24);
  for(const[a,b,c,s]of pits){const d=Math.hypot(x-a,y-b,z-c)/s;if(d<1.4)r+=s*(d<1?-.2*(1-d*d)+.045*d*d:.045*(1.4-d)/.4)}
  p.setXYZ(i,x*r*1.14,y*r*.9,z*r)}
 // Shared corners need shared normals, so weld by position
 const key=new Map(),pos=[],idx=[];for(let i=0;i<p.count;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(n=>Math.round(n*2e4)).join();if(!key.has(k)){key.set(k,pos.length/3);pos.push(p.getX(i),p.getY(i),p.getZ(i))}idx.push(key.get(k))}
 const w=new T.BufferGeometry();w.setAttribute("position",new T.Float32BufferAttribute(pos,3));w.setIndex(idx);w.computeVertexNormals();
 const m=new T.ShaderMaterial({vertexShader:"varying vec3 n,q;void main(){n=normalize(mat3(modelMatrix)*normal);q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"varying vec3 n,q;float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.2,37.7)))*43758.5);}void main(){float l=max(dot(normalize(n),normalize(vec3(.82,.46,-.12))),0.);float a=.8+.12*sin(q.x*5.+q.y*7.)*sin(q.z*6.)+.08*h(q*90.);gl_FragColor=vec4(vec3(.50,.485,.46)*pow(l,1.15)*a*.8,1.);\n#include <colorspace_fragment>\n}"});
 for(const[x,y,z,s,a,b]of[[-77,3,-119,11,.4,.8],[-14,-3,-150,9,1.9,2.4]]){const o=new T.Mesh(w,m);o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.set(a,b,.3);S.add(o);rocks.push(o)}}
const meteor=new T.Mesh(new T.PlaneGeometry(22,.16),new T.MeshBasicMaterial({map:(()=>{const c=document.createElement("canvas");c.width=128;c.height=4;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,"#fff0");g.addColorStop(1,"#fff");x.fillStyle=g;x.fillRect(0,0,128,4);return new T.CanvasTexture(c)})(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}));meteor.visible=false;S.add(meteor);

// ---------- Light ----------
S.add(new T.HemisphereLight("#fff4e6","#1a1512",.28));
const W=new T.Group();S.add(W);
const lamp=(c,i,x,y,z,tx,ty,tz,a,shadow)=>{const l=new T.SpotLight(c,i,0,a,.9,2);l.position.set(x,y,z);l.target.position.set(tx,ty,tz);W.add(l,l.target);if(shadow){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.camera.near=2;l.shadow.camera.far=24;l.shadow.bias=-.0004;l.shadow.normalBias=.02;l.shadow.radius=5}};
lamp("#ffe3c2",400,4.2,8.4,7.2,0,.6,.2,.56,true);      // key, from the upper right
lamp("#ffd9b0",11,3.05,5.4,-.6,3.05,2.4,-2.9,.5);      // picture light
lamp("#ffd9b0",26,-3.05,5.6,-.8,-3.05,2.2,-2.9,.55);   // shelf light
const rim=new T.DirectionalLight("#cfdcff",.7);rim.position.set(-9,4,-7);S.add(rim);
const bulb=new T.PointLight("#ffbd85",5,5,2);bulb.position.set(-.86,2.3,.2);W.add(bulb);

// ---------- Materials ----------
const paint=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const grain=(x,w,h,l,n=70)=>{x.fillStyle=`hsl(${24+rnd()*5} ${27+rnd()*8}% ${l}%)`;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const y=rnd()*h,a=rnd()*h*.05,f=1+rnd()*2;x.strokeStyle=rnd()>.45?`rgba(18,8,3,${.08+rnd()*.24})`:`rgba(214,160,110,${.03+rnd()*.09})`;x.lineWidth=.6+rnd()*h/90;x.beginPath();for(let u=0;u<=1.01;u+=.05)x.lineTo(u*w,y+a*sin(u*f*PI+i));x.stroke()}};
const walnut=new T.MeshStandardMaterial({map:paint(1024,256,(x,w,h)=>grain(x,w,h,21,110)),roughness:.42});
const steel=mat("#141416",{metalness:.7,roughness:.38}),black=mat("#0d0d0e",{roughness:.32}),brass=mat("#a88a63",{metalness:.95,roughness:.28}),plaster=mat("#35332f",{roughness:.95});

// ---------- Room ----------
add(W,box(9.6,.2,6.9),black,0,-.24,0);
add(W,box(9.56,.022,6.86),glow("#ffd3a3",.9),0,-.28,0).castShadow=false;add(W,box(9.6,.06,6.9),black,0,-.35,0);
// Herringbone floor
{const t=paint(2048,1450,(x,w,h)=>{x.fillStyle="#120c08";x.fillRect(0,0,w,h);x.translate(w/2,h/2);x.rotate(PI/4);const b=44,L=5,q=(X,Y,v)=>{x.save();x.translate(X*b,Y*b);if(v){x.translate(b,0);x.rotate(PI/2)}x.beginPath();x.rect(1,1,L*b-2,b-2);x.clip();grain(x,L*b,b,14+rnd()*7,9);x.restore()};
  for(let n=-34;n<34;n++)for(let m=-5;m<5;m++){q(n+2*L*m,n,0);q(n+L+2*L*m,n-L+1,1)}});
 const e=black;add(W,box(9.5,.04,6.8),[e,e,new T.MeshStandardMaterial({map:t,roughness:.36}),e,e,e],0,-.04,0).castShadow=false}
// Wall with a moon gate, lit from behind
{const s=new T.Shape();s.moveTo(-4.75,0);s.lineTo(4.75,0);s.lineTo(4.75,4.6);s.lineTo(-4.75,4.6);s.lineTo(-4.75,0);const h=new T.Path();h.absarc(0,2.7,1.5,0,2*PI,true);s.holes.push(h);
 add(W,new T.ExtrudeGeometry(s,{depth:.24,bevelEnabled:false,curveSegments:72}),plaster,0,0,-3.2);
 add(W,new T.CylinderGeometry(1.5,1.5,.27,96,1,true),mat("#a88a63",{metalness:.95,roughness:.28,side:2}),0,2.7,-3.08,PI/2);
 add(W,new T.TorusGeometry(1.545,.014,8,120),glow("#ffd9ab",1.7),0,2.7,-2.945).castShadow=false;
 const g=new T.Mesh(new T.PlaneGeometry(3.78,3.78),new T.MeshBasicMaterial({map:spot([[0,"rgba(255,205,150,0)"],[.808,"rgba(255,205,150,0)"],[.818,"rgba(255,205,150,.36)"],[.89,"rgba(255,195,135,.13)"],[1,"rgba(255,190,130,0)"]],512),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));g.position.set(0,2.7,-2.95);W.add(g);
 add(W,box(9.5,.09,.03),steel,0,.0,-2.94)}
// Walnut slats behind floating shelves
{const o=new T.InstancedMesh(box(.062,4.5,.07),walnut,29),k=new T.Matrix4();for(let i=0;i<29;i++)o.setMatrixAt(i,k.makeTranslation(-4.68+i*.1,.05,-2.92));o.castShadow=o.receiveShadow=true;W.add(o);add(W,box(2.95,4.5,.02),black,-3.27,.05,-2.965)}
for(const y of[2.2,3.2]){add(W,box(2.3,.05,.46),walnut,-3.2,y,-2.65);add(W,box(2.3,.012,.02),brass,-3.2,y-.012,-2.42)}
[["#d8d2c5",.12,.5],["#2a2a2c",.1,.46],["#7b6a55",.14,.52],["#17181a",.09,.48],["#bdb5a5",.08,.44],["#4a4640",.13,.5]].reduce((x,[c,w,h])=>(add(W,box(w-.012,h,.32),mat(c,{roughness:.85}),x+w/2,3.25,-2.65),x+w),-4.2);
{const k=M.koala();k.position.set(-2.72,3.25,-2.62);k.rotation.y=.18;k.scale.setScalar(.6);W.add(k)}
for(let i=0;i<4;i++){const x=-3.98+i*.5;add(W,box(.44,.3,.36),mat("#1c1c1e",{roughness:.6}),x,2.25,-2.64);add(W,box(.17,.07,.006),mat("#d8d2c5"),x,2.38,-2.458)}
// Framed schematic
{const t=paint(1000,1240,(x,w,h)=>{x.fillStyle="#ddd7ca";x.fillRect(0,0,w,h);x.translate(150,190);x.strokeStyle="#1b1a18";x.lineWidth=5;x.lineJoin="round";const P=a=>{x.beginPath();a.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()},gnd=(a,b)=>{P([[a,b],[a,b+30]]);[30,19,8].forEach((r,i)=>P([[a-r,b+30+i*10],[a+r,b+30+i*10]]))},res=(a,b)=>P([[a,b],...[1,2,3,4,5,6].map(i=>[a+i*15,b+(i%2?-14:14)]),[a+105,b]]),cap=(a,b)=>{P([[a,b],[a,b+40]]);P([[a-24,b+40],[a+24,b+40]]);P([[a-24,b+54],[a+24,b+54]]);P([[a,b+54],[a,b+90]]);gnd(a,b+90)};
  x.strokeRect(230,250,240,340);for(let i=0;i<6;i++){P([[190,290+i*52],[230,290+i*52]]);P([[470,290+i*52],[510,290+i*52]])}
  P([[0,60],[60,60]]);res(60,60);P([[165,60],[350,60],[350,250]]);cap(240,60);P([[350,60],[700,60]]);P([[510,290],[560,290]]);res(560,290);P([[665,290],[700,290],[700,60]]);P([[510,394],[620,394],[620,430]]);cap(620,430);
  P([[190,342],[80,342],[80,420]]);cap(80,420);P([[190,498],[150,498],[150,700],[330,700]]);P([[330,650],[330,750],[420,700],[330,650]]);P([[420,650],[420,750]]);P([[420,700],[560,700]]);gnd(560,700);P([[370,640],[395,610]]);P([[400,650],[425,620]]);P([[350,590],[350,620]]);
  x.fillStyle="#1b1a18";for(const[a,b]of[[240,60],[350,60],[620,394]]){x.beginPath();x.arc(a,b,7,0,7);x.fill()}});
 add(W,box(1.72,2.12,.07),steel,3.15,1.65,-2.96);add(W,new T.PlaneGeometry(1.6,2),new T.MeshStandardMaterial({map:t,roughness:.9}),3.15,2.71,-2.88).castShadow=false}
// Rug
add(W,box(4.6,.02,2.5),mat("#1d1c1b",{roughness:1}),.2,0,1.75).castShadow=false;
// Desk: walnut slab on a blackened steel frame
add(W,box(5.1,.09,1.75),walnut,0,1.27,.05);
for(const x of[-2.3,2.3]){for(const z of[-.7,.8])add(W,box(.06,1.27,.06),steel,x,0,z);add(W,box(.06,.05,1.5),steel,x,0,.05);add(W,box(.06,.05,1.5),steel,x,1.22,.05)}add(W,box(4.6,.05,.05),steel,0,1.2,-.7);
// Lounge chair
{const g=new T.Group(),hide=mat("#171718",{roughness:.4});g.position.set(.05,0,-1.15);g.rotation.y=-.32;W.add(g);
 add(g,rbox(1,.16,.9,.16,.06),hide,0,.72,.1);const b=add(g,rbox(1,.15,1.35,.2,.06),hide,0,.88,-.34,PI/2-.16);b.position.y=1.5;for(let i=0;i<4;i++)add(g,box(.94,.012,.012),black,0,1.12+i*.25,-.17-i*.04);
 for(const s of[-1,1]){add(g,box(.05,.035,.62),brass,s*.56,1.12,.1);add(g,box(.04,.36,.04),brass,s*.56,.78,.3)}
 add(g,cyl(.045,.5),brass,0,.24,.05);for(let i=0;i<5;i++){const a=i/5*2*PI;add(g,box(.06,.05,.55),brass,sin(a)*.27,.12,.05+cos(a)*.27,0,a)}}
// Plant in a stoneware pot
{const g=new T.Group();g.position.set(4.1,0,-2.05);W.add(g);add(g,cyl(.24,.6,.33),mat("#1a1a1b",{roughness:.5}));add(g,cyl(.3,.02),mat("#15100c"),0,.58,0);
 [[.05,2.1,0],[-.2,1.8,.12],[.22,1.65,.15],[-.05,1.45,-.15],[.12,1.95,-.1]].forEach(([x,y,z],b)=>{wire(g,[[0,.55,0],[x*.3,y*.6,z*.3],[x*1.6,y,z*1.6]],"#3d3128",.013);
  for(let i=2;i<12;i++){const u=i/11,s=i%2?1:-1,l=add(g,ball(.1,12),mat(b%2?"#4b5a4c":"#5d6b5a",{roughness:.6}),x*1.6*u*u+s*.09,.55+(y-.55)*u,z*1.6*u*u+cos(i*2+b)*.08,cos(i)*.5,i,s*.7);l.scale.set(1,.1,.6)}})}
// Desk lamp, cup, notebook, iron
{const g=new T.Group();g.position.set(-.86,1.36,-.5);W.add(g);add(g,cyl(.15,.025),steel);add(g,cyl(.012,1.12),brass,0,.02,0);add(g,box(.018,.018,.72),brass,0,1.12,.3);add(g,box(.09,.035,.46),steel,0,1.09,.5);add(g,box(.06,.008,.42),glow("#ffe0b8",3),0,1.083,.5).castShadow=false}
add(W,cyl(.085,.17,.09),mat("#0f0f10",{roughness:.25}),.68,1.36,.62);add(W,cyl(.078,.005),mat("#1c0f08",{roughness:.15}),.68,1.527,.62);
add(W,box(1.55,.012,.95),mat("#222224",{roughness:.9}),-.02,1.36,.42).castShadow=false;
add(W,box(.42,.03,.58),mat("#d8d2c5"),-2.2,1.36,.5,0,.2);add(W,cyl(.012,.44,.012,10),brass,-2.18,1.405,.72,PI/2,0,.5);
// Credenza and plinths
add(W,box(1.9,.06,1.05),steel,-3.6,.06,.62);add(W,box(1.9,.84,1.05),walnut,-3.6,.13,.62);for(let i=0;i<31;i++)add(W,box(.03,.76,.03),walnut,-4.47+i*.058,.17,1.15).castShadow=false;
add(W,box(1.5,.24,1.35),black,.2,.02,2.05);add(W,box(1.05,.3,1),black,3.75,.02,1);

// ---------- Interactive objects ----------
const things=[];
const put=(id,build,x,y,z,ry,s,lift)=>{const g=build();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);g.userData.id=id;if(id==="b2b")g.rotation.x=.5;W.add(g);things.push({id,g,s,at:new T.Vector3(x,y+lift,z)});return g};
put("data",M.data,-1.72,1.36,-.12,.3,.92,1.12);put("india",M.india,1.7,1.36,-.12,-.28,.95,1.5);
add(W,box(.5,.16,.08),steel,-.02,1.37,.3);put("b2b",M.b2b,-.02,1.51,.46,0,.78,-.38);
put("pin",M.pin,-3.6,.99,.62,.55,.9,1.4);put("media",M.media,3.75,.32,1,-.42,1.05,2);put("robot",M.robot,.2,.26,2.05,.45,.95,.5);
const halo=(x,y,z,c,s,o)=>{const h=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));h.position.set(x,y,z);h.scale.setScalar(s);W.add(h)};
halo(-.86,2.42,.12,"#ffc48e",1.1,.22);

// ---------- Camera ----------
let shift=0,shiftAt=-9,inside=0,mix=0,yaw=0,yawTo=0,mx=0,my=0,wd=1,hg=1,zoom=calm?1:0;
const tgt=new T.Vector3(),dir=new T.Vector3(),A={t:new T.Vector3(0,1.75,0),d:new T.Vector3(.52,.24,1).normalize(),w:8,h:4.6},B={t:new T.Vector3(0,1.75,0),d:new T.Vector3(.06,.2,1).normalize(),w:5,h:2.75};
function view(){
  const e=mix*mix*(3-2*mix),a=wd/hg,k=Math.tan(C.fov*PI/360),narrow=wd<=640,mid=wd<1000;
  const need=(p,ow,oh)=>max(p.h*oh/k,p.w*ow/(k*a));
  const dA=narrow?need(A,.82,1):need(A,mid?1.45:1.5,1),dB=narrow?need(B,.8,1):need(B,1,1);
  const z=1-Math.pow(1-zoom,3),d=(dA+(dB-dA)*e)*(1+(1-z)*1.6);
  tgt.lerpVectors(A.t,B.t,e);dir.lerpVectors(A.d,B.d,e).normalize();
  const y=yaw+mx*.07*(1-e*.4)+(1-e)*sin(clock*.12)*.07+shift*.16;dir.applyAxisAngle(up,y);
  C.position.copy(tgt).addScaledVector(dir,d);C.position.y+=my*-.35;C.lookAt(tgt);
  const ox=narrow?0:-(mid?.2:.2)*wd*(1-e),oy=narrow?-(.25*(1-e))*hg:(e*.03)*hg;
  C.setViewOffset(wd,hg,ox,oy,wd,hg);C.updateMatrixWorld()}
const up=new T.Vector3(0,1,0);let clock=0;
function size(){const r=hero.getBoundingClientRect();wd=max(1,r.width);hg=max(1,r.height);R.setSize(wd,hg,false);C.aspect=wd/hg;rocks[0].visible=wd>640;starMat.uniforms.px.value=R.getPixelRatio()*min(1.15,.75+hg/2200);if(calm)draw(0)}

// ---------- Labels ----------
const labels=$("labels"),dock=$("dock"),q=new T.Vector3();
function names(){const h=PROJECTS.map(p=>`<button type="button" data-id="${p.id}"><span>${p[Site.lang].short}</span></button>`).join("");labels.innerHTML=h;dock.innerHTML=h;for(const o of things)o.el=labels.querySelector(`[data-id=${o.id}]`);if(calm)draw(0);else if(mix>.4)place()}
hero.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)location.hash="p-"+b.dataset.id});
Site.onLang=names;Site.onShift=()=>{shiftAt=clock};
function place(){for(const o of things){q.copy(o.at);if(wd<=640&&o.id!=='b2b')q.y-=o.id==='media'?.7:.5;q.project(C);const w=o.el.offsetWidth/2,x=min(wd-w-6,max(w+6,(q.x*.5+.5)*wd)),y=(-q.y*.5+.5)*hg;o.el.style.transform=`translate(${x-w}px,${y-44}px)`}}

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
  clock+=dt;const f=1-exp(-dt*5),su=(clock-shiftAt)/1.5;shift=su<1?sin(su*PI)**2:0;starMat.uniforms.k.value=1+shift*1.6;
  mix+=Math.sign(inside-mix)*min(Math.abs(inside-mix),dt/2.8);zoom=min(1,zoom+dt/2.6);yaw+=(yawTo-yaw)*f;
  W.position.y=sin(clock*.5)*.035*(1-mix);starMat.uniforms.t.value=clock;
  for(const o of things){o.g.userData.tick?.(clock);}
  const m=clock%17;meteor.visible=m<.9;if(meteor.visible){const n=Math.floor(clock/17);meteor.position.set(-70+n*47%90+m*90,75-n*13%25-m*38,-190);meteor.rotation.z=-.4;meteor.material.opacity=sin(m/.9*PI)}
  view();if(mix>.4)place();R.render(S,C)}
let seen=true,prev=0,slow=0;const eye=new IntersectionObserver(e=>seen=e[0].isIntersecting);eye.observe(hero);
names();size();const fit=new ResizeObserver(size);fit.observe(hero);

// ---------- Turntable for thumbnails and project sheets ----------
let V=null,stage=null;
{const c=document.createElement("canvas"),r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});setup(r);
 const s=new T.Scene();s.environment=M.studio(r);const cam=new T.PerspectiveCamera(26,1.5,.1,50),spin=new T.Group();s.add(spin,new T.HemisphereLight("#ffffff","#3a3632",.5));
 const k=new T.DirectionalLight("#fff0dd",2.6);k.position.set(3,5,4);const b=new T.DirectionalLight("#dfe8ff",1.6);b.position.set(-4,2,-3);s.add(k,b);
 const tilt={b2b:.85,media:.12,data:.3,india:.28,pin:.25,robot:.55};
 const show=id=>{spin.clear();const g=M[id]();spin.add(g);g.userData.tick?.(1.2);const bb=new T.Box3().setFromObject(g),ce=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3());g.position.sub(ce);
  V.g=g;V.r=Math.hypot(sz.x,sz.y,sz.z)/2;V.a=-.5;V.id=id};
 const render=(w,h)=>{const t=Math.tan(cam.fov*PI/360),d=V.r*.84/t/min(1,w/h);cam.aspect=w/h;const e=tilt[V.id];cam.position.set(0,sin(e)*d,cos(e)*d);cam.lookAt(0,0,0);cam.updateProjectionMatrix();spin.rotation.y=V.a;r.render(s,cam)};
 V={r:1,a:0};r.setPixelRatio(1);r.setSize(720,480,false);
 const shoot=()=>{for(const p of PROJECTS){show(p.id);render(720,480);Site.thumbs[p.id]=c.toDataURL("image/png")}Site.list();r.setPixelRatio(min(devicePixelRatio,2))};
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
