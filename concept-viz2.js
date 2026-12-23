/* 화학·생명·지구과학 개념 시각화 · v14
   교과서 탐구에서 다루는 실험 결과와 그래프를 움직이는 형태로 보여 줍니다. */
(()=>{
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||"#888";
const line=(c,x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
const txt=(c,s,x,y,sz=11,col)=>{c.save();c.fillStyle=col||css("--dim");c.font=`${sz}px Helvetica Neue, Arial`;c.fillText(s,x,y);c.restore()};
const axes=(c,w,h,xl,yl)=>{const gx=26,gy=h-26;c.strokeStyle=css("--line");c.lineWidth=1;
  line(c,gx,gy,w-12,gy);line(c,gx,gy,gx,14);txt(c,xl,w-70,h-8);txt(c,yl,30,22);return[gx,gy]};

window.SIMX={
/* ── 화학 ── */
"탄소 화합물":{lab:"탄소의 결합 손 4개",note:"탄소는 결합 손이 4개라 사슬·가지·고리로 끝없이 이어집니다. 그래서 탄소 화합물의 종류가 수천만 가지예요.",ps:[{id:"n",label:"탄소 수",min:1,max:6,step:1,val:3,u:"개"}],
 draw(c,w,h,t,p){const cy=h/2,sp=Math.min(60,(w-80)/Math.max(1,p.n));
  for(let i=0;i<p.n;i++){const x=w/2-(p.n-1)*sp/2+i*sp,y=cy+Math.sin(t+i)*3;
   if(i)line(c,x-sp+8,cy,x-8,cy);c.strokeStyle=css("--line");
   c.fillStyle=css("--ink");c.beginPath();c.arc(x,y,11,0,7);c.fill();
   txt(c,"C",x-4,y+4,12,css("--bg"));
   [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx,dy],k)=>{if((i>0&&dx<0&&k<2)||(i<p.n-1&&dx>0&&k<2))return;
     c.strokeStyle=css("--line");line(c,x,y,x+dx*16,y+dy*16);
     c.fillStyle=css("--a");c.beginPath();c.arc(x+dx*16,y+dy*16,4.5,0,7);c.fill()})}
  txt(c,`탄소 ${p.n}개 · 결합 손 4개씩`,14,h-10);}},

"몰과 아보가드로수":{lab:"1몰 = 6.02×10²³개",note:"물질의 종류가 달라도 1몰이면 입자 수는 같습니다. 기체라면 0 ℃·1기압에서 부피도 22.4 L로 같아요.",ps:[{id:"n",label:"몰수",min:1,max:4,step:1,val:2,u:"mol"}],
 draw(c,w,h,t,p){const box=(x,lab,m)=>{c.strokeStyle=css("--line");c.strokeRect(x,24,w*.26,h-60);
   for(let i=0;i<m*8;i++){const px=x+8+((i*17)%(w*.26-16)),py=30+((i*23)%(h-74))+Math.sin(t*2+i)*2;
    c.fillStyle=i%4?css("--ink"):css("--a");c.beginPath();c.arc(px,py,2.6,0,7);c.fill()}
   txt(c,lab,x,h-30,11)};
  box(16,"H₂ "+p.n+"mol",p.n);box(w*.37,"O₂ "+p.n+"mol",p.n);box(w*.68,"CO₂ "+p.n+"mol",p.n);
  txt(c,`입자 수 = ${p.n} × 6.02×10²³개 · 기체 부피 ${(22.4*p.n).toFixed(1)} L`,16,h-10,11,css("--ink"));}},

"중화 적정":{lab:"적정 곡선과 중화점",note:"NaOH를 떨어뜨릴수록 pH가 올라가고, 중화점 부근에서 급격히 뛰어오릅니다. 이 구간에서 색이 변하는 지시약을 써야 정확해요.",ps:[{id:"v",label:"넣은 NaOH",min:0,max:40,step:1,val:10,u:"mL"}],
 draw(c,w,h,t,p){const[gx,gy]=axes(c,w,h,"NaOH (mL)","pH");
  const ph=v=>1+13/(1+Math.exp(-(v-20)/1.6));
  c.strokeStyle=css("--line");c.lineWidth=1.5;c.beginPath();
  for(let v=0;v<=40;v+=.5)c.lineTo(gx+(w-40)*v/40,gy-(gy-16)*ph(v)/14);c.stroke();
  const x=gx+(w-40)*p.v/40,y=gy-(gy-16)*ph(p.v)/14;
  c.fillStyle=css("--a");c.beginPath();c.arc(x,y,6,0,7);c.fill();
  c.setLineDash([3,4]);c.strokeStyle=css("--line");line(c,gx,y,x,y);c.setLineDash([]);
  txt(c,`pH ${ph(p.v).toFixed(1)}`,x+8,y-6,12,css("--ink"));
  txt(c,"중화점 20 mL",gx+(w-40)*.5-30,20);
  const col=ph(p.v)<8.2?"무색":"붉은색";txt(c,`페놀프탈레인: ${col}`,gx,h-8,11,css("--ink"));}},

"원자 모형":{lab:"원자 구조와 전자 껍질",note:"원자핵에 양성자와 중성자가 있고 전자는 껍질에 나뉘어 돕니다. 바깥 껍질 전자(원자가 전자)가 화학적 성질을 결정합니다.",ps:[{id:"z",label:"원자 번호",min:1,max:18,step:1,val:11,u:""}],
 draw(c,w,h,t,p){const cx=w/2,cy=h/2;const cap=[2,8,8];let left=p.z,sh=[];
  cap.forEach(m=>{const n=Math.min(m,left);left-=n;if(n>0)sh.push(n)});
  c.fillStyle=css("--ink");c.beginPath();c.arc(cx,cy,13,0,7);c.fill();
  txt(c,String(p.z),cx-(p.z>9?8:4),cy+4,12,css("--bg"));
  sh.forEach((n,i)=>{const r=30+i*24;c.strokeStyle=css("--line");c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
   for(let k=0;k<n;k++){const a=t*(1.2-i*.3)+k*6.28/n;
    c.fillStyle=i===sh.length-1?css("--a"):css("--ink");
    c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,3.2,0,7);c.fill()}});
  txt(c,`전자 배치 ${sh.join(", ")} · 원자가 전자 ${sh[sh.length-1]}개`,14,h-10,11,css("--ink"));}},

"원자 반지름":{lab:"주기에 따른 원자 반지름",note:"같은 주기에서는 유효 핵전하가 커져 반지름이 줄고, 주기가 바뀌면 전자 껍질이 늘어 갑자기 커집니다.",ps:[],
 draw(c,w,h,t){const[gx,gy]=axes(c,w,h,"원자 번호","반지름");
  const el=["Li","Be","B","C","N","O","F","Na","Mg","Al","Si","P","S","Cl"];
  const r=[152,112,88,77,70,66,64,186,160,143,117,110,104,99];
  el.forEach((e,i)=>{const x=gx+14+i*((w-60)/el.length),y=gy-(r[i]/200)*(gy-20);
   const on=(t*2%el.length)|0;c.fillStyle=i===on?css("--a"):css("--ink");
   c.beginPath();c.arc(x,y,i===on?5.5:3.2,0,7);c.fill();
   if(i===on){txt(c,`${e} ${r[i]}pm`,x-16,y-12,11,css("--ink"))}
   txt(c,e,x-6,gy+14,9)});
  c.strokeStyle=css("--line");c.beginPath();
  el.forEach((e,i)=>c.lineTo(gx+14+i*((w-60)/el.length),gy-(r[i]/200)*(gy-20)));c.stroke();}},

"전기 전도성":{lab:"전기 전도도 측정 실험",note:"교과서 실험 결과: 염화 나트륨은 고체일 때 전류가 흐르지 않지만 수용액에서는 흐르고, 설탕·포도당은 어느 쪽도 흐르지 않습니다.",ps:[{id:"m",label:"0=고체 1=수용액",min:0,max:1,step:1,val:1,u:""}],
 draw(c,w,h,t,p){const aq=p.m>.5;const items=[["NaCl",true],["Cu(NO₃)₂",true],["포도당",false],["설탕",false]];
  items.forEach((it,i)=>{const x=14+i*((w-28)/4),bw=(w-28)/4-10;
   const on=aq&&it[1];c.strokeStyle=css("--line");c.strokeRect(x,34,bw,h-70);
   if(on)for(let k=0;k<10;k++){const px=x+6+((k*13+t*60)%(bw-12));
    c.fillStyle=k%2?css("--a"):css("--ink");c.beginPath();c.arc(px,44+((k*19)%(h-92)),2.6,0,7);c.fill()}
   txt(c,it[0],x,26,11,css("--ink"));
   txt(c,on?"전류 흐름":"흐르지 않음",x,h-10,11,on?css("--ink"):css("--dim"))});
  txt(c,aq?"수용액 상태":"고체 상태",14,16,12,css("--ink"));}},

"산화 환원":{lab:"구리와 은 이온의 반응",note:"질산 은 수용액에 구리를 넣으면 구리는 전자를 잃어 산화되고(용액이 푸르게), 은 이온은 전자를 얻어 은으로 석출됩니다.",ps:[],
 draw(c,w,h,t){const cx=w/2;c.strokeStyle=css("--line");c.strokeRect(w*.2,24,w*.6,h-50);
  c.fillStyle=css("--card2");c.fillRect(w*.2,h/2-10,w*.6,h/2-16);
  c.fillStyle=css("--ink");c.fillRect(cx-5,30,10,h-80);
  for(let i=0;i<8;i++){const ph=(t*.6+i/8)%1;
   c.fillStyle=css("--a");c.beginPath();c.arc(cx+(i%2?1:-1)*(12+ph*40),40+ph*(h-110),3.4,0,7);c.fill()}
  txt(c,"Cu → Cu²⁺ + 2e⁻ (산화)",14,16,11,css("--ink"));
  txt(c,"Ag⁺ + e⁻ → Ag (환원) · 은이 석출",14,h-8,11,css("--ink"));}},

/* ── 생명과학 ── */
"대조 실험":{lab:"대조군과 실험군",note:"조작 변인 하나만 다르게 하고 나머지는 모두 같게 해야, 결과의 차이를 그 변인 때문이라고 말할 수 있습니다.",ps:[{id:"x",label:"조작 변인 세기",min:0,max:10,step:1,val:6,u:""}],
 draw(c,w,h,t,p){const base=40,g=base+p.x*6;
  const bar=(x,v,lab)=>{c.fillStyle=css("--card2");c.fillRect(x,30,54,h-60);
   c.fillStyle=css("--ink");c.fillRect(x,h-30-(h-60)*v/120,54,(h-60)*v/120+Math.sin(t*3)*0);
   txt(c,lab,x,h-10,11,css("--ink"))};
  bar(w*.26,base,"대조군");bar(w*.58,g,"실험군");
  txt(c,`차이 ${(g-base).toFixed(0)} · 조작 변인만 다르게`,14,18,11,css("--ink"));}},

"효소와 ATP":{lab:"효소가 낮추는 활성화 에너지",note:"효소는 반응의 활성화 에너지를 낮춰 반응 속도를 높입니다. 반응 전후 효소 자신은 변하지 않아 반복해서 쓰입니다.",ps:[{id:"e",label:"효소 있음(1)/없음(0)",min:0,max:1,step:1,val:1,u:""}],
 draw(c,w,h,t,p){const[gx,gy]=axes(c,w,h,"반응 진행","에너지");
  const peak=p.e>.5?.42:.8;
  c.strokeStyle=css("--line");c.lineWidth=1.6;c.beginPath();
  for(let i=0;i<=100;i++){const s=i/100,y=gy-(gy-20)*(.5+peak*Math.exp(-Math.pow((s-.5)*4,2))-s*.3);
   c.lineTo(gx+(w-44)*s,y)}c.stroke();
  const ph=(t*.35)%1,yy=gy-(gy-20)*(.5+peak*Math.exp(-Math.pow((ph-.5)*4,2))-ph*.3);
  c.fillStyle=css("--a");c.beginPath();c.arc(gx+(w-44)*ph,yy,6,0,7);c.fill();
  txt(c,p.e>.5?"효소 있음 · 활성화 에너지 낮음":"효소 없음 · 활성화 에너지 높음",gx,16,12,css("--ink"));}},

"활동 전위":{lab:"막전위 변화 그래프",note:"자극 → Na⁺ 유입(탈분극) → K⁺ 유출(재분극) → 휴지 전위(−70 mV)로 돌아옵니다. 역치 이상이면 크기는 늘 같아요(실무율).",ps:[],
 draw(c,w,h,t){const[gx,gy]=axes(c,w,h,"시간(ms)","막전위(mV)");
  const mv=s=>s<1?-70:s<2?-70+100*(s-1):s<3.2?30-110*(s-2)/1.2:s<4?-80+10*(s-3.2)/.8:-70;
  c.strokeStyle=css("--line");c.lineWidth=1.6;c.beginPath();
  for(let i=0;i<=200;i++){const s=i/40;c.lineTo(gx+(w-44)*s/5,gy-(gy-20)*(mv(s)+90)/130)}c.stroke();
  const s=(t%5),x=gx+(w-44)*s/5,y=gy-(gy-20)*(mv(s)+90)/130;
  c.fillStyle=css("--a");c.beginPath();c.arc(x,y,6,0,7);c.fill();
  txt(c,`${mv(s).toFixed(0)} mV · ${s<1?"분극":s<2?"탈분극(Na⁺ 유입)":s<3.2?"재분극(K⁺ 유출)":"과분극 후 회복"}`,gx,16,12,css("--ink"));}},

"혈당 조절":{lab:"식사 후 혈당과 인슐린",note:"혈당이 오르면 인슐린이 분비돼 포도당을 글리코젠으로 저장하고, 혈당이 내려가면 글루카곤이 분비됩니다(음성 피드백).",ps:[],
 draw(c,w,h,t){const[gx,gy]=axes(c,w,h,"시간","농도");
  const g=s=>.4+.45*Math.exp(-Math.pow((s-1.2)*1.1,2)),ins=s=>.3+.5*Math.exp(-Math.pow((s-1.9)*1.1,2));
  const plot=(f,col)=>{c.strokeStyle=col;c.lineWidth=1.6;c.beginPath();
   for(let i=0;i<=200;i++){const s=i/25;c.lineTo(gx+(w-44)*s/8,gy-(gy-20)*f(s))}c.stroke()};
  plot(g,css("--ink"));plot(ins,css("--a"));
  const s=(t%8),x=gx+(w-44)*s/8;
  c.setLineDash([3,4]);c.strokeStyle=css("--line");line(c,x,20,x,gy);c.setLineDash([]);
  txt(c,"혈당",gx+8,30,11,css("--ink"));txt(c,"인슐린",gx+54,30,11,css("--a"));
  txt(c,"식사 후 혈당 ↑ → 인슐린 ↑ → 혈당 정상",gx,h-8,11,css("--ink"));}},

"감수 분열":{lab:"DNA양과 염색체 수 변화",note:"간기에 DNA가 2배로 복제되고, 감수 1분열에서 상동 염색체가 분리되며 염색체 수가 절반이 됩니다.",ps:[],
 draw(c,w,h,t){const[gx,gy]=axes(c,w,h,"시기","DNA 상대량");
  const dna=s=>s<1?1:s<2?1+ (s-1):s<3?2:s<3.6?2-(s-3)/.6:s<4.4?1:s<5?1-(s-4.4)/.6*.5:.5;
  c.strokeStyle=css("--line");c.lineWidth=1.6;c.beginPath();
  for(let i=0;i<=240;i++){const s=i/40;c.lineTo(gx+(w-44)*s/6,gy-(gy-20)*dna(s)/2.2)}c.stroke();
  const s=t%6,x=gx+(w-44)*s/6,y=gy-(gy-20)*dna(s)/2.2;
  c.fillStyle=css("--a");c.beginPath();c.arc(x,y,6,0,7);c.fill();
  const lab=s<2?"간기 · DNA 복제":s<3.6?"감수 1분열 · 상동 염색체 분리":"감수 2분열 · 염색 분체 분리";
  txt(c,lab,gx,16,12,css("--ink"));
  txt(c,`염색체 수 ${s<3.6?"2n":"n"}`,gx,h-8,11,css("--ink"));}},

"에너지 피라미드":{lab:"영양 단계와 에너지 효율",note:"상위 단계로 갈수록 이용 가능한 에너지가 약 10 %로 줄어, 피라미드 모양이 됩니다.",ps:[{id:"e",label:"에너지 효율",min:5,max:20,step:1,val:10,u:"%"}],
 draw(c,w,h,t,p){const names=["생산자","1차 소비자","2차 소비자","3차 소비자"];let E=1000;
  names.forEach((n,i)=>{const bw=(w-60)*Math.pow(p.e/100,i)**.45,x=w/2-bw/2,y=h-34-i*((h-50)/4);
   c.fillStyle=i===0?css("--ink"):css("--a");c.globalAlpha=1-i*.18;
   c.fillRect(x,y,Math.max(24,bw),(h-50)/4-6);c.globalAlpha=1;
   txt(c,`${n} ${E.toFixed(E<10?1:0)} kcal`,14,y+16,11,css("--ink"));E=E*p.e/100});
  txt(c,`에너지 효율 ${p.e}% · 에너지는 한 방향으로 흐릅니다`,14,16,11,css("--ink"));}},

/* ── 지구과학 ── */
"판의 경계":{lab:"발산·수렴·보존 경계",note:"해령에서는 새 지각이 생기고, 해구에서는 판이 섭입해 사라집니다. 변환 단층에서는 서로 어긋나기만 합니다.",ps:[{id:"m",label:"0=발산 1=수렴 2=보존",min:0,max:2,step:1,val:0,u:""}],
 draw(c,w,h,t,p){const cy=h/2+10,d=Math.sin(t*1.2)*6;
  c.fillStyle=css("--card2");c.fillRect(0,cy,w,h-cy);
  c.fillStyle=css("--ink");
  if(p.m===0){c.fillRect(0,cy-18,w/2-14-d,18);c.fillRect(w/2+14+d,cy-18,w/2,18);
   c.fillStyle=css("--a");c.beginPath();c.moveTo(w/2,cy-34);c.lineTo(w/2-14,cy);c.lineTo(w/2+14,cy);c.fill();
   txt(c,"해령 · 새 해양 지각 생성, 양쪽으로 확장",14,18,11,css("--ink"))}
  else if(p.m===1){c.fillRect(0,cy-18,w/2+d,18);
   c.save();c.translate(w/2+d,cy-18);c.rotate(.5);c.fillRect(0,0,w/2,18);c.restore();
   c.fillStyle=css("--a");c.beginPath();c.arc(w/2-40,cy-34,6,0,7);c.fill();
   txt(c,"해구 · 섭입하며 마그마 생성, 화산 활동",14,18,11,css("--ink"))}
  else{c.fillRect(0,cy-18-d,w/2-3,18);c.fillRect(w/2+3,cy-18+d,w/2,18);
   txt(c,"변환 단층 · 어긋나며 지진만 발생",14,18,11,css("--ink"))}}},

"암석의 분류":{lab:"냉각 속도와 결정 크기",note:"교과서 탐구: 지하 깊은 곳에서 천천히 식은 심성암은 결정이 크고, 지표에서 빠르게 식은 화산암은 결정이 작습니다.",ps:[{id:"v",label:"냉각 속도",min:1,max:10,step:1,val:3,u:""}],
 draw(c,w,h,t,p){const sz=26-p.v*2;
  for(let y=24;y<h-24;y+=sz)for(let x=16;x<w-16;x+=sz){
   c.fillStyle=((x+y)/sz|0)%3?css("--card2"):css("--a");c.globalAlpha=.85;
   c.fillRect(x,y,sz-2,sz-2)}
  c.globalAlpha=1;c.strokeStyle=css("--line");c.strokeRect(16,24,w-32,h-48);
  txt(c,p.v<=4?`천천히 냉각 → 큰 결정 (심성암, 예: 화강암)`:`빠르게 냉각 → 작은 결정 (화산암, 예: 현무암)`,16,16,11,css("--ink"));}},

"전선 단면":{lab:"한랭 전선과 온난 전선",note:"한랭 전선은 기울기가 급해 적운형 구름과 좁은 소나기, 온난 전선은 완만해 층운형 구름과 넓은 지역의 약한 비를 만듭니다.",ps:[{id:"m",label:"0=한랭 1=온난",min:0,max:1,step:1,val:0,u:""}],
 draw(c,w,h,t,p){const gy=h-26,cold=p.m<.5;
  c.strokeStyle=css("--line");line(c,0,gy,w,gy);
  c.fillStyle=css("--card2");c.beginPath();
  if(cold){c.moveTo(0,gy);c.lineTo(0,30);c.lineTo(w*.45,gy)}else{c.moveTo(w,gy);c.lineTo(w,40);c.lineTo(w*.1,gy)}
  c.closePath();c.fill();
  for(let i=0;i<7;i++){const x=cold?w*.3+i*16:w*.2+i*((w*.6)/7);
   const y=cold?44+Math.sin(t*2+i)*4:70-i*4;
   c.fillStyle=css("--ink");c.globalAlpha=.75;c.beginPath();
   c.arc(x,y,cold?12-i:7,0,7);c.fill()}
  c.globalAlpha=1;
  for(let i=0;i<14;i++){const x=cold?w*.28+ (i*11)%90:w*.15+(i*23)%(w*.55);
   const y=(cold?70:86)+((t*90+i*17)%(gy-80));c.strokeStyle=css("--a");line(c,x,y,x-2,y+(cold?9:6))}
  txt(c,cold?"한랭 전선 · 적운형, 좁고 강한 비, 통과 후 기온 ↓":"온난 전선 · 층운형, 넓고 약한 비, 통과 후 기온 ↑",14,16,11,css("--ink"));}},

"수온 연직 분포":{lab:"혼합층·수온 약층·심해층",note:"교과서 탐구: 바람이 강할수록 표층이 잘 섞여 혼합층이 두꺼워지고, 그 아래 수온 약층은 매우 안정합니다.",ps:[{id:"wind",label:"바람 세기",min:1,max:10,step:1,val:4,u:""}],
 draw(c,w,h,t,p){const[gx,gy]=axes(c,w,h,"수온(℃)","깊이");
  const mix=20+p.wind*7;
  c.strokeStyle=css("--line");c.lineWidth=1.8;c.beginPath();
  c.moveTo(w-40,20);c.lineTo(w-40,20+mix);
  c.lineTo(gx+20,20+mix+40);c.lineTo(gx+18,gy);c.stroke();
  c.fillStyle=css("--a");c.globalAlpha=.25;c.fillRect(gx,20,w-gx-12,mix);c.globalAlpha=1;
  txt(c,`혼합층 ${(mix/7).toFixed(0)}0 m`,gx+6,20+mix/2,11,css("--ink"));
  txt(c,"수온 약층",gx+6,20+mix+30,11,css("--ink"));
  txt(c,"심해층",gx+6,gy-10,11,css("--ink"));
  for(let i=0;i<p.wind;i++){const x=(t*70+i*24)%(w-30);c.strokeStyle=css("--line");line(c,x,12,x+12,12)}}},

"H-R도":{lab:"H-R도에서 별의 무리",note:"가로축은 표면 온도(왼쪽이 고온), 세로축은 광도입니다. 대부분의 별은 주계열에 있고, 오른쪽 위는 적색 거성, 왼쪽 아래는 백색 왜성입니다.",ps:[],
 draw(c,w,h,t){const[gx,gy]=axes(c,w,h,"표면 온도(←고온)","광도");
  for(let i=0;i<60;i++){const s=i/60,x=gx+16+s*(w-70),y=20+s*(gy-40)+Math.sin(i)*6;
   c.fillStyle=css("--ink");c.globalAlpha=.8;c.beginPath();c.arc(x,y,2.4,0,7);c.fill()}
  c.globalAlpha=1;
  const bl=(x,y,lab,r)=>{c.fillStyle=css("--a");c.beginPath();c.arc(x,y,r+Math.sin(t*2)*.6,0,7);c.fill();
   txt(c,lab,x+8,y+4,11,css("--ink"))};
  bl(w-80,34,"적색 거성",7);bl(gx+36,gy-26,"백색 왜성",3.4);
  txt(c,"주계열",gx+(w-70)/2,(gy)/2,11,css("--ink"));}},

"허블 법칙":{lab:"거리와 후퇴 속도",note:"멀리 있는 은하일수록 빠르게 멀어집니다(v = H × r). 기울기가 허블 상수이고, 이것이 우주 팽창의 증거입니다.",ps:[{id:"H",label:"허블 상수",min:40,max:100,step:5,val:70,u:""}],
 draw(c,w,h,t,p){const[gx,gy]=axes(c,w,h,"거리(Mpc)","후퇴 속도(km/s)");
  c.strokeStyle=css("--a");c.lineWidth=1.6;
  line(c,gx,gy,gx+(w-44),gy-(gy-20)*(p.H/100));
  for(let i=1;i<=8;i++){const s=i/9,x=gx+(w-44)*s,y=gy-(gy-20)*(p.H/100)*s+Math.sin(i*2+t)*7;
   c.fillStyle=css("--ink");c.beginPath();c.arc(x,y,3.4,0,7);c.fill()}
  txt(c,`H = ${p.H} km/s/Mpc · 기울기가 클수록 빠른 팽창`,gx,16,11,css("--ink"));}}
};
})();
