// ЭПИЗОД «Бес минут» (эталон). Әр сахна — t уақытының таза функциясы.
const FILM={cuts:[0,2.6,7.35,10.15],scenes:[s1,s2,s3,s4],day:t=>t<2.6?0:t<7.35?ss(6.55,7.25,t):1,flash:[7.35]};
function s1(t){
 const k=ss(0,2.6,t);cam(L(1.02,1.1,k),L(540,520,k),L(960,985,k));bg("bedroom",0,0);furniture(0);nightstand(0);lamp(0);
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
 cam(L(2,2.14,k),L(352,372,k)+hit*5,L(955,930,k)-hit*9);bg("bedroom",d,3.2);furniture(d);nightstand(d);lamp(d);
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
 cam(z,L(430,470,ss(0,.3,u))+sh_*14,L(900,890,ss(0,.3,u))-sh_*20,sh_*.012);bg("bedroom",1,0);furniture(1);nightstand(1);lamp(1);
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
 const u=t-10.15,k=ss(0,3.4,u);cam(L(1.78,1.95,k),L(452,440,k),L(935,925,k));bg("bedroom",1,3);furniture(1);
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