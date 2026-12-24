import sys,os,time,json;sys.path.append('pil')
src=open('../k13/scene.py').read().split('# ---------- camera shots')
src[0]=src[0].replace('COL=S.collection',"COL=bpy.data.collections.new('city');S.collection.children.link(COL)")
exec(src[0])
CITY=COL
def newcol(n):
    global COL
    COL=bpy.data.collections.new(n);S.collection.children.link(COL);return COL
FONT=bpy.data.fonts.load(os.path.abspath('M.ttf'))
def text(s,loc,size,rz,m,ex=.12,rx=pi/2,parent=None):
    c=bpy.data.curves.new('t','FONT');c.body=s;c.font=FONT;c.size=size;c.extrude=ex*size;c.bevel_depth=.018*size;c.align_x='CENTER';c.align_y='CENTER';c.materials.append(m);o=bpy.data.objects.new('t',c);o.location=loc;o.rotation_euler=(rx,0,rz);COL.objects.link(o);return o
SIGN=mat('sign',(.9,.42,.06),.35,emit=1.0,ecol=(1,.36,.045));CARPET=mat('carpet',(.42,.012,.03),.95,bump=.4,bscale=50);CYAN=mat('cyan',(.05,.5,.8),.3,emit=2.2,ecol=(.08,.55,1));WHITE=mat('white',(.82,.82,.86),.35,coat=.6)
IDLE=[]
def dude(x,y,z,face,k,s=1,col=None):
    "face=(dx,dy) direction the person looks"
    a=math.atan2(face[0],-face[1]);o=ob(PM[k%16],(x,y,z),(0,0,a),s)
    for q in(-1,1):l=ob(LEG,(q*.1,0,.5));l.parent=o
    IDLE.append((o,z,a,R.random()*6));return o
def spot(loc,to,p,col,ang=1.0,r=.4):
    l=bpy.data.lights.new('s','SPOT');l.energy=p;l.color=col;l.spot_size=ang;l.spot_blend=.5;l.shadow_soft_size=r;o=bpy.data.objects.new('s',l);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();COL.objects.link(o);return o
# ---- clear room and register houses for nick labels
HX,HY=-51,PY;LX,LY=51,PY;HOUSES=[]
for o in list(CITY.objects):
    if o.name.startswith('tower'):
        x,y=o.location.x,o.location.y
        if math.hypot(x-HX,y-HY)<30 or math.hypot(x-LX,y-LY)<17:bpy.data.objects.remove(o);continue
        k=int(o.data.name[5:].split('.')[0]);f,r=TW[k];HOUSES.append((x,y,.35+f*FH+r*1.0+5.5))
# far districts (instances): the city is big when seen from above
q=random.Random(5)
for gx in range(-19,20):
    for gy in range(-9,26):
        x=gx*25+q.uniform(-5,5);y=gy*25+q.uniform(-5,5)
        if (abs(x)<86 and -40<y<130) or math.hypot(x,y-PY)<118 or y>470 or q.random()<.12:continue
        if y<-40 and abs(x)<20:continue
        ob(TM[q.choice([0,1,1,2,2,3,3,4,5,6,7] if math.hypot(x,y-PY)>220 else [2,3,4,5,6,7])],(x,y,0),(0,0,q.random()*6.28))
# ================= HOTEL
hm=tower(14,10.5,40);ob(hm,(HX,HY,0));wm=tower(5,6.4,41)
for s in(-1,1):ob(wm,(HX+1,HY+s*17.5,0),(0,0,-s*.25))
b=MB()
b.box((13.2,0,6.6),(3.4,17.6,.5),RED);b.box((13.2,0,6.95),(3.6,17.8,.2),SNOWR);b.box((14.95,0,6.6),(.06,17.6,.4),GOLD)
for s in(-1,1):
    for k in(3.2,8.2):
        b.tube((14.3,s*k,.1),(14.3,s*k,6.4),.34,FELT2,20);b.rev([(.5,.1),(.5,.6),(.36,.7)],20,GOLD,c=(14.3,s*k,0));b.rev([(.36,5.7),(.55,6.2),(.55,6.4)],20,GOLD,c=(14.3,s*k,0))
        for j in range(60):b.ball((14.3+.38*cos(j*.5),s*k+.38*sin(j*.5),.8+j*.082),.05,WARM,5)
    for k in(5.7,):
        b.rev([(.9,.1),(.75,1.0),(.8,1.05)],16,RED,c=(15.6,s*k,0));b.rev([(1.05,1.0),(.8,2.0),(.95,2.0),(.6,3.0),(.7,3.0),(.05,4.4)],14,NEEDLE,c=(15.6,s*k,0))
        for j in range(46):u=j/46;b.ball((15.6+(1.04-u*.98)*cos(j*.9),s*k+(1.04-u*.98)*sin(j*.9),1.1+u*3.2),.06,BULB[j%5],5)
        b.ball((15.6,s*k,4.5),.16,GOLD)
b.box((13.6,0,.14),(6.6,3.0,.06),CARPET);b.box((16.2,0,.07),(1.8,3.0,.12),CARPET)
b.box((13,0,.05),(7.5,18,.14),WALK)
for j in range(70):b.ball((15.0,-8.7+j*.252,6.28-.0),.07,WARM if j%2 else BULB[(j//2)%5],6)
for s in(-1,1):
    for k in range(4):b.tube((16.9-k*1.5,s*1.8,.1),(16.9-k*1.5,s*1.8,1.1),.05,GOLD,8);b.ball((16.9-k*1.5,s*1.8,1.15),.09,GOLD,8)
    for k in range(3):
        P=[(16.9-k*1.5-1.5*j/8,s*1.8,1.02-.9*(j/8)*(1-j/8)) for j in range(9)]
        for j in range(8):b.tube(P[j],P[j+1],.045,RED,6)
for x,y in((15.7,2.6),(15.4,-2.9),(14.8,-3.4)):b.box((x,y,.55),(.35,.6,.8),COATS[1] if y>0 else COATS[2]);b.tube((x,y-.15,.95),(x,y-.15,1.25),.02,METAL,5);b.tube((x,y+.15,.95),(x,y+.15,1.25),.02,METAL,5);b.box((x,y,1.25),(.05,.34,.05),METAL)
ob(b.mesh('hotelfront'),(HX,HY,0));text('ҚОНАҚ ҮЙ',(HX+14.7,HY,8.35),2.7,pi/2,SIGN)
for s in(-1,1):light((HX+13.5,HY+s*4.5,5.7),520,(1,.66,.34),.4);spot((HX+19,HY+s*9,.6),(HX+8,HY+s*3,32),9000,(1,.62,.32),.9)
for i,(x,y,f) in enumerate([(12.6,.0,(1,0)),(14.8,1.35,(.3,-1)),(14.8,-1.35,(.3,1)),(16.2,2.6,(-1,-.2)),(16.0,-2.4,(-1,.3)),(15.3,-3.9,(-1,.5)),(16.7,3.6,(-1,-.4)),(16.6,-4.4,(-.9,.6)),(16.9,5.0,(-1,-.8))]):dude(HX+x,HY+y,.17,f,[5,2,9,4,6,11,8,3,13][i],1.04 if i==0 else 1)
# ================= LOOKOUT TOWER
b=MB();H=76
b.rev([(9.5,0),(9.5,.5),(8.4,.5),(8.4,1.0),(7.2,1.0)],64,WALK)
pr=[(6.6-2.7*(u**.7),1+H*u) for u in[i/40 for i in range(41)]];b.rev(pr,64,FELT2)
for i in range(1,8):
    z=1+H*i/8;r=6.6-2.7*((i/8)**.7);b.rev([(r+.12,z-1),(r+.2,z+.6)],64,ORN,uvk=round(2*pi*r/2.8));b.rev([(r,z+.6),(r+.5,z+.62),(r+.5,z+.85),(r-.1,z+.9)],64,RED);b.rev([(r+.5,z+.86),(r+.4,z+1.06),(r-.1,z+1.1)],64,SNOWR);garland(b,r+.55,z+.55,8,.6)
for i in range(110):
    u=(i+2)/114;a=i*.42;r=6.6-2.7*(u**.7);M=Matrix.Rotation(a,3,'Z')
    if abs((u*8)%1-.02)<.13:continue
    b.box(M@Vector((r+.03,0,1+H*u)),(.12,.75,1.1),WIN[i%2],M);b.box(M@Vector((r+.1,0,1+H*u-.6)),(.2,.95,.09),SNOWR,M)
b.box((-7.1,0,2.4),(1.2,2.6,2.9),RED);b.box((-7.75,0,2.3),(.08,1.9,2.5),WIN[0]);b.box((-7.4,0,4.0),(2.2,3.4,.2),SNOWR)
D=1+H;b.rev([(3.9,D-5),(8.6,D-.5),(9.0,D-.4),(9.0,D),(.1,D+.02)],72,RED);b.rev([(9.04,D-.42),(9.06,D+.02)],72,GOLD);b.rev([(6.4,D+.03),(9,D+.04)],72,WALK)
for i in range(48):
    a=i/48*2*pi;p=(8.8*cos(a),8.8*sin(a));b.tube((*p,D),(*p,D+1.15),.035,GOLD,6)
    a2=(i+1)/48*2*pi;p2=(8.8*cos(a2),8.8*sin(a2))
    for z,r in((D+1.15,.06),(D+.6,.025)):b.tube((*p,z),(*p2,z),r,GOLD,6)
    b.ball((*p,D+1.27),.09,WARM if i%2 else BULB[i%5],6)
b.rev([(4.3,D),(4.3,D+1)],48,ORN,uvk=9);b.rev([(4.2,D+1),(4.2,D+4.2)],48,WIN[0])
for i in range(16):a=i/16*2*pi;b.tube((4.3*cos(a),4.3*sin(a),D+1),(4.3*cos(a),4.3*sin(a),D+4.2),.09,WOOD,8)
b.rev([(5.6,D+4.1),(5.7,D+4.5),(4.2,D+6.2),(2.4,D+7.1)],48,DOME);b.rev([(5.6,D+4.1),(5.66,D+4.5)],48,ORN,uvk=12)
b.rev([(2.4,D+7),(2.5,D+7.3)],32,RED);b.rev([(1.7,D+7.3),(1.7,D+9.6)],24,LAMP);b.rev([(2.5,D+9.6),(2.5,D+9.9),(1.5,D+11),(.1,D+11.8)],32,DOME)
for i in range(8):a=i/8*2*pi;b.tube((2.2*cos(a),2.2*sin(a),D+7.3),(2.2*cos(a),2.2*sin(a),D+9.6),.07,GOLD,6)
b.tube((0,0,D+11.7),(0,0,D+15),.06,GOLD,6)
ob(b.mesh('mayak'),(LX,LY,0));light((LX,LY,D+3.2+30*0),10,(1,.6,.3))
for i in range(6):a=i/6*2*pi;light((LX+7*cos(a),LY+7*sin(a),D+3.6),130,(1,.6,.3),.3)
for i in range(4):a=i/4*2*pi+.4;spot((LX+15*cos(a),LY+15*sin(a),.5),(LX,LY,48),16000,(1,.6,.34),.7)
def beam():
    m=bpy.data.materials.new('beam');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();L=nt.links.new;o=N(nt,'ShaderNodeOutputMaterial');t=N(nt,'ShaderNodeBsdfTransparent');e=N(nt,'ShaderNodeEmission');e.inputs[0].default_value=(1,.8,.5,1);e.inputs[1].default_value=.7;x=N(nt,'ShaderNodeMixShader');uv=N(nt,'ShaderNodeUVMap');sx=N(nt,'ShaderNodeSeparateXYZ');mr=N(nt,'ShaderNodeMapRange');mr.inputs['To Min'].default_value=.09;mr.inputs['To Max'].default_value=0
    uv.uv_map='UVMap';L(uv.outputs[0],sx.inputs[0]);L(sx.outputs[1],mr.inputs[0]);L(mr.outputs[0],x.inputs[0]);L(t.outputs[0],x.inputs[1]);L(e.outputs[0],x.inputs[2]);L(x.outputs[0],o.inputs[0]);m.cycles.emission_sampling='NONE';return m
BM=beam();b=MB()
for s in(0,pi):b.rev([(.9+7.5*(k/8),2+110*k/8) for k in range(9)],32,BM,uvk=1,M=(Matrix.Rotation(s,3,'Z')@Matrix.Rotation(pi/2+.035,3,'Y')))
me=b.mesh('beam');me.uv_layers[0].name='UVMap';BEAM=ob(me,(LX,LY,D+8.4));BEAM.visible_shadow=False;BEAM.visible_diffuse=False;BEAM.visible_glossy=False
for i,a in enumerate((2.62,2.8,3.0,3.27,3.5,3.72,4.3,2.2,1.8,4.7)):dude(LX+7.9*cos(a),LY+7.9*sin(a),D+.04,(cos(a),sin(a)),i*3+1,[1,1,.72,1,1,1,.8,1,1,1][i])
for i in range(12):a=pi+R.uniform(-.8,.8);r=R.uniform(10,14);dude(LX+r*cos(a),LY+r*sin(a),.0,(R.uniform(-1,1),R.uniform(-1,1)),i,R.choice([1,.75,1]))
# ================= METRO ENTRANCE
EX,EY=15.5,PY-15.5;b=MB();ob(TM[0],(EX,EY,.1),(0,0,-3*pi/4),.62)
b.tube((-4.4,-.2,0),(-4.4,-.2,6.2),.12,METAL,10);b.rev([(.01,-.14),(1.15,-.14),(1.15,.14),(.01,.14)],40,RED,c=(-4.4,-.35,5.6),M=Matrix.Rotation(pi/2,3,'X'));b.rev([(1.13,-.17),(1.27,-.17),(1.27,.17),(1.13,.17)],40,GOLD,c=(-4.4,-.35,5.6),M=Matrix.Rotation(pi/2,3,'X'))
o=ob(b.mesh('mpole'),(EX,EY,.1),(0,0,-pi/4));t=text('М',(-4.4,-.56,5.6),1.75,0,SIGN,.05);t.parent=o
t=text('МЕТРО',(0,-4.35,3.35),1.25,0,SIGN,.09);t.parent=o;light((EX-4.2,EY-4.2,3.2),260,(1,.65,.35))
for i,(x,y) in enumerate(((-3.6,-5.4),(-5.6,-4.2),(-6.8,-6.6),(-2.2,-6.9))):dude(EX+x,EY+y,.13,(1,1) if i<3 else (-1,1),i*5+2)
# ================= BUNKER HATCH
KX,KY=7,PY+43;b=MB();b.rev([(2.6,-.1),(2.6,.5),(1.75,.5),(1.75,-3)],48,CURB);b.rev([(2.62,.44),(2.5,.62),(1.8,.62)],48,SNOWR,noise=.02);b.rev([(1.72,.52),(1.78,.55)],48,GOLD);b.rev([(1.7,-1.4),(.01,-1.4)],32,WIN[0])
for z in(-.2,-.7,-1.2,.2):b.tube((-.4,1.62,z),(.4,1.62,z),.05,METAL,6)
ob(b.mesh('hatch'),(KX,KY,0));light((KX,KY,-.3),520,(1,.58,.22),.5)
b=MB();b.rev([(.01,0),(1.7,0),(1.7,.22),(1.4,.34),(.01,.36)],48,mat('steel',(.20,.23,.27),.38,metal=.9,snow=.25),c=(0,-1.75,0));b.rev([(.55,.36),(.68,.42),(.55,.48)],32,RED,c=(0,-1.75,0))
for i in range(4):a=i*pi/4;b.tube((-.6*cos(a),-1.75-.6*sin(a),.42),(.6*cos(a),-1.75+.6*sin(a),.42),.045,RED,6)
LID=ob(b.mesh('lid'),(KX,KY+1.8,.55))
dude(KX-3.3,KY-.3,0,(1,.1),9);dude(KX+3.2,KY-.8,0,(-1,.2),4);dude(KX-2.6,KY+2.4,0,(1,-.8),7);light((KX-5,KY-6,5),500,(.6,.7,1),1)
for x,y,z in list(HOUSES):
    if 50<math.hypot(x,y-PY)<70 and y>PY-20:
        a=math.atan2(y-PY-6,x);r=62-11
        for k in range(5):
            aa=a+R.uniform(-.13,.13);rr=r-R.uniform(0,5);dude(rr*cos(aa),PY+6+rr*sin(aa),0,(-cos(aa)+R.uniform(-.5,.5),-sin(aa)+R.uniform(-.5,.5)),R.choice([0,5,10,15,2,7,8]),R.choice([1,1,1.03,.74]))
# trees around
for i in range(4):
    a=[2.4,.7,1.4,2.0][i];b=MB();X,Y=KX+7.5*cos(a),KY+8*sin(a)+1
    for j in range(5):b.rev([(2.2-.4*j,1+j*1.25),(.05,3.2+j*1.3)],18,NEEDLE,noise=.12)
    b.tube((0,0,0),(0,0,1.4),.2,BARK);ob(b.mesh('fir%d'%i),(X,Y,0))
# ================= GATE with the city name
GY=-46;b=MB()
for s in(-1,1):
    b.box((s*11.2,0,.6),(3.4,3.4,1.2),CURB);b.rev([(1.35,1.2),(1.2,11)],40,FELT2,c=(s*11.2,0,0))
    for z in(2.2,5.6,9):b.rev([(1.40,z),(1.38,z+1.3)],40,ORN,uvk=3,c=(s*11.2,0,0))
    b.rev([(1.7,11),(1.75,11.3),(1.5,11.4)],40,RED,c=(s*11.2,0,0));b.rev([(1.7,11.4),(1.2,12.3),(.4,13)],40,DOME,c=(s*11.2,0,0));b.tube((s*11.2,0,12.9),(s*11.2,0,14.3),.06,GOLD);b.ball((s*11.2,0,14.4),.2,GOLD)
b.box((0,0,10.2),(20.4,.9,.5),RED);b.box((0,0,10.5),(20.4,1.1,.14),SNOWR);b.box((0,-.46,10.2),(20.4,.05,.3),GOLD)
for j in range(80):b.ball((-10+j*.253,-.4,9.85),.075,BULB[j%5] if j%2 else WARM,6)
ob(b.mesh('gate'),(0,GY,0));_q=os.environ.get('QALA','АУЫЛ').replace('_','\n');NAMEOBJ=text(_q,(0,GY-.2,13.9 if '\n' in _q else 12.5),3.5 if '\n' in _q else 3.8,0,SIGN);NAMEOBJ.data.space_character=1.08
if os.environ.get('ZHULDYZ'):
    RSTAR=mat('rstar',(.75,.008,.015),.22,emit=.9,ecol=(1,.015,.02),coat=.8);b=MB();V=[(( 2.1 if k%2==0 else .86)*sin(k*pi/5),0,(2.1 if k%2==0 else .86)*cos(k*pi/5)) for k in range(10)]+[(0,-.6,0),(0,.6,0)]
    b.add(V,[(k,(k+1)%10,10) for k in range(10)]+[((k+1)%10,k,11) for k in range(10)],RSTAR,smooth=False);STO=ob(b.mesh('rstar'),(0,GY-.2,19.3))
for s in(-1,1):spot((s*6,GY-9,.4),(s*5,GY,11),2600,(1,.7,.4),.8)
for i in range(14):s=R.choice((-1,1));dude(s*R.uniform(8.9,12),GY-R.uniform(3,16),.13,(-s*.4,1),i,R.choice([1,1,.75]))
# ================= METRO STATION
METRO=newcol('metro');MX=3000
TILE=mat('tile',(.62,.60,.58),.16,bump=.05,bscale=3,var=.12,coat=.5);STONE=mat('stone',(.70,.62,.50),.55,bump=.2,bscale=8,var=.2);TUN=mat('tun',(.13,.13,.16),.8,bump=.6,bscale=6,var=.4);LED=mat('led',(1,1,1),.3,emit=5,ecol=(1,.80,.55));YEL=mat('yel',(.9,.6,.05),.6);TRW=mat('trw',(.86,.86,.9),.2,coat=1,metal=.1);TRR=mat('trr',(.36,.012,.04),.2,coat=1)
b=MB();y0,y1=-34,34
b.box((3.4,0,-.6),(9.0,68,1.2),TILE);b.box((-.82,0,.01),(.5,68,.03),YEL);b.box((-3.2,80,-1.35),(4.8,240,.3),TUN)
for s in(-3.95,-2.45):b.box((s,60,-1.12),(.1,260,.16),RIM)
for i in range(-30,170):b.box((-3.2,i*1.1,-1.2),(2.4,.3,.1),WOOD)
def vault(cx,r,ya,yb,m,zc=1.2,n=28,a0=-.2,step=1):
    V=[];Fc=[]
    for j,y in enumerate((ya,yb)):
        for i in range(n+1):a=a0+(pi-2*a0)*i/n;V.append((cx+r*cos(a),y,zc+r*sin(a)))
    for i in range(n):Fc.append((i,i+1,n+2+i,n+1+i))
    b.add(V,Fc,m)
vault(1.2,6.9,y0,y1,STONE)
for i in range(9):
    y=-32+i*8;vault(1.2,6.75,y-.55,y+.55,ORN);
    V0=len(b.uv)
for i in range(8):
    y=-28+i*8;z=7.35 # shanyrak lamps
    M=Matrix.Rotation(0,3,'Z');b.rev([(1.7,z),(1.9,z+.05),(1.9,z+.28),(1.7,z+.3)],40,RED,c=(1.2,y,0));b.rev([(1.68,z+.02),(1.5,z+.12)],40,LED,c=(1.2,y,0))
    for k in range(6):
        a=k*pi/6;P=[(1.2+1.7*cos(a)*u,y+1.7*sin(a)*u,z+.1+.35*(1-u*u)) for u in(-1,-.5,0,.5,1)]
        for j in range(4):b.tube(P[j],P[j+1],.05,GOLD,6)
for i in range(7):
    y=-24+i*8;b.rev([(.55,0),(.55,.5),(.42,.6),(.38,3.6),(.6,4.1),(.6,4.35)],28,STONE,c=(5.2,y,0));b.rev([(.43,1.3),(.42,2.3)],28,ORN,uvk=1,c=(5.2,y,0));b.rev([(.57,.45),(.45,.62)],28,GOLD,c=(5.2,y,0));b.box((5.2,y,4.4),(1.4,8,.25),RED)
    b.box((6.6,y+4,.45),(.6,2.6,.12),WOOD);b.box((6.6,y+3,.2),(.5,.12,.4),METAL);b.box((6.6,y+5,.2),(.5,.12,.4),METAL)
b.add([(-6,y1,-3),(9,y1,-3),(9,y1,10),(-6,y1,10),(-5.4,y1,-1.4),(-1.0,y1,-1.4),(-1.0,y1,3.0),(-5.4,y1,3.0)],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],STONE,smooth=False)
b.add([(-6,y0,-3),(9,y0,-3),(9,y0,10),(-6,y0,10)],[(0,1,2,3)],TUN,smooth=False)
# tunnel
V=[];
for ya in range(34,190,4):vault(-3.2,2.7,ya,ya+4,TUN,.7,20,-.7);vault(-3.2,2.62,ya+1.8,ya+2.2,LED if (ya//4)%2 else ORN,.7,20,-.1)
o=ob(b.mesh('station'),(MX,0,0))
text('АУЫЛ МЕТРОСЫ',(MX-5.35,4,3.3),.95,pi/2,SIGN,.05,rx=pi/2-.0);text('АУЫЛ МЕТРОСЫ',(MX+1.6,33.8,4.4),.95,0,SIGN,.05)
for i in range(8):light((MX+1.2,-28+i*8,6.7),420,(1,.76,.5),.9)
for ya in range(50,190,20):light((MX-3.2,ya,2.6),90,(1,.7,.4),.3)
def train():
    b=MB()
    for c_ in range(4):
        ya=c_*15;W_,Hh=1.42,2.55;sec=[(-W_*.86,-.75),(-W_,-.5),(-W_,1.75),(-W_*.8,2.35),(-W_*.4,Hh),(W_*.4,Hh),(W_*.8,2.35),(W_,1.75),(W_,-.5),(W_*.86,-.75)]
        rings=[(ya+(1.0 if c_==0 else .15),1),(ya+14.7,1)] if c_ else [(ya-.1,.62),(ya+.25,.84),(ya+.9,.97),(ya+1.6,1),(ya+14.7,1)]
        V=[];F=[];k=len(sec)
        for y,s in rings:V+=[(x*(.55+.45*s),y,z*(.4+.6*s) if z>0 else z) for x,z in sec]
        for i in range(len(rings)-1):
            for j in range(k):F.append((i*k+j,(i+1)*k+j,(i+1)*k+(j+1)%k,i*k+(j+1)%k))
        F+=[tuple(range(k-1,-1,-1)),tuple(range((len(rings)-1)*k,len(rings)*k))];b.add(V,F,TRW,smooth=False)
        for s in(-1,1):
            U=[(0,0),(5,0),(5,1),(0,1)];x=s*(W_+.012);b.add([(x,ya+1.8,-.45),(x,ya+14.5,-.45),(x,ya+14.5,.12),(x,ya+1.8,.12)],[(0,1,2,3)],ORN,[U],False)
            b.add([(x,ya+1.8,1.62),(x,ya+14.5,1.62),(x,ya+14.5,1.74),(x,ya+1.8,1.74)],[(0,1,2,3)],TRR,None,False)
            for w in range(5):
                yy=ya+2.4+w*2.45
                if w in(1,3):b.box((x,yy+.6,.45),(.05,1.35,2.1),TRR);b.box((x+s*.02,yy+.3,.75),(.05,.48,1.1),WIN[0]);b.box((x+s*.02,yy+.92,.75),(.05,.48,1.1),WIN[0])
                else:b.box((x,yy+.6,.85),(.05,1.9,1.05),WIN[0]);b.box((x+s*.01,yy+.6,.85),(.06,.06,1.05),TRW)
        for y in(2.5,12):b.box((0,ya+y,-.95),(2.0,2.2,.35),BLK)
    b.add([(-1.0,-.12,.55),(1.0,-.12,.55),(.93,-.12,1.62),(-.93,-.12,1.62)],[(0,1,2,3)],GLASS,smooth=False)
    for s in(-1,1):b.box((s*.78,-.12,.12),(.42,.1,.18),HEAD)
    b.box((0,-.12,-.28),(2.2,.08,.42),TRR);b.box((0,-.12,-.03),(2.2,.08,.05),GOLD);b.box((0,-.12,1.78),(1.9,.06,.2),TRR);return b.mesh('train')
TRAIN=ob(train(),(MX-3.2,0,0));l=spot((MX-3.2,-.3,.2),(MX-3.2,-9,-.6),900,(1,.88,.7),1.1,.2);l.parent=TRAIN;l.matrix_parent_inverse=TRAIN.matrix_world.inverted();l.location=(0,-.4,.1)
t=text('АУЫЛ',(0,-.17,.12),.30,0,SIGN,.05);t.parent=TRAIN
for i in range(26):
    y=R.uniform(-3,30);x=R.uniform(.2,3.6);dude(MX+x,y,0,(-1,R.uniform(-.5,.5)) if i%4 else (R.uniform(-1,1),-1),i*3+i//5,R.choice([1,1,1.03,.74]))
# ================= BUNKER HALL
BUNK=newcol('bunker');BX=-3000
CONC=mat('conc',(.34,.33,.33),.75,bump=.45,bscale=5,var=.3);STEEL=mat('steel2',(.25,.28,.32),.32,metal=.9,bump=.1,bscale=9,var=.25);FLOOR=mat('floor',(.10,.10,.12),.18,bump=.06,bscale=6,var=.3)
from PIL import Image
def scr(i,path):return mat('scr%d'%i,(0,0,0),.2,emit=1.0,tex=path)
SC=[]
for i,f in enumerate((60,230,300,560,20,420)):
    p=os.path.abspath(f'scr{i}.png');Image.open(f'../k13/fr/{f:04d}.jpg').crop((0,300,720,300+430)).save(p);m=mat('scr%d'%i,(0,0,0),.2,tex=p);nt=m.node_tree;P=[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'][0];T=[n for n in nt.nodes if n.type=='TEX_IMAGE'][0];nt.links.new(T.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=1.5;SC.append(m)
b=MB()
b.box((0,10,-.1),(14,44,.2),FLOOR);vault(0,6.6,-12,30,CONC,.2,28,-.03)
for i in range(8):vault(0,6.45,-10.6+i*5.2,-10.0+i*5.2,STEEL,.2,28,-.03)
b.box((0,30,3),(14,.4,8),CONC)
for s in(-1,1):
    b.tube((s*5.2,-12,3.6),(s*5.2,30,3.6),.13,STEEL,10);b.tube((s*4.9,-12,4.1),(s*4.9,30,4.1),.08,RED,10)
    for i in range(8):b.box((s*3.0,-7.5+i*5.2,5.75),(.35,2.4,.12),LED)
# back wall screens
for i in range(6):
    x=-3.1+(i%3)*3.1;z=1.75+(i//3)*1.95;b.box((x,29.72,z),(2.95,.12,1.82),BLK);b.add([(x-1.38,29.64,z-.82),(x+1.38,29.64,z-.82),(x+1.38,29.64,z+.82),(x-1.38,29.64,z+.82)],[(0,1,2,3)],SC[i],[[(0,0),(1,0),(1,1),(0,1)]],False)
b.box((0,28.6,.45),(7.6,1.1,.9),STEEL);
for i in range(40):b.box((-3.5+i*.18,28.02,.6+.12*(i%3)),(.08,.04,.05),BULB[i%5])
# table with the hologram city
b.rev([(1.2,0),(1.1,.7),(2.5,.85),(2.55,1.0),(2.4,1.02),(.01,1.02)],48,STEEL,c=(0,17,0));b.rev([(2.42,1.03),(2.5,1.03)],48,CYAN,c=(0,17,0))
q=random.Random(3)
for i in range(60):
    a=q.random()*6.28;r=.45+q.random()*1.75;h=.1+q.random()*.5;x,y=r*cos(a),17+r*sin(a);b.rev([(.11,1.03),(.11,1.03+h),(.02,1.1+h)],10,CYAN,c=(x,y,0))
b.rev([(.34,1.05),(.02,2.1)],12,CYAN,c=(0,17,0))
# shelves with food and crates
for s in(-1,1):
    for k in range(7):
        y=-3+k*3.9
        if 24<y:continue
        for z in(.15,1.0,1.85,2.7):
            b.box((s*4.9,y,z),(1.0,3.4,.07),WOOD)
            if z<2.6:
                for j in range(9):
                    w=.26+q.random()*.1
                    if q.random()<.5:b.rev([(.13,z+.04),(.15,z+.1),(.15,z+.4),(.1,z+.46),(.01,z+.48)],10,q.choice([GOLD,COATS[0],COATS[3],COATS[2],FELT2]),c=(s*4.75,y-1.5+j*.37,0))
                    else:b.box((s*4.8,y-1.5+j*.37,z+.24),(.5,w,.4),q.choice([WOOD,COATS[1],COATS[4],ORN,FELT]))
        for dy in(-1.7,1.7):b.box((s*4.45,y+dy,1.4),(.08,.08,2.8),STEEL)
# door frame
b.add([(7.5*cos(i/32*2*pi)if 0 else (max(-7,min(7,9.9*cos(i/32*2*pi)))),-6.6,2.2+max(-2.4,min(6,9.9*sin(i/32*2*pi)))) for i in range(32)]+[(2.35*cos(i/32*2*pi),-6.6,2.2+2.35*sin(i/32*2*pi)) for i in range(32)],[(i,(i+1)%32,32+(i+1)%32,32+i) for i in range(32)],CONC,smooth=False)
My=Matrix.Rotation(pi/2,3,'X');b.rev([(2.35,-.35),(2.75,-.35),(2.75,.35),(2.35,.35),(2.35,-.35)],48,STEEL,c=(0,-6.6,2.2),M=My)
b.rev([(2.78,-.4),(2.86,-.38),(2.86,-.3)],48,GOLD,c=(0,-6.6,2.2),M=My);b.box((0,-7.2,.0),(3.6,1.4,.12),STEEL)
for x,y,w in((-3.9,24.5,1.1),(-3.7,25.8,.8),(3.8,24.8,1.2),(3.9,26.1,.8),(3.0,25.4,.6)):b.box((x,y,w/2),(w,w,w),WOOD);b.box((x,y,w/2),(w*1.02,w*.14,w*1.02),STEEL);b.box((x,y,w+.13),(w*.5,w*.5,.26),COATS[int(w*10)%8])
ob(b.mesh('hall'),(BX,0,0))
b=MB();b.rev([(.01,-.45),(1.2,-.45),(1.3,-.32),(2.3,-.3),(2.3,.3),(.01,.3)],56,STEEL,M=My)
b.rev([(1.9,-.33),(1.98,-.36),(1.98,-.28)],56,GOLD,M=My)
for i in range(12):a=i/12*2*pi;b.rev([(.01,.0),(.12,.0),(.12,.12),(.01,.14)],10,GOLD,c=(2.13*cos(a),-.3,2.13*sin(a)),M=My)
b.rev([(.72,-.06),(.82,0),(.72,.06),(.72,-.06)],40,RED,c=(0,-.75,0),M=My)
for i in range(3):a=i*pi/3;b.tube((-.74*cos(a),-.75,-.74*sin(a)),(.74*cos(a),-.75,.74*sin(a)),.05,RED,8)
b.tube((0,-.3,0),(0,-.8,0),.16,GOLD,16);BDOOR=ob(b.mesh('bdoor'),(BX,-6.7,2.2))
text('ҚҰПИЯ БАЗА',(BX,-6.95,5.25),.62,0,SIGN,.05)
for i in range(7):light((BX,-4+i*5.2,5.2),230,(1,.72,.44),.7)
light((BX,-10.4,4.6),200,(1,.55,.3),.6);light((BX,17,1.9),130,(.15,.55,1),.4)
for i,(a,r) in enumerate(((.3,3.1),(1.1,3.2),(2.0,3.1),(2.8,3.2),(3.7,3.15),(5.6,3.1))):dude(BX+r*cos(a),17+r*sin(a),0,(-cos(a),-sin(a)),i*3+2)
dude(BX-2.6,4,0,(1,-.6),6);dude(BX+2.7,8,0,(-.4,-1),13);dude(BX-1.6,27,0,(0,1),8);dude(BX+1.6,27,0,(0,1),3)
for w_ in list(WALK_):
    o,L_,x,y,*_=w_
    if abs(math.hypot(x,y-PY))<25 and x<-9 and -13<y-PY<9:
        for l in L_:bpy.data.objects.remove(l)
        bpy.data.objects.remove(o);WALK_.remove(w_)
# ================= camera
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.clip_end=4000;cam.clip_start=.05;cam.sensor_fit='VERTICAL';cam.sensor_height=36
def lerp(a,b,u):return a+(b-a)*u
def ss(u):u=max(0,min(1,u));return u*u*(3-2*u)
def V3(a,b,u):return Vector([lerp(p,q,u) for p,q in zip(a,b)])
def orb(cx,cy,r0,r1,a0,a1,z0,z1,u):a=lerp(a0,a1,u);r=lerp(r0,r1,u);return Vector((cx+r*cos(a),cy+r*sin(a),lerp(z0,z1,u)))
def E(u,k=.55):return lerp(u,ss(u),k)
def L2(P,T,F):return lambda u:(V3(*P,E(u)),V3(*T,E(u)),lerp(*F,E(u)))
def ring(u):
    a=lerp(.35,2.75,E(u));return Vector((20*cos(a+pi)*.6,PY+30+0*u,15)) if 0 else (Vector((31*cos(a),PY+4+31*sin(a),lerp(13,17,u))),Vector((80*cos(a+.10),PY+6+80*sin(a+.10),lerp(15,17,u))),24)
def top(u):
    e=E(u,.9);p=V3((LX-4.75,LY+.9,D+2.15),(LX-12.5,LY-.6,D+3.4),e);return p,V3((LX-40,LY-1,D-5),(LX-42,LY-14,D-36),e),lerp(14.5,19,e)
DUR=dict(ring=11,hotel1=5.5,hotel2=5,tow1=5,tow2=8,ment=3.2,metro=6.5,tunnel=4.5,hatch=4,bunk=9,gate=8.5,fin=7)
T0S=dict(ring=20,hotel1=3,hotel2=9,tow1=30,tow2=40,ment=12,metro=0,tunnel=0,hatch=5,bunk=0,gate=14,fin=60)
CAMS=dict(ring=ring,
 hotel1=L2(((HX+37,HY-10,2.0),(HX+31,HY-2,2.4)),((HX+8,HY,13.5),(HX+8,HY,8.6)),(19,22)),
 hotel2=lambda u:(orb(HX,HY,42,56,-.75,-.60,8,44,E(u)),Vector((HX+3,HY,lerp(13,25,E(u)))),lerp(21,22,u)),
 tow1=L2(((LX-27,LY-15,1.8),(LX-25,LY-19,3.2)),((LX,LY,12),(LX,LY,56)),(20,20)),
 tow2=top,
 ment=L2(((EX-10.5,EY-13.5,2.0),(EX-7.4,EY-9.6,2.0)),((EX-1,EY-1,3.0),(EX-1,EY-1,2.7)),(27,28)),
 metro=L2(((MX+2.6,-19,2.5),(MX+1.2,-13.5,2.0)),((MX-1.4,10,1.9),(MX-2.2,3,1.5)),(23,23)),
 tunnel=lambda u:(Vector((MX-3.2,lerp(172,30,u**.9),1.15)),Vector((MX-3.2,lerp(172,30,u**.9)-20,1.1)),lerp(17,20,u)),
 hatch=L2(((KX-1.5,KY-11,6.2),(KX-.2,KY-4.3,5.6)),((KX,KY+.6,1.2),(KX,KY+.2,0)),(26,27)),
 bunk=lambda u:(Vector((BX+lerp(.5,-.9,ss((u-.4)/.6)),lerp(-13.4,9.8,ss((u-.12)/.88)),lerp(2.3,2.65,u))),Vector((BX,lerp(2,24,ss(u)),lerp(2.35,1.7,u))),lerp(22,24,u)),
 gate=L2(((-3,GY-60,2.2),(0,GY-31,2.8)),((0,GY,10.5),(0,GY,11)),(25,23)),
 fin=L2(((-34,PY-205,92),(0,PY-160,62)),((0,PY,14),(0,PY,24)),(23,23)))
GRP=dict(metro='metro',tunnel='metro',bunk='bunker')
def setf(s,f):
    lt=f/30;u=lt/DUR[s];t=T0S[s]+lt;g=GRP.get(s,'city')
    for c_ in(CITY,METRO,BUNK):
        if c_.hide_render!=(c_.name!=g):c_.hide_render=c_.name!=g
    p,tg,ln=CAMS[s](u);co.location=p+Vector((.03*sin(t*1.3),0,.025*sin(t*1.7+1)));co.rotation_euler=(tg-p).to_track_quat('-Z','Y').to_euler();cam.lens=ln
    if g=='city':
        for o,L,x,y,a,v,ph in WALK_:
            if v:
                d=1 if a else -1;o.location.y=(y+d*v*t+40)%136-40;q_=.62*sin(t*6.6+ph);L[0].rotation_euler.x=q_;L[1].rotation_euler.x=-q_;o.location.z=.13+.03*abs(cos(t*6.6+ph))
            else:o.location.z=.13+.05*max(0,sin(t*3+ph));o.rotation_euler.y=.035*sin(t*1.8+ph)
        for i,(o,x,y,v) in enumerate(CARS):
            if i<12:o.location.y=-72+(y+72+v*t)%166
            else:a=y+v*t/30;o.location=(30*cos(a),PY+30*sin(a),0);o.rotation_euler.z=a
        BEAM.hide_render=s in('tow2','gate','hotel1');BEAM.rotation_euler.z=1.0+t*.55;LID.rotation_euler.x=-1.95*ss((lt-.5)/1.5) if s=='hatch' else 0
    for o,z,a,ph in IDLE:o.location.z=z+.04*max(0,sin(t*2.6+ph));o.rotation_euler=(0,.03*sin(t*1.7+ph),a+.12*sin(t*.8+ph))
    if s=='metro':TRAIN.location.y=1+52*(1-min(1,lt/5.4))**2
    if s=='tunnel':TRAIN.location.y=400
    if s=='bunk':
        w=ss(lt/1.0);k=ss((lt-.8)/1.7);BDOOR.rotation_euler.y=w*2.2+k*2.05;BDOOR.location.x=BX+5.0*k
    for i,m in enumerate(BULB):
        k=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0];k.inputs['Emission Strength'].default_value=1.6+3.4*(.5+.5*sin(t*4+i*1.256))
exec(src[1][src[1].index('# ---------- render'):])
