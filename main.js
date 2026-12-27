// Page behaviour: language, project list, project sheet. The 3D scene plugs in through `Site`.
const Site={lang:"en",thumbs:{},onOpen:null,onClose:null,onLang:null};
{
const $=s=>document.querySelector(s),L=(en,zh)=>Site.lang==="zh"?zh:en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fixed=[...document.querySelectorAll("[data-zh]")];fixed.forEach(e=>e.dataset.en=e.textContent);
const sheet=$("#sheet");let lane="all",current=null;

const pic=p=>Site.thumbs[p.id]||"";
function list(){
  $("#lanes").innerHTML=LANES.map(l=>`<button type="button" data-l="${l.id}" aria-pressed="${l.id===lane}"><b>${l[Site.lang][0]}</b><span>${l[Site.lang][1]}</span></button>`).join("");
  $("#list").innerHTML=PROJECTS.filter(p=>lane==="all"||p.lanes.includes(lane)).map(p=>{const t=p[Site.lang];return `<li>
  <a class="pic" href="#p-${p.id}" tabindex="-1" aria-hidden="true">${pic(p)?`<img alt="" src="${pic(p)}">`:""}</a>
  <div><h3><a href="#p-${p.id}">${esc(t.name)}</a></h3><p>${esc(t.line)}</p><p class="tags">${esc(t.role)}</p></div>
  <div class="go"><a class="btn" href="#p-${p.id}">${L("Open project","查看项目")}</a>${p.code?`<a class="btn" href="${esc(p.code)}">${L("Code","代码")}</a>`:""}</div></li>`}).join("");
}
function open(p){
  const t=p[Site.lang],i=PROJECTS.indexOf(p),n=PROJECTS.length;
  Site.onClose?.();current=p;
  $("#body").innerHTML=`<div class="bar"><a class="btn" href="#p-${PROJECTS[(i+n-1)%n].id}">${L("Previous","上一个")}</a><a class="btn" href="#p-${PROJECTS[(i+1)%n].id}">${L("Next","下一个")}</a><button type="button" id="shut">${L("Close","关闭")}</button></div>
  <div class="stage" id="stage"></div>
  <div class="det"><h2 id="dt">${esc(t.name)}</h2><p class="tags">${esc(t.role)}</p><p class="lead">${esc(t.line)}</p>
  ${t.stats.length?`<ul class="stats">${t.stats.map(s=>`<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join("")}</ul>`:""}
  <div class="cols">${t.parts.map(([h,x])=>`<section><h3>${esc(h)}</h3><ul>${x.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></section>`).join("")}</div>
  ${t.shots?`<div class="shots n${t.shots.length}">${t.shots.map(([f,c])=>`<figure><img src="photos/${f}" alt="${esc(c)}"><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>`:""}
  ${p.src?`<div class="code"><div><h3>${esc(p.file)}</h3><button type="button" id="copy">${L("Copy","复制")}</button></div><pre tabindex="0"><code>${esc(p.src)}</code></pre></div>`:""}</div>`;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  $("#shut").onclick=()=>sheet.close();
  if(p.src)$("#copy").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(p.src);b.textContent=L("Copied","已复制")}catch{b.textContent=L("Select the code to copy","请选中代码复制")}};
  Site.onOpen?.(p.id,$("#stage"));
}
function route(){
  const p=PROJECTS.find(p=>"#p-"+p.id===location.hash);
  if(p)open(p);else if(sheet.open)sheet.close();
}
sheet.addEventListener("close",()=>{Site.onClose?.();current=null;if(location.hash.startsWith("#p-"))history.replaceState(null,"","#projects")});
sheet.addEventListener("click",e=>{if(e.target===sheet)sheet.close()});
$("#lanes").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;lane=b.dataset.l;list();$(`[data-l=${lane}]`).focus()});
function speak(l){
  Site.lang=l;document.documentElement.lang=l==="zh"?"zh-CN":"en";
  fixed.forEach(e=>e.textContent=e.dataset[l]);
  const b=$("#lang");b.dataset.on=l;b.setAttribute("aria-label",L("切换到中文","Switch to English"));
  $("#facts").innerHTML=FACTS[l].map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join("");
  $("#ways").innerHTML=WAYS.map(([n,v,u])=>`<li><b>${n[l]}</b>${u?`<a href="${u}">${v}</a>`:`<span>${v}</span>`}</li>`).join("");
  $("#trios").innerHTML=TRIOS.map(t=>`<div class="trio"><h3>${esc(t[l][0])}</h3><div>${t[l][1].map(([a,b])=>`<section><h4>${esc(a)}</h4><p>${esc(b)}</p></section>`).join("")}</div></div>`).join("");
  list();Site.onLang?.();if(current)open(current);
}
// Language switch: the old words dissolve, then the new ones are written in from left to right,
// top to bottom, while the stars brighten behind them.
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,WORDS="nav a,h1,h2,h3,.lead,.acts>*,#hint,#leave,.dock button,#labels span,.note,.lanes b,.lanes span,#list p,.go>*,.about p,dt,dd,.contact p,.trio h4,.trio p,#ways b,footer a";
const onScreen=()=>[...document.querySelectorAll(WORDS)].map(e=>({e,r:e.getBoundingClientRect()})).filter(({r})=>r.width&&r.bottom>0&&r.top<innerHeight);
let turn=0,want="en";
async function change(l){
  const mine=++turn;want=l;$("#lang").dataset.on=l;
  if(calm||!document.body.animate){speak(l);return}
  Site.onShift?.();
  const out=onScreen().map(({e,r})=>e.animate([{opacity:getComputedStyle(e).opacity,filter:"blur(0)"},{opacity:0,filter:"blur(7px)"}],{duration:300,delay:r.top/innerHeight*160,easing:"ease-in",fill:"both"}));
  await Promise.all(out.map(a=>a.finished.catch(()=>{})));
  if(mine!==turn){out.forEach(a=>a.cancel());return}
  speak(l);
  const mask="linear-gradient(100deg,#000 42%,transparent 58%)",words=onScreen();out.forEach(a=>a.cancel());
  for(const{e,r}of words){const s=e.style;s.maskImage=s.webkitMaskImage=mask;s.maskSize=s.webkitMaskSize="260% 100%";s.maskRepeat=s.webkitMaskRepeat="no-repeat";
    const a=e.animate([{maskPosition:"100% 0",webkitMaskPosition:"100% 0"},{maskPosition:"0 0",webkitMaskPosition:"0 0"}],{duration:min(1100,520+r.width*.9),delay:max(0,r.top)/innerHeight*420+r.left/innerWidth*120,easing:"cubic-bezier(.35,.1,.3,1)",fill:"both"});
    a.finished.catch(()=>{}).then(()=>{a.cancel();for(const k of["Image","Size","Repeat"])s["mask"+k]=s["webkitMask"+k]=""})}
}
const{min,max}=Math;
$("#lang").onclick=()=>{const l=want==="en"?"zh":"en";try{localStorage.setItem("lang",l)}catch{}change(l)};
Site.list=list;
let saved="en";try{saved=localStorage.getItem("lang")==="zh"?"zh":"en"}catch{}
want=saved;speak(saved);addEventListener("hashchange",route);addEventListener("load",route);
}
