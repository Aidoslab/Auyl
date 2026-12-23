SUB.length=0;SUB.push([.2,1.3,'Он үшінші күн!'],[1.35,3.35,'Ауылымыз мүлде жаңарды!'],[3.5,7.0,'Қараңдаршы: қар басқан көпқабатты киіз үйлер'],[7.05,9.2,'жарық көшелер, көліктер!'],[9.45,11.3,'Ортасында алып шырша!'],[11.75,13.4,'Бұл әлі сынама ғана'],[13.5,14.7,'Қалай, ұнады ма?'],[15.3,17.3,'Толық бөлімді осылай жасайық па?'],[17.35,18.4,'Пікірге жаз!']);
const TT=(s,t,z,out)=>{const a=out?cl((out-t)/.25):1;if(t<0||a<=0)return;c.save();c.globalAlpha=a;c.translate(0,130);title(s,t,220,z);c.restore()};
const fr=rng(5),FL=[...Array(260)].map(()=>[fr(),fr(),fr()**2.6,fr()*6.28,fr()]);
window.draw=t=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.globalAlpha=1;
 for(const[a,b,z,p,q]of FL){const s=1.5+z*7,v=70+z*260,x=((a*1240+t*(18+z*40)+Math.sin(t*1.3+p)*(8+z*26))%1240+1240)%1240-80,y=((b*2000+t*v)%2000)-40;const g=c.createRadialGradient(x,y,0,x,y,s);const o=(.85-.35*z)*(.7+.3*q);g.addColorStop(0,`rgba(255,255,255,${o})`);g.addColorStop(.45,`rgba(245,248,255,${o*.8})`);g.addColorStop(1,'rgba(235,240,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,s,s*1.15,0,0,7);c.fill()}
 TT('13-КҮН',t-.1,200,3.2);TT('ЖАҢА АУЫЛ',t-3.45,140,1.6);TT('СЫНАМА',t-11.7,150,1.45);TT('ҰНАДЫ МА?',t-13.5,150,6.2);
 if(t>16.4)at(540,1490,Math.max(.01,back((t-17.4)/.35))*(1+.025*Math.sin(t*6)),()=>{if(t>18.5)txt('ПІКІРГЕ ЖАЗ 👇',0,30,96,GOLD(),'#6b1433',22)});
 c.save();c.translate(0,-60);subs(t);c.restore();
 const f=Math.max(0,...[5.2,9.4,11.65,13.45].map(k=>t>=k?1-(t-k)/.14:0));if(f>0){c.fillStyle=`rgba(255,250,245,${f*.55})`;c.fillRect(0,0,W,H)}};
