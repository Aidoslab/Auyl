// ОРЫНДАР МЕН ЗАТТАР. Орын = PLACES.аты=d=>{…} (d=0 түн, d=1 күн), әлем координатасы ≈ x −200…1300, y −100…2100, еден y≈1500.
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
PLACES.bedroom=room;
/* ───── АС ҮЙ ───── */
PLACES.kitchen=d=>{
 const N=!d,w1=N?'#5f4640':'#d9a066',w2=N?'#382a35':'#b57a45',ink=N?'#171226':'#8a5a33';
 c.fillStyle=N?lg(-200,0,1300,1500,'#2f3a63','#232c50','#1a2040'):lg(-200,0,1300,1500,'#fbe6bd','#f6d9a8','#efcf9f');c.fillRect(-300,-300,1700,2600);
 // кафель
 for(let r=0;r<6;r++)for(let i=0;i<12;i++){c.fillStyle=N?(r+i)%2?'#2c3860':'#334170':(r+i)%2?'#d8ece4':'#c3e2d8';c.fillRect(-200+i*84,860+r*62,80,58)}
 ln('M-300 856H800',ink,6);
 // еден
 c.fillStyle=N?lg(0,1500,0,2000,'#2a2440','#3a3152'):lg(0,1500,0,2000,'#d58f60','#e8ae7c');c.fillRect(-300,1500,1700,900);
 c.save();c.beginPath();c.rect(-300,1500,1700,900);c.clip();for(let r=0;r<6;r++)for(let i=-8;i<9;i++)if((r+i)%2){const y=1500+r*r*16+r*40,y2=1500+(r+1)**2*16+(r+1)*40,k=.5+(y-1500)/700,k2=.5+(y2-1500)/700;c.fillStyle=N?'rgba(120,110,180,.16)':'rgba(255,240,210,.42)';c.beginPath();c.moveTo(540+i*170*k,y);c.lineTo(540+(i+1)*170*k,y);c.lineTo(540+(i+1)*170*k2,y2);c.lineTo(540+i*170*k2,y2);c.fill()}c.restore();
 sh('M-300 1482H1400V1512H-300z',N?'#3c3f58':'#fff1d8',5);
 // терезе
 sh(box(-70,300,330,400,6),N?'#48506f':'#fffaf0',6);sh(box(-46,324,282,352),N?lg(0,324,0,676,'#141c45','#33447f'):lg(0,324,0,676,'#4fb2ee','#e6f6fb'),6,()=>{
  if(N){c.fillStyle='#fff4cf';c.beginPath();c.arc(150,420,38,0,7);c.fill();c.fillStyle='#1b2450';c.beginPath();c.arc(168,410,34,0,7);c.fill();for(let i=0;i<16;i++){c.fillStyle='#fff';c.globalAlpha=.4+.5*rnd(i);c.beginPath();c.arc(-40+rnd(i+3)*270,330+rnd(i+20)*200,2.2,0,7);c.fill()}c.globalAlpha=1}
  else{c.fillStyle='#ffe36b';c.beginPath();c.arc(160,410,40,0,7);c.fill()}
  sh('M-60 640L40 510L90 570L170 480L260 620V700H-60z',N?'#3a4377':'#7ea2c6',4)});
 sh(box(86,324,16,352),N?'#48506f':'#fffaf0',4);sh('M-90 690H280V724H-90z',N?'#5a6282':'#fff8ea',6);
 // ілулі сөре
 blur(10,()=>{c.fillStyle='rgba(10,8,20,.3)';c.fillRect(330,700,330,26)});
 sh('M320 668H670V698H320z',w1,6);
 sh('M350 668V600q0 -14 34 -14t34 14v68z',N?'#7a4456':'#e0605a',5);sh('M346 590h76v-18h-76z',w1,5);
 sh('M450 668q-30 -70 34 -74q64 4 34 74z',N?'#6d7496':'#fff',5);ln('M462 636q22 14 44 0',N?'#a07a55':'#2ec4b6',6);
 sh('M560 668V588h70v80z',N?'#8a7340':'#ffd27a',5);ln('M572 612h46M572 632h46',ink,5);
 // төменгі шкаф
 sh('M-300 1232H640V1486H-300z',lg(0,1232,0,1486,w1,w2),7);for(const x of[-140,110,370]){sh(box(x,1262,220,196,10),lg(x,1262,x+220,1458,w1,w2),5);sh(`M${x+190} 1350a10 10 0 1 1 1 0z`,'#d9a441',4)}
 sh('M-300 1196H664V1236H-300z',N?'#6d7496':'#fff4e0',7);
 // шәйнек пен кесе
 sh('M-60 1196q-24 -110 60 -112q84 2 60 112z',N?'#7a4456':'#e0605a',6);sh('M56 1140q50 -10 60 -56l16 6q-8 72 -74 84z',N?'#7a4456':'#e0605a',5);ln('M-56 1130q-54 -4 -44 -46q8 -26 50 -10',INK,13);sh('M-16 1084q16 -34 32 0z',w1,5);
 sh('M170 1196q-34 -4 -36 -54h96q-2 50 -36 54z',N?'#8d92b4':'#fff',5);ln('M140 1160h84',N?'#a07a55':'#2ec4b6',6);
};
// Тоңазытқыш: open 0…1, d — күн. Ішінен шам түседі. Кейіпкерден БҰРЫН сал, жарығын fridgeGlow() арқылы кейін қос.
function fridge(open,d){
 const a=mix('#7f90bb','#f3f7fb',d),b=mix('#4a5686','#b9cbd8',d),x=690,y=560,w=390,h=930;
 blur(18,()=>{c.fillStyle='rgba(10,6,16,.45)';c.fillRect(x-10,y+h-10,w+30,34)});
 sh(box(x,y,w,h,34),lg(x,y,x+w,y+h,a,b),8);
 if(open>0){sh(box(x+24,y+270,w-48,h-300,16),lg(0,y+270,0,y+h,'#fffbe0','#d9f3ff'),7,()=>{
   for(const s of[470,680])sh(`M${x} ${y+s}H${x+w}V${y+s+14}H${x}z`,'#a8d3e6',4);
   // торт, қазы, алма, сүт
   sh(`M${x+60} ${y+470}v-66h150v66z`,'#ffb3c7',5);ln(`M${x+62} ${y+410}q18 26 36 0t36 0t36 0t36 0`,'#fff',12);sh(`M${x+128} ${y+392}a13 13 0 1 1 1 0z`,'#e0303a',4);
   sh(`M${x+250} ${y+470}v-104l18 -30h36l18 30v104z`,'#fff',5);sh(`M${x+250} ${y+410}h72v34h-72z`,'#3f8fd6',4);
   ln(`M${x+70} ${y+650}q70 -60 150 0`,INK,58);ln(`M${x+70} ${y+650}q70 -60 150 0`,'#a4432f',44);ln(`M${x+80} ${y+636}q60 -44 126 0`,'#d9775a',8);
   for(const[i,k]of[[0,0],[56,0],[28,-46]])sh(`M${x+230+i} ${y+676+k}q-26 -2 -26 -28q8 -24 26 -14q18 -10 26 14q0 26 -26 28z`,'#6cc04a',5);
   sh(`M${x+60} ${y+890}q0 -90 60 -90h140q60 0 60 90z`,'#ffcf7a',5)})}
 // үстіңгі мұздатқыш есігі
 sh(box(x,y,w,250,34),lg(x,y,x+w,y+250,a,b),8);ln(`M${x+34} ${y+90}v100`,INK,20);ln(`M${x+34} ${y+90}v100`,mix('#aab4d6','#8fa3b3',d),9);
 const k=1-open*.86,x1=x+w,dx=w*k,sk=open*46; // топсасы оң жақта
 sh(`M${x1} ${y+262}L${x1-dx} ${y+262-sk}Q${x1-dx-10} ${y+262-sk} ${x1-dx-10} ${y+280-sk}V${y+h-20+sk}L${x1} ${y+h}z`,lg(x1-dx,0,x1,0,a,b),8);
 if(k>.4){ln(`M${x1-dx+24} ${y+340}v170`,INK,20);ln(`M${x1-dx+24} ${y+340}v170`,mix('#aab4d6','#8fa3b3',d),9);
  sh(`M${x1-dx*.5-30} ${y+400}h70v60h-70z`,mix('#8a7340','#ffd27a',d),4);sh(`M${x1-dx*.45} ${y+398}a9 9 0 1 1 1 0z`,'#e0303a',3)}
}
function fridgeGlow(open){if(open<=0)return;c.save();c.globalCompositeOperation='screen';c.globalAlpha*=open;c.fillStyle=rg(860,1140,60,860,'rgba(255,244,190,.62)','rgba(190,225,255,.24)','rgba(0,0,0,0)');c.fillRect(-300,200,1700,1700);c.restore()}
/* ───── ҚОЛҒА ҰСТАЙТЫН ЗАТТАР (x,y — центрі, s — масштаб) ───── */
const at=(x,y,r,s,f)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()};
function phone(x,y,r=0,s=1,o={}){at(x,y,r,s,()=>{sh(box(-46,-88,92,176,16),'#2c2b36',7);if(o.back){sh(box(-34,-76,38,38,9),'#1b1a23',4);ln('M-22 -64h1M-6 -64h1M-22 -50h1',"#7d8aa8",11)}else sh(box(-36,-76,72,152,8),o.col||'#8fd3ff',4,()=>o.ui&&o.ui())})}
function salad(x,y,s=1){at(x,y,0,s,()=>{for(let i=0;i<7;i++)sh(`M${-66+i*22} -20q-26 -${40+rnd(i)*24} 10 -${58+rnd(i+5)*18}q30 16 12 70z`,i%2?'#6cc04a':'#8fdc62',5);sh('M-40 -34a15 15 0 1 1 1 0zM36 -40a15 15 0 1 1 1 0z','#ee4b3e',5);sh('M-92 -28H92Q84 40 34 44H-34Q-84 40 -92 -28z','#fff',7);ln('M-70 0Q0 20 70 0','#2ec4b6',8)})}
function drumstick(x,y,r=0,s=1,bite=0){at(x,y,r,s,()=>{ln('M0 40V150',INK,34);ln('M0 40V150','#fff3dc',20);sh('M-20 150a15 15 0 1 1 20 8a15 15 0 1 1 20 -8q-20 -16 -40 0z','#fff3dc',5);
  sh(bite?'M-46 6Q-66 -40 -40 -66Q-22 -40 -4 -58Q8 -34 34 -50Q74 -20 46 26Q0 74 -46 6z':'M-46 6Q-66 -84 0 -94Q74 -84 46 26Q0 74 -46 6z','#c46a2f',7,()=>{ln('M-26 -8Q-36 -50 -8 -72','#eda15c',11,.8)});if(bite)ln('M-40 -66Q-22 -40 -4 -58Q8 -34 34 -50','#ffe2bd',9)})}
function crumbs(x,y,t,t0,n=9){for(let i=0;i<n;i++){const u=(t-t0)*1.5-i*.11;if(u<0||u>1)continue;sh(`M${x+(rnd(i)-.5)*160*u} ${y+u*u*260-60*u}l9 4l-4 9l-9 -3z`,'#eda15c',3)}}
