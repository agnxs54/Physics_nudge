(()=>{
const css=document.createElement("style");css.textContent=`
.topbar{padding-left:max(48px,env(safe-area-inset-left))!important;padding-right:max(48px,env(safe-area-inset-right))!important}
.back{left:max(48px,env(safe-area-inset-left))!important}
#gachaStage{height:auto!important;min-height:210px}
.prizeStage{overflow:auto}.prizeStage>div{margin:auto}.rays{display:none!important}.prizeArt{margin:0 auto;position:relative!important}
#tutorBubble{left:auto!important;bottom:auto!important;transform:none!important;right:16px;top:70px;max-width:280px;animation:none!important}
.miscon{background:none!important;border-radius:0!important;border:0;border-left:3px solid var(--o);padding:2px 0 2px 12px!important}.miscon .t{letter-spacing:0!important}
.blink{animation:blink 1.1s ease-in-out infinite}@keyframes blink{50%{opacity:.45}}
#accChips{display:grid!important;grid-template-columns:repeat(4,1fr);gap:12px}
#accChips .chip{display:block;padding:0;border:0;background:none;border-radius:0}#accChips i{display:block;aspect-ratio:1;border-radius:6px;margin-bottom:5px}
#accChips .on i{outline:3px solid var(--ink);outline-offset:2px}.seg{display:flex;gap:8px;margin-top:12px}`;
document.head.appendChild(css);
const api=async b=>{const r=await fetch("/api/db",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...b,w:localStorage.prWipe})});const j=await r.json();
  if(j.wipe){localStorage.prWipe=j.wipe;if(Object.values(db().users).some(u=>u.data)){localStorage.removeItem(DBK);location.reload();throw j}return api(b)}
  if(!r.ok)throw j;return j};
const card=h=>{const d=document.createElement("div");d.className="card";d.innerHTML=h;return d};
/* 동기화 */
let pw="",timer;const login=$("goLogin").onclick;
$("inPw").autocomplete="current-password";$("inId").autocomplete="username";
$("goLogin").onclick=async()=>{const id=$("inId").value.trim();pw=$("usePw").checked?$("inPw").value:"";
  if(id&&pw.length>=4){try{const {data}=await api({a:"load",id,pw});
    if(data){const d=db();d.users[id]={pw,data,joined:Date.now()};putDB(d)}}catch(e){if(e.err==="pw")return $("loginMsg").textContent="비밀번호가 맞지 않아요.";toast("동기화 없이 이 기기에 저장해요")}}
  {const d=db(),u=d.users[id];if(u&&!u.pw&&pw){u.pw=pw;putDB(d)}}
  login();push()};
function push(){clearTimeout(timer);timer=setTimeout(()=>{const p=U&&db().users[U].pw;if(p&&p.length>=4&&S)api({a:"save",id:U,pw:p,data:S}).catch(()=>{})},1500)}
const sv=save;save=()=>{sv();push()};
$("goLogin").insertAdjacentHTML("afterend",`<p class="tiny" style="margin-top:14px;text-align:center">비밀번호 4자 이상이면 다른 기기에서도 기록이 이어져요</p>`);
/* 문제 유형 바꾸기 */
const TERMS=[["돌림힘","알짜힘","무게중심","운동량","충격량","가속도","관성"],["운동 에너지","퍼텐셜 에너지","역학적 에너지","열에너지","내부 에너지"],["전기장","자기장","전위차","전류","저항","유도 전류"],["파장","진동수","굴절","간섭","회절","전반사"],["광전 효과","물질파","양자화","에너지 준위","반도체"]];
const rnd=a=>a[Math.random()*a.length|0],mix=a=>a.sort(()=>Math.random()-.5);
function vary(q){
  const x=Math.random();
  if(q.t==="num"&&q.u&&x<.35)return{...q,t:"mc",q:q.q+" 이때 답에 붙는 단위는?",o:mix([...new Set([q.u,...mix(["N","J","W","m/s","m/s²","kg·m/s","N·m","Hz","V","Ω"])])].slice(0,4)),a:null,unitAns:q.u};
  const src=q.t==="ox"&&q.a===0?q.q:q.e;
  for(const g of TERMS){const t=g.find(w=>src.includes(w));
    if(t&&x<.65){const o=mix([t,...mix(g.filter(w=>w!==t)).slice(0,3)]);return{...q,t:"mc",q:"빈칸에 들어갈 말은? "+src.replaceAll(t,"(　　)"),o,a:o.indexOf(t),h:"이 단원의 핵심 개념이에요."}}}
  if(q.t==="mc"&&x>.65){const yes=Math.random()<.5,v=yes?q.o[q.a]:rnd(q.o.filter((_,i)=>i!==q.a));return{...q,t:"ox",q:`‘${q.q}’의 답은 ‘${v}’이다.`,a:yes?0:1}}
  return q}
const start=startSession;startSession=(...a)=>{start(...a);Q=Q.map(q=>{const v=vary(q);if(v.unitAns)v.a=v.o.indexOf(v.unitAns);return v});drawQ()};
/* 손실·이득 문구 비교: 하루마다 한쪽을 보여 주고 선택률을 셈 */
const variant=()=>[...(dkey()+U)].reduce((s,c)=>s+c.charCodeAt(0),0)%2?"loss":"gain";
function count(place,e){const k=`${place}:${variant()}:${e}`;S.nlog=S.nlog||{};if(S.nlog[k]===dkey())return;S.nlog[k]=dkey();save();api({a:"log",k}).catch(()=>{})}
const home=FILL.home;
FILL.home=()=>{home();$("lossBox")?.remove();const n=S.log[dkey()]||0,L=variant()==="loss",s=streak();
  const msg=n>=S.daily?(L?"지금 멈추면 방금 배운 걸 굳힐 기회를 놓쳐요.":"3문항 더 풀면 방금 배운 게 더 오래 남아요."):(L?(s?`오늘 안 풀면 ${s}일 연속 기록이 사라져요.`:"오늘 안 풀면 어제 배운 것부터 흐려져요."):(s?`오늘 풀면 ${s+1}일 연속 기록이 돼요.`:"오늘 풀면 새 연속 기록이 시작돼요."));
  const d=card(`${n>=S.daily?'<div class="h2">오늘 몫 완료</div>':""}<p class="sub">${msg}</p><button class="btn blink" style="margin-top:10px">${n>=S.daily?"3문항 더 풀기":"지금 풀기"}</button>`);d.id="lossBox";
  d.querySelector("button").onclick=()=>{count("home","click");openQuiz(3)};$("home").prepend(d);count("home","show")};
const done=renderDone;renderDone=()=>{done();const L=variant()==="loss",m=$("moreBtn"),go3=m.onclick;
  m.classList.add("blink");m.textContent=L?"안 풀면 놓치는 3문항 풀기":"3문항 더 풀고 실력 올리기";m.onclick=()=>{count("done","click");go3()};count("done","show")};
["wCoin","wXp"].forEach(i=>$(i).onclick=()=>go("shop"));
/* 레벨 목록 + 복권 */
const ODDS=[[1,500],[5,150],[14,60],[30,20],[50,0]];
const shop=FILL.shop;FILL.shop=()=>{shop();
  if(S.lotto&&S.lotto.day!==dkey()){let x=Math.random()*100,w=0;for(const[p,c]of ODDS){if((x-=p)<0){w=c;break}}S.coin+=w;S.last=w;if(w)got(`복권 당첨 ${w}코인`);delete S.lotto;save();drawWallet();toast(w?`복권 당첨! ${w}코인`:"어제 복권은 꽝이에요")}
  $("lottoBox")?.remove();const d=card(`<div class="h2">복권 30코인</div><p class="sub">${ODDS.map(([p,c])=>`${c?c+"코인":"꽝"} ${p}%`).join(", ")}<br>결과는 내일 상점에서 열려요. 하루 한 장.</p><button class="btn" style="margin-top:10px" ${S.lotto?"disabled":""}>${S.lotto?"내일 결과 확인":"사기"}</button>`);d.id="lottoBox";
  d.querySelector("button").onclick=()=>{if(S.coin<30)return toast("코인이 부족해요");S.coin-=30;S.lotto={day:dkey()};save();drawWallet();FILL.shop()};$("shop").appendChild(d);
  const n=$("lvName");n.textContent+=" ›";n.parentElement.onclick=()=>{const l=lvOf(S.xp);let m=$("lvList");if(m)return m.remove();m=card(LVNAME.map((v,i)=>`<p style="padding:6px 0;${i+1===l?"font-weight:800;color:var(--a)":""}">Lv.${i+1} ${v} <span class="tiny">${xpFor(i+1)} XP${i+1===l?" · 지금":i===l?` · ${xpFor(i+1)-S.xp} XP 남음`:""}</span></p>`).join(""));m.id="lvList";n.closest(".card")?.after(m)}};
/* 함께 / AI 나누기 + 코인 대결 */
const sec=$("friends"),ai=$("rivalGrid").closest(".card");
const seg=document.createElement("div");seg.className="seg";seg.innerHTML=`<button class="chip">친구와 함께</button><button class="chip">AI 대결</button>`;sec.children[0].after(seg);
const bet=card(`<div class="h2">코인 걸고 대결</div><p class="sub">5문제를 각자 풀고, 더 많이 맞힌 사람이 건 코인을 모두 가져가요.</p><input class="fld" id="stake" type="number" min="1" placeholder="걸 코인"><button class="btn" id="mkRoom" style="margin:8px 0">방 만들기</button><input class="fld" id="roomIn" placeholder="받은 방 코드"><button class="btn sec" id="joinRoom" style="margin-top:8px">참가하기</button><p class="sub" id="betMsg"></p>`);sec.appendChild(bet);
const tab=n=>{[...sec.children].forEach(c=>{if(c.classList.contains("card"))c.classList.toggle("hide",(c===ai)!==(n===1))});[...seg.children].forEach((b,i)=>b.classList.toggle("on",i===n))};
[...seg.children].forEach((b,i)=>b.onclick=()=>tab(i));
const fr=FILL.friends;FILL.friends=()=>{fr();tab(0);friends()};
async function friends(){
  let st=$("syncState");if(!st){st=document.createElement("p");st.id="syncState";st.className="sub";seg.after(st)}
  const p=db().users[U].pw;
  if(!p||p.length<4)st.textContent="내 기록이 서버에 안 올라가요. 로그아웃하고 비밀번호 4자 이상으로 다시 로그인해 주세요.";
  else try{await api({a:"save",id:U,pw:p,data:S});st.textContent="내 기록 서버 저장됨"}catch(e){st.textContent=e.err==="nodb"?"서버에 DB가 연결되지 않았어요. Vercel에서 Redeploy해 주세요.":e.err==="pw"?"서버의 비밀번호와 달라요.":"서버 연결 실패: api/db.js가 올라갔는지 확인해 주세요."}for(const code of S.friends){try{const f=await api({a:"friend",code,day:dkey()});const row=$("friendList").querySelector(`[data-rm="${code}"]`)?.closest(".frow")||[...$("friendList").querySelectorAll(".frow")].find(x=>x.textContent.includes(code));if(!row)continue;if(!f.n){const t=row.querySelector(".tiny");if(t)t.textContent="서버에 기록이 없어요. 친구가 비밀번호 4자 이상으로 다시 로그인해야 해요.";continue}
  row.innerHTML=`<div class="ava"></div><div class="fi"><div class="fn"></div><div class="tiny">오늘 ${f.today}문항, ${f.days}일 실천, ${f.sv}/${TOTQ}문항</div><div class="bar" style="margin-top:7px;height:6px"><i style="width:${Math.min(100,f.sv/TOTQ*100)}%"></i></div></div><button class="btn sec sm">삭제</button>`;
  row.querySelector(".ava").textContent=f.n[0];row.querySelector(".fn").textContent=f.n;
  row.querySelector("button").onclick=()=>{S.friends=S.friends.filter(c=>c!==code);save();FILL.friends()}}catch(e){}}}
const add=$("addFriend").onclick;$("addFriend").onclick=()=>{add();friends()};
let duel=null;
async function enter(room,stake,f){
  if(!(stake>0)||S.coin<stake)return toast("코인을 확인해 주세요");
  try{const {ok}=await api({a:"set",room,f,v:{n:U,stake}});if(!ok)return toast("이미 찬 방이에요")}catch(e){return toast("서버 DB를 연결해야 해요")}
  S.coin-=stake;S.duel={room,stake,f};save();drawWallet();duel=S.duel;alert(`방 코드 ${room}\n친구에게 알려 주세요. 5문제를 시작해요.`);openQuiz(5)}
$("mkRoom").onclick=()=>enter(Math.random().toString(36).slice(2,7).toUpperCase(),Math.floor(+$("stake").value),"A");
$("joinRoom").onclick=async()=>{const room=$("roomIn").value.trim().toUpperCase();try{const o=await api({a:"get",room});if(!o.A)return toast("없는 방이에요");if(confirm(`${o.A.n}님과 ${o.A.stake}코인 대결할까요?`))enter(room,o.A.stake,"B")}catch(e){toast("서버 DB를 연결해야 해요")}};
const fin=finishSession;finishSession=()=>{if(duel){api({a:"set",room:duel.room,f:"s"+duel.f,v:sess.f}).then(poll);duel=null}fin()};
async function poll(){const d=S&&S.duel;if(!d)return;try{const o=await api({a:"get",room:d.room});if(o.sA==null||o.sB==null||!S.duel)return;
  const me=o["s"+d.f],you=o[d.f==="A"?"sB":"sA"];S.coin+=me>you?d.stake*2:me===you?d.stake:0;delete S.duel;if(me>=you)got(me>you?`대결 승리 ${d.stake*2}코인`:`대결 무승부, ${d.stake}코인 돌려받음`);save();drawWallet();toast(me>you?`이겼어요! ${d.stake*2}코인 획득`:me===you?"비겨서 돌려받았어요":"졌어요. 건 코인이 넘어갔어요")}catch(e){}}
setInterval(poll,5000);
/* 테마 색 사각형 + 매일 알림 */
const set=FILL.setting;
FILL.setting=()=>{set();$("accChips").querySelectorAll(".chip").forEach(b=>{if(!b.querySelector("i"))b.innerHTML=`<i style="background:${ACOL[b.dataset.v]}"></i>${b.textContent}`});
  if(!$("icsBtn")){$("setTime").insertAdjacentHTML("afterend",`<button class="btn sec sm" id="icsBtn" style="margin-top:8px">캘린더에 매일 알림 넣기</button>`);
  $("icsBtn").onclick=()=>{const t=(S.time||"07:40").replace(":","")+"00",d=dkey().split("-").map(x=>x.padStart(2,"0")).join("");
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:physrun\r\nBEGIN:VEVENT\r\nUID:physrun-daily\r\nDTSTAMP:${d}T000000Z\r\nDTSTART:${d}T${t}\r\nRRULE:FREQ=DAILY\r\nSUMMARY:오늘 안 풀면 연속 기록이 끊겨요\r\nURL:${location.origin}\r\nBEGIN:VALARM\r\nTRIGGER:PT0M\r\nACTION:DISPLAY\r\nDESCRIPTION:물리 런\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`],{type:"text/calendar"}));a.download="physics-run.ics";a.click()}}};
/* 효과음: 버튼 터치 */
document.addEventListener("click",e=>{if(S&&S.sound&&e.target.closest("button,.walchip"))beep(660,.04,"triangle",.05)},true);
$("admLink").onclick=()=>location.href="admin.html";
async function gift(){const p=U&&db().users[U].pw;if(!S||!p||p.length<4||document.hidden||!$("quiz").classList.contains("hide"))return;
  try{const {coin}=await api({a:"gift",id:U,pw:p});if(coin){S.coin+=coin;save();drawWallet();bumpWallet();sfx.win();got(`관리자에게 ${coin}코인`);toast(`관리자에게 ${coin}코인을 받았어요!`)}}catch(e){}}
setInterval(gift,8000);
/* 받은 내역 + 학습 통계 */
const got=text=>{S.hist=[{t:Date.now(),text},...(S.hist||[])].slice(0,100);save()};
PRIZES.forEach(p=>{const f=p.fx;p.fx=(...a)=>{const r=f(...a);got("선물: "+(typeof r==="string"?r:p.name));return r}});
const ck=check;check=()=>{const q=Q[qi],ok=q.t==="num"?Math.abs(sel-q.a)<1e-6:sel===q.a,n=new Date();ck();
  S.tl=S.tl||{};(S.tl[dkey()]=S.tl[dkey()]||[]).push((n.getHours()*60+n.getMinutes())*2+(ok?1:0));
  Object.keys(S.tl).slice(0,-70).forEach(k=>delete S.tl[k]);save()};
const key=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const day=(y,m,d)=>new Date(y,m,d);
const sum=(from,to)=>{let n=0,days=0;for(const d=new Date(from);d<=to;d.setDate(d.getDate()+1)){const c=S.log[key(d)]||0;n+=c;if(c)days++}return{n,days}};
function stats(){
  const now=new Date(),y=now.getFullYear(),m=now.getMonth(),d=now.getDate(),min=now.getHours()*60+now.getMinutes();
  const at=o=>day(y,m,d+o),lm=day(y,m-1,Math.min(d,day(y,m,0).getDate()));
  const by=x=>{const k=key(x),l=(S.tl||{})[k];return l?l.filter(v=>(v>>1)<=min).length+"문항":S.log[k]?"시각 기록 전":"0문항"};
  const table=(head,rows)=>`<table style="width:100%;border-collapse:collapse;margin-top:8px;font-size:14px"><tr>${head.map(h=>`<th style="text-align:left;padding:6px 2px">${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td style="border-top:1px solid var(--line);padding:6px 2px">${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const mon=-((now.getDay()+6)%7);
  const range=(label,a,b)=>{const s=sum(a,b),t=Object.entries(S.tl||{}).filter(([k])=>{const x=new Date(k.replace(/-/g,"/"));return x>=a&&x<=b}).flatMap(e=>e[1]);
    return[label,s.n+"문항",s.days+"일",s.days?Math.round(s.n/s.days)+"문항":"0문항",t.length?Math.round(t.filter(v=>v&1).length/t.length*100)+"%":"기록 전"]};
  const week=[...Array(7)].map((_,i)=>{const x=at(i-6);return[x,S.log[key(x)]||0]}),max=Math.max(1,...week.map(w=>w[1]));
  const box=card(`<div class="h2">같은 시각까지 비교</div>${table(["날","이 시각까지","하루 전체"],[["오늘",at(0)],["어제",at(-1)],["지난주 같은 요일",at(-7)],["지난달 같은 날",lm]].map(([l,x])=>[l,by(x),(S.log[key(x)]||0)+"문항"]))}`);
  const box2=card(`<div class="h2">주간·월간</div>${table(["기간","푼 문제","실천","하루 평균","정답률"],[range("이번 주",at(mon),at(0)),range("지난주",at(mon-7),at(mon-1)),range("지난주 이때까지",at(mon-7),at(-7)),range("이번 달",day(y,m,1),at(0)),range("지난달",day(y,m-1,1),day(y,m,0)),range("지난달 이날까지",day(y,m-1,1),lm)])}`);
  const box3=card(`<div class="h2">최근 7일</div>${week.map(([x,n])=>`<div style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:13px"><span style="width:44px">${x.getMonth()+1}/${x.getDate()}</span><i style="height:12px;background:var(--a);width:${n/max*65}%"></i>${n}</div>`).join("")}`);
  const box4=card(`<div class="h2">받은 내역</div>${(S.hist||[]).length?S.hist.slice(0,30).map(h=>`<p style="font-size:14px;padding:6px 0;border-top:1px solid var(--line)">${new Date(h.t).toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"numeric",minute:"2-digit"})} ${h.text}</p>`).join(""):'<p class="sub">아직 받은 게 없어요. 지금부터 받는 것이 여기에 쌓여요.</p>'}`);
  const w=document.createElement("div");w.id="statBox";w.append(box,box2,box3,...more(at,sum,table,mon),box4);return w}
function more(at,sum,table,mon){
  const now=new Date(),y=now.getFullYear(),m=now.getMonth(),keys=n=>[...Array(n)].map((_,i)=>key(at(-i))),n=x=>S.log[key(x)]||0;
  const sets=[keys(1),keys(1-mon),keys(30)];
  const rank=card(`<div class="h2">앱 안에서 내 위치</div><p class="sub">불러오는 중</p>`);
  api({a:"rank",sets}).then(({out})=>{rank.innerHTML=`<div class="h2">앱 안에서 내 위치</div>`+(out.length<2?'<p class="sub">비교할 사람이 아직 없어요. 친구가 비밀번호로 로그인하면 보여요.</p>':table(["기간","내 문항","순위","한 등수 올리려면"],["오늘","이번 주","최근 30일"].map((l,i)=>{const me=sets[i].reduce((s,k)=>s+(S.log[k]||0),0),up=out.map(o=>o[i]).filter(v=>v>me);
    return[l,me,`${out.length}명 중 ${up.length+1}등`,up.length?`${Math.min(...up)-me+1}문항 더`:"지금 1등"]})))}).catch(()=>rank.remove());
  const first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),top=Math.max(1,...[...Array(days)].map((_,i)=>n(new Date(y,m,i+1))));
  const cal=card(`<div class="h2">${m+1}월 달력</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:8px;text-align:center;font-size:12px">${[..."월화수목금토일"].map(d=>`<b>${d}</b>`).join("")}${"<i></i>".repeat(first)}${[...Array(days)].map((_,i)=>{const c=n(new Date(y,m,i+1));return`<div style="padding:5px 0;border-radius:4px;background:color-mix(in srgb,var(--a) ${c?25+c/top*70:0}%,var(--card2))">${i+1}<br>${c||"·"}</div>`}).join("")}</div>`);
  const bars=(title,labels,vals,note="")=>{const t=Math.max(1,...vals);return card(`<div class="h2">${title}</div><div style="display:flex;gap:3px;align-items:flex-end;height:120px;margin-top:10px">${vals.map(v=>`<i title="${v}" style="flex:1;height:${v/t*100}%;background:var(--a)"></i>`).join("")}</div><div style="display:flex;gap:3px;font-size:11px;text-align:center">${labels.map(l=>`<span style="flex:1">${l}</span>`).join("")}</div><p class="sub" style="font-size:13px">${note}</p>`)};
  const wd=[0,0,0,0,0,0,0];for(let i=0;i<28;i++){const x=at(-i);wd[(x.getDay()+6)%7]+=n(x)/4}
  const trend=[...Array(30)].map((_,i)=>n(at(i-29)));let acc=0;const cum=trend.map(v=>acc+=v);
  let run=0,best=0,cur=0;for(let i=-365;i<=0;i++){run=n(at(i))?run+1:0;best=Math.max(best,run);if(run||i<0)cur=run}
  const hours=Array(24).fill(0),sess=[0,0,0,0];
  Object.values(S.tl||{}).forEach(l=>{let c=0,last=null;l.map(v=>v>>1).forEach(t=>{hours[t/60|0]++;if(last!==null&&t-last>10){sess[c<=3?0:c<=5?1:c<=10?2:3]++;c=0}c++;last=t});if(c)sess[c<=3?0:c<=5?1:c<=10?2:3]++});
  const goal=card(`<div class="h2">꾸준함</div><p class="sub">지금 ${cur}일 연속, 최고 ${best}일.${n(at(0))?"":cur?` 오늘 안 풀면 ${cur}일 기록이 끊겨요.`:" 오늘 안 풀면 연속 기록이 0일에 머물러요."}</p>`);
  return[rank,goal,cal,bars("요일별 평균 (최근 4주)",[..."월화수목금토일"],wd),bars("최근 30일 누적",["30일 전","오늘"],cum,`모두 ${acc}문항`),
    bars("하루 리듬",["0시","6시","12시","18시","23시"],hours,"문제를 푼 시각이에요."),bars("한 번에 푼 문항",["1-3","4-5","6-10","11+"],sess,"10분 넘게 쉬면 새로 셉니다.")]}
const rec=FILL.record;FILL.record=()=>{rec();$("statBox")?.remove();$("record").appendChild(stats())};
if(U&&S){push();gift();go("home",false);const p=db().users[U].pw;if(p&&p.length>=4)api({a:"load",id:U,pw:p}).then(({data})=>{if(data&&data.xp>S.xp){S=Object.assign({},DEF,data);save();go("home",false)}}).catch(()=>{})}
})();
