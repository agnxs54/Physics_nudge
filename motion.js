/* 모션 · v13 : 느리게 풀리는 블러 리빌 + 숫자 카운트업 */
(()=>{
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(reduce)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("rv-in");io.unobserve(e.target)}
}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});

function revealScan(root){
  (root||document).querySelectorAll(".card,.viz,.tbl,.deck").forEach((el,i)=>{
    if(el.dataset.rv)return;el.dataset.rv=1;el.classList.add("rv");
    el.style.transitionDelay=Math.min(i*60,360)+"ms";io.observe(el);
  });
}
window.revealScan=revealScan;

/* 제목 글자 단위 리빌 */
function kinetic(el){
  if(!el||el.dataset.ki)return;el.dataset.ki=1;
  const s=el.textContent;el.textContent="";el.classList.add("ki");
  [...s].forEach((ch,i)=>{const sp=document.createElement("span");
    sp.textContent=ch===" "?"\u00a0":ch;sp.style.transitionDelay=(i*32)+"ms";el.append(sp)});
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("on")));
}

/* 숫자 카운트업 */
function countUp(el){
  const to=parseFloat((el.textContent||"").replace(/[^\d.-]/g,""));
  if(!isFinite(to)||el.dataset.cu)return;el.dataset.cu=1;
  const suf=(el.textContent||"").replace(/[\d.,-]/g,""),t0=performance.now(),dur=900;
  (function step(n){const k=Math.min(1,(n-t0)/dur),e=1-Math.pow(1-k,3);
    el.textContent=(to%1?(to*e).toFixed(1):Math.round(to*e))+suf;
    if(k<1)requestAnimationFrame(step)})(t0);
}

function onScreen(){
  const s=document.querySelector(".screen:not(.hide)");if(!s)return;
  kinetic(s.querySelector(".h1"));
  s.querySelectorAll(".bignum,.streak .n").forEach(countUp);
  revealScan(s);
}
let pend=0;const kick=()=>{if(pend)return;pend=setTimeout(()=>{pend=0;onScreen()},120)};
const mo=new MutationObserver(kick);
mo.observe(document.body,{attributes:true,subtree:true,attributeFilter:["class"]});
addEventListener("load",()=>setTimeout(onScreen,60));
setTimeout(onScreen,200);
})();
