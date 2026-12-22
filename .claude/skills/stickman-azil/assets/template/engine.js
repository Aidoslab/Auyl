// ҚОЗҒАЛТҚЫШ: кейіпкер, ерін қимылы, субтитр, камера. Эпизод сайын өзгермейді — образ осында бекітілген.
const W=1080,H=1920,FPS=30,INK='#0d0b12';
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
/* ───── АЯҚ ПЕН ТҰРҒАН ДЕНЕ ───── */
const PANTS=d=>[mix('#39406b','#5f72b8',d),mix('#1f2444','#3c4a86',d)];
function leg(hip,foot,bend,d,dir=1){const m=[(hip[0]+foot[0])/2+bend,(hip[1]+foot[1])/2],p=`M${hip}Q${m} ${foot[0]} ${foot[1]-26}`,[a,b]=PANTS(d);
 ln(p,INK,82);ln(p,a,68);c.save();c.translate(9*dir,6);ln(p,b,22,.6);c.restore();
 c.save();c.translate(foot[0],foot[1]);c.scale(dir,1);sh('M-42 0Q-50 -46 -6 -50Q34 -48 62 -26Q84 -12 74 0z',mix('#159087','#2ec4b6',d),8);ln('M-30 -8H60',mix('#0d5863','#168f8d',d),6,.8);c.restore()}
// Тұрған кейіпкер. x,y — табан арасы мен еден. L/R — алақан: [x,y,бұрыш,қимыл,бас бармақ,иілу], денеге қатысты емес, әлем координатасында.
// face — head() параметрлері, headY/headX — бастың ығысуы, step — жүрген кездегі фаза, mid() — дене мен алдыңғы қол арасына зат салу.
function hero(o){const{x,y,d=1,lean=0,face={},rot=0,step=null,crouch=0,headX=0,headY=0}=o;
 const hip=[x,y-212+crouch],N=[x+lean,y-452+crouch*1.35];
 const sw=step==null?0:Math.sin(step*6.283)*62,up=step==null?0:Math.max(0,Math.cos(step*6.283))*34,up2=step==null?0:Math.max(0,-Math.cos(step*6.283))*34,dir=o.dir||1;
 leg([hip[0]-34,hip[1]],[x-46-sw,y-up2],-crouch*.35*dir,d,dir);leg([hip[0]+34,hip[1]],[x+46+sw,y-up],crouch*.35*dir,d,dir);
 const arm=(A,s)=>{if(!A)return;const[ax,ay,an,pose='open',th=-1,bend=s*46]=A;limb([N[0]+s*84,N[1]+72],[ax-Math.cos(an)*20,ay-Math.sin(an)*20],bend,52,d);hand(ax,ay,an,pose,th,1,d)};
 if(o.back)arm(o[o.back],o.back=='L'?-1:1);
 torso(N,[hip[0],hip[1]+36],d,.92);
 head(N[0]+headX,N[1]-124+headY,rot,face,d);
 if(o.mid)o.mid(N);
 if(o.back!='L')arm(o.L,-1);if(o.back!='R')arm(o.R,1);
 return{N,hip}}
function zzz(x,y,t,t0,s=1,col='#fff'){c.save();c.textAlign='center';for(let i=0;i<4;i++){const k=(t-t0)*.62-i*.34;if(k<0)continue;const u=k%1.36;if(u>1)continue;c.save();c.globalAlpha=Math.sin(u*3.14);c.translate(x+u*70*s+Math.sin(u*6)*12,y-u*150*s);c.rotate(Math.sin(u*5+i)*.25);c.font=`900 ${(34+u*44)*s}px Rubik`;c.lineWidth=11*s;c.lineJoin='round';c.strokeStyle=INK;c.strokeText('Z',0,0);c.fillStyle=col;c.fillText('Z',0,0);c.restore()}c.restore()}
/* ───── ЕРІН ҚИМЫЛЫ: әріпке қарай + дауыс қаттылығы ───── */
function mouth(t){let v={o:0,r:0,w:34};for(const l of LINES)for(const[s,a,b]of l.w)if(t>=a-.03&&t<=b+.05){const q=s.replace(/[^\p{L}]/gu,''),ch=q[cl(Math.floor((t-a)/(b-a)*q.length),0,q.length-1)];
  if('АӘ'.includes(ch))v={o:1,r:0,w:36};else if('ОӨҰҮУ'.includes(ch))v={o:.62,r:.75,w:32};else if('ЕІЫЙ'.includes(ch))v={o:.55,r:0,w:40};else if('МБП'.includes(ch))v={o:0,r:0,w:30};else v={o:.3,r:0,w:34}}
 return v}
function talk(t){let o=0,r=0,w=0;for(let i=-2;i<=2;i++){const m=mouth(t+i*.022);o+=m.o/5;r+=m.r/5;w+=m.w/5}const e=ENV[Math.round(t*FPS)]??1;return{mo:o*cl(.35+e*.9,0,1.15),round:r,mw:w}}
const blink=(t,...ts)=>{for(const b of ts){const k=Math.abs(t-b)/.09;if(k<1)return k}return 1};
/* ───── УАҚЫТ: репликаға байлау ───── */
const line=id=>{const l=LINES.find(l=>l.id==id);if(!l)throw Error('реплика жоқ: '+id);return l};
const from=id=>line(id).a,till=id=>line(id).b,word=(id,i)=>line(id).w[i][1];
/* ───── КАМЕРА, ФОН ───── */
const PLACES={},CACHE={};
function cam(z,x,y,r=0){c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-x,-y)}
function plate(name,d){const k=name+d;if(!CACHE[k]){const old=c,e=document.createElement('canvas');e.width=3000;e.height=4400;c=e.getContext('2d');c.scale(2,2);c.translate(200,100);PLACES[name](d);c=old;CACHE[k]=e}return CACHE[k]}
// d: 0 түн … 1 күн. bl — фонның бұлдырлығы (жақын планда 3 шамасы)
function bg(name,d,bl){c.save();if(bl)c.filter=`blur(${bl}px)`;const a=c.globalAlpha;if(d<1)c.drawImage(plate(name,0),-200,-100,1500,2200);if(d>0){c.globalAlpha=a*d;c.drawImage(plate(name,1),-200,-100,1500,2200)}c.restore()}
const sceneAt=t=>{let i=0;while(i<FILM.cuts.length-1&&t>=FILM.cuts[i+1])i++;return i};
function text(t){
 for(const l0 of LINES){if(t<l0.w[0][1]-.12||t>l0.end)continue;
  if(t>l0.b+.05&&sceneAt(t)!=sceneAt(l0.b))continue; // жазу келесі кадрға өтіп кетпесін
  // «|» — бет: бір мезетте бір бет қана көрінеді
  let pg=0;for(const w of l0.w)if(t>=w[1]-.12)pg=w[3]||0;const l={...l0,w:l0.w.filter(w=>(w[3]||0)==pg)};
  c.save();c.textBaseline='middle';c.lineJoin='round';const st=l.pos.startsWith('stack'),size=st?66:l.pos=='top'?92:68;c.font=`900 ${size}px Rubik`;
  let rows;if(st)rows=l.w.map(w=>[w]);else{rows=[[]];let x=0;for(const w of l.w){const ww=c.measureText(w[0]+' ').width;if(x+ww>(l.pos=='top'?760:860)){rows.push([]);x=0}rows.at(-1).push(w);x+=ww}}
  let y=l.y??(st?520:l.pos=='top'?265:1540);const cx=st?(l.pos=='stackL'?250:800):540;
  for(const r of rows){const full=r.map(w=>w[0]).join(' ');let x=cx-c.measureText(full).width/2;
   for(const w of r){const ww=c.measureText(w[0]).width,on=ss(w[1]-.12,w[1]+.05,t),p=l.pos=='top'?back(w[1]-.1,w[1]+.14,t):1;
    if(on>0){c.save();c.globalAlpha=on;c.translate(x+ww/2,y);c.scale(.5+.5*p,.5+.5*p);c.textAlign='center';c.strokeStyle='#08060c';c.lineWidth=size*.24;c.strokeText(w[0],3,5);c.fillStyle=mix('#8b8b93','#ffffff',ss(w[1]-.02,w[1]+.1,t));c.fillText(w[0],0,0);c.restore()}
    x+=ww+c.measureText(' ').width}y+=size*1.14}
  c.restore()}
}
let grain;
function init(){grain=document.createElement('canvas');grain.width=540;grain.height=960;const g=grain.getContext('2d'),im=g.createImageData(540,960);for(let i=0;i<im.data.length;i+=4){im.data[i]=im.data[i+1]=im.data[i+2]=90+rnd(i)*76;im.data[i+3]=255}g.putImageData(im,0,0)}
function draw(ctx,t){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';
 const i=sceneAt(t);
 c.save();FILM.scenes[i](t,t-FILM.cuts[i],(FILM.cuts[i+1]??DUR)-FILM.cuts[i]);c.restore();
 const d=FILM.day(t);
 c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.16;c.imageSmoothingEnabled=false;c.drawImage(grain,0,0,W,H);c.restore();
 c.fillStyle=rg(W/2,H*.47,620,1250,'rgba(10,6,24,0)',`rgba(10,6,24,${L(.62,.26,d)})`);c.fillRect(0,0,W,H);
 for(const f of FILM.flash||[])if(t>=f&&t<f+.15){c.fillStyle=`rgba(255,250,225,${(1-ss(f,f+.15,t))*.6})`;c.fillRect(0,0,W,H)}
 text(t);
}
