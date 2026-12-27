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

function pcbTexture(w,h,hue="#0d5a52"){
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");
  x.fillStyle=hue;x.fillRect(0,0,w,h);x.lineWidth=w/260;x.strokeStyle="#2f8d78";x.lineJoin="round";
  const cx=w/2,cy=h/2;
  for(let s=0;s<4;s++)for(let i=-8;i<=8;i++){const o=i*w/90,f=i*w/19;x.beginPath();
    if(s%2){const d=s===1?1:-1;x.moveTo(cx+o,cy+d*h*.13);x.lineTo(cx+o,cy+d*h*.2);x.lineTo(cx+f*.8,cy+d*(h*.2+Math.abs(f*.8-o)*.55));x.lineTo(cx+f*.8,cy+d*h*.44)}
    else{const d=s?1:-1;x.moveTo(cx+d*w*.09,cy+o);x.lineTo(cx+d*w*.16,cy+o);x.lineTo(cx+d*(w*.16+Math.abs(f*.42-o)),cy+f*.42);x.lineTo(cx+d*w*.44,cy+f*.42)}
    x.stroke()}
  x.fillStyle="#d9b365";for(let i=0;i<60;i++){x.beginPath();x.arc(rnd()*w,h*.12+rnd()*h*.76,w/210,0,7);x.fill()}
  for(const[a,b]of[[.04,.07],[.96,.07],[.04,.93],[.96,.93]]){x.beginPath();x.arc(a*w,b*h,w/48,0,7);x.fill()}
  x.strokeStyle=x.fillStyle="#e9f1e6";x.lineWidth=w/300;x.strokeRect(w*.38,h*.33,w*.24,h*.34);
  x.font=`600 ${w/26}px "Chakra Petch",sans-serif`;x.fillText("KOALA-01",w*.68,h*.82);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

function board(){
  const g=new T.Group(),top=new T.MeshStandardMaterial({map:pcbTexture(1024,680),roughness:.45}),side=mat("#0a3d39");
  const b=add(g,box(1.5,.05,1),[side,side,top,side,side,side],0,.06,0);b.position.y=.06;
  for(const x of[-.69,.69])for(const z of[-.43,.43])add(g,cyl(.03,.07,.03,10),metal("#cfd6d6"),x,0,z);
  add(g,rbox(.27,.05,.27,.015,.006),mat("#15191c",{roughness:.5}),0,.11,0);add(g,cyl(.014,.004,.014,12),mat("#59646a"),-.09,.16,-.09);
  const pins=[];for(let i=-5;i<=5;i++)for(const s of[-1,1])pins.push([i*.022,.112,s*.15],[s*.15,.112,i*.022]);many(g,box(.012,.018,.03),metal("#dfe5e4"),pins);
  for(const s of[-1,1]){add(g,box(1.06,.09,.07),mat("#14181b"),0,.11,s*.42);const p=[];for(let i=0;i<20;i++)p.push([-.5+i*.0526,.2,s*.42]);many(g,box(.016,.12,.016),metal("#e8bd5c"),p)}
  add(g,rbox(.2,.09,.27,.03,.012),metal("#c8d0d2"),-.69,.11,0);
  add(g,rbox(.17,.07,.07,.03,.012),metal("#d5dcdd"),.33,.11,.14);
  for(const[x,z]of[[-.43,-.17],[-.43,.19]]){add(g,cyl(.055,.15),metal("#b9c4c8"),x,.11,z);add(g,cyl(.056,.02),mat("#1c3a52"),x,.125,z)}
  add(g,box(.12,.06,.16),mat("#1b2023"),-.26,.11,.0);
  for(const x of[.42,.58]){add(g,box(.1,.05,.1),metal("#c5cccd"),x,.11,-.18);add(g,cyl(.03,.03),mat("#ff7a66"),x,.16,-.18)}
  const cap=[],res=[];for(let i=0;i<16;i++){const a=i/16*2*PI;(i%2?cap:res).push([.26*cos(a)*1.05,.11,.25*sin(a)])}
  many(g,box(.045,.025,.025),mat("#c9a878"),cap);many(g,box(.045,.018,.025),mat("#22282b"),res);
  const l1=add(g,box(.045,.03,.03),glow("#ff7a66",3).clone(),.5,.11,.05),l2=add(g,box(.045,.03,.03),glow("#8dffc6",2.4),.6,.11,.05);
  g.userData.tick=t=>{l1.material.emissiveIntensity=sin(t*5)>0?3.4:.15};return g}

const traces=(x,w,h,t)=>{
  x.fillStyle="#06232a";x.fillRect(0,0,w,h);x.strokeStyle="#1d505a";x.lineWidth=1.5;x.beginPath();
  for(let i=1;i<10;i++){x.moveTo(i*w/10,0);x.lineTo(i*w/10,h)}for(let i=1;i<8;i++){x.moveTo(0,i*h/8);x.lineTo(w,i*h/8)}x.stroke();
  x.lineJoin="round";x.lineWidth=5;x.strokeStyle="#8dffc6";x.shadowColor="#8dffc6";x.shadowBlur=12;x.beginPath();
  for(let i=0;i<=w;i+=3){const p=i/w*4*PI;x.lineTo(i,h*.38-h*.2*sin(p+t*1.4)*(1+.25*sin(p*3+t*2)))}x.stroke();
  x.strokeStyle=x.shadowColor="#ff9b84";x.beginPath();for(let i=0;i<=w;i+=3)x.lineTo(i,h*.78+h*.08*(sin(i/w*8*PI+t*1.4)>0?-1:1));x.stroke();x.shadowBlur=0};

function scope(){
  const g=new T.Group();
  for(const x of[-.5,.5])add(g,box(.12,.05,.5),mat("#2a363b"),x,0,0);
  add(g,rbox(1.4,.86,.56,.06,.035),mat("#ead9b9",{roughness:.6}),0,.05,0);
  add(g,box(1.3,.76,.02),mat("#d2bd98"),0,.1,.275);
  add(g,box(.86,.64,.02),mat("#1c2a30"),-.18,.16,.285);
  const s=screen(512,376,traces);add(g,new T.PlaneGeometry(.78,.56),s.mat,-.18,.48,.297);
  const knobs=[];[[.38,.7,.052],[.55,.7,.052],[.38,.52,.036],[.55,.52,.036]].forEach(([x,y,r],i)=>{const k=add(g,cyl(r,.05,r*.85),mat(i?"#33454c":"#ff7a66"),x,y,.28,PI/2);add(k,box(.008,.006,r),mat("#f5eddd"),0,.05,-r*.4);knobs.push(k)});
  for(let i=0;i<3;i++)add(g,box(.06,.03,.03),mat(i?"#8b9a98":"#8dffc6"),.36+i*.1,.38,.285);
  for(const x of[.38,.55])add(g,cyl(.035,.07,.035),metal("#c9d1d2"),x,.23,.28,PI/2);
  const h=add(g,new T.TorusGeometry(.34,.025,10,24,PI),mat("#2a363b"),0,.9,0);h.scale.y=.42;
  wire(g,[[.38,.23,.35],[.38,.2,.5],[.5,.03,.62],[.8,.02,.6],[1,.02,.75]],"#20292d",.014);
  add(g,cyl(.022,.22,.01,12),mat("#ff7a66"),1,.03,.75,PI/2,0,-.7);
  let last=-1;g.userData.tick=t=>{if(t-last>.06||t<last){s.paint(t);last=t}knobs[0].rotation.y=sin(t*.4)};return g}

const plotter=(x,w,h,t)=>{
  x.fillStyle="#f5eddd";x.fillRect(0,0,w,h);x.fillStyle="#12323b";x.fillRect(0,0,w*.36,h);
  const code=[[0,.6,1],[1,.75,0],[1,.5,2],[2,.6,0],[2,.45,1],[1,.66,0],[0,0,0],[0,.5,1],[1,.7,0],[1,.35,2],[2,.62,0],[3,.4,0],[2,.5,2],[1,.3,0]],col=["#a9c3c3","#ff9b84","#a9d3b5"],step=h/16;
  code.forEach(([a,l,c],i)=>{x.fillStyle=col[c];x.fillRect(w*.03+a*w*.03,step*(i+1.2),l*w*.2,step*.34)});
  x.fillStyle="#12323b";x.font=`600 ${h/15}px "Chakra Petch",sans-serif`;x.fillText("Serial plotter",w*.4,h*.12);
  [["#ff5f49",.36,.09,3],["#1b7d74",.62,.07,5],["#12323b",.84,.03,9]].forEach(([c,y,a,f])=>{x.strokeStyle="#cfc6b2";x.lineWidth=2;x.beginPath();x.moveTo(w*.4,h*(y+.11));x.lineTo(w*.96,h*(y+.11));x.stroke();
    x.strokeStyle=c;x.lineWidth=5;x.lineJoin="round";x.beginPath();for(let i=0;i<=1;i+=.01)x.lineTo(w*(.4+.56*i),h*(y-a*(sin((i+t*.12)*f*4)*.7+sin((i+t*.12)*f*11)*.3)));x.stroke()})};
function plot(){
  const g=new T.Group(),dark=mat("#26343a",{roughness:.5});
  add(g,rbox(.7,.04,.36,.1,.012),dark,0,0,-.1);add(g,box(.1,.42,.05),dark,0,.02,-.16);
  add(g,box(1.72,1.02,.06),dark,0,.32,-.1);
  const s=screen(860,500,plotter);add(g,new T.PlaneGeometry(1.64,.94),s.mat,0,.83,-.069).castShadow=false;
  add(g,rbox(1.0,.045,.34,.04,.012),mat("#e6dcc8"),-.08,0,.42);
  const k=[],hot=[];for(let r=0;r<4;r++)for(let c=0;c<12;c++)((r===0&&c===0)||(r===3&&c===11)?hot:k).push([-.08-.435+c*.079,.045,.3+r*.076]);
  many(g,box(.062,.022,.058),mat("#53686f"),k);many(g,box(.062,.022,.058),mat("#ff7a66"),hot);
  const m=add(g,ball(.09,18),mat("#e6dcc8"),.6,.01,.43);m.scale.set(.75,.55,1.1);
  let last=-1;g.userData.tick=t=>{if(t-last>.07||t<last){s.paint(t);last=t}};return g}

function motor(){
  const g=new T.Group();
  const top=new T.MeshStandardMaterial({map:pcbTexture(512,340,"#7a2f36"),roughness:.5}),e=mat("#4d1b22");
  add(g,box(.72,.04,.5),[e,e,top,e,e,e],-.42,.04,.12);for(let i=0;i<6;i++)add(g,box(.08,.035,.09),mat("#171b1e"),-.62+(i%3)*.12,.08,.03+(i>2?.17:0));
  for(const z of[-.02,.12,.26])add(g,cyl(.045,.13),metal("#aab8bd"),-.18,.08,z);
  add(g,rbox(.7,.06,.6,.05,.015),mat("#2b3a40"),.42,0,0);add(g,rbox(.62,.66,.07,.04,.015),mat("#3d525a"),.42,.05,-.2);
  const r=new T.Group();r.position.set(.42,.42,-.1);r.rotation.x=PI/2;g.add(r);
  add(r,cyl(.2,.09),metal("#8b989c"),0,-.05,0);const coils=[];
  for(let i=0;i<9;i++){const a=i/9*2*PI;add(r,box(.075,.09,.1),metal("#d98245"),cos(a)*.17,.03,sin(a)*.17,0,-a+PI/2)}
  const bell=new T.Group();r.add(bell);
  add(bell,new T.CylinderGeometry(.27,.27,.2,40,1,true),mat("#ff7a66",{side:2,roughness:.4}),0,.2,0);
  add(bell,new T.TorusGeometry(.265,.018,8,40),metal("#e9ddc9"),0,.3,0,PI/2);
  for(let i=0;i<6;i++){const a=i/6*2*PI;add(bell,box(.05,.025,.2),mat("#ff7a66"),cos(a)*.16,.285,sin(a)*.16,0,-a+PI/2)}
  add(bell,cyl(.06,.09),metal("#dfe4e4"),0,.27,0);add(bell,cyl(.022,.3),metal("#f0f2f2"),0,.27,0);
  ["#f0c25a","#6fb6c9","#ff7a66"].forEach((c,i)=>wire(g,[[-.16,.2,-.02+i*.14],[0,.34,.0+i*.09],[.14,.3,-.06+i*.02],[.3,.3,-.12]],c,.014));
  let a=0,l=0;g.userData.tick=t=>{a+=Math.min(.1,Math.max(0,t-l))*(4+3*sin(t*.5));l=t;bell.rotation.y=a};return g}

function node(){
  const g=new T.Group(),w=mat("#eef0e6",{roughness:.55});
  add(g,cyl(.3,.06,.26),mat("#33454c"));add(g,cyl(.035,1.25),metal("#c2cccd"),0,.05,0);
  add(g,rbox(.4,.5,.24,.05,.02),w,0,.62,.08);add(g,box(.26,.14,.01),mat("#0a1c22"),0,.9,.203);
  add(g,box(.16,.02,.012),glow("#8dffc6",1.6),-.02,.98,.205);add(g,box(.1,.02,.012),glow("#ff9b84",1.6),-.05,.93,.205);
  for(let i=0;i<4;i++)add(g,box(.24,.014,.01),mat("#a9b3ae"),0,.69+i*.04,.201);
  const p=new T.Group();p.position.set(0,1.36,0);p.rotation.x=.62;g.add(p);
  add(p,box(.86,.035,.56),metal("#d3dada"),0,-.02,0);add(p,box(.82,.01,.52),mat("#153f63",{metalness:.4,roughness:.25}),0,.016,0);
  for(let i=1;i<6;i++)add(p,box(.008,.004,.52),mat("#bcd0d6"),-.41+i*.137,.026,0);for(let i=1;i<3;i++)add(p,box(.82,.004,.008),mat("#bcd0d6"),0,.026,-.26+i*.173);
  add(g,cyl(.016,.42,.01,10),mat("#1c2528"),.15,1.1,.02);
  const l=add(g,ball(.028,12),glow("#ff7a66",3).clone(),.15,1.53,.02);
  g.userData.tick=t=>{l.material.emissiveIntensity=(t%2.4)<.18?6:.4};return g}

function rover(){
  const g=new T.Group(),b=new T.Group();g.add(b);
  add(b,rbox(.72,.07,1.02,.16,.02),mat("#ff7a66",{roughness:.5}),0,.2,0);
  add(b,box(.4,.09,.26),mat("#26343a"),0,.27,.18);for(let i=0;i<2;i++)add(b,cyl(.055,.38,.055,16),mat("#a9d3b5"),-.19,.33,.12+i*.12,0,0,-PI/2);
  add(b,box(.42,.05,.3),mat("#f2ede0"),0,.27,-.2);
  const h=[];for(let i=0;i<12;i++)for(let j=0;j<5;j++)h.push([-.18+i*.033,.32,-.3+j*.048]);many(b,box(.01,.003,.01),mat("#55625f"),h);
  ["#f0c25a","#6fb6c9","#ff5f49"].forEach((c,i)=>wire(b,[[-.12+i*.12,.32,-.28],[-.1+i*.12,.46,-.12],[-.08+i*.08,.45,.04],[-.06+i*.06,.36,.1]],c));
  add(b,box(.5,.2,.03),mat("#176066"),0,.27,.44);
  for(const x of[-.125,.125]){add(b,cyl(.085,.09),metal("#dbe1e1"),x,.37,.45,PI/2);add(b,cyl(.066,.006),mat("#11181b"),x,.37,.54,PI/2)}
  const wh=[-1,1].map(s=>{const w=new T.Group();w.position.set(s*.42,.24,-.18);w.rotation.z=PI/2;g.add(w);add(w,cyl(.24,.11),mat("#1a2225"),0,-.055,0);add(w,cyl(.15,.12),mat("#f2ede0"),0,-.06,0);for(let i=0;i<3;i++)add(w,box(.05,.125,.27),mat("#33454c"),0,-.0625,0,0,i*PI/3);return w});
  add(g,ball(.09,16),metal("#cfd6d6"),0,.09,.34);
  g.userData.tick=t=>{wh.forEach(w=>w.rotation.x=sin(t*.7)*1.6);b.rotation.x=sin(t*.7)*.012};g.userData.wheels=wh;return g}

function koala(){
  const g=new T.Group(),fur=mat("#93a3a9",{roughness:1}),pale=mat("#dfe3dc",{roughness:1}),ink=mat("#12191c",{roughness:.3}),hood=mat("#ff7a66",{roughness:.95});
  const body=add(g,ball(.62),hood,0,.55,0);body.scale.set(1,1.12,.82);
  add(g,new T.TorusGeometry(.38,.13,14,32),hood,0,1.13,0,PI/2).scale.set(1.1,.9,1);
  for(const s of[-1,1]){wire(g,[[s*.07,1.1,.46],[s*.08,.98,.52],[s*.09,.84,.53]],"#f5eddd",.016)}
  const h=new T.Group();h.position.set(0,1.62,.04);g.add(h);
  const sk=add(h,ball(.56,36),fur);sk.scale.set(1.08,.95,.9);
  const ch=add(h,ball(.3),pale,0,-.27,.27);ch.scale.set(1.25,.72,.8);
  for(const s of[-1,1]){
    const e=add(h,ball(.33),fur,s*.62,.29,-.04);e.scale.set(1,1,.55);const o=add(h,ball(.26),pale,s*.64,.26,.07);o.scale.set(1,1,.4);const i=add(h,ball(.17),mat("#e7b9ac",{roughness:1}),s*.63,.25,.14);i.scale.set(1,1,.3)}
  const n=add(h,ball(.15),ink,0,-.03,.5);n.scale.set(.88,1.35,.7);
  const eyes=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.27,.09,.445);h.add(e);add(e,ball(.066,18),ink);add(e,ball(.021,10),glow("#ffffff",1),s*-.014+.012,.03,.056);return e});
  const m=add(h,new T.TorusGeometry(.09,.013,8,16,PI),ink,0,-.27,.5,0,0,PI);m.castShadow=false;
  // Glasses pushed up on the forehead
  for(const s of[-1,1]){add(h,new T.TorusGeometry(.135,.022,10,28),metal("#e9c46a"),s*.17,.36,.41,-.55);const q=add(h,new T.CircleGeometry(.13,24),mat("#8fd0cf",{transparent:true,opacity:.45,roughness:.1}),s*.17,.36,.41,-.55);q.castShadow=false}
  const arms=[-1,1].map(s=>{const a=new T.Group();g.add(a);
    add(a,new T.TubeGeometry(new T.CatmullRomCurve3([[s*.5,.98,.05],[s*.72,.72,.3],[s*.5,.72,.72]].map(p=>new T.Vector3(...p))),16,.15,12),hood);
    const p=add(a,ball(.15),fur,s*.44,.72,.8);p.scale.set(1,.8,1.1);return a});
  const iron=new T.Group();iron.position.set(.42,.8,.86);iron.rotation.set(.75,0,.85);arms[1].add(iron);
  add(iron,cyl(.045,.34,.055,16),mat("#2f6f78"),0,-.02,0);add(iron,cyl(.02,.2,.02,10),metal("#cbd3d4"),0,-.21,0);add(iron,cyl(.004,.07,.018,10),glow("#ffb08a",1.4),0,-.28,0);
  g.userData.tick=(t,mx=0,my=0)=>{const b=(t%4.3)<.14?.12:1;eyes.forEach(e=>e.scale.y=b);h.rotation.y+=(mx*.45-h.rotation.y)*.06;h.rotation.x+=(.1+my*.18-h.rotation.x)*.06;h.rotation.z=sin(t*.8)*.025;body.scale.y=1.12+sin(t*1.7)*.008;arms[1].rotation.x=sin(t*2.3)*.018};
  return g}

return{T,PI,mat,metal,glow,add,rbox,box,cyl,ball,wire,many,screen,rnd,board,scope,plot,motor,node,rover,koala};
})():null;
