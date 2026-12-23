/* v14 통합 스크립트
   · 4과목 분리 + 과목별 진도/계획
   · 과목 선택 → 달력 기반 학습 계획 마법사(쉬는 날·요일 제외·1회독 완료일)
   · 코인/경험치 칩 → 각 상점 위치로 이동
   · 복권 알림을 탭바 위 팝업으로 분리
*/
(()=>{
const $$=id=>document.getElementById(id);
const say=m=>{try{toast(m)}catch(e){}};

/* ── 과목 전환 ───────────────────────────── */
const PHYS=UNITS.map(u=>u);                     // 물리 원본 보관
SUBJECTS[0].units=PHYS.slice();
const SUB=id=>SUBJECTS.find(s=>s.id===id)||SUBJECTS[0];
const SNAP=["pos","unit","wrong","deadline","plan","log2"];

function rebuild(units){
  UNITS.length=0;units.forEach(u=>UNITS.push(u));
  LES.length=0;
  UNITS.forEach((u,ui)=>u.mids.forEach((m,mi)=>m.lessons.forEach((l,li)=>
    LES.push({ui,mi,li,u,m,l,key:(S.sub==="phys"?"":S.sub+":")+ui+"-"+mi+"-"+li}))));
}
function totalQ(){return LES.reduce((s,x)=>s+x.l.qs.length,0)}
window.totalQ=totalQ;

function setSubject(id,quiet){
  if(!S)return;
  S.subs=S.subs||{};
  if(S.sub){const o={};SNAP.forEach(k=>o[k]=S[k]);S.subs[S.sub]=o}
  S.sub=id;
  const prev=S.subs[id]||{};
  SNAP.forEach(k=>{S[k]=prev[k]!==undefined?prev[k]:(k==="pos"||k==="wrong"?{}:k==="unit"?0:k==="deadline"?"":null)});
  rebuild(SUB(id).units);
  save();
  if(!quiet){try{go("home")}catch(e){}say(SUB(id).name+"으로 바꿨어요")}
}
window.setSubject=setSubject;

/* 최초 적용 */
function boot(){
  if(!S)return setTimeout(boot,300);
  if(!S.sub){S.sub="phys";S.subs=S.subs||{}}
  if(!S.mySubs||!S.mySubs.length)S.mySubs=["phys"];
  rebuild(SUB(S.sub).units);
  save();
  mountBar();mountPopup();wireWallet();
  if(window.FILL&&FILL.home){const f=FILL.home;FILL.home=()=>{f();mountBar();drawPlanCard()}}
  try{go(location.hash.slice(1)||"home",false)}catch(e){}
}

/* ── 과목 바 (홈·개념 상단) ─────────────── */
function mountBar(){
  ["home","concept"].forEach(sid=>{
    const sc=$$(sid);if(!sc)return;
    let bar=sc.querySelector(".subbar");
    if(!bar){bar=document.createElement("div");bar.className="subbar";sc.insertBefore(bar,sc.firstChild)}
    bar.innerHTML=(S.mySubs||["phys"]).map(id=>{
      const s=SUB(id);return `<button class="sbtn ${S.sub===id?"on":""}" data-s="${id}">${s.short}</button>`}).join("")
      +`<button class="sbtn add" data-add>+ 과목</button>`;
    bar.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{setSubject(b.dataset.s)});
    bar.querySelector("[data-add]").onclick=openWizard;
  });
}

/* ── 지갑 칩 이동 ───────────────────────── */
function wireWallet(){
  const c=$$("wCoin"),x=$$("wXp");
  if(c){c.style.cursor="pointer";c.onclick=()=>{go("shop");setTimeout(()=>{
    const el=$$("skinGrid")||$$("shop");el&&el.scrollIntoView({behavior:"smooth",block:"center"})},420)}}
  if(x){x.style.cursor="pointer";x.onclick=()=>{go("shop");setTimeout(()=>{
    const el=$$("xpGrid")||$$("shop");el&&el.scrollIntoView({behavior:"smooth",block:"center"})},420)}}
}

/* ── 복권/할 일 팝업 (탭바 위) ──────────── */
function mountPopup(){
  if($$("popBar"))return;
  const d=document.createElement("div");d.id="popBar";d.className="popbar hide";
  d.innerHTML=`<button class="pbody"><b id="popT"></b><span id="popS"></span></button><button class="pclose">✕</button>`;
  document.body.append(d);
  d.querySelector(".pclose").onclick=()=>{d.classList.add("hide");S.popHide=dkey();save()};
  d.querySelector(".pbody").onclick=()=>{
    if(d.dataset.go==="lotto"){go("shop");setTimeout(()=>{const e=$$("lottoBox")||$$("shop");e&&e.scrollIntoView({behavior:"smooth",block:"center"})},420)}
    else {d.classList.add("hide");go("home");setTimeout(()=>{const b=document.getElementById("startBtn");b&&b.click()},400)}
  };
  refreshPopup();setInterval(refreshPopup,20000);
}
function refreshPopup(){
  const d=$$("popBar");if(!d||!S)return;
  if(S.popHide===dkey())return d.classList.add("hide");
  const today=S.log&&S.log[dkey()]||0,left=Math.max(0,(S.daily||5)-today);
  const open=!document.getElementById("quiz")||$$("quiz").classList.contains("hide");
  if(!open)return d.classList.add("hide");
  if(left>0){d.dataset.go="today";$$("popT").textContent=`오늘 ${left}문항 남았어요`;
    $$("popS").textContent=SUB(S.sub).short+" · 눌러서 바로 시작";}
  else{d.dataset.go="lotto";$$("popT").textContent="오늘 분량 끝! 복권 뽑으러 가기";
    $$("popS").textContent="오늘 푼 문항만큼 당첨 확률이 올라가요";}
  d.classList.remove("hide");
}

/* ── 계획 마법사 ─────────────────────────── */
const DOW=["일","월","화","수","목","금","토"];
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
let W={subs:[],cal:{},off:{},dows:[0,1,2,3,4,5,6],order:"unit",month:new Date()};

function openWizard(){
  W.subs=(S.mySubs||["phys"]).slice();
  W.off=S.offDays?Object.assign({},S.offDays):{};
  W.dows=S.dows?S.dows.slice():[0,1,2,3,4,5,6];
  W.order=S.course==="easy"?"easy":"unit";
  W.month=new Date();
  W.end=S.subs&&S.subs[S.sub]&&S.subs[S.sub].deadline||S.deadline||"";
  let sc=$$("plan");
  if(!sc){sc=document.createElement("section");sc.id="plan";sc.className="screen hide";
    document.querySelector(".app").append(sc);
    try{SCR.push("plan");TITLE.plan="학습 계획";FILL.plan=drawWizard}catch(e){}}
  FILL.plan=drawWizard;
  go("plan");setTimeout(drawWizard,30);
}
window.openWizard=openWizard;

function drawWizard(){
  const sc=$$("plan");if(!sc)return;
  sc.innerHTML=`
   <div class="h1">학습 계획</div>
   <p class="sub">과목을 고르고 끝낼 날짜를 정하면, 쉬는 날을 빼고 하루 분량을 계산해 드려요.</p>

   <div class="card"><div class="h2">1 · 어떤 과목을 학습할까요</div>
     <div class="chips" id="wSub">${SUBJECTS.map(s=>`<button class="chip ${W.subs.includes(s.id)?"on":""}" data-v="${s.id}">${s.name}</button>`).join("")}</div>
     <p class="tiny" style="margin-top:10px">여러 개를 골라도 돼요. 과목마다 따로 계획을 세웁니다.</p>
   </div>

   <div class="card"><div class="h2">2 · 언제까지 1회독을 끝낼까요</div>
     <div id="wCal"></div>
     <p class="tiny" id="wPick" style="margin-top:10px"></p>
   </div>

   <div class="card"><div class="h2">3 · 공부할 요일</div>
     <p class="tiny" style="margin-top:6px">모두 켜져 있어요. 쉬고 싶은 요일을 눌러서 빼세요.</p>
     <div class="chips" id="wDow">${DOW.map((d,i)=>`<button class="chip ${W.dows.includes(i)?"on":""}" data-d="${i}">${d}</button>`).join("")}</div>
   </div>

   <div class="card"><div class="h2">4 · 쉬는 날(Day off)</div>
     <p class="tiny" style="margin-top:6px">달력에서 공부 못 하는 날을 눌러 빼 두세요. 길게 누를 필요 없이 한 번 터치면 돼요.</p>
     <div id="wOff"></div>
   </div>

   <div class="card"><div class="h2">5 · 푸는 순서</div>
     <div class="chips" id="wOrder">
       <button class="chip ${W.order==="unit"?"on":""}" data-o="unit">단원별로 차례차례</button>
       <button class="chip ${W.order==="easy"?"on":""}" data-o="easy">쉬운 문제 먼저 전부</button>
     </div>
   </div>

   <div class="card"><div class="h2">계산 결과</div><div id="wOut" style="margin-top:10px"></div></div>
   <div class="dock"><div class="in"><button class="btn" id="wSave">이 계획으로 시작</button></div></div>`;

  sc.querySelectorAll("#wSub .chip").forEach(b=>b.onclick=()=>{
    const v=b.dataset.v;W.subs.includes(v)?W.subs=W.subs.filter(x=>x!==v):W.subs.push(v);
    if(!W.subs.length)W.subs=[v];drawWizard()});
  sc.querySelectorAll("#wDow .chip").forEach(b=>b.onclick=()=>{
    const i=+b.dataset.d;W.dows.includes(i)?W.dows=W.dows.filter(x=>x!==i):W.dows.push(i);
    if(!W.dows.length)W.dows=[i];drawWizard()});
  sc.querySelectorAll("#wOrder .chip").forEach(b=>b.onclick=()=>{W.order=b.dataset.o;drawWizard()});
  cal($$("wCal"),"end");cal($$("wOff"),"off");
  calc();
  $$("wSave").onclick=saveWizard;
  if(window.revealScan)revealScan(sc);
}

/* 달력 */
function cal(box,mode){
  if(!box)return;
  const m=new Date(W.month),y=m.getFullYear(),mo=m.getMonth();
  const first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate(),today=ymd(new Date());
  box.innerHTML=`<div class="calhead"><button data-mv="-1">‹</button><b>${y}년 ${mo+1}월</b><button data-mv="1">›</button></div>
   <div class="calgrid">${DOW.map(d=>`<span class="cdow">${d}</span>`).join("")}
   ${"<i></i>".repeat(first)}
   ${[...Array(days)].map((_,i)=>{const k=ymd(new Date(y,mo,i+1));
     const sel=mode==="end"?W.end===k:!!W.off[k];
     const past=k<today;
     return `<button class="cday ${sel?"sel":""} ${past?"past":""} ${k===today?"td":""}" data-k="${k}">${i+1}</button>`}).join("")}</div>`;
  box.querySelectorAll("[data-mv]").forEach(b=>b.onclick=()=>{
    W.month=new Date(m.getFullYear(),m.getMonth()+(+b.dataset.mv),1);drawWizard()});
  box.querySelectorAll(".cday").forEach(b=>b.onclick=()=>{
    const k=b.dataset.k;
    if(mode==="end"){W.end=k}else{W.off[k]?delete W.off[k]:W.off[k]=1}
    drawWizard()});
}

/* 계산 : 쉬는 날·요일을 뺀 실제 학습 가능일로 분배 */
function studyDays(end){
  const out=[],s=new Date(),e=new Date(end.replace(/-/g,"/"));
  s.setHours(0,0,0,0);
  for(const d=new Date(s);d<=e;d.setDate(d.getDate()+1)){
    const k=ymd(d);
    if(!W.dows.includes(d.getDay()))continue;
    if(W.off[k])continue;
    out.push(k);
  }
  return out;
}
function qCount(id){const u=SUB(id).units;let n=0;
  u.forEach(x=>x.mids.forEach(m=>m.lessons.forEach(l=>n+=l.qs.length)));return n}

function calc(){
  const out=$$("wOut");if(!out)return;
  if(!W.end)return out.innerHTML='<p class="tiny">2번에서 끝낼 날짜를 먼저 골라 주세요.</p>';
  const days=studyDays(W.end);
  if(!days.length)return out.innerHTML='<p class="tiny">학습할 수 있는 날이 없어요. 요일이나 쉬는 날을 다시 확인해 주세요.</p>';
  const rows=W.subs.map(id=>{
    const tot=qCount(id),per=Math.ceil(tot/days.length);
    return{id,name:SUB(id).name,tot,per};
  });
  const sum=rows.reduce((s,r)=>s+r.per,0);
  const mins=Math.round(sum*0.8);
  out.innerHTML=`<table class="tbl"><tr><th>과목</th><th>전체 문항</th><th>하루</th></tr>
    ${rows.map(r=>`<tr><td>${r.name}</td><td>${r.tot}문항</td><td>${r.per}문항</td></tr>`).join("")}</table>
   <p class="sub" style="font-size:14px;margin-top:14px">
     학습 가능한 날 <b>${days.length}일</b> (쉬는 날 ${Object.keys(W.off).length}일 · 제외 요일 ${7-W.dows.length}개 반영)<br>
     하루 합계 <b>${sum}문항</b> · 약 ${mins}분<br>
     1회독 완료 예정일 <b>${days[days.length-1].replace(/-/g,".")}</b><br>
     순서: ${W.order==="unit"?"단원별로 차례차례":"쉬운 문제 먼저 전부 → 어려운 문제"}</p>`;
}

function saveWizard(){
  if(!W.end)return say("끝낼 날짜를 골라 주세요");
  const days=studyDays(W.end);if(!days.length)return say("학습 가능한 날이 없어요");
  S.mySubs=W.subs.slice();
  S.offDays=Object.assign({},W.off);
  S.dows=W.dows.slice();
  S.course=W.order==="easy"?"easy":"mix";
  S.subs=S.subs||{};
  W.subs.forEach(id=>{
    const tot=qCount(id),per=Math.ceil(tot/days.length);
    const prev=S.subs[id]||{};
    prev.deadline=W.end;prev.plan={per,days:days.length,end:days[days.length-1],total:tot};
    if(prev.pos===undefined)prev.pos={};
    S.subs[id]=prev;
  });
  const cur=W.subs.includes(S.sub)?S.sub:W.subs[0];
  S.daily=Math.ceil(qCount(cur)/days.length);
  S.deadline=W.end;S.plan=S.subs[cur].plan;
  save();setSubject(cur,true);mountBar();
  say("계획을 세웠어요");go("home");
}

/* 홈에 계획 카드 */
function drawPlanCard(){
  const h=$$("home");if(!h||!S)return;
  let c=h.querySelector("#planCard");
  const p=(S.subs&&S.subs[S.sub]&&S.subs[S.sub].plan)||S.plan;
  if(!c){c=document.createElement("div");c.className="card";c.id="planCard";h.append(c)}
  c.innerHTML=p?`<div class="h2">${SUB(S.sub).name} 계획</div>
     <p class="sub" style="font-size:14px;margin-top:8px">하루 ${p.per}문항 · 학습일 ${p.days}일 · 1회독 완료 ${String(p.end).replace(/-/g,".")}</p>
     <button class="btn sec sm" style="margin-top:12px" id="planEdit">계획 다시 짜기</button>`
   :`<div class="h2">아직 계획이 없어요</div>
     <p class="sub" style="font-size:14px;margin-top:8px">과목을 고르고 끝낼 날짜를 정하면 하루 분량을 계산해 드려요.</p>
     <button class="btn sec sm" style="margin-top:12px" id="planEdit">계획 세우기</button>`;
  c.querySelector("#planEdit").onclick=openWizard;
}

addEventListener("load",()=>setTimeout(boot,120));
setTimeout(boot,400);
})();
