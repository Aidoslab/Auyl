# Day 14: new avenue (cinema, bank, Bereke tower, mall, shop, salon, boxing, rink, homes, mosque) + farm
_s=open('../e13/s13.py').read().split('# ================= HOTEL')[0]
exec(_s.replace("'M.ttf'","'M.ttf'"))
AUD=newcol('aud')
for o in(ob_g,bpy.data.objects['mnt'],so):AUD.objects.link(o)
R=random.Random(14)
SIGN=mat('sign14',(.8,.26,.02),.4,emit=1.5,ecol=(1,.30,.03))
_t=text
def text(s,*a,**k):o=_t(s,*a,**k);o.data.space_character=1.1;return o
PINK=mat('pink',(1,.12,.45),.35,emit=1.5,ecol=(1,.07,.33));PINKW=mat('pinkw',(.75,.32,.45),.7,bump=.2);TEAL=mat('teal',(.03,.42,.46),.3,coat=.6,metal=.2,snow=.16);TILEW=mat('tilew',(.80,.78,.72),.5,bump=.15,bscale=9,var=.1)
POP=mat('pop',(.95,.78,.42),.8,bump=.6,bscale=9);ICE=mat('ice',(.42,.62,.80),.09,bump=.05,bscale=2,var=.2,coat=1);WATER=mat('water',(.02,.35,.45),.05,emit=.55,ecol=(.03,.55,.75),bump=.35,bscale=3);BLUE=mat('blue',(.03,.10,.55),.4);REDG=mat('redg',(.7,.02,.02),.3,coat=.6);CREAM=mat('cream',(.86,.82,.76),.6);MEAT=mat('meat',(.38,.13,.05),.45,bump=1,bscale=14,var=.5);GREEN=mat('green',(.08,.4,.06),.6);ORANGE=mat('orange',(.9,.3,.02),.5);YELL=mat('yell',(.9,.65,.05),.5);SHOW=mat('show',(.02,.02,.02),.1,emit=1.4,ecol=(1,.72,.42))
PATHIMG=lambda f,p:(__import__('PIL.Image',fromlist=['x']).open(f).crop((0,300,720,705)).save(p),os.path.abspath(p))[1]
def imgmat(n,path,e=1.4):
    m=mat(n,(0,0,0),.2,tex=path);nt=m.node_tree;P=[q for q in nt.nodes if q.type=='BSDF_PRINCIPLED'][0];T=[q for q in nt.nodes if q.type=='TEX_IMAGE'][0];nt.links.new(T.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=e;return m
# ---- avenue
b=MB();Y0,Y1=-150,214
b.add([(-7,Y0,0),(7,Y0,0),(7,Y1,0),(-7,Y1,0)],[(0,1,2,3)],ROAD)
for s in(-.17,.17):b.add([(s-.07,Y0,.012),(s+.07,Y0,.012),(s+.07,Y1,.012),(s-.07,Y1,.012)],[(0,1,2,3)],LINE)
for s in(-3.5,3.5):
    for i in range(60):y=Y0+4+i*6;b.add([(s-.06,y,.012),(s+.06,y,.012),(s+.06,y+2.6,.012),(s-.06,y+2.6,.012)],[(0,1,2,3)],LINE)
for s in(-1,1):b.box((s*7.15,(Y0+Y1)/2,.08),(.3,Y1-Y0,.24),CURB);b.box((s*12,(Y0+Y1)/2,.05),(9.4,Y1-Y0,.16),WALK)
ob(b.mesh('ave'))
for i in range(17):
    for s in(-1,1):yy=-100+i*18.6+(4 if s>0 else 13);ob(LM,(s*7.9,yy,.1),(0,0,pi if s>0 else 0));light((s*6.4,yy,5.95),560,(1,.62,.32))
def tw(fl,r,seed,x,y,s=1):return ob(tower(fl,r,seed),(x,y,0),(0,0,0 if s>0 else pi))
def W(x,y,s,lx,ly):return(x+s*lx,y+s*ly)
TXT=[]
_t2=text
def text(*a,**k):o=_t2(*a,**k);TXT.append(o);return o
def front(x,y,s,Rr,w,name,size,sm=SIGN,col=FELT2,cloth=RED,post=GOLD,h=5.2,trees=True):
    "canopy with a sign on the street side; local +x looks at the road"
    b=MB();X=Rr+1.6
    b.box((X,0,h),(3.4,w,.5),cloth);b.box((X,0,h+.35),(3.6,w+.2,.2),SNOWR);b.box((X+1.75,0,h),(.06,w,.4),GOLD)
    n=2 if w<14 else 4
    for k in range(n):
        yy=-w/2+.8+k*(w-1.6)/(n-1);b.tube((X+1.1,yy,.1),(X+1.1,yy,h-.2),.28,col,18);b.rev([(.42,.1),(.42,.55),(.3,.62)],18,post,c=(X+1.1,yy,0));b.rev([(.3,h-.8),(.46,h-.35),(.46,h-.2)],18,post,c=(X+1.1,yy,0))
        for j in range(44):b.ball((X+1.1+.32*cos(j*.55),yy+.32*sin(j*.55),.7+j*(h-1.5)/44),.05,WARM,5)
    for j in range(int(w/.25)):b.ball((X+1.8,-w/2+.12+j*.25,h-.3),.065,WARM if j%2 else BULB[(j//2)%5],5)
    b.box((X,0,.09),(6,w,.16),WALK);b.box((X+.6,0,.2),(5.4,2.6,.06),CARPET)
    if trees:
        for q in(-1,1):
            c=(X+2.4,q*(w/2+.9),0);b.rev([(.7,.1),(.6,.85),(.62,.9)],14,cloth,c=c);b.rev([(.95,.85),(.7,1.7),(.85,1.7),(.5,2.6),(.6,2.6),(.04,3.8)],14,NEEDLE,c=c)
            for j in range(36):u=j/36;b.ball((c[0]+(.95-u*.9)*cos(j*.9),c[1]+(.95-u*.9)*sin(j*.9),1+u*2.7),.055,BULB[j%5],5)
    ob(b.mesh('front'),(x,y,0),(0,0,0 if s>0 else pi))
    if name:t=W(x,y,s,X+1.5,0);text(name,(t[0],t[1],h+.45+size*.62),size,s*pi/2,sm,.1);o_=bpy.data.objects.new('bd',None);bb=MB();nl=name.count('\n')+1;wl=max(map(len,name.split('\n')))*size*.80+1.2;hh=size*(nl*1.0+.35);bb.box((0,0,0),(.3,wl,hh),RED);bb.box((.16,0,hh/2-.08),(.06,wl,.14),GOLD);bb.box((.16,0,.08-hh/2),(.06,wl,.14),GOLD);bb.box((0,0,hh/2+.08),(.45,wl+.1,.16),SNOWR);tz=h+.5+hh/2;ob(bb.mesh('bd'),(*W(x,y,s,X+1.25,0),tz),(0,0,0 if s>0 else pi));bpy.context.scene.collection.objects;TXT[-1].location.z=tz
    for q in(-1,1):t=W(x,y,s,X+.2,q*w*.27);light((*t,h-.8),300,(1,.66,.34),.4);t=W(x,y,s,X+7,q*w*.55);t2=W(x,y,s,Rr*.7,q*2);spot((*t,.5),(*t2,14),3500,(1,.62,.32),.95)
def crowd(x,y,s,L,z=.17):
    for i,(lx,ly,fx,fy,k) in enumerate(L):t=W(x,y,s,lx,ly);dude(*t,z,(s*fx,s*fy),k,1 if i%4 else 1.02)
LFT,RGT=-1,1
# ================= CINEMA (left, y=0)
CX,CY=-31,0;tw(2,12,50,CX,CY);front(CX,CY,1,12,18,'КИНОТЕАТР',2.35)
b=MB();SCM=imgmat('film',PATHIMG('../k13/fr/0300.jpg','kino.png'),1.6)
b.box((0,0,0),(.6,17.4,9.8),RED);b.add([(.33,-8.1,-4.35),(.33,8.1,-4.35),(.33,8.1,4.35),(.33,-8.1,4.35)],[(0,1,2,3)],SCM,[[(0,0),(1,0),(1,1),(0,1)]],False);b.box((0,0,5.0),(1,17.8,.25),SNOWR)
for i in range(110):
    u=i/110*54.4;p=(-8.4+u,-4.65) if u<16.8 else (8.4,-4.65+u-16.8) if u<26.1 else (8.4-(u-26.1),4.65) if u<42.9 else (-8.4,4.65-(u-42.9));b.ball((.36,max(-8.4,min(8.4,p[0])),max(-4.65,min(4.65,p[1]))),.13,WARM if i%2 else BULB[i%5],6)
for q in(-6,6):b.tube((0,q,-5),(-1,q,-8),.18,METAL,8)
ob(b.mesh('screen'),(CX+9.6,CY,17.2));light((CX+16,CY,16),500,(.8,.7,1),2)
b=MB()
for j in range(16):
    a0,a1=j/16*2*pi,(j+1)/16*2*pi;b.add([(1.25*cos(a0),1.25*sin(a0),0),(1.25*cos(a1),1.25*sin(a1),0),(1.75*cos(a1),1.75*sin(a1),3.2),(1.75*cos(a0),1.75*sin(a0),3.2)],[(0,1,2,3)],REDG if j%2 else CREAM,smooth=False)
for i in range(190):
    r=1.7*math.sqrt(R.random());a=R.random()*6.28;b.ball((r*cos(a),r*sin(a),3.15+(1.7-r)*.75*R.random()+.15),R.uniform(.2,.34),POP,7)
for y in(-7.4,7.4):ob(b.mesh('popcorn'),(CX+17.2,CY+y,.15),(0,0,y))
crowd(CX,CY,1,[(15,0,1,0,2),(16.5,1.6,-1,-.2,5),(17,2.8,-1,-.2,8),(17.6,4.1,-1,-.3,11),(16.6,-1.8,-1,.3,4),(17.2,-3.1,-1,.4,7),(18,-4.2,-1,.4,12),(18.5,.4,-1,0,9)])
# ================= BANK (right, y=2)
BX_,BY_=27,4;tw(3,9,51,BX_,BY_,-1);front(BX_,BY_,-1,9,13,'БЕКА БАНК',2.0,col=GOLD)
b=MB();b.rev([(.01,-.22),(2.5,-.22),(2.6,-.12),(2.6,.12),(2.5,.22),(.01,.22)],56,GOLD,M=Matrix.Rotation(pi/2,3,'Y'));b.rev([(2.15,-.27),(2.3,-.29),(2.3,-.2)],56,STAR,M=Matrix.Rotation(pi/2,3,'Y'));b.rev([(2.15,.27),(2.3,.29),(2.3,.2)],56,STAR,M=Matrix.Rotation(pi/2,3,'Y'))
for q in(-1,1):b.box((q*.26,0,1.15),(.1,2.3,.36),RED);b.box((q*.26,0,.55),(.1,2.3,.36),RED);b.box((q*.26,0,-.55),(.1,.4,2.0),RED)
COIN=ob(b.mesh('coin'),(BX_-7.8,BY_,15.6));b=MB();b.tube((0,0,0),(0,0,4),.12,GOLD,8);ob(b.mesh('coinp'),(BX_-7.8,BY_,9.2));spot((BX_-20,BY_-6,1),(BX_-7.8,BY_,15.6),5000,(1,.75,.4),.5)
b=MB()
for l in range(4):
    for i in range(5-l):
        for j in range(2):b.box((j*.62,(i-(4-l)/2)*1.05,.18+l*.34),(.55,.95,.3),GOLD,Matrix.Rotation(.05*(i-l),3,'Z'))
for y in(-4.6,4.6):ob(b.mesh('bars'),(BX_-13.6,BY_+y,.17))
crowd(BX_,BY_,-1,[(12.4,0,1,0,2),(13.5,2.4,1,-.1,14),(13.5,-2.4,1,.1,14),(15,.8,-1,0,5),(16,1.5,-1,0,9),(16.2,-1.2,-1,.1,8),(17,2.6,-1,-.2,3)])
# ================= BEREKE GROUP, 28 floors (right, y=48)
GX,GY_=30,46;tw(28,11,52,GX,GY_,-1);front(GX,GY_,-1,11,20,None,1)
for y,n in((-5,'САНА ДОНЕР'),(5,'ДАМИ БЕРСІН')):t=W(GX,GY_,-1,14.2,y);bb=MB();bb.box((0,0,0),(.25,9.6,1.7),RED);bb.box((.13,0,.8),(.05,9.6,.1),GOLD);ob(bb.mesh('bd2'),(t[0]+.25,t[1],6.4),(0,0,pi));text(n,(*t,6.4),1.15,-pi/2,SIGN,.1)
text('БЕРЕКЕ\nГРУП',(GX-11.2,GY_,24),3.6,-pi/2,SIGN,.1);light((GX-18,GY_,24),900,(1,.6,.3),1.5)
b=MB();b.box((0,0,24),(.5,16,9),RED);b.box((-.3,0,28.3),(.06,16,.2),GOLD);b.box((-.3,0,19.7),(.06,16,.2),GOLD)
for i in range(60):b.ball((-.32,-7.9+i*.268,28.6),.09,WARM,5);b.ball((-.32,-7.9+i*.268,19.4),.09,WARM,5)
ob(b.mesh('gsign'),(GX-10.6,GY_,0))
b=MB();b.tube((0,0,0),(0,0,4.1),.09,METAL,8);pr=[(.3,.6)]+[(.55+.55*u+.12*sin(u*40),.7+2.7*u) for u in[i/26 for i in range(27)]]+[(.3,3.55)];b.rev(pr,30,MEAT,noise=.07);b.rev([(.01,3.6),(1.0,3.6),(.8,3.95),(.01,4.0)],20,ORANGE);b.rev([(1.3,0),(1.3,.35),(.01,.36)],24,METAL)
DON=ob(b.mesh('doner'),(GX-17.2,GY_+7.2,.15));light((GX-19,GY_+6,3),260,(1,.4,.12),.4)
b=MB()
for i in range(4):
    for j in range(3):
        b.box((j*.75,i*1.0,.35+.32*j),(.7,.9,.6),WOOD)
        for k in range(9):b.ball((j*.75+R.uniform(-.24,.24),i*1.0+R.uniform(-.34,.34),.72+.32*j),.14,[REDG,ORANGE,GREEN,YELL][(i+j)%4],7)
FRU=b.mesh('fruit');ob(FRU,(GX-15.4,GY_-8.8,.15))
crowd(GX,GY_,-1,[(17,-5.2,-1,0,2),(17.8,-6.6,-.8,-.3,5),(16.6,-3.6,-1,-.2,11),(17.2,5.2,-1,0,4),(17.9,3.6,-1,.2,7),(16,0,1,0,14),(18.4,6.6,-1,0,13)])
# ================= ERBOLAT MEGA (left, y=52)
MX_,MY=-37,50;tw(3,17,53,MX_,MY);front(MX_,MY,1,17,26,'ЕРБОЛАТ МЕГА',2.75,trees=False)
b=MB()
for q in(-1,1):
    b.box((18.6,q*8.6,2.5),(.2,7.6,4.2),SHOW);b.box((18.75,q*8.6,2.5),(.1,.14,4.3),GOLD);b.box((18.75,q*8.6,4.6),(.16,7.8,.18),GOLD)
    for k in range(4):b.box((18.75,q*8.6-3+k*2,2.5),(.08,.08,4.2),METAL)
for q in(-1,1):b.rev([(2.9,.1),(2.9,.45),(2.7,.5),(.01,.5)],40,WHITE,c=(23.6,q*9.4,0));b.rev([(2.93,.2),(2.95,.36)],40,WARM,c=(23.6,q*9.4,0))
ob(b.mesh('megafront'),(MX_,MY,0));[ob(bb.mesh('bd3'),(MX_+20.3,MY+q*8.4,4.05)) for q in(-1,1) for bb in[MB()] if not bb.box((0,0,0),(.12,6.9,1.5),RED)];t=text('АВТОСАЛОН',(MX_+20.5,MY-8.4,4.05),.95,pi/2,SIGN,.08);t=text('ТРЦ',(MX_+20.5,MY+8.4,4.05),1.1,pi/2,SIGN,.08)
SPIN=[]
for q,k in((-1,0),(1,4)):o=ob(CM[k],(MX_+23.6,MY+q*9.4,.5),(0,0,.8),1.08);SPIN.append(o);light((MX_+25.5,MY+q*9.4,4),260,(1,.85,.65),.5)
crowd(MX_,MY,1,[(20,0,1,0,2),(22,1.8,-1,-.2,5),(22.6,-2,-1,.2,9),(23.4,.6,-1,0,8),(24,3.6,-1,-.3,12),(21,4.4,.3,-1,7),(24,-4.4,-.3,-1,3),(21,-5.4,.6,-1,14)])
# ================= PANI SHOP, 2 floors (right, y=92)
SX,SY=26,92;tw(2,8.5,54,SX,SY,-1);front(SX,SY,-1,8.5,13,'ПАНИ ДҮКЕНІ',1.75)
b=MB()
for q,mm in((-1,COATS[0]),(1,COATS[1])):b.box((-10.6,q*4.2,3.3),(.12,3.9,1.0),mm);
ob(b.mesh('psign'),(SX-1.9,SY,.0));text('КИІМ',(SX-12.65,SY-4.2,3.3),.8,-pi/2,SIGN,.06);text('АЗЫҚ-ТҮЛІК',(SX-12.65,SY+4.2,3.3),.55,-pi/2,SIGN,.06)
ob(FRU,(SX-13.2,SY+6.8,.15),(0,0,pi));ob(FRU,(SX-13.2,SY+3.4+.2,.15),(0,0,pi),.8)
b=MB();b.tube((0,-1.9,0),(0,-1.9,1.9),.05,GOLD);b.tube((0,1.9,0),(0,1.9,1.9),.05,GOLD);b.tube((0,-1.9,1.9),(0,1.9,1.9),.04,GOLD)
for i in range(9):y=-1.6+i*.4;b.rev([(.05,1.85),(.17,1.7),(.2,1.2),(.27,.7)],10,COATS[i%8],c=(0,y,0),sy=.6)
ob(b.mesh('rack'),(SX-13.6,SY-4.6,.17))
crowd(SX,SY,-1,[(11.6,0,1,0,4),(14.4,-4.2,-1,0,5),(14.8,4.9,-1,0,2),(15,1.0,-1,.1,8),(14.6,-6,-1,.2,13)])
# ================= BEAUTY SALON (left, y=100)
QX,QY=-26,100;tw(2,8.5,55,QX,QY);front(QX,QY,1,8.5,14,'СҰЛУЛЫҚ\nСАЛОНЫ',1.75,sm=PINK,cloth=PINKW)
b=MB();b.rev([(.75,0),(.75,2.0),(.7,2.1)],28,BLK);b.rev([(.62,2.0),(.62,2.9),(.55,2.95)],28,GOLD);b.rev([(.5,2.9),(.5,4.1),(.42,4.6),(.2,4.95),(.01,5.0)],28,PINK);ob(b.mesh('lip'),(QX+14.2,QY-6.6,.15))
b=MB()
for i in range(40):
    a=i/40*2*pi;b.ball((.16,1.7*cos(a),2.6+2.1*sin(a)),.12,WARM,6)
MIR=mat('mir',(.8,.75,.85),.03,metal=1);My=Matrix.Rotation(pi/2,3,'Y');b.rev([(.01,0),(1.55,0)],40,MIR,c=(.1,0,2.6),M=My@Matrix.Scale(1.24,3,(1,0,0)));b.rev([(1.5,-.1),(1.85,-.1),(1.85,.12),(1.5,.12)],40,PINKW,c=(0,0,2.6),M=My@Matrix.Scale(1.22,3,(1,0,0)));b.tube((0,0,0),(0,0,.6),.2,GOLD);ob(b.mesh('mirror'),(QX+13.6,QY+6.4,.15))
for q in(-1,1):light((QX+14.5,QY+q*3.5,3.4),260,(1,.25,.5),.5)
light((QX+15,QY,9),420,(1,.2,.5),1)
crowd(QX,QY,1,[(11.4,0,1,0,4),(14.2,1.7,-1,0,6),(14.6,-1.8,-1,.1,10),(15.2,4.6,-.8,1,8),(15.4,-4.4,-1,-.6,2),(16.2,.2,-1,0,12)])
# ================= BOXING (right, y=132)
OX,OY=30,132;tw(2,8.5,56,OX,OY,-1);front(OX,OY,-1,8.5,14,'БОКС ЗАЛЫ',2.0,trees=False)
b=MB();b.box((0,0,.55),(6.6,6.6,1.0),BLUE);b.box((0,0,1.07),(6.4,6.4,.06),CREAM)
for i in(-1,1):
    for j in(-1,1):b.tube((i*2.9,j*2.9,1),(i*2.9,j*2.9,2.7),.09,REDG if i==j else BLUE,10);b.box((i*2.75,j*2.75,2.0),(.28,.28,1.1),REDG if i==j else BLUE)
for z,m in((1.55,REDG),(2.0,CREAM),(2.45,BLUE)):
    for q in(-1,1):b.tube((-2.9,q*2.9,z),(2.9,q*2.9,z),.04,m,6);b.tube((q*2.9,-2.9,z),(q*2.9,2.9,z),.04,m,6)
RGX,RGY=OX-17.2,OY;ob(b.mesh('ring'),(RGX,RGY,.1))
def boxer(m,k):
    b=MB();b.rev([(.01,.62),(.2,.62),(.21,.85),(.18,.95)],16,m,sy=.74);b.rev([(.17,.92),(.2,1.2),(.22,1.36),(.09,1.48),(.01,1.5)],16,SKIN,sy=.72);b.ball((0,0,1.66),.14,SKIN,14,1.1);b.rev([(.155,1.62),(.165,1.72),(.12,1.83),(.01,1.86)],14,m)
    for s in(-1,1):b.ball((s*.05,-.128,1.67),.017,BLK,6);b.tube((s*.1,0,.66),(s*.14,.05*s,.05),.08,SKIN,8,.06);b.box((s*.14,.05*s-.04,.04),(.12,.26,.1),m);b.ball((s*.22,0,1.36),.08,SKIN)
    b.tube((-.22,0,1.36),(-.24,-.2,1.2),.06,SKIN);b.tube((-.24,-.2,1.2),(-.12,-.3,1.5),.055,SKIN);b.ball((-.12,-.32,1.54),.13,m,10);return b.mesh('boxer%d'%k)
def fist(m):b=MB();b.tube((0,0,0),(0,-.42,0),.055,SKIN);b.ball((0,-.5,0),.135,m,10);return b.mesh('fist')
BOXR=[]
for q,m in((-1,REDG),(1,BLUE)):o=ob(boxer(m,q),(RGX+.1,RGY+q*.62,1.2),(0,0,pi if q<0 else 0),1.35);f=ob(fist(m),(.22,0,1.38));f.parent=o;BOXR.append((o,f,q))
for q in(-1,1):spot((RGX-3*0,RGY+q*4.5,8),(RGX,RGY,1),2600,(1,.9,.75),1.0)
light((RGX-5,RGY,5),500,(1,.85,.65),1)
for i in range(14):a=i/14*2*pi+.2;r=4.9+R.random()*.8;(cos(a)>-.75) and dude(RGX+r*cos(a),RGY+r*sin(a),.13,(-cos(a),-sin(a)),[0,5,10,15,2,7,4,9][i%8],R.choice([1,1,.75]))
# ================= HOMES (left, y=138..186)
H1=(-24,142);tw(5,7,57,*H1);H2=(-23,166);tw(5,6.6,58,*H2);H3=(-22,187);tw(3,6.2,59,*H3)
b=MB();b.box((0,0,.12),(7.2,10.4,.3),TILEW);b.box((0,0,.29),(5.4,8.6,.05),WATER);b.box((0,0,.2),(5.7,8.9,.2),CREAM)
for i in range(30):y=-5.1+i*.35;b.ball((3.5,y,.36),.07,WARM if i%2 else CYAN,5);b.ball((-3.5,y,.36),.07,WARM if i%2 else CYAN,5)
for q in(-.4,.4):b.tube((q,4.1,.2),(q,4.1,1.2),.04,RIM);b.tube((q,4.1,1.2),(q,4.7,1.2),.04,RIM);b.tube((q,4.7,1.2),(q,4.7,.2),.04,RIM)
PLX,PLY=-11.9,H1[1]-9.6;ob(b.mesh('pool'),(PLX-1.2,PLY,.13));light((PLX-1.2,PLY,1.3),240,(.1,.65,1),1.2)
CMW=car(mat('cwhite',(.86,.87,.9),.18,metal=.25,coat=1));o=ob(CMW,(-9.4,H1[1]+6.2,.13),(0,0,pi),1.15);md=o.modifiers.new('b','BEVEL');md.width=.05;md.segments=2;md.limit_method='ANGLE';light((-6.5,H1[1]+9.6,3.6),300,(1,.85,.65),.5)
text('CAMRY 70',(-9.4,H1[1]+3.72,.80),.24,0,SIGN,.03)
crowd(*H1,1,[(12.4,3.0,1,-.2,2),(13.4,.6,.2,-1,5)]);crowd(*H2,1,[(10.5,.4,1,0,4),(11.4,-1.3,1,.2,8)]);crowd(*H3,1,[(10.2,.2,1,0,6)])
for h in(H1,H2,H3):light((h[0]+12,h[1],4.4),420,(1,.65,.36),.5);spot((h[0]+16,h[1]+4,.5),(h[0]+4,h[1],14),3500,(1,.62,.32),.9)
# ================= MOSQUE (right, y=182)
ZX,ZY=38,182;b=MB();n=64
b.rev([(12.6,0),(12.6,.5),(11.8,.5),(11.8,.9)],n,CURB);b.rev([(10.6,.5),(10.6,8.2)],n,TILEW);b.rev([(10.68,6.3),(10.7,7.7)],n,ORN,uvk=22);b.rev([(10.6,8.2),(11.2,8.3),(11.2,8.7),(8.6,8.9)],n,CREAM);b.rev([(8.0,8.8),(8.0,11.4)],n,TILEW);b.rev([(8.08,9.0),(8.1,9.6)],n,GOLD);b.rev([(8.0,11.4),(8.5,11.5),(8.5,11.8),(8.0,11.9)],n,CREAM)
b.rev([(8.0+.55*sin(u*pi)*(1-u) if u<.5 else 0,0) for u in[0]] and [(max(.02,8.1*cos(u*pi/2)**.8*(1+.10*sin(u*pi))),11.9+9.6*sin(u*pi/2)**1.05) for u in[i/22 for i in range(23)]],n,TEAL)
def cres(z,k,cx=0,cy=0):
    b.tube((cx,cy,z),(cx,cy,z+1.5*k),.08*k,GOLD);b.ball((cx,cy,z+.5*k),.26*k,GOLD,10);P=[]
    for i in range(17):a=pi*.5+.62+i/16*(2*pi-1.24);P.append((a,.16*k*sin(i/16*pi)+.015))
    for i in range(16):
        a,w0=P[i];a2,w1=P[i+1];b.tube((cx,cy+.75*k*cos(a),z+2.2*k+.75*k*sin(a)),(cx,cy+.75*k*cos(a2),z+2.2*k+.75*k*sin(a2)),w0,GOLD,8,w1)
cres(21.3,1.35)
for i in range(14):
    a=(i+.5)/14*2*pi;M=Matrix.Rotation(a,3,'Z')
    if abs(((a+2*pi)%(2*pi))-pi)<.42:continue
    b.box(M@Vector((10.62,0,3.4)),(.16,1.5,3.2),WIN[0],M);b.rev([(.01,-.09),(.75,-.09),(.75,.09),(.01,.09)],20,WIN[0],c=M@Vector((10.62,0,5.0)),M=M@Matrix.Rotation(pi/2,3,'Y'));b.box(M@Vector((10.72,0,3.3)),(.1,.08,3.6),GOLD,M)
for i in range(16):
    a=(i+.5)/16*2*pi;M=Matrix.Rotation(a,3,'Z');b.box(M@Vector((8.03,0,10.4)),(.14,.8,1.1),WIN[0],M)
b.box((-11.3,0,3.9),(2.6,6.4,7.4),TILEW);b.box((-12.62,0,7.0),(.08,6.4,.9),ORN);b.box((-12.62,0,2.6),(.1,3.2,4.6),GOLD);b.rev([(.01,-.08),(1.6,-.08),(1.6,.08),(.01,.08)],28,GOLD,c=(-12.62,0,4.9),M=Matrix.Rotation(pi/2,3,'Y'));b.box((-12.7,0,2.4),(.1,2.6,4.2),TEAL);b.box((-12.76,0,2.4),(.06,.08,4.2),GOLD);b.box((-11.3,0,7.75),(2.9,6.8,.25),SNOWR);b.box((-15,0,.1),(6,4.4,.14),TILEW)
for q in(-1,1):
    c=(-9.5,q*13.5,0);b.rev([(1.9,0),(1.9,2.4),(1.45,2.8),(1.3,17),(2.0,17.6),(2.0,17.9)],32,TILEW,c=c);b.rev([(1.42,8),(1.40,9.1)],32,ORN,uvk=3,c=c);b.rev([(2.03,17.6),(2.05,17.9)],32,GOLD,c=c)
    for i in range(18):a=i/18*2*pi;b.tube((c[0]+1.9*cos(a),c[1]+1.9*sin(a),17.9),(c[0]+1.9*cos(a),c[1]+1.9*sin(a),18.8),.04,GOLD,5);b.ball((c[0]+1.95*cos(a),c[1]+1.95*sin(a),18.9),.09,WARM,5)
    b.rev([(1.05,17.9),(1.0,22.5),(1.35,22.7),(1.3,22.9)],28,TILEW,c=c);b.rev([(1.3,22.9),(1.2,23.8),(.75,25),(.03,26.8)],28,TEAL,c=c);b.rev([(1.03,19.6),(1.03,21.6)],28,WIN[0],c=c);cres(26.6,.7,c[0],c[1])
ob(b.mesh('meshit'),(ZX,ZY,0))
for q in(-1,1):spot((ZX-22,ZY+q*7,.6),(ZX-4,ZY+q*2,14),9000,(1,.80,.55),.9);spot((ZX-18,ZY+q*17,.5),(ZX-9.5,ZY+q*13.5,16),4000,(1,.8,.55),.5)
light((ZX-14.4,ZY,5.5),420,(1,.75,.45),.5);spot((ZX-18,ZY,16),(ZX,ZY,16.5),5000,(.45,.9,1),1.0,1)
crowd(ZX,ZY,-1,[(15,1,-1,0,11),(17,-1.2,-1,.1,5),(18.6,1.8,-1,-.1,7),(20,-.4,-1,0,13),(21.5,3.5,-1,-.2,9)],.18)
# ================= SKATING RINK (end of the avenue)
KTX,KTY=0,240;b=MB();b.rev([(.01,.14),(17,.14)],96,ICE,c=(KTX,KTY,0));b.rev([(17,.1),(17,1.15),(17.3,1.2),(17.3,.1)],96,CREAM,c=(KTX,KTY,0));b.rev([(17.32,.5),(17.33,.95)],96,ORN,uvk=30,c=(KTX,KTY,0));b.rev([(16.97,.45),(16.96,.7)],96,REDG,c=(KTX,KTY,0));b.rev([(17.3,.05),(27,.05)],96,WALK,c=(KTX,KTY,0));b.rev([(17,1.16),(17.35,1.24)],96,RED,c=(KTX,KTY,0))
for r in(6.0,11.5):b.rev([(r,.147),(r+.12,.147)],96,BLUE if r<8 else REDG,c=(KTX,KTY,0))
for i in range(12):
    a=(i+.5)/12*2*pi;p=(18.6*cos(a),KTY+18.6*sin(a));b.tube((*p,0),(*p,8),.11,METAL,8);b.ball((*p,8.1),.3,LAMP,10)
    for k in range(26):u=k/26;q=(18.6*(1-u)*cos(a),KTY+18.6*(1-u)*sin(a),8+4.6*u-3.4*4*u*(1-u)*.5);k and b.ball(q,.095,WARM if k%3 else BULB[(k//3)%5],5)
b.tube((0,KTY,.1),(0,KTY,12.6),.14,GOLD,10);b.rev([(3.2,.2),(2.0,3.4),(2.7,3.4),(1.4,6.4),(2.0,6.4),(.05,10.4)],26,NEEDLE,c=(0,KTY,0),noise=.05)
for i in range(190):u=i/190;b.ball(((3.0-2.9*u)*cos(i*.62),KTY+(3.0-2.9*u)*sin(i*.62),.6+u*9.4),.12,BULB[i%5],6)
b.ball((0,KTY,12.8),.5,STAR,12)
for i in range(6):b.box((-2.5+i,0,0),(.01,.01,.01),GOLD)
ob(b.mesh('katok'))
for i in range(6):a=i/6*2*pi+.3;light((13*cos(a),KTY+13*sin(a),6.5),900,[(1,.75,.5),(.55,.75,1)][i%2],.6)
b=MB();b.box((0,0,0),(13,.5,3.0),RED);b.box((0,0,1.6),(13.4,.8,.2),SNOWR)
for i in range(52):b.ball((-6.4+i*.25,-.28,1.35),.08,WARM if i%2 else BULB[i%5],5);b.ball((-6.4+i*.25,-.28,-1.35),.08,WARM if i%2 else BULB[i%5],5)
for q in(-6,6):b.tube((q,0,-7),(q,0,-1.4),.2,GOLD,10)
ob(b.mesh('kaz'),(0,KTY-18.6,7.2));text('КАТОК',(0,KTY-18.98,7.2),2.2,0,SIGN,.08)
SK=[]
for i in range(34):
    r=R.choice([5.2,7.4,8.8,10.2,12.6,14,15.2]);o=ob(PM[(i*7+i//3)%16],(0,0,.17),(0,0,0),R.choice([1.25,1.25,1.3,.95]));L=[]
    for q in(-1,1):l=ob(LEG,(q*.1,0,.5));l.parent=o;L.append(l)
    SK.append((o,L,r,R.random()*2*pi,R.uniform(2.6,4.6)/r,R.random()*6))
for i in range(40):a=R.uniform(0,2*pi);r=R.uniform(19.6,23);dude(r*cos(a),KTY+r*sin(a),.06,(-cos(a),-sin(a)),i*3+1,R.choice([1,1,.74]))
# ---- filler towers around
used=[(CX,CY,16),(BX_,BY_,13),(GX,GY_,15),(MX_,MY,21),(SX,SY,12),(QX,QY,12),(OX,OY,13),(*H1,13),(*H2,10),(*H3,10),(ZX,ZY,18),(0,KTY,32)]
AHOUSE=[]
q=random.Random(8)
for gx in range(-13,14):
    for gy in range(-7,24):
        x=gx*21+q.uniform(-4,4);y=gy*21+q.uniform(-4,4);d=min(math.hypot(x-a,y-b_)-c_ for a,b_,c_ in used)
        if abs(x)<21 and y<212 or d<8 or (y<-60 and abs(x)<150 and y>-150) or q.random()<.06:continue
        k=q.choice([2,3,3,4,4,5,5,6,7] if abs(x)>45 else [2,3,4,5]);ob(TM[k],(x,y,0),(0,0,pi if x>0 and abs(x)<45 else 0 if abs(x)<45 else q.random()*6.28))
for i in range(16):s=1 if i%2 else -1;ob(TM[[3,4,2,5][i%4]],(s*(22+TW[[3,4,2,5][i%4]][1]*.3),-34-i//2*0,0)) if i<2 else None
# ---- residents' row (list shot), houses in a line along x at y=-86
ROW=[]
for i in range(16):
    x=-150+i*20;k=[4,3,5,2,4,6,3,5,4,2,6,3,5,4,3,5][i];ob(TM[k],(x,-80,0),(0,0,-pi/2));ROW.append((x,-80-TW[k][1],0));dude(x+4.5,-80-TW[k][1]-4,0,(.2,-1),i*3+1);dude(x-5,-80-TW[k][1]-5,0,(.5,-1),i*5+2,R.choice([1,.75]))
    light((x+10,-100,6),700,(1,.62,.32),.5);ob(LM,(x+10,-101.5,0),(0,0,-pi/2))
b=MB();b.box((0,-112,-.03),(400,14,.06),ROAD);ob(b.mesh('road2'))
for i in range(7):ob(TM[[6,7,5,7,6,7,5][i]],(-150+i*47,-46,0))
# cross garlands over the avenue
b=MB()
for i in range(16):
    y=-64+i*17.4;n=52;P=[(-13+26*j/n,y,12.6-2.6*4*(j/n)*(1-j/n)) for j in range(n+1)]
    for j in range(n):b.tube(P[j],P[j+1],.018,BLK,4)
    for j in range(1,n):b.ball((P[j][0],y,P[j][2]-.12),.105,WARM if i%2 else BULB[j%5],6)
XG=ob(b.mesh('cross14'))
for o in(-1,1):
    for i in range(26):y=R.uniform(-55,205);x=o*R.uniform(8.7,9.3);v=R.choice((-1,1));man(x,y,pi if v>0 else 0,i*3+1,1.1+R.random()*.3,R.choice([1,1,.74]),R.random()*6)
AW=WALK_[-52:]
CARS.clear()
for i,(lane,y,v) in enumerate([(5.1,-34,7),(5.1,22,6.5),(5.1,92,6),(1.9,-8,8),(1.9,54,8),(1.9,130,8),(-1.9,40,-8),(-1.9,86,-8),(-1.9,150,-8),(-5.1,8,-6.5),(-5.1,70,-6),(-5.1,122,-6.5)]):addcar((i*5+i//6)%6,lane,y,v)
# ================= FARM
FARM=newcol('farm')
for o in(ob_g,bpy.data.objects['mnt'],so):FARM.objects.link(o)
CAMEL=mat('camel',(.46,.27,.12),1,bump=1,bscale=22,var=.3);HORSE=[mat('h%d'%i,c,.6,bump=.2,var=.2) for i,c in enumerate([(.20,.07,.03),(.05,.03,.025),(.55,.5,.45),(.36,.17,.06)])];COW=mat('cow',(.80,.77,.72),.8,bump=.3);COWB=mat('cowb',(.05,.035,.03),.8);WOOL=mat('wool',(.82,.77,.68),1,bump=1,bscale=26,var=.2);FACE=mat('face',(.06,.05,.045),.8);HAY=mat('hay',(.62,.42,.12),1,bump=1,bscale=30,var=.4)
def ell(b,c,r,m,n=12,rot=0):
    M=Matrix.Rotation(rot,3,'X')@Matrix.Diagonal((r[0],r[1],r[2]));b.rev([(max(1e-4,sin(j/(n//2+1)*pi)),-cos(j/(n//2+1)*pi)) for j in range(n//2+2)],n,m,c=c,M=M)
def quad(b,m,h,l,w,hoof=BLK,t=.07):
    for i in(-1,1):
        for j in(-1,1):b.tube((i*w,j*l,h),(i*w*.95,j*l+.03*j,.12),t*1.35,m,7,t*.8);b.tube((i*w*.95,j*l+.03*j,.14),(i*w*.95,j*l,0),t*.95,hoof,7)
def camel():
    b=MB();ell(b,(0,0,1.55),(.42,.95,.45),CAMEL,14);quad(b,CAMEL,1.4,.62,.24)
    for y in(-.33,.38):ell(b,(0,y,2.05),(.2,.26,.36),CAMEL,10)
    b.tube((0,-.8,1.5),(0,-1.25,1.45),.2,CAMEL,9,.17);b.tube((0,-1.25,1.42),(0,-1.5,2.35),.17,CAMEL,9,.12);ell(b,(0,-1.68,2.4),(.12,.28,.13),CAMEL,10,.2);ell(b,(0,-1.3,1.25),(.14,.12,.22),HORSE[0],8)
    for s in(-1,1):b.ball((s*.1,-1.62,2.48),.025,BLK,5);b.tube((s*.08,-1.48,2.48),(s*.13,-1.42,2.6),.035,CAMEL,5,.01)
    b.box((0,.02,1.93),(.82,.42,.05),RED);b.tube((0,.93,1.65),(0,1.0,1.1),.04,CAMEL,6);return b.mesh('camel')
def horse(k):
    m=HORSE[k];b=MB();ell(b,(0,0,1.22),(.31,.8,.34),m,14);quad(b,m,1.12,.56,.18);b.tube((0,-.6,1.3),(0,-1.02,1.92),.21,m,10,.13);ell(b,(0,-1.2,1.9),(.11,.31,.13),m,10,.55);
    for i in range(7):u=i/6;b.box((0,-.52-.44*u,1.52+.56*u),(.05,.16,.26),BLK)
    for s in(-1,1):b.tube((s*.06,-1.02,2.02),(s*.08,-1.0,2.18),.035,m,5,.005);b.ball((s*.1,-1.15,1.96),.022,BLK,5)
    b.tube((0,.76,1.36),(0,.98,.65),.08,BLK,7,.03);return b.mesh('horse%d'%k)
def cow():
    b=MB();ell(b,(0,0,1.08),(.4,.88,.42),COW,14);quad(b,COW,.95,.62,.24)
    for x,y,z,r in((.3,-.2,1.2,.24),(-.3,.3,1.2,.28),(.22,.5,1.15,.22),(-.26,-.4,1.1,.2)):ell(b,(x,y,z),(r*.7,r*1.3,r),COWB,8)
    b.tube((0,-.75,1.2),(0,-1.05,1.35),.2,COW,9,.15);ell(b,(0,-1.22,1.32),(.15,.27,.15),COWB,10,.35);ell(b,(0,-1.42,1.22),(.1,.09,.09),mat('nose',(.7,.35,.3),.6),8)
    for s in(-1,1):b.tube((s*.1,-1.08,1.46),(s*.24,-1.1,1.64),.035,CREAM,6,.006);b.tube((s*.13,-1.08,1.4),(s*.32,-1.04,1.38),.05,COWB,6,.03)
    b.tube((0,.86,1.3),(0,.95,.55),.03,COW,5);return b.mesh('cow')
def sheep(k):
    b=MB();ell(b,(0,0,.62),(.30,.48,.30),WOOL,10);quad(b,FACE,.5,.28,.14,FACE,.035);ell(b,(0,-.55,.78),(.1,.18,.12),FACE if k else WOOL,8,.4);ell(b,(0,.46,.58),(.2,.14,.17),WOOL,8)
    for s in(-1,1):b.tube((s*.07,-.46,.84),(s*.2,-.44,.78),.035,FACE,5,.02)
    return b.mesh('sheep%d'%k)
q=random.Random(4);SHP=[sheep(0),sheep(1)];CML=camel();HRS=[horse(i) for i in range(4)];COWM=cow();ANI=[]
# sheep 10 000 : a big flock on the slope, exact count
gn=0
for i in range(125):
    for j in range(80):
        x=-62+i*1.0+q.uniform(-.42,.42);y=46+j*1.25+q.uniform(-.45,.45);x*=1+.0035*(y-46)
        o=ob(SHP[q.random()<.35],(x,y,0),(0,0,q.gauss(.4,.7)),q.uniform(.85,1.1));gn+=1
        if y<62 and abs(x)<25:ANI.append((o,q.random()*6,.03))
print('sheep',gn)
def herd(me,n,x0,y0,dx,dy,cols,ang,jit,sc=1.15):
    for i in range(n):
        x=x0+(i%cols)*dx+q.uniform(-jit,jit);y=y0+(i//cols)*dy+q.uniform(-jit,jit);o=ob(me[i%len(me)],(x,y,0),(0,0,ang+q.gauss(0,.35)),sc*q.uniform(.9,1.08));ANI.append((o,q.random()*6,.035))
herd([CML],100,-32,8,3.0,3.2,10,.5,.6,1.25);herd(HRS,100,3.5,8,2.7,3.2,10,-.5,.6);herd([COWM],100,34,8,2.8,3.0,10,-.7,.6)
b=MB()
for x0,x1,y in((-36,64,4),(-36,64,42)):
    for i in range(int((x1-x0)/2.5)+1):b.tube((x0+i*2.5,y,0),(x0+i*2.5,y,1.35),.08,WOOD,6);b.ball((x0+i*2.5,y,1.42),.085,WARM,5)
    for z in(.55,1.1):b.box(((x0+x1)/2,y,z),(x1-x0,.06,.13),WOOD)
for x in(-36,.6,31.5,64):
    for i in range(16):b.tube((x,4+i*2.5,0),(x,4+i*2.5,1.35),.08,WOOD,6)
    for z in(.55,1.1):b.box((x,23,z),(.06,38,.13),WOOD)
for i in range(26):
    x,y=[(-6+q.uniform(-1,1)*2.4,-3.2+q.uniform(-1,1)),(20+q.uniform(-1,1)*2,-1+q.uniform(-1,1))][i%2];b.rev([(.01,-.6),(.62,-.6),(.62,.6),(.01,.6)],16,HAY,c=(x,y,.6),M=Matrix.Rotation(pi/2,3,'Y')@Matrix.Rotation(q.random(),3,'X'))
ob(b.mesh('fence'))
b=MB()
for s in(-1,1):b.tube((s*7,0,0),(s*7,0,7.4),.28,WOOD,10);b.rev([(.5,0),(.5,.6),(.3,.7)],14,CURB,c=(s*7,0,0))
b.box((0,0,7.3),(16.4,.5,.5),WOOD);b.box((0,0,5.9),(12.6,.3,2.0),RED);b.box((0,0,7.65),(16.6,.7,.2),SNOWR)
for i in range(50):b.ball((-6.2+i*.253,-.2,4.95),.075,WARM if i%2 else BULB[i%5],5)
FGX,FGY=2,-7;ob(b.mesh('fgate'),(FGX,FGY,0));text('БЕКЕТ ФЕРМА',(FGX,FGY-.24,5.95),1.42,0,SIGN,.08);light((FGX,FGY-4,5),700,(1,.7,.4),.5)
for x,y,k in((-52,14,1),(-54,34,2),(78,16,1),(80,40,2),(-92,70,3),(98,80,3)):ob(TM[k],(x,y,0),(0,0,-pi/2),1)
def suv():
    m=mat('lc',(.015,.016,.02),.15,metal=.4,coat=1);b=MB();b.box((0,0,.82),(1.94,4.9,.72),m);b.box((0,-1.0+.45,1.5),(1.74,3.1,.72),GLASS);b.box((0,-.6,1.9),(1.78,3.1,.1),m)
    for s in(-1,1):
        for y in(-2.05,-.95,.35,.95):b.box((s*.86,y,1.5),(.09,.12,.74),m)
        for y in(-1.5,1.5):M=Matrix.Rotation(pi/2,3,'Y');b.rev([(.01,-.15),(.36,-.15),(.44,-.1),(.44,.1),(.36,.15),(.01,.15)],22,TYRE,c=(s*.88,y,.44),M=M);b.rev([(.01,-.17),(.28,-.16),(.28,.16),(.01,.17)],12,RIM,c=(s*.88,y,.44),M=M)
        b.box((s*.7,2.46,.95),(.42,.08,.2),HEAD);b.box((s*.8,-2.46,1.0),(.24,.06,.4),TAIL);b.box((s*.93,0,.52),(.14,2.0,.08),RIM)
    b.box((0,2.47,.92),(.9,.06,.3),RIM);b.box((0,2.5,.55),(1.7,.1,.2),BLK);return b.mesh('suv')
LC=ob(suv(),(FGX-3.9,FGY-5.5,0),(0,0,2.5),1.1);md=LC.modifiers.new('b','BEVEL');md.width=.07;md.segments=3;md.limit_method='ANGLE';light((FGX-6,FGY-10,4),520,(1,.85,.65),1)
dude(FGX-1.0,FGY-6.2,0,(-.1,-1),5,1.1);dude(FGX+3.2,FGY-4.6,0,(-.6,-1),3);dude(FGX+4.4,FGY-4.0,0,(-.5,-1),7)
for i in range(9):light((-28+i*12,24+(i%2)*8,7),1500,(1,.70,.42),1)
for i in range(10):light((-55+i*13,60+(i%2)*28,11),3200,(1,.75,.5),2)
# ================= camera
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.clip_end=4000;cam.clip_start=.05;cam.sensor_fit='VERTICAL';cam.sensor_height=36
def lerp(a,b,u):return a+(b-a)*u
def ss(u):u=max(0,min(1,u));return u*u*(3-2*u)
def V3(a,b,u):return Vector([lerp(p,q,u) for p,q in zip(a,b)])
def E(u,k=.55):return lerp(u,ss(u),k)
def L2(P,T,F):return lambda u:(V3(*P,E(u)),V3(*T,E(u)),lerp(*F,E(u)))
DUR=dict(intro=7,kino=9,bank=7.5,bereke=13,mega=7.5,duken=6.5,salon=6.5,box=5.5,katok=6,ferma=12,uiler=10,meshit=6,list=13,fin=10.5)
T0S={k:i*13.7+5 for i,k in enumerate(DUR)}
def bereke(u):
    e=ss((u-.47)/.42);p=V3((-7,GY_-3,3.2),(-15,GY_-9,8),e);t=V3((GX-13,GY_,5.6),(GX-4,GY_,66),e);return p,t,lerp(18.5,20,e)
def ferma(u):
    K=[(0,(FGX-1,FGY-18,2.4),(FGX,FGY,4.2)),(.17,(FGX-1,FGY-16,3.2),(FGX,FGY,4.4)),(.34,(-19,-11,13),(-21,23,0)),(.54,(47,-9,13),(48,23,0)),(1,(4,14,20),(0,72,0))]
    # smooth (Catmull-Rom) path through the keys
    n=max(k for k in range(len(K)-1) if u>=K[k][0]);a,b=K[n],K[n+1];q_=(u-a[0])/(b[0]-a[0]);h=b[0]-a[0]
    def tan(k,c):
        if k in(0,len(K)-1):return Vector((0,0,0))
        return (Vector(K[k+1][c])-Vector(K[k-1][c]))/(K[k+1][0]-K[k-1][0])*(.55)
    def H(c):return Vector(a[c])*(2*q_**3-3*q_**2+1)+tan(n,c)*h*(q_**3-2*q_**2+q_)+Vector(b[c])*(3*q_**2-2*q_**3)+tan(n+1,c)*h*(q_**3-q_**2)
    return H(1),H(2),22
CAMS=dict(intro=L2(((-20,-150,72),(-5,-78,30)),((0,40,22),(0,60,16)),(24,24)),
 kino=L2(((10.5,CY-13,4.5),(11.5,CY+3,6.5)),((CX+9,CY,8.5),(CX+9,CY,10.5)),(23,22)),
 bank=L2(((-13,BY_+9,2.6),(-9,BY_-2,3.6)),((BX_-9,BY_,7.6),(BX_-9,BY_,7.6)),(26,27)),
 bereke=bereke,
 mega=L2(((9.5,MY-15,5),(9.5,MY+9,4)),((MX_+18,MY-1.5,6.8),(MX_+18,MY+1,6.6)),(17.5,17.5)),
 duken=L2(((-11,SY-8,2.4),(-8,SY+3,3.4)),((SX-9,SY,5.4),(SX-9,SY,5.0)),(27,28)),
 salon=L2(((9,QY+9,2.6),(5,QY-3,3.6)),((QX+9,QY,6.2),(QX+9,QY,5.8)),(27,27)),
 box=L2(((-3,OY-7.5,3.4),(1.5,OY+3.5,3.3)),((RGX+2,RGY,3.6),(RGX+1,RGY,2.8)),(23,26)),
 katok=L2(((-9,KTY-39,6.4),(2.2,KTY-20.5,3.6)),((0,KTY-8,5.4),(0,KTY,3.0)),(23,21)),
 ferma=ferma,
 uiler=L2(((7,H1[1]-20,4.2),(8,H3[1]-15,6)),((H1[0]+9,H1[1]-2,5.2),(H3[0]+4,H3[1]-6,7)),(21,21)),
 meshit=L2(((-6,ZY-15,2.6),(-8,ZY-3,4.2)),((ZX-4,ZY,11.5),(ZX-4,ZY,12)),(23,23)),
 list=lambda u:(Vector((lerp(-150,35,u),-128,8.2)),Vector((lerp(-150,35,u),-84,9.6)),25),
 fin=L2(((12,-60,30),(-6,-20,44)),((4,70,20),(0,150,24)),(23,23)))
LAMPS=[o for o in AUD.objects if o.data is LM and abs(o.location.x)<9]
GRP=dict(ferma='farm')
def setf(s,f):
    lt=f/30;u=lt/DUR[s];t=T0S[s]+lt;g=GRP.get(s,'aud')
    for c_ in(CITY,AUD,FARM):
        if c_.hide_render!=(c_.name!=g):c_.hide_render=c_.name!=g
    p,tg,ln=CAMS[s](u);co.location=p+Vector((.03*sin(t*1.3),0,.025*sin(t*1.7+1)));co.rotation_euler=(tg-p).to_track_quat('-Z','Y').to_euler();cam.lens=ln
    if g=='aud':
        shop=s in('kino','bank','mega','duken','salon','box','uiler','meshit','bereke');cs=0 if not shop else 1 if co.location.x>0 and s not in('bank','bereke','duken','box','meshit') else -1
        for o in LAMPS:o.hide_render=shop or s=='katok'
        for o,x,_y,_v in CARS:
            hd=shop and x*cs>-3
            for c__ in(o,*o.children):c__.hide_render=hd
        XG.hide_render=s in('kino','bank','mega','duken','salon','box','uiler','meshit','bereke')
        for o,L,x,y,a,v,ph in AW:
            d=1 if a else -1;o.location.y=(y+d*v*t+55)%260-55;q_=.62*sin(t*6.6+ph);L[0].rotation_euler.x=q_;L[1].rotation_euler.x=-q_;o.location.z=.13+.03*abs(cos(t*6.6+ph))
        for o,L,x,*_ in AW:
            h=s in('bank','duken') and x*co.location.x>0
            for c__ in(o,*o.children):c__.hide_render=h
        for o,x,y,v in CARS:o.location.y=-140+(y+140+v*t)%340
        COIN.rotation_euler.z=.9*sin(t*1.1);DON.rotation_euler.z=t*1.6
        for i,o in enumerate(SPIN):o.rotation_euler.z=.8+i*2+t*.45
        for i,(o,l,q) in enumerate(BOXR):
            k=max(0,sin(t*5.2+i*pi))**3;l.rotation_euler.x=-.15;l.location=(.22,.18-.42*k,1.36);o.location.y=RGY+q*(.66-.10*k);o.location.x=RGX+.12*sin(t*2.1);o.location.z=1.2+.05*abs(sin(t*6+i));o.rotation_euler.x=.10*max(0,sin(t*5.2+(1-i)*pi))**3
        for o,L,r,a0,w_,ph in SK:
            a=a0+w_*t;o.location=(r*cos(a),KTY+r*sin(a),.17);o.rotation_euler=(.16,.12*sin(t*3+ph),a+pi);k=.5*sin(t*3+ph);L[0].rotation_euler.x=k;L[1].rotation_euler.x=-k
    if g=='farm':
        for o,ph,am in ANI:o.location.z=am*max(0,sin(t*2.2+ph));o.rotation_euler.x=.05*sin(t*1.1+ph)
    for o,z,a,ph in IDLE:o.location.z=z+.04*max(0,sin(t*2.6+ph));o.rotation_euler=(0,.03*sin(t*1.7+ph),a+.12*sin(t*.8+ph))
    for i,m in enumerate(BULB):
        k=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0];k.inputs['Emission Strength'].default_value=1.6+3.4*(.5+.5*sin(t*4+i*1.256))
exec(src[1][src[1].index('# ---------- render'):])
