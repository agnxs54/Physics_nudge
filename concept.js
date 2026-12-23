(()=>{
const sec=document.createElement("section");sec.id="concept";sec.className="screen hide";
$("home").after(sec);
const tab=document.createElement("button");tab.dataset.t="concept";
tab.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h7v15H4zM13 5h7v15h-7z"/></svg><div>개념</div>';
tab.onclick=()=>go("concept");$("tabs").querySelector("button").after(tab);
SCR.push("concept");TITLE.concept="개념";
const old=paint;paint=function(id){old(id);if(id==="concept"){$("tabs").classList.remove("hide");tab.classList.add("on")}};
FILL.concept=()=>{
  sec.innerHTML='<div class="h1">개념 노트</div><p class="sub">문제 해설에서 모은 요점이에요</p><div class="counts"></div><div></div>';
  const bar=sec.children[2],list=sec.children[3];
  const show=ui=>{
    list.innerHTML="";
    const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")));
    LES.filter(x=>x.ui===ui).forEach(x=>{
      const d=document.createElement("details");d.className="card note";
      d.innerHTML=`<summary>${x.l.name}</summary><ul>${x.l.qs.map(q=>`<li>${q.e.replace(/^(맞아요|아니에요|틀렸어요)[.,!]\s*/,"")}</li>`).join("")}</ul><button class="btn sm" style="margin-top:16px">이 개념 문제 풀기</button>`;
      d.querySelector("button").onclick=()=>openQuiz(Math.min(5,x.l.qs.length),false,{range:[x.key]});
      list.append(d);io.observe(d);
    });
    [...bar.children].forEach((b,i)=>b.style.background=i===ui?"var(--card2)":"");
  };
  UNITS.forEach((u,i)=>{const b=document.createElement("button");b.textContent=u.name.split(".")[0]+" 단원";b.onclick=()=>show(i);bar.append(b)});
  show(S.unit||0);
};
const counts=document.createElement("div");counts.className="counts";
[3,5,10,20].forEach(n=>{const b=document.createElement("button");b.textContent=n+"문항";b.onclick=()=>openQuiz(n);counts.append(b)});
$("startBtn").after(counts);
const burst=(x,y)=>{for(let i=0;i<22;i++){const e=document.createElement("i");e.className="bit";
  e.style.cssText=`left:${x}px;top:${y}px;background:${["var(--a)","var(--g)","var(--o)","var(--ink)"][i%4]}`;document.body.append(e);
  const a=i/22*6.28,r=60+Math.random()*90;
  e.animate([{transform:"none"},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+70}px) rotate(400deg)`,opacity:0}],{duration:800,easing:"cubic-bezier(.1,.7,.4,1)"}).onfinish=()=>e.remove()}};
new MutationObserver(()=>{if($("dock").classList.contains("ok")&&!matchMedia("(prefers-reduced-motion:reduce)").matches)burst(innerWidth/2,innerHeight*.6)}).observe($("dock"),{attributes:true,attributeFilter:["class"]});
})();
