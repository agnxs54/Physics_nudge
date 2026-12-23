/* 개념 시각화 · v13
   개념 탭의 각 소단원에 '움직이는 설명'을 붙입니다.
   캔버스는 무채색만 사용하고 강조색은 var(--a)를 따라갑니다. */
(()=>{
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||"#888";
const R=(c,x,y,w,h)=>c.fillRect(x,y,w,h);
const line=(c,x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
const txt=(c,s,x,y,sz=11,col)=>{c.save();c.fillStyle=col||css("--dim");c.font=`${sz}px Helvetica Neue, Arial`;c.fillText(s,x,y);c.restore()};
const arrow=(c,x,y,dx,dy)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke();
  const a=Math.atan2(dy,dx);c.beginPath();c.moveTo(x+dx,y+dy);
  c.lineTo(x+dx-7*Math.cos(a-.4),y+dy-7*Math.sin(a-.4));c.lineTo(x+dx-7*Math.cos(a+.4),y+dy-7*Math.sin(a+.4));c.closePath();c.fill()};

/* ── 시뮬레이션 정의 ─────────────────────────── */
const SIM={
"평형과 안정성":{lab:"돌림힘 평형",note:"받침점 양쪽의 돌림힘(힘×거리)이 같아지면 막대가 수평으로 멈춥니다. 슬라이더로 오른쪽 추의 위치를 바꿔 보세요.",
 ps:[{id:"r",label:"오른쪽 거리",min:40,max:150,step:1,val:90,u:"cm"},{id:"m",label:"오른쪽 무게",min:5,max:60,step:1,val:30,u:"N"}],
 draw(c,w,h,t,p){const cx=w/2,cy=h/2,L=w*.38;
  const left=30*80,right=p.m*p.r;const ang=Math.max(-.22,Math.min(.22,(left-right)/9000));
  c.strokeStyle=css("--line");line(c,0,cy+46,w,cy+46);
  c.save();c.translate(cx,cy);c.rotate(-ang);
  c.strokeStyle=css("--ink");c.lineWidth=2;line(c,-L,0,L,0);
  c.fillStyle=css("--a");R(c,-L*.8-9,-24,18,24);
  const rx=L*(p.r/150);R(c,rx-7,-10-p.m*.35,14,10+p.m*.35);
  c.restore();
  c.fillStyle=css("--ink");c.beginPath();c.moveTo(cx,cy+4);c.lineTo(cx-16,cy+46);c.lineTo(cx+16,cy+46);c.fill();
  txt(c,`왼쪽 30N × 80cm = ${left}`,14,22);txt(c,`오른쪽 ${p.m}N × ${p.r}cm = ${right}`,14,38);
  txt(c,Math.abs(left-right)<80?"평형":"기울어짐",14,h-14,13,css("--ink"));}},

"등가속도 운동":{lab:"v-t 그래프와 이동 거리",note:"속도-시간 그래프의 기울기는 가속도, 아래 넓이는 이동 거리입니다. 공과 그래프가 같은 시간을 달립니다.",
 ps:[{id:"a",label:"가속도",min:0,max:6,step:.5,val:2,u:"m/s²"},{id:"v0",label:"처음 속도",min:0,max:12,step:1,val:0,u:"m/s"}],
 draw(c,w,h,t,p){const T=(t%4),gx=16,gy=h-26,gw=w-32,gh=h-70;
  c.strokeStyle=css("--line");line(c,gx,gy,gx+gw,gy);line(c,gx,gy,gx,gy-gh);
  const vmax=p.v0+p.a*4||1;
  c.fillStyle=css("--card2");c.beginPath();c.moveTo(gx,gy);
  for(let i=0;i<=T*40;i++){const s=i/40;c.lineTo(gx+gw*s/4,gy-gh*(p.v0+p.a*s)/vmax)}
  c.lineTo(gx+gw*T/4,gy);c.closePath();c.fill();
  c.strokeStyle=css("--ink");c.lineWidth=1.5;c.beginPath();
  for(let i=0;i<=160;i++){const s=i/40;c.lineTo(gx+gw*s/4,gy-gh*(p.v0+p.a*s)/vmax)}c.stroke();
  const d=p.v0*T+.5*p.a*T*T,dm=p.v0*4+.5*p.a*16||1;
  c.fillStyle=css("--a");c.beginPath();c.arc(gx+6+(gw-12)*d/dm,20,7,0,7);c.fill();
  txt(c,`t=${T.toFixed(1)}s · v=${(p.v0+p.a*T).toFixed(1)}m/s · s=${d.toFixed(1)}m`,gx,h-8);
  txt(c,"넓이 = 이동 거리",gx+6,gy-gh+12);}},

"작용 반작용과 운동량 보존":{lab:"충돌과 운동량 보존",note:"충돌 전후 운동량의 합(mv의 합)은 변하지 않습니다. 질량비를 바꿔 충돌 뒤 속도를 비교해 보세요.",
 ps:[{id:"m1",label:"왼쪽 질량",min:1,max:6,step:1,val:2,u:"kg"},{id:"m2",label:"오른쪽 질량",min:1,max:6,step:1,val:3,u:"kg"}],
 draw(c,w,h,t,p){const T=t%5,cy=h/2+10,u=3,v1=u,v2=0;
  const a1=(p.m1-p.m2)/(p.m1+p.m2)*u,a2=2*p.m1/(p.m1+p.m2)*u;
  const hit=1.8,x1=T<hit?60+T*40:60+hit*40+(T-hit)*a1*13,x2=T<hit?w-80:w-80+(T-hit)*a2*13;
  c.strokeStyle=css("--line");line(c,0,cy+22,w,cy+22);
  c.fillStyle=css("--ink");const s1=14+p.m1*4,s2=14+p.m2*4;
  R(c,x1-s1/2,cy+22-s1,s1,s1);c.fillStyle=css("--a");R(c,x2-s2/2,cy+22-s2,s2,s2);
  c.strokeStyle=css("--ink");c.fillStyle=css("--ink");
  if(T<hit)arrow(c,x1+s1,cy-14,26,0);else{if(Math.abs(a1)>.1)arrow(c,x1,cy-30,a1*8,0);arrow(c,x2,cy-30,a2*8,0)}
  txt(c,`충돌 전 운동량 ${(p.m1*u).toFixed(0)} kg·m/s`,14,20);
  txt(c,`충돌 후 ${(p.m1*a1).toFixed(1)} + ${(p.m2*a2).toFixed(1)} = ${(p.m1*a1+p.m2*a2).toFixed(0)}`,14,36);}},

"역학적 에너지 보존":{lab:"위치 ↔ 운동 에너지",note:"마찰이 없으면 위치 에너지와 운동 에너지의 합은 일정합니다. 높이가 낮아진 만큼 빨라집니다.",
 ps:[{id:"h",label:"처음 높이",min:1,max:10,step:1,val:8,u:"m"}],
 draw(c,w,h,t,p){const gy=h-28,A=w*.42;
  c.strokeStyle=css("--line");c.lineWidth=1.5;c.beginPath();
  for(let x=0;x<=w;x++){const y=gy-Math.cos((x/w)*Math.PI*2)*0+gy*0;c.lineTo(x,gy-(Math.cos(x/w*Math.PI*2)+1)/2*(h-70))}c.stroke();
  const ph=(t%4)/4*Math.PI*2,x=w*(ph/(Math.PI*2));
  const yy=gy-(Math.cos(x/w*Math.PI*2)+1)/2*(h-70);
  c.fillStyle=css("--a");c.beginPath();c.arc(x,yy-7,7,0,7);c.fill();
  const frac=(Math.cos(x/w*Math.PI*2)+1)/2,U=p.h*frac,K=p.h-U;
  const bw=(w-40)/2;c.fillStyle=css("--card2");R(c,16,14,bw-8,8);R(c,24+bw,14,bw-8,8);
  c.fillStyle=css("--ink");R(c,16,14,(bw-8)*U/p.h,8);R(c,24+bw,14,(bw-8)*K/p.h,8);
  txt(c,`위치 ${U.toFixed(1)}`,16,38);txt(c,`운동 ${K.toFixed(1)}`,24+bw,38);
  txt(c,`합 = ${p.h.toFixed(1)} (일정)`,16,h-8);}},

"열과 에너지":{lab:"기체 분자 운동과 온도",note:"온도는 분자 운동 에너지의 평균입니다. 온도를 올리면 분자가 더 빠르게 움직이고 벽에 더 자주 부딪칩니다.",
 ps:[{id:"T",label:"온도",min:1,max:10,step:1,val:4,u:""}],
 draw(c,w,h,t,p){const n=26;c.strokeStyle=css("--line");c.strokeRect(14,14,w-28,h-28);
  for(let i=0;i<n;i++){const sp=.4+p.T*.22,sd=((i*37)%100)/100,ag=i*1.7;
   let x=14+((sd*(w-40)+t*60*sp*Math.cos(ag))%(w-40)+(w-40))%(w-40)+6;
   let y=14+((((i*53)%100)/100*(h-40)+t*60*sp*Math.sin(ag))%(h-40)+(h-40))%(h-40)+6;
   c.fillStyle=i%5===0?css("--a"):css("--ink");c.globalAlpha=.85;
   c.beginPath();c.arc(x,y,2.6+p.T*.12,0,7);c.fill()}
  c.globalAlpha=1;txt(c,`온도 ${p.T} · 평균 속력 ${(0.4+p.T*0.22).toFixed(2)}`,16,h-8);}},

"열효율":{lab:"열기관의 에너지 흐름",note:"받은 열 중 일로 바뀐 비율이 열효율입니다. 나머지는 반드시 버려집니다(열역학 제2법칙).",
 ps:[{id:"e",label:"열효율",min:5,max:60,step:5,val:30,u:"%"}],
 draw(c,w,h,t,p){const y=h/2,fl=(t*40)%20;
  c.strokeStyle=css("--ink");c.lineWidth=12;c.setLineDash([12,8]);c.lineDashOffset=-fl;
  line(c,10,y,w*.42,y);c.setLineDash([]);
  c.strokeStyle=css("--line");c.lineWidth=1;c.strokeRect(w*.42,y-38,w*.16,76);
  txt(c,"열기관",w*.43,y+4,12,css("--ink"));
  c.strokeStyle=css("--a");c.lineWidth=Math.max(2,p.e*.28);line(c,w*.58,y-20,w-12,y-20);
  c.strokeStyle=css("--line");c.lineWidth=Math.max(2,(100-p.e)*.28);line(c,w*.58,y+22,w-12,y+22);
  txt(c,`일 ${p.e}%`,w-70,y-28);txt(c,`버린 열 ${100-p.e}%`,w-96,y+46);txt(c,"공급 열 100%",14,y-24);}},

"전기장과 전위차":{lab:"전기장 안의 전하",note:"전기장은 +전하가 받는 힘의 방향입니다. 전하의 부호를 바꾸면 움직이는 방향이 반대가 됩니다.",
 ps:[{id:"q",label:"전하(−10 ~ +10)",min:-10,max:10,step:1,val:5,u:""},{id:"E",label:"전기장 세기",min:1,max:10,step:1,val:5,u:""}],
 draw(c,w,h,t,p){c.strokeStyle=css("--line");
  for(let i=0;i<8;i++){const y=22+i*((h-44)/7);line(c,14,y,w-14,y);
   c.fillStyle=css("--line");c.beginPath();const mx=14+((t*20*p.E/5+i*18)%(w-28));
   c.moveTo(mx,y);c.lineTo(mx-6,y-4);c.lineTo(mx-6,y+4);c.fill()}
  c.fillStyle=css("--ink");R(c,8,14,5,h-28);c.fillStyle=css("--ink");R(c,w-13,14,5,h-28);
  txt(c,"+",4,10,13,css("--ink"));txt(c,"−",w-12,10,13,css("--ink"));
  const dir=Math.sign(p.q)||1,x=w/2+dir*Math.sin(t*1.2)*(w*.3)*Math.abs(p.q)/10;
  c.fillStyle=css("--a");c.beginPath();c.arc(x,h/2,10,0,7);c.fill();
  txt(c,p.q>=0?"+":"−",x-4,h/2+4,13,css("--bg"));
  txt(c,`F = qE = ${(p.q*p.E).toFixed(0)} (방향 ${dir>0?"→":"←"})`,14,h-8);}},

"저항의 연결과 소비 전력":{lab:"직렬 · 병렬 저항",note:"직렬은 저항이 더해지고, 병렬은 길이 늘어나 전체 저항이 작아집니다. 전류의 굵기로 확인해 보세요.",
 ps:[{id:"R1",label:"저항1",min:1,max:20,step:1,val:6,u:"Ω"},{id:"R2",label:"저항2",min:1,max:20,step:1,val:12,u:"Ω"},{id:"mode",label:"0=직렬 1=병렬",min:0,max:1,step:1,val:0,u:""}],
 draw(c,w,h,t,p){const ser=p.mode<.5,Rt=ser?p.R1+p.R2:1/(1/p.R1+1/p.R2),I=12/Rt;
  c.strokeStyle=css("--line");c.lineWidth=Math.max(1,I*1.6);
  c.setLineDash([10,7]);c.lineDashOffset=-(t*60*I)%17;
  if(ser){line(c,20,h/2,w-20,h/2)}else{line(c,20,h/2,w-20,h/2);line(c,w*.3,h/2-34,w*.7,h/2-34);line(c,w*.3,h/2+34,w*.7,h/2+34);
   c.setLineDash([]);line(c,w*.3,h/2-34,w*.3,h/2+34);line(c,w*.7,h/2-34,w*.7,h/2+34)}
  c.setLineDash([]);c.lineWidth=1;c.fillStyle=css("--bg");c.strokeStyle=css("--ink");
  const box=(x,y,l)=>{c.fillRect(x-20,y-9,40,18);c.strokeRect(x-20,y-9,40,18);txt(c,l,x-16,y+4,11,css("--ink"))};
  if(ser){box(w*.35,h/2,p.R1+"Ω");box(w*.65,h/2,p.R2+"Ω")}
  else{box(w*.5,h/2-34,p.R1+"Ω");box(w*.5,h/2+34,p.R2+"Ω")}
  txt(c,`${ser?"직렬":"병렬"} · 합성 ${Rt.toFixed(1)}Ω · 전류 ${I.toFixed(2)}A · 전력 ${(12*I).toFixed(1)}W`,14,h-8);}},

"전류의 자기 작용":{lab:"직선 전류 둘레의 자기장",note:"전류가 흐르면 둘레에 동심원 모양의 자기장이 생깁니다. 오른손 엄지를 전류 방향으로 두면 네 손가락이 자기장 방향입니다.",
 ps:[{id:"I",label:"전류",min:1,max:10,step:1,val:5,u:"A"}],
 draw(c,w,h,t,p){const cx=w/2,cy=h/2;c.strokeStyle=css("--ink");c.lineWidth=3;line(c,cx,8,cx,h-8);
  for(let i=1;i<=5;i++){const r=i*16+((t*14*p.I/5)%16);c.strokeStyle=css("--line");c.lineWidth=1;
   c.globalAlpha=1-r/(16*6);c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
   c.fillStyle=css("--a");c.beginPath();c.arc(cx+r,cy,2.4,0,7);c.fill()}
  c.globalAlpha=1;txt(c,`I = ${p.I}A · B ∝ I / r`,14,h-8);txt(c,"전류 ↑",cx+8,16);}},

"전자기 유도":{lab:"자석을 움직이면 전류가 흐른다",note:"코일을 지나는 자기장이 '변할 때'만 유도 전류가 흐릅니다. 멈추면 전류는 0이 됩니다.",
 ps:[{id:"v",label:"자석 속도",min:0,max:10,step:1,val:5,u:""}],
 draw(c,w,h,t,p){const cy=h/2,x=w*.3+Math.sin(t*p.v/3)*w*.18;
  for(let i=0;i<6;i++){c.strokeStyle=css("--line");c.beginPath();c.ellipse(w*.68+i*9,cy,9,30,0,0,7);c.stroke()}
  c.fillStyle=css("--ink");R(c,x-34,cy-11,34,22);c.fillStyle=css("--a");R(c,x,cy-11,34,22);
  txt(c,"N",x-24,cy+4,12,css("--bg"));txt(c,"S",x+12,cy+4,12,css("--bg"));
  const emf=Math.abs(Math.cos(t*p.v/3))*p.v;
  c.strokeStyle=css("--ink");c.lineWidth=1;c.strokeRect(14,14,70,24);
  c.fillStyle=css("--a");R(c,15,15,68*Math.min(1,emf/10),22);
  txt(c,`유도 전류 ${emf.toFixed(1)}`,16,52);
  txt(c,p.v?"자기장이 변하는 동안만 전류가 흘러요":"멈춰 있으면 전류 0",14,h-8);}},

"빛의 중첩과 간섭":{lab:"두 파동의 보강 · 상쇄",note:"마루와 마루가 만나면 보강, 마루와 골이 만나면 상쇄입니다. 위상차를 움직여 합성파를 보세요.",
 ps:[{id:"ph",label:"위상차",min:0,max:180,step:5,val:0,u:"°"}],
 draw(c,w,h,t,p){const mid=h/2,A=18,k=.045,ph=p.ph*Math.PI/180;
  const wave=(off,amp,col,fn)=>{c.strokeStyle=col;c.lineWidth=1.3;c.beginPath();
   for(let x=0;x<=w;x++)c.lineTo(x,off-amp*fn(x));c.stroke()};
  wave(mid-42,A*.7,css("--line"),x=>Math.sin(k*x-t*2));
  wave(mid,A*.7,css("--line"),x=>Math.sin(k*x-t*2+ph));
  wave(mid+48,A,css("--a"),x=>(Math.sin(k*x-t*2)+Math.sin(k*x-t*2+ph))/2);
  txt(c,"파동 1",10,mid-60);txt(c,"파동 2",10,mid-18);
  txt(c,`합성파 · 세기 ${(Math.abs(Math.cos(ph/2))*100).toFixed(0)}%`,10,mid+78,11,css("--ink"));}},

"빛의 굴절":{lab:"굴절과 전반사",note:"빛이 느린 매질로 들어가면 법선 쪽으로 꺾입니다. 입사각이 임계각보다 커지면 모두 반사됩니다(전반사).",
 ps:[{id:"a",label:"입사각",min:0,max:85,step:1,val:35,u:"°"},{id:"n",label:"굴절률 비",min:11,max:20,step:1,val:15,u:"/10"}],
 draw(c,w,h,t,p){const cx=w/2,cy=h/2,n=p.n/10,A=p.a*Math.PI/180;
  c.fillStyle=css("--card2");R(c,0,cy,w,h-cy);
  c.strokeStyle=css("--line");line(c,0,cy,w,cy);c.setLineDash([4,4]);line(c,cx,10,cx,h-10);c.setLineDash([]);
  c.strokeStyle=css("--ink");c.fillStyle=css("--ink");c.lineWidth=1.6;
  arrow(c,cx-Math.sin(A)*90,cy-Math.cos(A)*90,Math.sin(A)*86,Math.cos(A)*86);
  const s=Math.sin(A)*n;
  if(s<=1){const B=Math.asin(s);c.strokeStyle=css("--a");c.fillStyle=css("--a");
   arrow(c,cx,cy,Math.sin(B)*86,Math.cos(B)*86);txt(c,`굴절각 ${(B*180/Math.PI).toFixed(0)}°`,cx+10,cy+60,11,css("--a"))}
  else{c.strokeStyle=css("--a");c.fillStyle=css("--a");arrow(c,cx,cy,Math.sin(A)*86,-Math.cos(A)*86);
   txt(c,"전반사",cx+10,cy-62,12,css("--a"))}
  txt(c,`임계각 ${(Math.asin(Math.min(1,1/n))*180/Math.PI).toFixed(0)}° · 입사각 ${p.a}°`,12,h-8);}},

"빛과 물질의 이중성":{lab:"광전 효과",note:"빛의 세기가 아니라 '진동수'가 문턱을 넘어야 전자가 튀어나옵니다. 붉은빛은 아무리 세도 소용없습니다.",
 ps:[{id:"f",label:"진동수",min:1,max:10,step:1,val:4,u:""},{id:"I",label:"빛의 세기",min:1,max:10,step:1,val:5,u:""}],
 draw(c,w,h,t,p){const ok=p.f>=5,cy=h/2;
  c.fillStyle=css("--ink");R(c,w-60,cy-44,10,88);
  for(let i=0;i<p.I;i++){const y=cy-40+i*(80/p.I),x=((t*120+i*30)%(w-80));
   c.strokeStyle=css("--line");c.beginPath();
   for(let k=0;k<30;k++)c.lineTo(x+k,y+Math.sin((x+k)*p.f*.12)*4);c.stroke()}
  if(ok)for(let i=0;i<p.I;i++){const x=w-60-((t*150+i*40)%(w-120));
   c.fillStyle=css("--a");c.beginPath();c.arc(x,cy-30+i*(60/p.I),3.4,0,7);c.fill()}
  txt(c,ok?`전자 튀어나옴 · 운동 에너지 ${(p.f-5).toFixed(0)}`:"문턱 진동수 미달 → 전자 없음",12,h-8,12,css("--ink"));}},

"에너지 준위":{lab:"전자의 전이와 선 스펙트럼",note:"전자가 높은 준위에서 낮은 준위로 떨어질 때 그 차이만큼의 빛이 나옵니다. 그래서 선 스펙트럼이 생깁니다.",
 ps:[{id:"n",label:"떨어지는 준위",min:2,max:5,step:1,val:3,u:""}],
 draw(c,w,h,t,p){const lv=[0,.9,.62,.42,.28,.18];
  for(let i=1;i<=5;i++){const y=h*lv[i]+10;c.strokeStyle=css("--line");line(c,20,y,w*.55,y);txt(c,"n="+i,w*.56,y+4)}
  const y1=h*lv[p.n]+10,y2=h*lv[1]+10,ph=(t%2)/2;
  c.fillStyle=css("--a");c.beginPath();c.arc(40,y1+(y2-y1)*Math.min(1,ph*2),5,0,7);c.fill();
  if(ph>.5){c.strokeStyle=css("--a");c.lineWidth=1.4;c.beginPath();
   for(let x=0;x<w*.3;x++)c.lineTo(w*.62+x,h-30+Math.sin(x*.5-t*8)*5);c.stroke()}
  txt(c,`n=${p.n} → n=1 · 방출 에너지 ${(13.6-13.6/(p.n*p.n)).toFixed(1)} eV`,20,h-8);}},

"에너지띠와 반도체":{lab:"띠 간격과 전도성",note:"띠 간격이 좁을수록 전자가 전도띠로 쉽게 올라가 전류가 잘 흐릅니다. 도체·반도체·절연체의 차이입니다.",
 ps:[{id:"g",label:"띠 간격",min:0,max:10,step:1,val:4,u:"eV"}],
 draw(c,w,h,t,p){const top=22,gap=10+p.g*7,vb=top+40+gap;
  c.fillStyle=css("--card2");R(c,20,top,w-40,34);R(c,20,vb,w-40,34);
  txt(c,"전도띠",24,top+20,12,css("--ink"));txt(c,"원자가띠",24,vb+20,12,css("--ink"));
  const n=Math.max(0,8-p.g);
  for(let i=0;i<8;i++){c.fillStyle=i<n?css("--a"):css("--ink");
   const y=i<n?top+17:vb+17;c.beginPath();c.arc(w-50-i*16+Math.sin(t*2+i)*3,y,3.4,0,7);c.fill()}
  txt(c,p.g<=1?"도체처럼 전류가 잘 흐름":p.g<=5?"반도체 · 열·빛으로 전도 가능":"절연체 · 거의 흐르지 않음",20,h-8,12,css("--ink"));}},

"특수 상대성 이론":{lab:"시간 팽창",note:"빛의 속도는 누가 봐도 같습니다. 그래서 빠르게 움직이는 시계는 느리게 갑니다.",
 ps:[{id:"b",label:"속도 (c의 비율)",min:0,max:95,step:5,val:60,u:"%"}],
 draw(c,w,h,t,p){const b=p.b/100,g=1/Math.sqrt(1-b*b||1e-6);
  const clock=(cx,cy,sec,l)=>{c.strokeStyle=css("--line");c.beginPath();c.arc(cx,cy,30,0,7);c.stroke();
   c.strokeStyle=css("--ink");c.lineWidth=1.8;const a=sec*Math.PI/5-Math.PI/2;
   line(c,cx,cy,cx+Math.cos(a)*22,cy+Math.sin(a)*22);txt(c,l,cx-24,cy+50)};
  clock(w*.3,h/2-6,t,"정지한 시계");clock(w*.7,h/2-6,t/g,"움직이는 시계");
  c.fillStyle=css("--a");R(c,w*.7-34,h/2+34,68*b,3);
  txt(c,`v = ${p.b}% c · 시간 팽창 ${g.toFixed(2)}배 느림`,14,h-8,12,css("--ink"));}},
};
const FALL={lab:"요점",note:"이 소단원은 아래 요점으로 정리돼 있어요. 읽고 바로 확인 문제를 풀어 보세요.",ps:[],
 draw(c,w,h,t){c.strokeStyle=css("--line");for(let i=0;i<5;i++){const y=28+i*26;
  c.globalAlpha=.4+.6*Math.abs(Math.sin(t+i*.6));line(c,20,y,20+(w-80)*(.4+.5*Math.abs(Math.sin(t*.7+i))),y)}c.globalAlpha=1;}};

/* ── 뷰 만들기 ───────────────────────────────── */
function makeViz(name){
  const sim=SIM[name]||(window.SIMX&&SIMX[name])||FALL,box=document.createElement("div");box.className="viz";
  const p={};(sim.ps||[]).forEach(s=>p[s.id]=s.val);
  box.innerHTML=`<div class="vzhead"><div class="vzname">${sim.lab}</div><div class="vzlab">interactive</div></div>
   <canvas></canvas>
   ${(sim.ps||[]).map(s=>`<div class="vzrow" data-p="${s.id}"><span style="width:92px">${s.label}</span>
     <input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.val}">
     <span class="vzval">${s.val}${s.u||""}</span></div>`).join("")}
   <div class="vzrow"><button class="vzbtn" data-play>일시정지</button><span style="flex:1"></span></div>
   <p class="vznote">${sim.note}</p>`;
  const cv=box.querySelector("canvas"),ctx=cv.getContext("2d");
  box.querySelectorAll("[data-p]").forEach(r=>{const id=r.dataset.p,inp=r.querySelector("input"),out=r.querySelector(".vzval");
    const u=(sim.ps.find(s=>s.id===id)||{}).u||"";
    inp.oninput=()=>{p[id]=+inp.value;out.textContent=inp.value+u}});
  let run=true,t0=performance.now(),acc=0,raf=0;
  const btn=box.querySelector("[data-play]");
  btn.onclick=()=>{run=!run;btn.textContent=run?"일시정지":"다시 재생";if(run){t0=performance.now();loop()}};
  function size(){const r=cv.getBoundingClientRect();const d=devicePixelRatio||1;
    cv.width=Math.max(2,r.width*d);cv.height=Math.max(2,r.height*d);ctx.setTransform(d,0,0,d,0,0)}
  function frame(){const d=devicePixelRatio||1,w=cv.width/d,h=cv.height/d;
    ctx.clearRect(0,0,w,h);ctx.lineWidth=1;try{sim.draw(ctx,w,h,acc,p)}catch(e){}}
  function loop(){if(!run)return;const now=performance.now();acc+=(now-t0)/1000;t0=now;frame();raf=requestAnimationFrame(loop)}
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){size();if(run){t0=performance.now();loop()}}else cancelAnimationFrame(raf)}),{threshold:.1});
  requestAnimationFrame(()=>{size();frame();io.observe(box);if(run){t0=performance.now();loop()}});
  addEventListener("resize",()=>{size();frame()});
  return box;
}
window.makeViz=makeViz;window.SIMBASE=SIM;

/* ── 개념 탭 재구성 ──────────────────────────── */
function buildConcept(){
  const sec=document.getElementById("concept");if(!sec)return;
  sec.innerHTML=`<div class="h1">개념</div>
    <p class="sub">단원을 고르면 움직이는 설명 → 자세한 정리 → 확인 문제 순서로 볼 수 있어요.</p>
    <div class="chips" id="cvUnit"></div><div id="cvList"></div>`;
  const chips=sec.querySelector("#cvUnit"),list=sec.querySelector("#cvList");
  const show=ui=>{
    [...chips.children].forEach((b,i)=>b.classList.toggle("on",i===ui));
    list.innerHTML="";
    LES.filter(x=>x.ui===ui).forEach(x=>{
      const card=document.createElement("div");card.className="card rv";
      card.innerHTML=`<div class="h2">${x.m.name} · ${x.l.name}</div>`;
      card.append(makeViz(x.l.viz||x.l.name));
      if(x.l.exp){const e=document.createElement("div");e.className="expbox";
        e.innerHTML=`<div class="lb">experiment</div><p>${x.l.exp}</p>`;card.append(e)}
      const det=document.createElement("details");det.style.marginTop="14px";
      det.innerHTML=`<summary style="cursor:pointer;font-size:14px;font-weight:500">자세한 개념 정리 보기</summary>
        <ul style="margin-top:12px">${x.l.qs.map(q=>`<li style="margin:10px 0 0 18px;font-size:15px;line-height:1.6">${
          q.e.replace(/^(맞아요|아니에요|틀렸어요)[.,!]\s*/,"")}</li>`).join("")}</ul>`;
      card.append(det);
      const row=document.createElement("div");row.style.cssText="display:flex;gap:10px;margin-top:16px";
      const b1=document.createElement("button");b1.className="btn sec sm";b1.textContent="쉬운 확인 문제 3개";
      b1.onclick=()=>openQuiz(Math.min(3,x.l.qs.length),false,{range:[x.key]});
      const b2=document.createElement("button");b2.className="btn sec sm";b2.textContent="이 목차 문제 전부";
      b2.onclick=()=>openQuiz(x.l.qs.length,false,{range:[x.key]});
      row.append(b1,b2);card.append(row);list.append(card);
    });
    if(window.revealScan)revealScan(list);
  };
  UNITS.forEach((u,i)=>{const b=document.createElement("button");b.className="chip";
    b.textContent=u.name;b.onclick=()=>show(i);chips.append(b)});
  show((S&&S.unit)||0);
}
if(window.FILL)FILL.concept=buildConcept;
})();
