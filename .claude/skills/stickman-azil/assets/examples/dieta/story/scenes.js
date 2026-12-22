// «Диета»: ас үй, тұрған/жүрген кейіпкер. Кадр шекаралары репликаға байланған — дауыс өзгерсе, өзі жылжиды.
const C2=from('02')-.22,C3=till('02')+.3,C4=from('04')-1.15;
const FILM={cuts:[0,C2,C3,C4],scenes:[s1,s2,s3,s4],day:t=>t<C3?1:0,flash:[]};
// 1. Күндіз: салат көтеріп, мақтанып тұр
function s1(t,u,n){const k=ss(0,n,u),m=talk(t),br=Math.sin(t*3)*4,up=back(word('01',2)-.15,word('01',2)+.15,t);
 cam(L(.98,1.08,k),520,L(1010,1000,k));bg('kitchen',1,0);fridge(0,1);
 const sx=250,sy=L(1120,960,up)+br;
 hero({x:470,y:1590,lean:br*.6,headY:br*.4,rot:L(0,-.07,up)+Math.sin(t*5)*.012,d:1,
  face:{fx:L(26,0,up),fy:2,eye:up>.5?.0:.95*blink(t,.5),brow:.6,mo:m.mo,mw:m.mw,round:m.round,smile:1.2,blush:.5,sw:.4*Math.sin(t*2)+.6*damp(t,word('01',2),1.6,3)},
  L:[sx+20,sy+34,-2.6,'flat',1,1.1],R:[590,1190+br,2.7,'flat',1,-1.9],mid:()=>salad(sx-10,sy,1.15)})}
// 2. Ірі: саусағын шошайтады, артында 18:00
function s2(t,u,n){const k=ss(0,n,u),m=talk(t),no=ss(word('02',4)-.1,word('02',4)+.05,t)*(1-ss(till('02'),till('02')+.2,t)),wag=no*Math.sin((t-word('02',4))*16);
 cam(L(1.62,1.74,k),L(490,486,k),L(970,955,k));bg('kitchen',1,3);fridge(0,1);
 const up=back(.1,.4,u);
 hero({x:470,y:1590,d:1,rot:-.03+wag*.05,face:{fx:-6+wag*12,fy:0,eye:L(.7,1.1,no),brow:L(-.1,.3,no),browA:.9*(1-no*.3),mo:m.mo,mw:m.mw,round:m.round,smile:-.2,sw:wag*.5+.25*Math.sin(t*2)},
  R:[590,1190,2.7,'flat',1,-1.9],L:[300+wag*24,L(1190,985,up),-1.62+wag*.22,'point',1,-.9],mid:()=>clock(684,1206,1,{txt:'18:00',rot:.06})})}
// 3. Түн: аяғының ұшымен келіп, тоңазытқышты ашады
function s3(t,u,n){const go=cl(u/1.25),x=L(60,478,go),op=ss(from('03')-.15,from('03')+.45,t),m=talk(t),walk=go<1,look=ss(till('03')-.5,till('03')-.2,t);
 cam(L(1.02,1.22,ss(.8,n,u)),L(520,600,ss(.8,n,u)),L(1010,1060,ss(.8,n,u)));bg('kitchen',0,0);fridge(op,0);clock(560,1194,.7,{txt:t%1<.5?'2:14':'2 14'});
 const hy=1330-(walk?Math.abs(Math.sin(u*9))*16:0);
 hero({x,y:1600,d:op*.55,crouch:44,lean:34,rot:.05,step:walk?u*1.9:null,back:'L',
  face:{fx:L(36,6,look),fy:4,eye:L(1.02,1.3,op)*blink(t,.7+C3),px:L(walk?Math.sin(u*5):.7,0,look),brow:.5+op*.5,browA:-.6,mo:m.mo*.8,mw:m.mw*.9,round:m.round,smile:op>.5?.4:-.2,sw:walk?.5*Math.sin(u*12):.3*Math.sin(t*2)},
  L:[x-70,hy,1.2,'open',1,.8],R:walk?[x+140,hy-30,.3,'open',-1,.7]:[L(x+140,L(700,672,op),ss(1.25,1.5,u)),L(1300,1270,op),L(.1,-.35,op),op>.3?'open':'grip',-1,.8]});
 fridgeGlow(op)}
// 4. Ірі: ұрты толы, тауықтың саны қолында, камераға қарап қатып қалады
function s4(t,u,n){const k=ss(0,n,u),m=talk(t),chew=u<1?Math.abs(Math.sin(u*13)):0,cam_=ss(till('04')+.1,till('04')+.28,t),x=470;
 cam(L(1.72,1.95,k),L(490,480,k),L(975,950,k));bg('kitchen',0,3);fridge(1,0);
 const dy=Math.sin(u*13)*5*(u<1);
 hero({x,y:1590,d:.55,rot:.04*Math.sin(u*13)*(u<1)-.03,headY:dy,face:{fx:L(20,0,cam_),fy:6,eye:L(L(0,.9,ss(.75,.95,u)),.72,cam_)*blink(t,till('04')+.75),px:L(.5,0,cam_),brow:.4+cam_*.3,browA:-.9,mo:Math.max(chew*.35,m.mo*.8),mw:Math.max(27,m.mw*.9),round:m.round,smile:u<1?.8:-.5,blush:1,capSide:1,sw:.3*Math.sin(t*2)},
  mid:N=>{},L:[300,1130+dy,-1.9,'grip',1,-.7],R:[650,1150-dy,-1.2,'grip',-1,.7]});
 // томпайған ұрт
 drumstick(278,1002+dy,-.22,1.05,1);at(664,1086-dy,.25,.62,()=>{sh('M-90 40L0 -70L90 40z','#ffb3c7',9);ln('M-70 20q16 24 34 0t36 0t36 0t34 0','#fff',14);sh('M-90 40H90V74H-90z','#f7d9a0',9);sh('M0 -76a16 16 0 1 1 1 0z','#e0303a',6)});
 hand(300,1132+dy,-1.5,'grip',1,.95,.55);hand(652,1152-dy,-1.65,'grip',-1,.95,.55);
 crumbs(486,1165,t,C4+.1);fridgeGlow(.55)}
