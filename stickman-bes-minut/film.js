// «Бес минут» — стикман туралы қысқа әзіл. Әр кадр — t уақытының таза функциясы: draw(ctx,t)
const W=1080,H=1920,DUR=14.2,FPS=30,INK='#0d0b12';
const CUT=[0,2.6,7.35,10.15,DUR];
// сөздер: [мәтін, басы, соңы]
const LINES=[
 {pos:'stackR',end:2.6,w:[['БЕС',.18,.5],['МИНУТ',.56,.8],['ҚАНА',.84,1.12],['КӨЗІМДІ',1.16,1.52],['ЖҰМАЙЫН',1.6,2.02]]},
 {pos:'low',end:5.4,w:[['ММ…',3.29,3.98],['ТАҒЫ',4.2,4.52],['БЕС',4.58,4.8],['МИНУТ',4.86,5.22]]},
 {pos:'low',end:6.6,w:[['ЕҢ',5.43,5.8],['СОҢҒЫСЫ!',5.9,6.4]]},
 {pos:'top',end:8.24,w:[['НЕ?!',7.59,8.05]]},
 {pos:'top',end:10.15,w:[['САҒАТ',8.29,8.66],['НЕГЕ',8.72,8.93],['ОН',8.96,9.08],['ЕКІ?!',9.12,9.5]]},
 {pos:'low',end:14,w:[['ТІПТІ…',10.32,11.05],['ОЯТҚЫШЫМ',11.42,12.05],['ДА',12.1,12.15],['ҰЙЫҚТАП',12.17,12.46],['ҚАЛЫПТЫ',12.54,13.1]]}];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,t)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const back=(a,b,t)=>{const k=cl((t-a)/(b-a))-1;return 1+2.9*k*k*k+1.9*k*k};
const damp=(t,t0,f=3,d=5)=>t<t0?0:Math.exp(-(t-t0)*d)*Math.sin((t-t0)*f*6.283);
const mix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(L(v,B[i],k)).toString(16).padStart(2,'0')).join('')};
const rnd=i=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
let c; // ағымдағы контекст
const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const rg=(x,y,r0,r,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
function sh(d,fill,lw=7,inner){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(inner){c.save();c.clip(p);inner();c.restore()}if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke(p)}}
function ln(d,col=INK,lw=4,a=1){c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d));c.restore()}
const box=(x,y,w,h,r=0)=>`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r} ${-r} ${r}h${-(w-2*r)}q${-r} 0 ${-r} ${-r}v${-(h-2*r)}q0 ${-r} ${r} ${-r}z`;
const blur=(px,f)=>{c.save();c.filter=`blur(${px}px)`;f();c.restore()};

/* ───── БӨЛМЕ (d=0 таң алды, d=1 түс) ───── */
function room(d){
 const N=!d;
 c.fillStyle=N?lg(-200,0,1300,500,'#8f7a68','#5a5b74','#363f61','#27304f'):lg(-200,0,1300,500,'#e9cfa6','#e6d3b4','#d9d5c8','#cfd6d6');c.fillRect(-300,-300,1700,2600);
 // бұрыш пен төбе карнизі
 c.fillStyle=N?'rgba(12,16,40,.28)':'rgba(120,90,50,.13)';c.fillRect(640,-300,800,2000);
 ln('M640 170V1500',N?'#1a1f38':'#a58a66',5,.7);
 sh('M-300 60L640 170L1400 170L1400 120L640 120L-300 0z',N?'#4a4f6c':'#f1e3c8',4);
 // еден
 c.fillStyle=N?lg(0,1500,0,2000,'#2c1f24','#4a3029'):lg(0,1500,0,2000,'#9a6239','#c98a55');c.fillRect(-300,1500,1700,900);
 for(let i=0;i<9;i++){ln(`M-300 ${1530+i*i*9+i*22}H1400`,N?'#170f14':'#6d4021',4,.7);for(let j=0;j<4;j++){const x=-250+j*430+rnd(i*7+j)*200;ln(`M${x} ${1530+i*i*9+i*22}l-14 ${22+i*18}`,N?'#170f14':'#6d4021',3,.6)}}
 sh('M-300 1440L640 1470H1400V1510H640L-300 1486z',N?'#3c3f58':'#efe0c4',4);
 // кілем — ою-өрнекпен
 sh('M60 1690L1400 1660V2100H-80z',N?'#5e2f3d':'#b5484a',6,()=>{
  c.strokeStyle=N?'#a07a55':'#f0c98a';c.lineWidth=9;c.beginPath();c.moveTo(-60,1735);c.lineTo(1400,1702);c.stroke();
  for(let i=0;i<9;i++)ln(`M${70+i*160} 1835c-50 -10 -50 -72 0 -62c26 8 16 40 -6 32M${70+i*160} 1835c50 -10 50 -72 0 -62c-26 8 -16 40 6 32M${70+i*160} 1835v40`,N?'#a07a55':'#f0c98a',9)});
 // терезе
 const wx=770,wy=290,ww=360,wh=640;
 sh(box(wx-24,wy-24,ww+48,wh+48,6),N?'#48506f':'#f7efe0',6);
 sh(box(wx,wy,ww,wh),N?lg(0,wy,0,wy+wh,'#1c2a5e','#3a4f92','#8c7fae','#e8a58e'):lg(0,wy,0,wy+wh,'#4fb2ee','#a4dcf7','#e6f6fb'),6,()=>{
  if(N){for(let i=0;i<26;i++){c.fillStyle=`rgba(255,255,255,${.3+.6*rnd(i)})`;c.beginPath();c.arc(wx+rnd(i+40)*ww,wy+rnd(i+80)*300,1.5+rnd(i+9)*2.4,0,7);c.fill()}}
  else{c.fillStyle='#fff3b5';blur(16,()=>{c.beginPath();c.arc(1010,390,72,0,7);c.fill()});c.fillStyle='#ffe36b';c.beginPath();c.arc(1010,390,50,0,7);c.fill();
   c.fillStyle='rgba(255,255,255,.92)';[[850,470,1],[905,455,1.4],[955,476,1]].forEach(([x,y,s])=>{c.beginPath();c.arc(x,y,32*s,0,7);c.fill()});}
  // Алатау
  sh('M740 800L840 640L890 700L980 580L1060 690L1100 650L1200 790V960H740z',N?'#4b4f83':'#7ea2c6',4);
  c.fillStyle=N?'#b9b3d6':'#ffffff';c.fill(new Path2D('M980 580L1020 635L1000 650L982 632L962 655L944 628z M840 640L866 671L846 684L824 668z'));
  sh('M740 860Q850 780 970 845T1200 815V960H740z',N?'#2a3a5c':'#79b56a',4);
  // киіз үй
  sh('M812 878q0 -26 10 -30l44 -28l44 28q10 4 10 30z',N?'#8d88a5':'#fdf6e6',4);ln('M816 853h100',N?'#7a3f54':'#d2504b',6);sh('M855 878v-24h22v24z',N?'#ffcf7a':'#a4432f',3);
 });
 c.fillStyle=N?'#48506f':'#f7efe0';sh(box(wx+ww/2-9,wy,18,wh),c.fillStyle,5);sh(box(wx,wy+230,ww,18),c.fillStyle,5);
 sh(box(wx-50,wy+wh+20,ww+110,34,6),N?'#5a6282':'#fff8ea',6);
 // гүл
 sh('M935 890h96l-14 80h-68z',N?'#8b4c43':'#d97350',6);
 for(let i=0;i<9;i++){const a=-2.75+i*.29,l=76+rnd(i+4)*46,x=983+Math.cos(a)*l,y=890+Math.sin(a)*l;sh(`M983 892Q${(983+x)/2-16} ${(890+y)/2-20} ${x} ${y}Q${(983+x)/2+18} ${(890+y)/2+10} 983 892z`,N?'#2f5a55':'#4fa060',4)}
 // перде
 ln('M560 205H1300',N?'#16131f':'#6b4a2f',18);sh('M548 205a18 18 0 1 1 36 0a18 18 0 1 1 -36 0z',N?'#2b2434':'#8b6040',5);
 sh('M590 205H800Q770 620 806 1250Q700 1285 584 1250Q604 700 590 205z',N?lg(580,0,810,0,'#4b4458','#343653','#454c78'):lg(580,0,810,0,'#5f9a96','#77b5ae','#93cdc3'),6,()=>{
  for(let i=0;i<6;i++){const x=612+i*34;ln(`M${x} 210Q${x+8} 700 ${x-6} 1260`,N?'#191b32':'#3f7672',i%2?5:10,.42)}});
 for(let i=0;i<6;i++)ln(`M${606+i*36} 196v22`,N?'#8f7b5d':'#caa56a',7);
 // жарық сәулесі
 if(!N){c.save();c.globalCompositeOperation='soft-light';c.fillStyle=lg(1100,400,200,1500,'rgba(255,240,170,.95)','rgba(255,240,170,0)');c.fill(new Path2D('M770 300L1130 300L700 1900L-200 1900z'));c.restore()}
 // суреттер
 frame(60,330,230,330,N,0);frame(360,430,170,250,N,1);frame(-190,290,190,300,N,1);
 // шам жарығы
 if(N){c.save();c.globalCompositeOperation='screen';c.fillStyle=rg(60,880,20,760,'rgba(255,190,105,.95)','rgba(230,140,70,.42)','rgba(120,60,30,.1)','rgba(0,0,0,0)');c.fillRect(-300,0,1400,1700);c.restore()}
}
function frame(x,y,w,h,N,k){
 blur(12,()=>{c.fillStyle='rgba(10,8,20,.42)';c.fillRect(x+10,y+18,w,h)});
 sh(box(x,y,w,h,3),N?lg(x,y,x+w,y+h,'#a87a4d','#5f4335'):'#b88350',6);
 sh(box(x+17,y+17,w-34,h-34),N?'#a99a8c':'#fdf4e1',4,()=>{const a=x+w/2,b=y+h/2;
  if(!k){c.fillStyle=N?'#a35c43':'#ec8250';c.beginPath();c.arc(a+22,b-52,40,0,7);c.fill();
   sh(`M${x} ${b+50}L${a-40} ${b-34}L${a} ${b+24}L${a+46} ${b-20}L${x+w} ${b+56}V${y+h}H${x}z`,N?'#3f4a68':'#4f86a8',4);
   sh(`M${x} ${b+84}Q${a} ${b+30} ${x+w} ${b+86}V${y+h}H${x}z`,N?'#5d5a48':'#86ad63',4)}
  else{ln(`M${a} ${b+66}V${b-60}`,N?'#4c4038':'#a8483f',8);for(const s of[-1,1])for(let i=0;i<3;i++)ln(`M${a} ${b+48-i*44}c${s*48} -4 ${s*46} -46 ${s*20} -40c${s*-16} 6 ${s*-6} 24 ${s*6} 16`,N?'#4c4038':'#a8483f',8)}});
}
function furniture(d){
 const w1=mix('#7d5236','#c98d56',d),w2=mix('#54352c','#a56a3b',d),w3=mix('#38242a','#80502c',d);
 // кереует басы
 sh('M196 1420V900Q196 850 246 850H330V1420z',lg(196,0,330,0,w1,w2),7);ln('M226 1400V910Q226 880 256 880',w3,5,.7);
 // матрас, жақтау
 sh('M220 1330H1400V1500H220z',lg(0,1330,0,1500,w1,w3),7);for(let i=0;i<4;i++)ln(`M${260+i*60} ${1365+i*30}q300 -14 900 6`,w3,3,.5);
 sh('M236 1490h60v110h-46z',w2,6);
 sh('M225 1170Q240 1140 300 1140H1400V1345H235Q212 1260 225 1170z',lg(0,1140,0,1345,mix('#d8b996','#fff3dd',d),mix('#7f6d72','#d9bf98',d)),7);
 ln('M240 1218Q700 1200 1300 1222',mix('#6f5c62','#b99c74',d),4,.7);
 // жастықтар
 blur(14,()=>{c.fillStyle='rgba(30,18,40,.4)';c.beginPath();c.ellipse(400,1160,190,26,0,0,7);c.fill()});
 sh('M262 1130Q222 960 268 842Q290 800 332 826Q440 900 470 1080Q470 1150 400 1152Q300 1160 262 1130z',lg(250,850,470,1120,mix('#a5746c','#f0a48c',d),mix('#574a69','#c8776d',d)),7);
 ln('M292 870Q276 980 296 1100',INK,4,.35);
 sh('M286 1140Q262 1000 318 890Q338 862 376 892Q500 990 540 1120Q548 1164 500 1164Q360 1176 286 1140z',lg(290,900,540,1150,mix('#f6d9ae','#fffaf0',d),mix('#94839a','#e2cfb4',d)),7);
 ln('M330 920Q306 1020 324 1120M352 930Q366 960 362 990M480 1110Q440 1096 420 1104',INK,4,.32);
}
function nightstand(d){
 const w1=mix('#94613c','#d89c62',d),w2=mix('#5f3c2f','#b27443',d),w3=mix('#38242a','#80502c',d);
 blur(18,()=>{c.fillStyle='rgba(10,6,16,.45)';c.fillRect(-60,1590,300,34)});
 sh('M-80 1590h40l-6 70h-22zM170 1590h42l-10 70h-22z',w3,6);
 sh('M-100 1230H222V1600H-100z',lg(-100,0,222,0,w1,w2),7);
 sh('M-70 1262H194V1392H-70z',lg(0,1262,0,1392,w1,w2),6);ln('M-50 1300q120 -16 230 4M-50 1346q90 14 230 -4',w3,3,.55);
 sh('M52 1326a16 16 0 1 1 32 0a16 16 0 1 1 -32 0z','#d9a441',5);
 sh('M-70 1420H194V1576H-70z',mix('#1d141d','#5d3a24',d),6);
 sh('M-50 1536H130V1574H-50zM-40 1500H140V1536H-40z',mix('#3d5d7a','#5b9ac0',d),5);
 sh('M-124 1196H246V1234H-124z',lg(0,1196,0,1234,mix('#c08656','#edb67c',d),w2),7);
}
function lamp(d){
 const n=1-d;
 sh('M-22 1192Q-22 1166 20 1164V950H46V1164Q88 1166 88 1192z',lg(-20,0,90,0,mix('#c99652','#e0b77a',d),mix('#6a4532','#a87842',d)),6);
 if(n>0){c.save();c.globalAlpha*=n;c.globalCompositeOperation='screen';c.fillStyle=rg(33,900,10,330,'rgba(255,205,120,.9)','rgba(255,170,80,.25)','rgba(0,0,0,0)');c.fillRect(-320,560,740,700);c.restore()}
 sh('M-28 760H92L146 968Q33 996 -80 968z',lg(0,760,0,980,mix('#ffe1a0','#f7e6c5',d),mix('#fff7d4','#fff6e2',d),mix('#f2ab55','#dfc394',d)),7);
 ln('M-20 780L-62 960M84 780L126 960',mix('#d08a3c','#c0a070',d),4,.6);
}
/* ───── ОЯТҚЫШ ───── */
function clock(x,y,s,o){ // o:{txt,ring,sleep,rot,d}
 c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(s,s);
 sh('M-52 -4l-16 18h22zM52 -4l16 18h-22z','#3a3442',6);
 for(const k of[-1,1])sh(`M${k*18} -96q${k*4} -34 ${k*32} -30q${k*26} 6 ${k*20} 34z`,'#f3b53c',6);
 sh('M-10 -96v-22h20v22z','#e0575a',5);
 sh(box(-86,-98,172,104,26),lg(0,-98,0,6,'#ee6a62','#b93b50'),7);ln('M-66 -84Q-30 -90 40 -88','#ffb8a6',6,.8);
 sh(box(-68,-80,136,68,14),'#141a26',5);
 c.save();c.shadowColor=o.sleep?'#6fd6ff':'#7ff5e0';c.shadowBlur=14;
 if(o.sleep){const b=Math.sin(o.sleep*3)*2;ln(`M-42 ${-50+b}q12 13 24 0M18 ${-50+b}q12 13 24 0`,'#a5ecff',6);c.fillStyle='#a5ecff';c.beginPath();c.ellipse(0,-28+b,7,5+3*Math.sin(o.sleep*3),0,0,7);c.fill()}
 else{c.fillStyle='#a8fff0';c.font=`800 ${o.txt.length>4?41:47}px Rubik`;c.textAlign='center';c.textBaseline='middle';c.fillText(o.txt,0,-44)}
 c.restore();
 if(o.ring)for(const k of[-1,1])ln(`M${k*100} -104l${k*22} -16M${k*106} -74h${k*28}M${k*76} -132l${k*12} -22`,'#ffe07a',8);
 c.restore();
}
/* ───── КЕЙІПКЕР ───── */
const SLEEVE=d=>[mix('#4b3d7c','#6d58b5',d),mix('#241d44','#41327c',d),mix('#7a68b4','#9b87e0',d)];
function limb(S,Hn,bend,w,d){ // иық→қол, иілген қалың сызық
 const mx=(S[0]+Hn[0])/2,my=(S[1]+Hn[1])/2,dx=Hn[0]-S[0],dy=Hn[1]-S[1],l=Math.hypot(dx,dy)||1;
 const q=[mx-dy/l*bend,my+dx/l*bend],p=`M${S}Q${q} ${Hn}`,[a,b,e]=SLEEVE(d);
 ln(p,INK,w+14);ln(p,a,w);
 c.save();c.translate(5,9);ln(p,b,w*.42,.75);c.restore();c.save();c.translate(-4,-w*.24);ln(p,e,w*.14,.55);c.restore();
 return Math.atan2(Hn[1]-q[1],Hn[0]-q[0]);
}
const FING={ // саусақтар: [бұрыш, ұзындық]
 open:[[-.62,50],[-.2,60],[.2,57],[.58,46]],point:[[-.12,66],[.25,26],[.55,24]],grip:[[-.3,30],[.05,34],[.4,30]],flat:[[-.24,50],[.02,56],[.28,50]]};
function hand(x,y,a,pose,th=-1,s=1,d=0){
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 const F=[...FING[pose].map(([g,l])=>[10,0,g,l,20]),[2,th*8,th*1.15,pose=='grip'?34:42,20]];
 const all=(col,e)=>{for(const[px,py,g,l,w]of F){const k=g*.45;ln(`M${px} ${py+Math.sin(g)*14}Q${px+Math.cos(k)*l*.55} ${py+Math.sin(g)*20+Math.sin(k)*l*.5} ${px+Math.cos(g)*l} ${py+Math.sin(g)*(l+8)}`,col,w+e)}c.fillStyle=col;c.beginPath();c.ellipse(6,0,28+e/2,25+e/2,0,0,7);c.fill()};
 all(INK,13);all(mix('#e8e3ee','#ffffff',d),0);
 c.save();c.globalAlpha=.35;c.fillStyle='#8f86b0';c.beginPath();c.ellipse(2,13,22,9,0,0,7);c.fill();c.restore();
 const g=FING[pose];for(let i=0;i<g.length-1;i++){const m=(g[i][0]+g[i+1][0])/2;ln(`M${22+Math.cos(m)*4} ${Math.sin(m)*26}L${Math.cos(m)*40+6} ${Math.sin(m)*38}`,INK,3.5,.75)}
 // манжета
 c.restore();c.save();c.translate(x-Math.cos(a)*27*s,y-Math.sin(a)*27*s);c.rotate(a);c.scale(s,s);
 sh(box(-17,-32,30,64,11),SLEEVE(d)[0],7);ln('M-8 -20V20M2 -22V22',SLEEVE(d)[1],3.5,.8);c.restore();
}
function torso(N,P,d,w=1){
 const dx=P[0]-N[0],dy=P[1]-N[1],l=Math.hypot(dx,dy);c.save();c.translate(N[0],N[1]);c.rotate(Math.atan2(dy,dx)-Math.PI/2);
 const[a,b,e]=SLEEVE(d);
 sh('M-28 -40H28V20H-28z',mix('#cfc8dd','#e9e4ee',d),7);
 sh(`M-40 0Q-104 ${10} ${-116*w} 78Q${-120*w} ${l*.6} ${-98*w} ${l}H${98*w}Q${122*w} ${l*.6} ${116*w} 78Q104 10 40 0Q0 24 -40 0z`,lg(-116,0,116,60,a,mix(a,b,.35),b),8,()=>{
  c.globalAlpha=.2;for(let i=0;i<8;i++){c.fillStyle=e;c.fillRect(-140,50+i*46,280,12)}c.globalAlpha=1;
  ln(`M-70 80Q-60 ${l*.5} -82 ${l*.8}M66 90Q50 ${l*.6} 74 ${l*.85}`,INK,5,.4)});
 sh('M-42 -4Q0 26 42 -4L38 14Q0 42 -38 14z',e,6);c.restore();
}
function head(x,y,rot,f,d){ // f:{fx,fy,eye,brow,browA,px,py,mo,mw,smile,round,bags,capSide,sw,blush,one,sq}
 c.save();c.translate(x,y);c.rotate(rot);const q=f.sq||0;c.scale(1+q,1-q);
 const s=f.capSide||-1,sw=f.sw||0,lift=16+(f.lift||0);
 sh('M-130 0A130 130 0 1 1 130 0A130 130 0 1 1 -130 0z',mix('#eeeaf2','#ffffff',d),8.5,()=>{
  c.fillStyle=rg(-30,-26,60,168,'rgba(150,140,190,0)','rgba(150,140,190,.06)',`rgba(118,108,165,${L(.75,.5,d)})`);c.fillRect(-140,-140,280,280);
  if(d<1){c.globalAlpha=1-d;c.fillStyle=lg(-130,0,20,0,'rgba(255,190,110,.6)','rgba(255,190,110,0)');c.fillRect(-140,-140,280,280);c.fillStyle=lg(135,0,60,0,'rgba(110,150,255,.4)','rgba(110,150,255,0)');c.fillRect(-140,-140,280,280);c.globalAlpha=1}
 });
 const fx=f.fx||0,fy=f.fy||0;
 // бет
 for(const k of[-1,1]){
  const ex=fx+k*47*(1-Math.abs(fx)/260),ey=fy+4;let o=f.eye;if(f.one!=null&&k==1)o=f.one;
  if(o<.1){ln(`M${ex-28} ${ey+2}Q${ex} ${ey+25} ${ex+28} ${ey+2}`,INK,7.5);ln(`M${ex-22} ${ey+13}l-7 8M${ex+22} ${ey+13}l7 8`,INK,5)}
  else{const ry=L(20,46,cl(o)),big=o>1?1+(o-1)*.35:1,lid=cl(1-o);
   sh(`M${ex-34*big} ${ey}A${34*big} ${44*big} 0 1 1 ${ex+34*big} ${ey}A${34*big} ${44*big} 0 1 1 ${ex-34*big} ${ey}z`,'#fff',6.5,()=>{
    c.fillStyle=INK;const r=o>1?11:17;const pX=ex+(f.px||0)*15,pY=ey+(f.py||0)*18+lid*12;c.beginPath();c.ellipse(pX,pY,r,r*1.18,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(pX-r*.32,pY-r*.42,r*.3,0,7);c.fill();
    if(lid>0){const yy=ey-46+92*lid*.86,ti=(f.lidA||0)*k*10;sh(`M${ex-50} ${ey-70}H${ex+50}V${yy+ti}L${ex-50} ${yy-ti}z`,mix('#c9c1d8','#d9d2e4',d),6.5)}});
   if(f.bags){ln(`M${ex-28} ${ey+50}Q${ex} ${ey+69} ${ex+28} ${ey+50}`,'#8a7fa8',7,.85*f.bags);ln(`M${ex-18} ${ey+66}Q${ex} ${ey+78} ${ex+18} ${ey+66}`,'#8a7fa8',5,.5*f.bags)}
  }
  const by=ey-60-(f.brow||0)*16,A=(f.browA||0)*13*k;ln(`M${ex-25} ${by+A+3}Q${ex} ${by-11} ${ex+25} ${by-A+3}`,INK,9.5);
  if(f.blush){c.save();c.globalAlpha=f.blush*.5;c.fillStyle='#ff8d8d';blur(7,()=>{c.beginPath();c.ellipse(ex+k*24,ey+48,20,11,0,0,7);c.fill()});c.restore()}
 }
 // ауыз
 {const mx=fx*1.12,my=fy+72,w=(f.mw||34)*(1-.5*(f.round||0)),o=cl(f.mo||0,0,1.3),sm=(f.smile||0)*13;
 if(o<.09)ln(`M${mx-w} ${my-sm*.6}Q${mx} ${my+sm*1.35} ${mx+w} ${my-sm*.6}`,INK,7.5);
 else{const h=o*48;sh(`M${mx-w} ${my-sm*.6}Q${mx} ${my-sm*.1-(f.round||0)*h*.8} ${mx+w} ${my-sm*.6}Q${mx+w*.95} ${my+h} ${mx} ${my+h}Q${mx-w*.95} ${my+h} ${mx-w} ${my-sm*.6}z`,'#4a1322',7,()=>{
   c.fillStyle='#ef6f78';c.beginPath();c.ellipse(mx+3,my+h*1.02,w*.68,h*.42,0,0,7);c.fill();
   if((f.round||0)<.5){c.fillStyle='#fff';c.beginPath();c.ellipse(mx,my-sm*.35,w*.86,Math.min(13,h*.36),0,0,7);c.fill()}})}
 if(f.drool>.3)sh(`M${mx+w-4} ${my+2}q12 ${f.drool*28} 2 ${f.drool*44}q-16 6 -14 -12z`,'#a9defa',4)}
 // ұйқы қалпағы
 c.save();c.translate(0,-lift);c.scale(s,1);
 const tx=238+sw*22,ty=-34+Math.abs(sw)*-10+sw*26,cA=mix('#1fa49a','#2ec4b6',d),cB=mix('#0d5863','#168f8d',d),cC=mix('#69d6c3','#8ff0de',d);
 sh(`M-127 -52C-134 -180 -20 -262 86 -218C176 -186 ${tx-8} -130 ${tx} ${ty}C${tx-52} -70 ${tx-78} -112 128 -52z`,lg(-120,-200,190,-20,cC,cA,cB),8.5,()=>{
  c.globalAlpha=.9;for(const[a,b,r]of[[-62,-128,11],[14,-168,9],[-8,-104,8],[70,-124,10],[128,-146,8],[178,-98,8]]){c.fillStyle='#fff3c9';c.beginPath();for(let i=0;i<10;i++){const g=i*.6283-1.57,R=i%2?r*.5:r*1.25;c.lineTo(a+Math.cos(g)*R,b+Math.sin(g)*R)}c.fill()}c.globalAlpha=1;
  ln('M104 -190Q132 -150 124 -90',cB,9,.7)});
 sh('M-140 -58Q0 -128 140 -62Q152 -34 134 -20Q0 -84 -132 -16Q-154 -32 -140 -58z',lg(-140,0,140,0,'#fff6e0','#f2e2c4','#b9a7a5'),8,()=>{for(let i=0;i<13;i++)ln(`M${-126+i*21} ${-20-34*Math.cos((i-6)/4.4)}v-44`,'#a08d8b',3.5,.5)});
 c.save();c.translate(tx+4,ty+16);c.rotate(sw*.6);let p='';for(let i=0;i<=14;i++){const g=i/14*6.283,r=i%2?36:29;p+=(i?'L':'M')+(Math.cos(g)*r).toFixed(1)+' '+(Math.sin(g)*r).toFixed(1)}
 sh(p+'z',rg(-8,-8,3,40,'#fffaf0','#f0dfc4','#bda9ae'),7);c.restore();c.restore();
 c.restore();
}
/* ───── КӨРПЕ ───── */
function blanket(ex,ey,d,knee=0,wv=0){
 const A=mix('#c58a55','#f2b56b',d),B=mix('#5b4153','#c27a4b',d),kn=1040-knee;
 const p=`M${ex} ${ey}C${ex+90} ${ey-6} 700 ${kn+40+wv} 820 ${kn+wv}C930 ${kn-10} 1010 1060 1120 1020C1200 1000 1300 1040 1400 1060V1440Q1200 1424 1000 1446T640 1440Q${ex+80} 1452 ${ex+22} 1428C${ex+6} 1350 ${ex+52} 1260 ${ex+8} 1180C${ex-20} 1120 ${ex-16} ${ey+50} ${ex} ${ey}z`;
 for(let i=0;i<32;i++){const x=ex+36+i*30;ln(`M${x} 1432q${Math.sin(i*2.1)*5} 22 ${Math.sin(i*1.3)*6} 46`,INK,9);ln(`M${x} 1432q${Math.sin(i*2.1)*5} 22 ${Math.sin(i*1.3)*6} 44`,mix(A,B,.3),4)}
 sh(p,lg(ex,1000,ex+500,1440,A,mix(A,B,.45),B),8,()=>{
  // құрақ көрпе өрнегі
  const pal=[mix('#a2454d','#e0605a',d),mix('#2f6f78','#3fa79f',d),mix('#c79a4e','#ffd27a',d)];
  for(let r=0;r<5;r++)for(let i=0;i<14;i++){const x=ex-60+i*96+(r%2)*48,y=990+r*96+Math.sin(x/110)*14;c.save();c.globalAlpha=.62;sh(`M${x} ${y-48}L${x+48} ${y}L${x} ${y+48}L${x-48} ${y}z`,pal[(i+r)%3],3);c.globalAlpha=.7;sh(`M${x} ${y-20}L${x+20} ${y}L${x} ${y+20}L${x-20} ${y}z`,'#f7e3bd',0);c.restore()}
  blur(16,()=>{ln(`M${ex+150} 1090Q${ex+190} 1250 ${ex+130} 1440M${ex+330} 1080Q${ex+310} 1260 ${ex+350} 1440M${ex+540} 1060Q${ex+580} 1240 ${ex+530} 1440`,'#1d1030',34,.42);ln(`M700 ${kn+62}Q820 ${kn+14} 960 1070`,d>.5?'#fff2c8':'#a9b8ff',30,.45)});
  c.fillStyle=lg(0,1200,0,1450,'rgba(20,10,40,0)',`rgba(20,10,40,${L(.5,.28,d)})`);c.fillRect(0,900,1500,600)});
 // қайырылған жиек
 const f=`M${ex-6} ${ey-14}C${ex+36} ${ey-26} ${ex+66} ${ey-14} ${ex+70} ${ey+12}C${ex+48} ${ey+70} ${ex+60} 1130 ${ex+80} 1190C${ex+110} 1270 ${ex+66} 1350 ${ex+84} 1426Q${ex+44} 1446 ${ex+6} 1424C${ex-14} 1350 ${ex+30} 1262 ${ex-10} 1184C${ex-40} 1120 ${ex-36} ${ey+40} ${ex-6} ${ey-14}z`;
 sh(f,lg(ex-20,0,ex+100,0,mix('#e7c9a0','#fff7e4',d),mix('#8d7887','#dcc3a0',d)),7.5);
 ln(`M${ex+16} ${ey+16}Q${ex-6} 1110 ${ex+30} 1190M${ex+50} 1280Q${ex+30} 1340 ${ex+44} 1400`,INK,4,.35);
}
function zzz(x,y,t,t0,s=1,col='#fff'){c.save();c.textAlign='center';for(let i=0;i<4;i++){const k=(t-t0)*.62-i*.34;if(k<0)continue;const u=k%1.36;if(u>1)continue;c.save();c.globalAlpha=Math.sin(u*3.14);c.translate(x+u*70*s+Math.sin(u*6)*12,y-u*150*s);c.rotate(Math.sin(u*5+i)*.25);c.font=`900 ${(34+u*44)*s}px Rubik`;c.lineWidth=11*s;c.lineJoin='round';c.strokeStyle=INK;c.strokeText('Z',0,0);c.fillStyle=col;c.fillText('Z',0,0);c.restore()}c.restore()}
/* ───── ЕРІН ҚИМЫЛЫ: әріпке қарай + дауыс қаттылығы ───── */
let ENV=[];
function mouth(t){let v={o:0,r:0,w:34};for(const l of LINES)for(const[s,a,b]of l.w)if(t>=a-.03&&t<=b+.05){const q=s.replace(/[^\p{L}]/gu,''),ch=q[cl(Math.floor((t-a)/(b-a)*q.length),0,q.length-1)];
  if('АӘ'.includes(ch))v={o:1,r:0,w:36};else if('ОӨҰҮУ'.includes(ch))v={o:.62,r:.75,w:32};else if('ЕІЫЙ'.includes(ch))v={o:.55,r:0,w:40};else if('МБП'.includes(ch))v={o:0,r:0,w:30};else v={o:.3,r:0,w:34}}
 return v}
function talk(t){let o=0,r=0,w=0;for(let i=-2;i<=2;i++){const m=mouth(t+i*.022);o+=m.o/5;r+=m.r/5;w+=m.w/5}const e=ENV[Math.round(t*FPS)]??1;return{mo:o*cl(.35+e*.9,0,1.15),round:r,mw:w}}
const blink=(t,...ts)=>{for(const b of ts){const k=Math.abs(t-b)/.09;if(k<1)return k}return 1};
/* ───── САХНАЛАР ───── */
let RN,RD;
function cam(z,x,y,r=0){c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y)}
function bg(d,bl){c.save();if(bl)c.filter=`blur(${bl}px)`;c.drawImage(RN,-200,-100,1500,2200);if(d>0){c.globalAlpha=d;c.drawImage(RD,-200,-100,1500,2200)}c.restore()}
function s1(t){
 const k=ss(0,2.6,t);cam(L(1.02,1.1,k),L(540,520,k),L(960,985,k));bg(0,0);furniture(0);nightstand(0);lamp(0);
 clock(176,1194,.74,{txt:t%1<.5?'7:00':'7 00'});
 const pull=ss(.35,1.15,t)+.03*damp(t,1.15,2,6),br=Math.sin(t*3)*3,down=ss(1.35,2.2,t),hx=L(454,428,down),hy=L(832,868,down)+br;
 torso([L(478,456,down),hy+126],[735,1125],0);
 const ex=L(596,500,pull),ey=L(1066,1012,pull);
 limb([560,1030],[ex+40,ey+4],-26,54,0);
 blanket(ex,ey,0,18+br,Math.sin(pull*3.1)*-34);
 hand(ex+34,ey+8,1.15,'grip',-1,.95);
 const m=talk(t),bl=blink(t,.75);
 head(hx,hy,L(-.02,-.2,down)+Math.sin(t*5)*.012,{fx:L(38,28,down),fy:4,eye:L(.62,0,ss(1.35,1.85,t))*bl,px:.25,brow:L(.2,.45,down),mo:m.mo*.85,mw:m.mw,round:m.round,smile:1,sw:-pull*.2+.7*damp(t,.4,1.6,2.4)+.4*damp(t,1.6,1.5,3)},0);
 // үстінен қысқан екінші қол
 {const g=[L(560,548,pull),L(1078,1062,pull)];limb([L(420,408,down),1026],g,44,54,0);hand(...g,.12,'flat',-1,.95)}
}
function s2(t){
 const d=ss(6.55,7.25,t),k=(t-2.6)/4.75,ring=t<3.95,sl=3.95,hit=damp(t,sl,6,9);
 cam(L(2,2.14,k),L(352,372,k)+hit*5,L(955,930,k)-hit*9);bg(d,3.2);furniture(d);nightstand(d);lamp(d);
 const jit=ring?Math.sin(t*95)*.075:hit*.1;
 const mins=Math.floor(L(425,720,ss(6.6,7.3,t)));
 const txt=`${Math.floor(mins/60)}:${String(mins%60).padStart(2,'0')}`;
 clock(186+(ring?Math.sin(t*120)*3:0),1194+(ring?-Math.abs(Math.sin(t*50))*7:0),.92,{txt,ring:ring&&Math.floor(t*12)%2==0,rot:jit});
 const br=Math.sin(t*2.6)*4,m=talk(t),nag=ring?Math.sin(t*22)*.012:0;
 torso([462,990+br],[760,1130],d);
 const peek=ss(5.35,5.6,t)*(1-ss(6.35,6.6,t)),hum=t>3.2&&t<4.1;
 blanket(506,1040+br,d,20);
 limb([590,1086],[566,1062+br],10,50,d);hand(556,1060+br,2.9,'grip',1,.95,d);
 head(L(438,430,peek),L(868,862,peek)+br,L(-.2,-.11,peek)+nag+Math.sin(t*1.7)*.02,{fx:L(10,18,peek),fy:8,eye:0,one:peek*.72,px:-.15,brow:ring?-.2:.3+peek*.5,browA:ring?.9*(1-ss(3.7,4,t)):0,mo:hum?0:m.mo,mw:hum?26:m.mw,round:hum?0:m.round,smile:ring&&t<3.3?-.8:1.1,blush:.6*ss(4,4.4,t),drool:ss(6.5,7.2,t),sw:.25*Math.sin(t*1.7)+.5*damp(t,sl,1.7,3)},d);
 // сағатты басатын қол → кейін бір саусақ
 const r=ss(3.3,3.72,t),slap=ss(3.82,3.95,t),up=ss(5.2,5.5,t)*(1-ss(6.4,6.75,t));
 let hx=L(400,196,r),hy=L(1090,1010,r)+slap*72;{const rest=ss(5.7,6.4,t);hx=L(hx,318,rest);hy=L(hy,1118,rest)}hx=L(hx,300,up);hy=L(hy,908,up)-damp(t,5.5,2.4,5)*12;
 if(t>3.3){limb([396,1052],[hx+10,hy+14],L(-30,-36,up),50,d);hand(hx,hy,L(L(3.05,2.75,slap),-1.75,up)+up*Math.sin(t*9)*.05,up>.35?'point':'flat',1,.95,d)}
 if(t>6.5)zzz(478,690,t+.9,6.5,.9);
}
function s3(t){
 const u=t-7.35,pop=back(0,.24,u),sh_=damp(t,7.35,9,7),z=L(1.75,1.28,ss(0,.22,u))+ss(8.2,10.1,t)*.2+.05*ss(8.24,8.34,t)*(1-ss(8.4,8.7,t));
 cam(z,L(430,470,ss(0,.3,u))+sh_*14,L(900,890,ss(0,.3,u))-sh_*20,sh_*.012);bg(1,0);furniture(1);nightstand(1);lamp(1);
 clock(172,1194,.98,{txt:Math.floor(t*4)%2?'12:00':'12 00',rot:.02*Math.sin(t*30)*(1-ss(8,8.3,t))});
 const br=Math.sin(t*9)*3,look=ss(8.2,8.32,t),point=ss(8.75,8.9,t);
 const nx=L(470,560,pop),ny=L(1010,912,pop)+br;
 torso([nx,ny],[655,1170],1);
 blanket(L(510,520,pop),L(1040,1092,pop),1,30,-40*damp(t,7.4,2,4));
 const m=talk(t),hx=nx-4,hy=ny-126;
 head(hx,hy,L(-.22,0,pop)-look*.06+.05*damp(t,7.55,3,4),{fx:L(8,-34,look),fy:4+look*6,eye:1.45,px:-.75*look+.12*Math.sin(t*40)*(1-look),py:.55*look,brow:.75+m.mo*.3,browA:-.7,mo:Math.max(t<7.6?.9*pop:0,m.mo*1.2,.12),mw:Math.max(28,m.mw),round:t<8.24?.35:Math.max(.25,m.round),smile:-.6,capSide:-1,sw:1.3*damp(t,7.4,1.7,2.4),lift:70*Math.max(0,damp(t,7.38,1.3,3)),sq:-.06*damp(t,7.38,3,6)},1);
 // қолдар: басын ұстау → сағатты көрсету
 const la=[L(hx-146,330,point),L(hy+66,1040,point)+br],a1=limb([nx-86,ny+70],[la[0]+8,la[1]+16],L(90,24,point),52,1);
 hand(...la,L(-1.15,2.6,point),point>.5?'point':'open',point>.5?1:1,1,1);
 const ra=[hx+146,hy+66-br];limb([nx+92,ny+72],[ra[0]-2,ra[1]+18],-96,52,1);hand(...ra,-1.95,'open',-1,1,1);
 // шок сызықтары
 if(u<.7||(t>9.1&&t<9.45)){c.save();c.globalAlpha=1-ss(.45,.7,u<.7?u:u-1.5);for(let i=0;i<9;i++){const a=-2.75+i*.3,r=235+Math.sin(t*40+i)*10;ln(`M${hx+Math.cos(a)*r} ${hy-40+Math.sin(a)*r}L${hx+Math.cos(a)*(r+58)} ${hy-40+Math.sin(a)*(r+58)}`,INK,18);ln(`M${hx+Math.cos(a)*r} ${hy-40+Math.sin(a)*r}L${hx+Math.cos(a)*(r+58)} ${hy-40+Math.sin(a)*(r+58)}`,'#fff',8)}c.restore()}
}
function s4(t){
 const u=t-10.15,k=ss(0,3.4,u);cam(L(1.78,1.95,k),L(452,440,k),L(935,925,k));bg(1,3);furniture(1);
 const slump=ss(0,.7,u),br=Math.sin(t*2.2)*5,cam_=ss(13.2,13.4,t),lift=back(.1,.65,u);
 const nx=520,ny=940+slump*16+br;
 torso([nx,ny],[690,1160],1);blanket(520,1100,1,20);
 const ra=[650,1130];limb([nx+86,ny+74],ra,-34,52,1);hand(ra[0],ra[1],.8,'flat',-1,1,1);
 const m=talk(t),sigh=0;
 head(nx-14-slump*8,ny-120+slump*6,L(0,-.13,slump)+cam_*.06+Math.sin(t*1.6)*.015,{fx:L(-36,0,cam_),fy:L(14,4,cam_),eye:L(.95,.5,ss(.1,.8,u))*blink(t,11.2,13.65),lidA:-.9,px:L(-.7,0,cam_),py:L(.75,0,cam_),brow:.2+m.mo*.3,browA:-1.1,bags:1,mo:m.mo*.85,mw:Math.max(27,m.mw*.9),round:m.round,smile:-1,capSide:1,sw:.35*Math.sin(t*1.8)+.6*damp(t,10.2,1.4,3)},1);
 const hx=332,hy=L(1330,1120,lift)+br*.8;limb([nx-82,ny+82],[hx+44,hy+26],52,54,1);
 clock(hx-16,hy+6,1.24,{sleep:t,rot:-.1+Math.sin(t*3)*.035});
 hand(hx+44,hy+14,-2.75,'grip',1,1.12,1);
 zzz(270,935,t+.8,10.3,.72,'#a5ecff');
}
function text(t){
 for(const l of LINES){const a=l.w[0][1];if(t<a-.12||t>l.end)continue;
  c.save();c.textBaseline='middle';c.lineJoin='round';const st=l.pos=='stackR',size=st?66:l.pos=='top'?92:68;c.font=`900 ${size}px Rubik`;
  let rows;if(st)rows=l.w.map(w=>[w]);else{rows=[[]];let x=0;for(const w of l.w){const ww=c.measureText(w[0]+' ').width;if(x+ww>(l.pos=='top'?760:860)){rows.push([]);x=0}rows.at(-1).push(w);x+=ww}}
  let y=st?520:l.pos=='top'?265:t<8?1590:1500;const cx=st?800:540;
  for(const r of rows){const full=r.map(w=>w[0]).join(' ');let x=cx-c.measureText(full).width/2;
   for(const w of r){const ww=c.measureText(w[0]).width,on=ss(w[1]-.12,w[1]+.05,t),p=l.pos=='top'?back(w[1]-.1,w[1]+.14,t):1;
    if(on>0){c.save();c.globalAlpha=on;c.translate(x+ww/2,y);c.scale(.5+.5*p,.5+.5*p);c.textAlign='center';c.strokeStyle='#08060c';c.lineWidth=size*.24;c.strokeText(w[0],3,5);c.fillStyle=mix('#8b8b93','#ffffff',ss(w[1]-.02,w[1]+.1,t));c.fillText(w[0],0,0);c.restore()}
    x+=ww+c.measureText(' ').width}y+=size*1.14}
  c.restore()}
}
let grain;
function init(){
 const mk=d=>{const e=document.createElement('canvas');e.width=3000;e.height=4400;c=e.getContext('2d');c.scale(2,2);c.translate(200,100);room(d);return e};RN=mk(0);RD=mk(1);
 grain=document.createElement('canvas');grain.width=540;grain.height=960;const g=grain.getContext('2d'),im=g.createImageData(540,960);for(let i=0;i<im.data.length;i+=4){im.data[i]=im.data[i+1]=im.data[i+2]=90+rnd(i)*76;im.data[i+3]=255}g.putImageData(im,0,0);
}
function draw(ctx,t){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';
 const i=t<CUT[1]?0:t<CUT[2]?1:t<CUT[3]?2:3;c.save();[s1,s2,s3,s4][i](t);c.restore();
 const d=i<1?0:i==1?ss(6.55,7.25,t):1;
 c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.16;c.imageSmoothingEnabled=false;c.drawImage(grain,0,0,W,H);c.restore();
 c.fillStyle=rg(W/2,H*.47,620,1250,'rgba(10,6,24,0)',`rgba(10,6,24,${L(.62,.26,d)})`);c.fillRect(0,0,W,H);
 if(i==2){const f=1-ss(7.35,7.5,t);if(f>0){c.fillStyle=`rgba(255,250,225,${f*.6})`;c.fillRect(0,0,W,H)}}
 text(t);
}
