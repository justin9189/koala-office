// Page behaviour: language, project cards, project sheet, articles. The drawn office plugs in through `Site`.
const Site={lang:"zh",onLang:null,onRing:null,onShift:null};
{
const $=s=>document.querySelector(s),L=(en,zh)=>Site.lang==="zh"?zh:en,{min,max}=Math;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,fixed=[...document.querySelectorAll("[data-zh]")];fixed.forEach(e=>e.dataset.en=e.textContent);
const sheet=$("#sheet"),opened=PROJECTS.filter(p=>!p.href);let current=null;

function list(){$("#list").innerHTML=PROJECTS.map(p=>{const t=p[Site.lang];return `<li><a class="card" href="${p.href||"#p-"+p.id}">
  <div class="pic">${p.img?`<img src="photos/${p.img}" alt="" loading="lazy"${p.at?` style="object-position:${p.at}"`:""}>`:`<div class="plate"><b>${esc(t.stats[0][0])}</b><span>${esc(t.stats[2][1])}</span></div>`}</div>
  <div class="txt"><p class="org">${esc(t.org)}</p><h3>${esc(t.name)}</h3><p class="tags">${esc(t.role)}</p><p class="line">${esc(t.line)}</p><span class="more">${p.href?L("Read the articles","去看文章"):L("See details","点开看看")}</span></div></a></li>`}).join("")}
// A number that is still null in content.js is left out until it is filled in.
function posts(){const zh=Site.lang==="zh",n=(k,v)=>v==null?"":`<li><b>${esc(v)}</b><span>${k}</span></li>`;
  $("#posts").innerHTML=ARTICLES.map(a=>{const[t,d,s]=a[Site.lang];return `<li><div class="imgs n${a.imgs.length}">${a.imgs.map(f=>`<img src="photos/${f}" alt="${esc(L("Picture from the article","文章配图"))}" loading="lazy">`).join("")}</div>
  <div><h3>${esc(t)}</h3><p class="tags">${esc(d)}</p><p>${esc(zh&&a.text||s)}</p>
  <ul class="count">${n(L("reads","阅读"),a.reads[zh?0:1])}${n(L("likes","点赞"),a.likes)}${n(L("shares","转发"),a.shares)}${n(L("comments","评论"),a.comments)}</ul><a href="${a.url}" target="_blank" rel="noopener">${L("Read the full article on WeChat","去微信看全文")}</a></div></li>`}).join("")}
const stats=a=>a.map(s=>`<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join("");
function open(p,again){
  const t=p[Site.lang],i=opened.indexOf(p),n=opened.length,swap=sheet.open&&!again;current=p;
  $("#body").innerHTML=`<div class="bar"><a class="btn" href="#p-${opened[(i+n-1)%n].id}">${L("Previous","上一个")}</a><a class="btn" href="#p-${opened[(i+1)%n].id}">${L("Next","下一个")}</a><button type="button" id="shut">${L("Close","关闭")}</button></div>
  <div class="det"><p class="org">${esc(t.org)}</p><h2 id="dt">${esc(t.name)}</h2><p class="tags">${esc(t.role)}</p><p class="lead">${esc(t.line)}</p>
  ${t.stats.length?`<ul class="stats">${stats(t.stats)}</ul>`:""}
  <div class="cols">${t.parts.map(([h,x])=>`<section><h3>${esc(h)}</h3><ul>${x.map(v=>`<li>${esc(v)}</li>`).join("")}</ul></section>`).join("")}</div>
  ${t.shots?`<div class="shots n${t.shots.length}">${t.shots.map(([f,c])=>`<figure><img src="photos/${f}" alt="${esc(c)}"><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>`:""}</div>`;
  if(!sheet.open)sheet.showModal();
  if(!again)sheet.scrollTop=0;
  if(swap&&!calm)$(".det").animate([{opacity:0,translate:"18px 0"},{opacity:1,translate:"0 0"}],{duration:380,easing:"cubic-bezier(.2,.7,.2,1)"});
  $("#shut").onclick=()=>sheet.close();
}
function route(){const p=opened.find(p=>"#p-"+p.id===location.hash);if(p)open(p);else if(sheet.open)sheet.close()}
// The sheet grows out of the card or pin that was pressed
addEventListener("pointerdown",e=>{if(!sheet.open){sheet.style.setProperty("--ox",(e.clientX/innerWidth*100)+"%");sheet.style.setProperty("--oy",(e.clientY/innerHeight*100)+"%")}},true);
sheet.addEventListener("close",()=>{const was=current;current=null;if(was&&location.hash==="#p-"+was.id)history.replaceState(null,"",location.pathname+location.search)});
sheet.addEventListener("click",e=>{if(e.target===sheet)sheet.close()});
function speak(l){
  Site.lang=l;document.documentElement.lang=l==="zh"?"zh-CN":"en";
  fixed.forEach(e=>e.textContent=e.dataset[l]);
  const b=$("#lang");b.dataset.on=l;b.setAttribute("aria-label",L("切换到中文","Switch to English"));
  $("#nums").innerHTML=stats(NUMS[l]);
  $("#facts").innerHTML=FACTS[l].map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join("");
  $("#ways").innerHTML=WAYS.map(([n,v,u])=>`<li><b>${n[l]}</b>${u?`<a href="${u}">${v}</a>`:`<span>${v}</span>`}</li>`).join("");
  $("#trios").innerHTML=TRIOS.map(t=>`<div class="trio"><h3>${esc(t[l][0])}</h3><div>${t[l][1].map(([a,b])=>`<section><h4>${esc(a)}</h4><p>${esc(b)}</p></section>`).join("")}</div></div>`).join("");
  list();posts();Site.onRing?.();Site.onLang?.();if(current)open(current,true);
}
// Language switch: the old words dissolve, then the new ones are wiped in while the stars brighten.
const WORDS="nav a,h1,h2,h3,.role,.lead,.nums li,.acts>*,.tools>*,.sub,.card .org,.card .tags,.card .line,.more,#posts p,.count li,dt,dd,.trio h4,.trio p,#ways b,footer a";
const onScreen=()=>[...document.querySelectorAll(WORDS)].map(e=>({e,r:e.getBoundingClientRect()})).filter(({r})=>r.width&&r.bottom>0&&r.top<innerHeight);
let turn=0,want="zh";
async function change(l){
  const mine=++turn;want=l;$("#lang").dataset.on=l;
  if(calm||!document.body.animate){speak(l);return}
  Site.onShift?.();
  const out=onScreen().map(({e,r})=>e.animate([{opacity:getComputedStyle(e).opacity,filter:"blur(0)"},{opacity:0,filter:"blur(6px)"}],{duration:260,delay:r.top/innerHeight*140,easing:"ease-in",fill:"both"}));
  await Promise.all(out.map(a=>a.finished.catch(()=>{})));
  if(mine!==turn){out.forEach(a=>a.cancel());return}
  speak(l);
  const mask="linear-gradient(100deg,#000 42%,transparent 58%)",words=onScreen();out.forEach(a=>a.cancel());
  for(const{e,r}of words){const s=e.style;s.maskImage=s.webkitMaskImage=mask;s.maskSize=s.webkitMaskSize="260% 100%";s.maskRepeat=s.webkitMaskRepeat="no-repeat";
    const a=e.animate([{maskPosition:"100% 0",webkitMaskPosition:"100% 0"},{maskPosition:"0 0",webkitMaskPosition:"0 0"}],{duration:min(1000,480+r.width*.8),delay:max(0,r.top)/innerHeight*360+r.left/innerWidth*100,easing:"cubic-bezier(.35,.1,.3,1)",fill:"both"});
    a.finished.catch(()=>{}).then(()=>{a.cancel();for(const k of["Image","Size","Repeat"])s["mask"+k]=s["webkitMask"+k]=""})}
}
$("#lang").onclick=()=>{const l=want==="en"?"zh":"en";try{localStorage.setItem("lang",l)}catch{}change(l)};
let saved=null;try{saved=localStorage.getItem("lang")}catch{}
want=saved==="en"||saved==="zh"?saved:/^zh/i.test(navigator.language)?"zh":"en";speak(want);addEventListener("hashchange",route);addEventListener("load",route);
// Mark the section being read in the menu
const tabs=[...document.querySelectorAll("nav a")],spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)tabs.forEach(a=>a.toggleAttribute("aria-current",a.hash==="#"+e.target.id))}),{rootMargin:"-35% 0px -60%"});
document.querySelectorAll("main>section").forEach(s=>spy.observe(s));
}
