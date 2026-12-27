// 3D models, built from simple shapes. Each builder returns a THREE.Group whose base sits at y=0.
// Models that move carry userData.tick(t).
const Models=window.THREE?(()=>{
const T=THREE,{PI,sin,cos}=Math,mats={};
const mat=(c,o={})=>mats[c+JSON.stringify(o)]??=new T.MeshStandardMaterial({color:c,roughness:.75,...o});
const metal=c=>mat(c,{metalness:.75,roughness:.35}),glow=(c,i=2)=>mat(c,{emissive:c,emissiveIntensity:i});
function add(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o}
// Box with rounded vertical edges and a small bevel, centred on x/z, base at y=0.
function rbox(w,h,d,r=.06,b=.02){
  const x=w/2-b,y=d/2-b,s=new T.Shape();r=Math.min(r,x,y);
  s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);
  const g=new T.ExtrudeGeometry(s,{depth:h-2*b,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:5});
  g.translate(0,0,b);g.rotateX(-PI/2);return g}
const box=(w,h,d)=>new T.BoxGeometry(w,h,d).translate(0,h/2,0);
const cyl=(r,h,r2=r,n=28)=>new T.CylinderGeometry(r2,r,h,n).translate(0,h/2,0);
const ball=(r,n=28)=>new T.SphereGeometry(r,n,Math.ceil(n*.7));
function wire(g,pts,c,r=.012){return add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),24,r,6),mat(c))}
function many(g,geo,m,list){const o=new T.InstancedMesh(geo,m,list.length),k=new T.Matrix4();list.forEach((p,i)=>o.setMatrixAt(i,k.makeTranslation(...p)));o.castShadow=true;g.add(o);return o}
function screen(w,h,draw){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");draw(x,w,h,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  return{map:t,mat:new T.MeshBasicMaterial({map:t,toneMapped:false}),paint(s){draw(x,w,h,s);t.needsUpdate=true}}}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

function pcbTexture(w,h,hue="#0c0d0e"){
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");
  x.fillStyle=hue;x.fillRect(0,0,w,h);x.lineWidth=w/260;x.strokeStyle="#7d6638";x.lineJoin="round";
  const cx=w/2,cy=h/2;
  for(let s=0;s<4;s++)for(let i=-8;i<=8;i++){const o=i*w/90,f=i*w/19;x.beginPath();
    if(s%2){const d=s===1?1:-1;x.moveTo(cx+o,cy+d*h*.13);x.lineTo(cx+o,cy+d*h*.2);x.lineTo(cx+f*.8,cy+d*(h*.2+Math.abs(f*.8-o)*.55));x.lineTo(cx+f*.8,cy+d*h*.44)}
    else{const d=s?1:-1;x.moveTo(cx+d*w*.09,cy+o);x.lineTo(cx+d*w*.16,cy+o);x.lineTo(cx+d*(w*.16+Math.abs(f*.42-o)),cy+f*.42);x.lineTo(cx+d*w*.44,cy+f*.42)}
    x.stroke()}
  x.fillStyle="#d9b365";for(let i=0;i<60;i++){x.beginPath();x.arc(rnd()*w,h*.12+rnd()*h*.76,w/210,0,7);x.fill()}
  for(const[a,b]of[[.04,.07],[.96,.07],[.04,.93],[.96,.93]]){x.beginPath();x.arc(a*w,b*h,w/48,0,7);x.fill()}
  x.strokeStyle=x.fillStyle="#e9f1e6";x.lineWidth=w/300;x.strokeRect(w*.38,h*.33,w*.24,h*.34);
  x.font=`600 ${w/26}px "Chakra Petch",sans-serif`;x.fillText("mmWave",w*.68,h*.82);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

function board(){
  const g=new T.Group(),top=new T.MeshStandardMaterial({map:pcbTexture(1024,680),roughness:.38}),side=mat("#17160f");
  const b=add(g,box(1.5,.05,1),[side,side,top,side,side,side],0,.06,0);b.position.y=.06;
  for(const x of[-.69,.69])for(const z of[-.43,.43])add(g,cyl(.03,.07,.03,10),metal("#cfd6d6"),x,0,z);
  add(g,rbox(.27,.05,.27,.015,.006),mat("#15191c",{roughness:.5}),0,.11,0);add(g,cyl(.014,.004,.014,12),mat("#59646a"),-.09,.16,-.09);
  const pins=[];for(let i=-5;i<=5;i++)for(const s of[-1,1])pins.push([i*.022,.112,s*.15],[s*.15,.112,i*.022]);many(g,box(.012,.018,.03),metal("#dfe5e4"),pins);
  for(const s of[-1,1]){add(g,box(1.06,.09,.07),mat("#14181b"),0,.11,s*.42);const p=[];for(let i=0;i<20;i++)p.push([-.5+i*.0526,.2,s*.42]);many(g,box(.016,.12,.016),metal("#e8bd5c"),p)}
  add(g,rbox(.2,.09,.27,.03,.012),metal("#c8d0d2"),-.69,.11,0);
  add(g,rbox(.17,.07,.07,.03,.012),metal("#d5dcdd"),.33,.11,.14);
  for(const[x,z]of[[-.43,-.17],[-.43,.19]]){add(g,cyl(.055,.15),metal("#b9c4c8"),x,.11,z);add(g,cyl(.056,.02),mat("#141517"),x,.125,z)}
  add(g,box(.12,.06,.16),mat("#1b2023"),-.26,.11,.0);
  for(const x of[.42,.58]){add(g,box(.1,.05,.1),metal("#c5cccd"),x,.11,-.18);add(g,cyl(.03,.03),mat("#e2ded5"),x,.16,-.18)}
  const cap=[],res=[];for(let i=0;i<16;i++){const a=i/16*2*PI;(i%2?cap:res).push([.26*cos(a)*1.05,.11,.25*sin(a)])}
  many(g,box(.045,.025,.025),mat("#c9a878"),cap);many(g,box(.045,.018,.025),mat("#22282b"),res);
  const l1=add(g,box(.045,.03,.03),glow("#ffd9a8",2.4).clone(),.5,.11,.05),l2=add(g,box(.045,.03,.03),glow("#dfe9ff",1.6),.6,.11,.05);
  g.userData.tick=t=>{l1.material.emissiveIntensity=1.2+1.2*sin(t*2)};return g}

const traces=(x,w,h,t)=>{
  x.fillStyle="#050606";x.fillRect(0,0,w,h);x.strokeStyle="#24282a";x.lineWidth=1.5;x.beginPath();
  for(let i=1;i<10;i++){x.moveTo(i*w/10,0);x.lineTo(i*w/10,h)}for(let i=1;i<8;i++){x.moveTo(0,i*h/8);x.lineTo(w,i*h/8)}x.stroke();
  x.lineJoin="round";x.lineWidth=3.5;x.strokeStyle="#d9f3e6";x.shadowColor="#9fe0c4";x.shadowBlur=14;x.beginPath();
  for(let i=0;i<=w;i+=3){const p=i/w*4*PI;x.lineTo(i,h*.38-h*.2*sin(p+t*.9)*(1+.18*sin(p*3+t)))}x.stroke();
  x.strokeStyle=x.shadowColor="#d6a57c";x.beginPath();for(let i=0;i<=w;i+=3)x.lineTo(i,h*.78+h*.07*(sin(i/w*8*PI+t*.9)>0?-1:1));x.stroke();x.shadowBlur=0};

function scope(){
  const g=new T.Group();
  for(const x of[-.5,.5])add(g,box(.12,.05,.5),metal("#6f7072"),x,0,0);
  add(g,rbox(1.4,.86,.56,.06,.035),mat("#232427",{metalness:.55,roughness:.42}),0,.05,0);
  add(g,box(1.3,.76,.02),mat("#141517",{roughness:.6}),0,.1,.275);
  add(g,box(.86,.64,.02),mat("#060607",{roughness:.25}),-.18,.16,.285);
  const s=screen(512,376,traces);add(g,new T.PlaneGeometry(.78,.56),s.mat,-.18,.48,.297);
  const knobs=[];[[.38,.7,.052],[.55,.7,.052],[.38,.52,.036],[.55,.52,.036]].forEach(([x,y,r],i)=>{const k=add(g,cyl(r,.05,r*.85),metal(i?"#8d8d8c":"#dcd9d2"),x,y,.28,PI/2);add(k,box(.008,.006,r),mat("#0c0c0d"),0,.05,-r*.4);knobs.push(k)});
  for(let i=0;i<3;i++)add(g,box(.06,.03,.03),mat(i?"#5a5b5d":"#d6a57c"),.36+i*.1,.38,.285);
  for(const x of[.38,.55])add(g,cyl(.035,.07,.035),metal("#c9d1d2"),x,.23,.28,PI/2);
  const h=add(g,new T.TorusGeometry(.34,.025,10,24,PI),metal("#6f7072"),0,.9,0);h.scale.y=.42;
  wire(g,[[.38,.23,.35],[.38,.2,.5],[.5,.03,.62],[.8,.02,.6],[1,.02,.75]],"#20292d",.014);
  add(g,cyl(.022,.22,.01,12),mat("#2b2c2e"),1,.03,.75,PI/2,0,-.7);
  let last=-1;g.userData.tick=t=>{if(t-last>.06||t<last){s.paint(t);last=t}knobs[0].rotation.y=sin(t*.4)};return g}

const plotter=(x,w,h,t)=>{
  x.fillStyle="#0b0c0d";x.fillRect(0,0,w,h);x.fillStyle="#121315";x.fillRect(0,0,w*.36,h);
  const code=[[0,.6,1],[1,.75,0],[1,.5,2],[2,.6,0],[2,.45,1],[1,.66,0],[0,0,0],[0,.5,1],[1,.7,0],[1,.35,2],[2,.62,0],[3,.4,0],[2,.5,2],[1,.3,0]],col=["#6d6f71","#d6a57c","#a9aba9"],step=h/16;
  code.forEach(([a,l,c],i)=>{x.fillStyle=col[c];x.fillRect(w*.03+a*w*.03,step*(i+1.3),l*w*.2,step*.2)});
  [["#f1ede4",.24,.09,3],["#d6a57c",.52,.07,5],["#7f8486",.8,.035,9]].forEach(([c,y,a,f])=>{x.strokeStyle="#292b2d";x.lineWidth=1.5;x.beginPath();x.moveTo(w*.4,h*(y+.12));x.lineTo(w*.96,h*(y+.12));x.stroke();
    x.strokeStyle=c;x.lineWidth=3;x.lineJoin="round";x.beginPath();for(let i=0;i<=1;i+=.01)x.lineTo(w*(.4+.56*i),h*(y-a*(sin((i+t*.07)*f*4)*.7+sin((i+t*.07)*f*11)*.3)));x.stroke()})};
function plot(){
  const g=new T.Group(),dark=mat("#1b1c1e",{metalness:.6,roughness:.4});
  add(g,rbox(.7,.04,.36,.1,.012),dark,0,0,-.1);add(g,box(.1,.42,.05),dark,0,.02,-.16);
  add(g,box(1.72,1.02,.06),dark,0,.32,-.1);
  const s=screen(860,500,plotter);add(g,new T.PlaneGeometry(1.64,.94),s.mat,0,.83,-.069).castShadow=false;
  add(g,rbox(1.0,.045,.34,.04,.012),mat("#1f2022",{metalness:.5,roughness:.45}),-.08,0,.42);
  const k=[],hot=[];for(let r=0;r<4;r++)for(let c=0;c<12;c++)((r===0&&c===0)||(r===3&&c===11)?hot:k).push([-.08-.435+c*.079,.045,.3+r*.076]);
  many(g,box(.062,.022,.058),mat("#3a3b3e"),k);many(g,box(.062,.022,.058),mat("#c9c5bb"),hot);
  const m=add(g,ball(.09,18),mat("#2a2b2d",{roughness:.4}),.6,.01,.43);m.scale.set(.75,.55,1.1);
  let last=-1;g.userData.tick=t=>{if(t-last>.07||t<last){s.paint(t);last=t}};return g}

// Film projector
function pin(){
  const g=new T.Group(),b=mat("#1f2022",{metalness:.6,roughness:.4}),al=mat("#b9b7b2",{metalness:.85,roughness:.3}),br=mat("#a88a63",{metalness:.95,roughness:.28});
  add(g,rbox(1.05,.08,.55,.06,.02),b,0,0,0);add(g,rbox(.62,.62,.34,.05,.02),b,-.08,.08,0);add(g,box(.5,.012,.345),br,-.08,.6,0);
  for(let i=0;i<6;i++)add(g,box(.3,.014,.01),mat("#0a0a0b"),-.14,.2+i*.035,.172);
  add(g,cyl(.05,.03),al,.13,.5,.17,PI/2);add(g,cyl(.035,.03),br,.13,.36,.17,PI/2);
  add(g,cyl(.13,.16),al,.22,.42,0,0,0,-PI/2);add(g,cyl(.1,.2),b,.36,.42,0,0,0,-PI/2);add(g,cyl(.115,.03),br,.55,.42,0,0,0,-PI/2);add(g,cyl(.085,.004),glow("#ffe2b8",1.5),.581,.42,0,0,0,-PI/2);
  add(g,box(.06,.36,.06),b,-.3,.66,-.06,0,0,.35);add(g,box(.06,.3,.06),b,.12,.66,-.06,0,0,-.35);
  const reel=(x,y,r)=>{const o=new T.Group();o.position.set(x,y,.03);o.rotation.x=PI/2;g.add(o);
    for(const z of[-.05,.05]){add(o,new T.TorusGeometry(r,.016,10,56),al,0,z,0,PI/2);for(let i=0;i<5;i++){const a=i/5*2*PI;add(o,box(.05,.012,r),al,sin(a)*r/2,z-.006,cos(a)*r/2,0,a)}add(o,cyl(.06,.02),br,0,z-.01,0)}
    add(o,cyl(r*.72,.08),mat("#120d0a",{roughness:.25}),0,-.04,0);return o};
  const a=reel(-.42,1.2,.32),c=reel(.27,1.12,.26);wire(g,[[-.2,1.02,.03],[-.1,.85,.1],[.05,.75,.12],[.13,.55,.2]],"#120d0a",.008);wire(g,[[.13,.36,.2],[.3,.7,.12],[.44,.98,.03]],"#120d0a",.008);
  g.userData.tick=t=>{a.rotation.set(PI/2,0,0);a.rotateY(t*.5);c.rotation.set(PI/2,0,0);c.rotateY(t*.62)};return g}

// Camera on a tripod
function media(){
  const g=new T.Group(),b=mat("#17181a",{roughness:.55}),al=mat("#c4c1ba",{metalness:.85,roughness:.3}),br=mat("#a88a63",{metalness:.95,roughness:.28});
  for(let i=0;i<3;i++){const a=i/3*2*PI+PI/6,p=new T.Vector3(sin(a)*.42,0,cos(a)*.42),q=new T.Vector3(sin(a)*.05,1.12,cos(a)*.05),d=q.clone().sub(p),m=p.clone().add(q).multiplyScalar(.5);
    const l=add(g,new T.CylinderGeometry(.026,.018,d.length(),14),mat("#4a3122",{roughness:.4}),m.x,m.y,m.z);l.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());add(g,ball(.028,12),br,p.x,.02,p.z)}
  add(g,cyl(.08,.08),br,0,1.08,0);add(g,cyl(.035,.12),al,0,1.14,0);add(g,box(.2,.025,.16),al,0,1.25,0);
  add(g,rbox(.72,.4,.25,.09,.02),b,0,1.275,0);add(g,rbox(.725,.09,.255,.09,.015),al,0,1.61,0);add(g,rbox(.725,.04,.255,.09,.015),al,0,1.27,0);
  add(g,rbox(.24,.1,.2,.03,.02),al,0,1.69,0);add(g,box(.13,.055,.01),mat("#050506",{roughness:.1}),0,1.715,.1);
  add(g,cyl(.055,.045),al,.24,1.7,0);add(g,cyl(.022,.03),br,.24,1.745,0);add(g,cyl(.045,.04),b,-.25,1.7,0);
  add(g,cyl(.17,.06),al,0,1.46,.12,PI/2);add(g,cyl(.155,.1),b,0,1.46,.17,PI/2);add(g,cyl(.165,.05),mat("#0e0e0f",{metalness:.5,roughness:.3}),0,1.46,.26,PI/2);add(g,new T.TorusGeometry(.13,.008,8,40),br,0,1.46,.312);
  const l=add(g,ball(.125,32),mat("#0a0f1c",{metalness:.9,roughness:.06}),0,1.46,.27);l.scale.z=.38;return g}

// Robot vacuum
function robot(){
  const g=new T.Group(),b=mat("#1b1c1e",{metalness:.45,roughness:.32}),al=mat("#c4c1ba",{metalness:.85,roughness:.3}),br=mat("#a88a63",{metalness:.95,roughness:.28});
  add(g,cyl(.6,.17,.6,72),b,0,.06,0);add(g,new T.CylinderGeometry(.575,.6,.03,72),b,0,.245,0);add(g,new T.TorusGeometry(.592,.009,8,90),br,0,.225,0,PI/2);
  add(g,new T.CylinderGeometry(.622,.622,.11,48,1,true,-1.1,2.2),mat("#0f1011",{side:2,roughness:.4}),0,.14,0);
  add(g,cyl(.17,.09,.165,48),mat("#101112",{metalness:.4,roughness:.3}),0,.26,-.12);const t=add(g,cyl(.13,.02,.13,40),al,0,.35,-.12);add(t,box(.02,.006,.1),b,0,.02,.06);
  add(g,cyl(.05,.012),al,0,.258,.28);add(g,cyl(.02,.014),glow("#ffdcae",1.6),0,.26,.28);for(const s of[-1,1]){add(g,cyl(.028,.012),al,s*.14,.258,.25);add(g,box(.05,.14,.17),mat("#0a0a0b"),s*.4,0,0)}
  add(g,box(.5,.004,.01),mat("#08080a"),0,.26,.42);
  const br2=new T.Group();br2.position.set(.42,.03,.42);g.add(br2);for(let i=0;i<3;i++)add(br2,box(.02,.008,.24).translate(0,0,.12),al,0,0,0,0,i*2*PI/3);
  g.userData.tick=x=>{t.rotation.y=x*1.6;br2.rotation.y=x*2};return g}

// A small cast koala head: the one place the office's name shows up in the room.
function koala(){
  const g=new T.Group(),m=mat("#8a6a4c",{metalness:.92,roughness:.3}),h=new T.Group();h.position.y=.62;g.add(h);
  add(h,ball(.5,48),m).scale.set(1.06,.96,.9);
  for(const s of[-1,1]){add(h,ball(.31,40),m,s*.56,.3,-.05).scale.set(1,1,.5);add(h,ball(.2,32),mat("#5d4632",{metalness:.92,roughness:.42}),s*.57,.28,.1).scale.set(1,1,.35);add(h,ball(.042,18),mat("#15110d",{metalness:.6,roughness:.2}),s*.23,.09,.41)}
  add(h,ball(.13,32),mat("#15110d",{metalness:.6,roughness:.2}),0,-.05,.45).scale.set(.9,1.4,.65);
  add(g,cyl(.2,.2,.3),m,0,.04,-.02);add(g,box(.62,.06,.5),mat("#0f0f10",{roughness:.25}));return g}

// Soft studio panels, so metal and lacquer have something to reflect.
function studio(r){
  const s=new T.Scene(),wall=new T.Mesh(new T.BoxGeometry(20,12,20),new T.MeshBasicMaterial({color:"#0b0b0c",side:1}));s.add(wall);
  for(const[w,h,x,y,z,k]of[[7,3,-6,4,6,7],[3,7,9,1,2,5],[10,1,0,5.5,-4,9],[2,6,-9,0,-3,2.5]]){const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color("#fff3e4").multiplyScalar(k),side:2}));p.position.set(x,y,z);p.lookAt(0,0,0);s.add(p)}
  const g=new T.PMREMGenerator(r),t=g.fromScene(s,.03).texture;g.dispose();return t}

return{T,PI,mat,metal,glow,add,rbox,box,cyl,ball,wire,many,screen,rnd,b2b:board,data:scope,india:plot,pin,media,robot,koala,studio};
})():null;
