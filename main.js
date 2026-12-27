// Page behaviour: language, project list, project sheet. The 3D scene plugs in through `Site`.
const Site={lang:"en",thumbs:{},onOpen:null,onClose:null,onLang:null};
{
const $=s=>document.querySelector(s),L=(en,zh)=>Site.lang==="zh"?zh:en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fixed=[...document.querySelectorAll("[data-zh]")];fixed.forEach(e=>e.dataset.en=e.textContent);
const sheet=$("#sheet");let lane="all",current=null;

const pic=p=>p.photo||Site.thumbs[p.id]||"";
function list(){
  $("#lanes").innerHTML=LANES.map(l=>`<button type="button" data-l="${l.id}" aria-pressed="${l.id===lane}"><b>${l[Site.lang][0]}</b><span>${l[Site.lang][1]}</span></button>`).join("");
  $("#list").innerHTML=PROJECTS.filter(p=>lane==="all"||p.lanes.includes(lane)).map(p=>{const t=p[Site.lang];return `<li>
  <a class="pic" href="#p-${p.id}" tabindex="-1" aria-hidden="true">${pic(p)?`<img alt="" src="${pic(p)}">`:""}</a>
  <div><h3><a href="#p-${p.id}">${esc(t.name)}</a></h3><p>${esc(t.line)}</p><p class="tags">${p.sample?L("Sample project. ","示例项目 · "):""}${esc(p.tags)}</p></div>
  <div class="go"><a class="btn" href="#p-${p.id}">${L("Open project","查看项目")}</a>${p.code?`<a class="btn" href="${esc(p.code)}">${L("Code","代码")}</a>`:`<span class="off">${L("Code link to be added","代码链接待补")}</span>`}</div></li>`}).join("");
}
function open(p){
  const t=p[Site.lang],i=PROJECTS.indexOf(p),n=PROJECTS.length;
  Site.onClose?.();current=p;
  $("#body").innerHTML=`<div class="bar"><a class="btn" href="#p-${PROJECTS[(i+n-1)%n].id}">${L("Previous","上一个")}</a><a class="btn" href="#p-${PROJECTS[(i+1)%n].id}">${L("Next","下一个")}</a><button type="button" id="shut">${L("Close","关闭")}</button></div>
  <div class="stage" id="stage">${p.photo?`<img alt="" src="${esc(p.photo)}">`:`<small>${L("Stand-in 3D model. Drag to turn it.","占位 3D 模型，可拖动旋转。")}</small>`}</div>
  <div class="det"><h2 id="dt">${esc(t.name)}</h2><p class="lead">${esc(t.line)}</p><p class="tags">${p.sample?L("Sample project. ","示例项目 · "):""}${esc(p.tags)}</p>
  <div class="cols"><section><h3>${L("Why build it","为什么做")}</h3><p>${esc(t.why)}</p></section><section><h3>${L("My part","我负责的部分")}</h3><p>${esc(t.did)}</p></section>
  <section><h3>${L("How it fits together","系统组成")}</h3><ol class="flow">${t.flow.map(f=>`<li>${esc(f)}</li>`).join("")}</ol></section><section><h3>${L("Result","结果")}</h3><p class="fill">${esc(t.result)}</p></section></div>
  <div class="code"><div><h3>${esc(p.file)}</h3><button type="button" id="copy">${L("Copy","复制")}</button></div><pre tabindex="0"><code>${esc(p.src)}</code></pre></div></div>`;
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  $("#shut").onclick=()=>sheet.close();
  $("#copy").onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(p.src);b.textContent=L("Copied","已复制")}catch{b.textContent=L("Select the code to copy","请选中代码复制")}};
  if(!p.photo)Site.onOpen?.(p.id,$("#stage"));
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
  const b=$("#lang");b.textContent=L("中文","English");b.lang=L("zh","en");b.setAttribute("aria-label",L("切换到中文","Switch to English"));
  $("#facts").innerHTML=FACTS[l].map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join("");
  $("#ways").innerHTML=WAYS[l].map(f=>`<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join("");
  list();Site.onLang?.();if(current)open(current);
}
$("#lang").onclick=()=>{const l=L("zh","en");try{localStorage.setItem("lang",l)}catch{}speak(l)};
Site.list=list;
let saved="en";try{saved=localStorage.getItem("lang")==="zh"?"zh":"en"}catch{}
speak(saved);addEventListener("hashchange",route);addEventListener("load",route);
}
