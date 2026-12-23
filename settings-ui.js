/* 설정 화면 재작성 · v13
   이전 설정 화면의 이벤트 꼬임/중복 삽입/깨짐을 없애기 위해
   설정 섹션 전체를 이 파일에서 다시 그리고, 모든 핸들러를 여기서만 바인딩합니다. */
(()=>{
const $$=id=>document.getElementById(id);
const sec=$$("setting");if(!sec)return;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const say=m=>{try{toast(m)}catch(e){}};

/* 과거 버전이 설정 화면에 끼워 넣던 조각들을 무력화 */
try{FILL.setting=render}catch(e){}

function row(label,inner){return `<label class="lbl">${label}</label>${inner}`}

function render(){
  try{build()}catch(e){
    sec.innerHTML=`<div class="h1">설정</div><div class="card"><p class="sub">설정을 여는 중 문제가 생겼어요.</p>
      <button class="btn sec sm" style="margin-top:12px" onclick="location.reload()">새로고침</button></div>`;
    console.error(e);
  }
}

function build(){
  const S0=window.S||{};
  sec.innerHTML=`
  <div class="h1">설정</div>

  <div class="card">
    <div class="h2">학습</div>
    ${row("하루 분량",`<select class="fld" id="stDaily">${[3,5,7,10,15].map(n=>`<option value="${n}">${n}문항</option>`).join("")}</select>`)}
    ${row("상황 단서",`<input class="fld" id="stCue" placeholder="예: 아침에 지하철을 타면">`)}
    ${row("시간",`<input class="fld" id="stTime" type="time">`)}
    ${row("장소",`<input class="fld" id="stPlace" placeholder="예: 학교 자습실">`)}
    ${row("문제 순서",`<select class="fld" id="stCourse">
      <option value="mix">단원마다 쉬운 문제 → 어려운 문제</option>
      <option value="easy">전체 쉬운 문제 먼저, 그다음 어려운 문제</option>
      <option value="hard">어려운 문제 위주로</option></select>`)}
  </div>

  <div class="card">
    <div class="h2">목표 기한</div>
    <p class="tiny" style="margin-top:8px">끝내고 싶은 날을 정하면 그날까지 계획을 짜 드려요.</p>
    <input class="fld" id="stDeadline" type="date">
    <div id="stPlan" style="margin-top:12px"></div>
  </div>

  <div class="card">
    <div class="h2">튜터</div>
    <div class="shopgrid" id="stTutor" style="grid-template-columns:repeat(3,1fr);margin-top:12px"></div>
    <div class="sw"><div style="font-size:15px">문제 풀 때 응원</div><input type="checkbox" id="stCheer"></div>
    <div class="sw"><div style="font-size:15px">가끔 깜짝 문제 내기</div><input type="checkbox" id="stPop"></div>
  </div>

  <div class="card">
    <div class="h2">알림</div>
    <div class="sw"><div style="font-size:15px">정한 시간에 한 번</div><input type="checkbox" id="stAlarm"></div>
    <div class="sw"><div style="font-size:15px">저장한 장소 근처일 때</div><input type="checkbox" id="stGeo"></div>
    <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">
      <button class="btn sec sm" id="stGeoSave">현재 위치 저장</button>
      <button class="btn sec sm" id="stIcs">캘린더에 매일 알림 넣기</button>
      <span class="tiny" id="stGeoState"></span>
    </div>
  </div>

  <div class="card">
    <div class="h2">화면</div>
    ${row("밝기",`<div class="chips" id="stMode">
      <button class="chip" data-v="auto">기기 설정</button>
      <button class="chip" data-v="light">화이트</button>
      <button class="chip" data-v="dark">블랙</button></div>`)}
    ${row("테마 색",`<div class="chips" id="stAcc"></div>`)}
    <div class="sw" style="margin-top:8px"><div style="font-size:15px">게임 요소 보기</div><input type="checkbox" id="stGame"></div>
    <div class="sw"><div style="font-size:15px">효과음</div><input type="checkbox" id="stSound"></div>
  </div>

  <div class="card">
    <div class="h2">앱으로 쓰기</div>
    <p class="sub" style="font-size:14px;margin-top:8px" id="stPwa"></p>
    <button class="btn sec sm" id="stInstall" style="margin-top:12px">홈 화면에 추가</button>
  </div>

  <div class="card">
    <div class="row"><div class="sub" id="stWho"></div>
      <button class="btn sec sm" id="stLogout">로그아웃</button></div>
    <button class="btn sec sm" id="stReset" style="margin-top:12px">내 기록 모두 지우기</button>
    <p class="tiny" id="stVer" style="margin-top:14px"></p>
  </div>

  <div class="dock"><div class="in"><button class="btn" id="stSave">저장</button></div></div>`;

  /* 값 채우기 */
  const set=(id,v)=>{const el=$$(id);if(el!=null&&v!=null)el.value=v};
  const chk=(id,v)=>{const el=$$(id);if(el)el.checked=!!v};
  set("stDaily",S0.daily||5);set("stCue",S0.cue||"");set("stTime",S0.time||"07:40");
  set("stPlace",S0.place||"");set("stCourse",S0.course||"mix");set("stDeadline",S0.deadline||"");
  chk("stAlarm",S0.alarm);chk("stGeo",S0.geo);chk("stGame",S0.game);chk("stSound",S0.sound);
  chk("stCheer",S0.cheer);chk("stPop",S0.pop);
  $$("stGeoState").textContent=S0.loc?"위치 저장됨":"저장된 위치 없음";
  $$("stWho").textContent=(typeof U!=="undefined"&&U)?U:"";
  $$("stVer").textContent=`버전 ${typeof VER!=="undefined"?VER:"-"} · 문항 ${typeof TOTQ!=="undefined"?TOTQ:"-"}개 · ${navigator.onLine?"온라인":"오프라인"}`;
  const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  $$("stPwa").textContent=standalone?"이미 앱처럼 쓰고 있어요.":"홈 화면에 추가하면 앱처럼 열려요.";
  $$("stInstall").classList.toggle("hide",!!standalone);
  drawPlan(S0.deadline);

  /* 튜터 */
  try{
    $$("stTutor").innerHTML=TUTORS.map(t=>`<button class="item ${S0.tutor===t.id?"eq":""}" data-t="${t.id}">
      <div class="pv">${tutorSVG(50,t.id)}</div><div class="nm">${esc(t.name)}</div><div class="tiny">${esc(t.tag)}</div></button>`).join("");
    $$("stTutor").querySelectorAll("[data-t]").forEach(el=>el.onclick=()=>{
      S.tutor=el.dataset.t;save();build();
      try{showTutor(CHEER[Math.floor(Math.random()*CHEER.length)],2000)}catch(e){}});
  }catch(e){$$("stTutor").innerHTML='<p class="tiny">튜터 목록을 불러오지 못했어요.</p>'}

  /* 밝기 · 테마색 : 누르는 즉시 반영 */
  $$("stMode").querySelectorAll(".chip").forEach(c=>{
    c.classList.toggle("on",(S0.mode||"auto")===c.dataset.v);
    c.onclick=()=>{S.mode=c.dataset.v;save();applyTheme();build()}});
  $$("stAcc").innerHTML=ACCENTS.map(([id,nm])=>`<button class="chip ${S0.acc===id?"on":""}" data-v="${id}">
    <i style="display:inline-block;width:11px;height:11px;margin-right:8px;vertical-align:-1px;background:${ACOL[id]||"#888"}"></i>${esc(nm)}</button>`).join("");
  $$("stAcc").querySelectorAll(".chip").forEach(c=>c.onclick=()=>{
    S.acc=c.dataset.v;save();applyTheme();build();try{vib(8)}catch(e){}});

  /* 기한 미리보기 */
  $$("stDeadline").onchange=e=>drawPlan(e.target.value);

  /* 알림 */
  $$("stAlarm").onchange=async e=>{
    if(!e.target.checked)return;
    if(!("Notification" in window)){e.target.checked=false;return say("이 브라우저는 알림을 지원하지 않아요")}
    try{const p=await Notification.requestPermission();
      if(p!=="granted"){e.target.checked=false;return say("알림 권한이 꺼져 있어요")}
      say("매일 "+($$("stTime").value||"07:40")+"에 한 번 알려 줄게요")}catch(err){e.target.checked=false}};
  $$("stGeoSave").onclick=()=>{
    if(!navigator.geolocation)return say("이 기기는 위치를 쓸 수 없어요");
    $$("stGeoState").textContent="확인 중…";
    navigator.geolocation.getCurrentPosition(p=>{
      S.loc={lat:p.coords.latitude,lng:p.coords.longitude};save();
      $$("stGeoState").textContent="위치 저장됨";say("현재 위치를 저장했어요")},
      ()=>{$$("stGeoState").textContent="권한이 꺼져 있어요"},{timeout:9000});
  };
  $$("stIcs").onclick=()=>{
    const t=(($$("stTime").value)||"07:40").replace(":","")+"00";
    const n=new Date(),d=n.getFullYear()+String(n.getMonth()+1).padStart(2,"0")+String(n.getDate()).padStart(2,"0");
    const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//nudgify54//physics-run","BEGIN:VEVENT",
      "UID:physrun-daily@nudgify54","DTSTAMP:"+d+"T000000Z","DTSTART:"+d+"T"+t,"RRULE:FREQ=DAILY",
      "SUMMARY:오늘의 물리 5분","URL:"+location.origin,"BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY",
      "DESCRIPTION:문제 풀 시간","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
    a.download="physics-run.ics";a.click();
  };

  /* 설치 · 계정 */
  $$("stInstall").onclick=()=>{
    if(window.deferredPrompt){try{deferredPrompt.prompt()}catch(e){}window.deferredPrompt=null;return}
    say(/iPhone|iPad/.test(navigator.userAgent)?"Safari 공유 → 홈 화면에 추가":"브라우저 메뉴에서 '앱 설치'를 눌러 주세요");
  };
  $$("stLogout").onclick=()=>{try{const d=db();d.last=null;putDB(d)}catch(e){}location.hash="";location.reload()};
  $$("stReset").onclick=()=>{if(!confirm("내 기록이 모두 지워져요. 계속할까요?"))return;
    try{const d=db();d.users[U].data=null;putDB(d)}catch(e){}location.hash="";location.reload()};

  /* 저장 */
  $$("stSave").onclick=()=>{
    try{
      S.daily=+$$("stDaily").value||S.daily;
      S.cue=$$("stCue").value.trim()||S.cue;
      S.time=$$("stTime").value||S.time;
      S.place=$$("stPlace").value.trim()||S.place;
      S.course=$$("stCourse").value;
      S.alarm=$$("stAlarm").checked;
      S.geo=$$("stGeo").checked&&!!S.loc;
      S.game=$$("stGame").checked;
      S.sound=$$("stSound").checked;
      S.cheer=$$("stCheer").checked;
      S.pop=$$("stPop").checked;
      S.deadline=$$("stDeadline").value||"";
      S.plan=S.deadline?makePlan(S.deadline):null;
      save();applyTheme();say("저장했어요");
      if($$("stGeo").checked&&!S.loc)say("위치를 먼저 저장해 주세요");
      setTimeout(()=>{try{go("home")}catch(e){}},260);
    }catch(e){console.error(e);say("저장 중 문제가 생겼어요")}
  };

  if(window.revealScan)revealScan(sec);
}

function drawPlan(v){
  const box=$$("stPlan");if(!box)return;
  try{const p=v?makePlan(v):null;
    box.innerHTML=p?`<p class="sub" style="font-size:14px">${planText(p)}</p>`:'<p class="tiny">날짜를 고르면 계획이 보여요.</p>'}
  catch(e){box.innerHTML=""}
}

/* FILL을 최종적으로 이 렌더러로 고정 (다른 스크립트가 덮어쓴 뒤 실행) */
try{FILL.setting=render;FILL.setting0=render}catch(e){}
addEventListener("load",()=>{try{FILL.setting=render}catch(e){}});
})();
