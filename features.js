(()=>{
/* 복권: 산 날 푼 문제가 많을수록 당첨 확률 상승 (30문제에서 최대: 50% → 80%) */
const BASE=[[1,500],[5,150],[14,60],[30,20]],PRICE=30;
const winRate=n=>50+Math.min(n,30);
const draw=n=>{let x=Math.random()*100,k=winRate(n)/50;for(const[p,c]of BASE){if((x-=p*k)<0)return c}return 0};
const goLotto=()=>{go("shop");setTimeout(()=>$("lottoNew")?.scrollIntoView({block:"start",behavior:"smooth"}),100)};
const shop=FILL.shop;FILL.shop=()=>{
  if(S.lotto&&S.lotto.day!==dkey()){const w=draw(S.log[S.lotto.day]||0);S.coin+=w;delete S.lotto;
    if(w)S.hist=[{t:Date.now(),text:`복권 당첨 ${w}코인`},...(S.hist||[])].slice(0,100);
    save();drawWallet();toast(w?`복권 당첨! ${w}코인`:"이번 복권은 꽝이에요")}
  shop();$("lottoBox")?.remove();$("lottoNew")?.remove();
  const n=S.log[dkey()]||0,d=document.createElement("div");d.id="lottoNew";d.className="card";
  d.innerHTML=`<div class="h2">오늘의 복권</div><p class="sub">문제를 풀수록 당첨 확률이 올라가요</p>
   <div class="deck">${'<div class="tk">PHYSICS RUN<b>500코인</b><span>1등 당첨금</span></div>'.repeat(3)}</div>
   <div class="row"><span class="sub">지금 당첨 확률</span><b style="font-size:24px">${winRate(n)}%</b></div>
   <div class="meter"><i style="width:${winRate(n)}%"></i></div>
   <p class="tiny">오늘 ${n}문제 · 1문제마다 +1%, 최대 80%. 산 뒤에 푼 문제도 반영돼요.</p>
   <button class="btn" style="margin-top:12px" ${S.lotto?"disabled":""}>${S.lotto?"구매 완료 · 내일 결과 확인":"30코인으로 복권 사기"}</button>`;
  d.querySelector("button").onclick=()=>{if(S.coin<PRICE)return toast("코인이 부족해요");S.coin-=PRICE;S.lotto={day:dkey()};save();drawWallet();FILL.shop()};
  const h=$("shop").firstElementChild;h?h.after(d):$("shop").append(d);
};
/* 홈 상단 복권 배너 */
const home=FILL.home;FILL.home=()=>{home();$("lottoAd")?.remove();const b=document.createElement("button");b.id="lottoAd";b.className="card";
  b.style.cssText="display:block;width:100%;text-align:left";
  b.innerHTML=`<div class="row"><b>오늘의 복권 · 1등 500코인</b><b>${winRate(S.log[dkey()]||0)}%</b></div><p class="tiny">문제를 풀수록 확률이 올라가요. 눌러서 보기</p>`;
  b.onclick=goLotto;$("home").prepend(b)};
/* 선물: 누적 20문제마다 불꽃에서 바로 */
startGacha=()=>{const NEED=20;S.gs=(S.gs||0)+sess.s;const st=$("gachaStage"),msg=$("gachaMsg");
  if(S.gs<NEED){save();st.innerHTML=`<div class="meter"><i style="width:${S.gs/NEED*100}%"></i></div>`;msg.textContent=`선물까지 ${NEED-S.gs}문제 남았어요`;return}
  S.gs-=NEED;save();
  st.innerHTML='<svg class="flame" viewBox="0 0 90 110"><path d="M45 4C55 30 84 44 82 72 80 96 64 106 45 106S10 96 8 72C7 54 20 42 27 30c2 12 7 18 13 20C34 32 40 16 45 4Z" fill="#ff7a2f"/><path d="M45 56c10 13 20 20 19 33-1 10-9 16-19 16s-19-6-19-16c-1-13 11-20 19-33Z" fill="#ffd60a"/></svg>';
  msg.textContent="선물이 나와요";setTimeout(()=>{if(st.isConnected){st.innerHTML="";openHalves()}},1200)};
/* 기록: 받은 내역을 표로 */
const rec=FILL.record;FILL.record=()=>{rec();const c=[...$("record").querySelectorAll(".card")].find(c=>c.querySelector(".h2")?.textContent==="받은 내역");
  if(!c||!(S.hist||[]).length)return;
  c.innerHTML=`<div class="h2">받은 내역</div><table class="tbl"><tr><th>날짜</th><th>받은 것</th></tr>${S.hist.slice(0,30).map(h=>`<tr><td>${new Date(h.t).getMonth()+1}/${new Date(h.t).getDate()}</td><td></td></tr>`).join("")}</table>`;
  c.querySelectorAll("td:last-child").forEach((td,i)=>td.textContent=S.hist[i].text)};
/* 앱을 닫아도 오는 알림: 캘린더 반복 일정 */
const set=FILL.setting;FILL.setting=()=>{set();$("icsBox")?.remove();const d=document.createElement("div");d.id="icsBox";d.className="card";
  d.innerHTML=`<div class="h2">앱을 닫아도 알림 받기</div><p class="sub">매일 ${S.time||"07:40"}에 울리는 일정을 캘린더에 넣어요</p><button class="btn" style="margin-top:12px">캘린더에 알림 추가</button>`;
  d.querySelector("button").onclick=()=>{const t=(S.time||"07:40").replace(":","")+"00",day=new Date().toLocaleDateString("sv").replace(/-/g,"");
    const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//physicsrun//KO","BEGIN:VEVENT","UID:physrun-daily@nudgify54","DTSTAMP:"+day+"T000000Z","DTSTART:"+day+"T"+t,"DURATION:PT5M","RRULE:FREQ=DAILY","SUMMARY:PHYSICS RUN 5분","URL:"+location.origin,"BEGIN:VALARM","TRIGGER:PT0S","ACTION:DISPLAY","DESCRIPTION:물리 문제 풀 시간","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="physicsrun.ics";a.click()};
  $("setting").append(d)};
if(U&&S&&!$("home").classList.contains("hide"))FILL.home();
})();
