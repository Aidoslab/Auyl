import bpy,bmesh,math,random,sys,time
from mathutils import Vector,Matrix,Euler
R=random.Random(7);pi=math.pi;sin=math.sin;cos=math.cos
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.preferences.addon_enable(module='cycles')
S=bpy.context.scene;S.render.engine='CYCLES';COL=S.collection
# ---------- materials
def N(nt,t,**k):
    n=nt.nodes.new(t)
    for a,b in k.items():setattr(n,a,b)
    return n
FOG=(.085,.06,.17,1)
def mat(name,col,rough=.6,metal=0,emit=0,ecol=None,bump=0,bscale=20,snow=0,tex=None,coat=0,fog=1,var=0,trans=0,sample=False):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;L=nt.links.new;nt.nodes.clear()
    out=N(nt,'ShaderNodeOutputMaterial');b=N(nt,'ShaderNodeBsdfPrincipled');I=b.inputs
    I['Base Color'].default_value=(*col,1);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Coat Weight'].default_value=coat
    csock=None
    if tex:
        im=N(nt,'ShaderNodeTexImage');im.image=bpy.data.images.load(tex,check_existing=True);csock=im.outputs[0]
    geo=N(nt,'ShaderNodeNewGeometry')
    if bump or snow or var:
        nz=N(nt,'ShaderNodeTexNoise');nz.inputs['Scale'].default_value=bscale;nz.inputs['Detail'].default_value=4
        tc=N(nt,'ShaderNodeTexCoord');L(tc.outputs['Object'],nz.inputs['Vector'])
    if var:
        mx=N(nt,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');mx.inputs[0].default_value=1
        mr=N(nt,'ShaderNodeMapRange');mr.inputs['To Min'].default_value=1-var;mr.inputs['To Max'].default_value=1+var*.5;L(nz.outputs[0],mr.inputs[0])
        if csock:L(csock,mx.inputs[6])
        else:mx.inputs[6].default_value=(*col,1)
        L(mr.outputs[0],mx.inputs[7]);csock=mx.outputs[2]
    if snow:
        sx=N(nt,'ShaderNodeSeparateXYZ');L(geo.outputs['Normal'],sx.inputs[0])
        n2=N(nt,'ShaderNodeTexNoise');n2.inputs['Scale'].default_value=1.3;n2.inputs['Detail'].default_value=5;L(tc.outputs['Object'],n2.inputs['Vector'])
        ad=N(nt,'ShaderNodeMath',operation='ADD');L(sx.outputs[2],ad.inputs[0]);L(n2.outputs[0],ad.inputs[1])
        mr=N(nt,'ShaderNodeMapRange');mr.inputs['From Min'].default_value=1.5-snow;mr.inputs['From Max'].default_value=1.58-snow;L(ad.outputs[0],mr.inputs[0])
        mx=N(nt,'ShaderNodeMix',data_type='RGBA');L(mr.outputs[0],mx.inputs[0])
        if csock:L(csock,mx.inputs[6])
        else:mx.inputs[6].default_value=(*col,1)
        mx.inputs[7].default_value=(.86,.89,.96,1);csock=mx.outputs[2]
        rr=N(nt,'ShaderNodeMapRange');rr.inputs['To Min'].default_value=rough;rr.inputs['To Max'].default_value=.75;L(mr.outputs[0],rr.inputs[0]);L(rr.outputs[0],I['Roughness'])
        if metal:
            r2=N(nt,'ShaderNodeMapRange');r2.inputs['To Min'].default_value=metal;r2.inputs['To Max'].default_value=0;L(mr.outputs[0],r2.inputs[0]);L(r2.outputs[0],I['Metallic'])
    if csock:L(csock,I['Base Color'])
    if bump:
        bp=N(nt,'ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.05;L(nz.outputs[0],bp.inputs['Height']);L(bp.outputs[0],I['Normal'])
    if emit:
        I['Emission Color'].default_value=(*(ecol or col),1);I['Emission Strength'].default_value=emit
    if trans:I['Transmission Weight'].default_value=trans
    sh=b.outputs[0]
    if fog:
        cd=N(nt,'ShaderNodeCameraData');mt=N(nt,'ShaderNodeMath',operation='MULTIPLY');mt.inputs[1].default_value=-1/420*fog;L(cd.outputs['View Distance'],mt.inputs[0])
        ex=N(nt,'ShaderNodeMath',operation='EXPONENT');L(mt.outputs[0],ex.inputs[0]);em=N(nt,'ShaderNodeEmission');em.inputs[0].default_value=FOG
        ms=N(nt,'ShaderNodeMixShader');L(ex.outputs[0],ms.inputs[0]);L(em.outputs[0],ms.inputs[1]);L(sh,ms.inputs[2]);sh=ms.outputs[0]
    L(sh,out.inputs[0])
    try:m.cycles.emission_sampling='FRONT' if sample else 'NONE'
    except Exception as e:print(e)
    return m
SNOW=mat('snow',(.8,.85,.95),.7,bump=.5,bscale=1.6,var=.1)
SNOWR=mat('snowr',(.88,.91,.98),.7,bump=.6,bscale=5)
FELT=mat('felt',(.72,.64,.52),.95,bump=.55,bscale=16,var=.28)
FELT2=mat('felt2',(.80,.75,.66),.95,bump=.55,bscale=16,var=.22)
DOME=mat('dome',(.74,.67,.55),.95,bump=.5,bscale=10,var=.25,snow=.36)
ORN=mat('orn',(1,1,1),.8,tex='tex/orn.png',bump=.3,bscale=40)
RED=mat('red',(.27,.018,.04),.6,bump=.2);ROPE=mat('rope',(.42,.27,.12),.9,bump=.6,bscale=30)
WOOD=mat('wood',(.22,.085,.03),.5,bump=.35,bscale=14,var=.4);FRAME=mat('frame',(.30,.14,.06),.5,snow=.3)
WIN=[mat('w1',(.02,.02,.02),.12,emit=2.3,ecol=(1,.50,.16)),mat('w2',(.02,.02,.02),.12,emit=1.0,ecol=(1,.42,.12)),mat('w3',(.015,.02,.035),.05,emit=.12,ecol=(.3,.4,.9))]
def road():
    m=mat('road',(.03,.031,.04),.5,bump=.18,bscale=45,var=.4);nt=m.node_tree;b=[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'][0]
    n=N(nt,'ShaderNodeTexNoise');n.inputs['Scale'].default_value=.22;n.inputs['Detail'].default_value=6;tc=N(nt,'ShaderNodeTexCoord');nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
    r=N(nt,'ShaderNodeMapRange');r.inputs['From Min'].default_value=.42;r.inputs['From Max'].default_value=.6;r.inputs['To Min'].default_value=.12;r.inputs['To Max'].default_value=.62;nt.links.new(n.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Roughness']);return m
ROAD=road();LINE=mat('line',(.75,.72,.62),.6,var=.5,bscale=3);CURB=mat('curb',(.3,.3,.33),.8,snow=.55);WALK=mat('walk',(.55,.58,.66),.8,bump=.6,bscale=3,var=.25)
METAL=mat('metal',(.05,.05,.06),.35,metal=.8);LAMP=mat('lamp',(1,.8,.5),.3,emit=9,ecol=(1,.55,.2))
GOLD=mat('gold',(1,.62,.18),.22,metal=1);STAR=mat('star',(1,.7,.2),.3,emit=1.5,ecol=(1,.50,.07))
FLAG=mat('flag',(1,1,1),.7,tex='tex/flag.png')
BCOL=[(1,.1,.06),(1,.62,.12),(.12,.9,.25),(.12,.4,1),(1,.2,.65)]
BULB=[mat('b%d'%i,c,.3,emit=4,ecol=c) for i,c in enumerate(BCOL)];WARM=mat('bw',(1,.6,.2),.3,emit=4,ecol=(1,.50,.14))
NEEDLE=mat('needle',(.014,.085,.035),.65,var=.5,bscale=3,snow=.33);BARK=mat('bark',(.1,.05,.025),.9)
BALL=[mat('o%d'%i,c,.12,metal=.85) for i,c in enumerate([(.75,.03,.04),(1,.55,.12),(.08,.2,.8),(.85,.85,.9)])]
SKIN=mat('skin',(.72,.42,.28),.55);BLK=mat('blk',(.015,.013,.015),.55);FUR=mat('fur',(.5,.42,.34),1,bump=1,bscale=60);DARK=mat('dark',(.03,.035,.06),.8)
COATS=[mat('c%d'%i,c,.85,bump=.3,bscale=40) for i,c in enumerate([(.35,.02,.05),(.03,.1,.32),(.62,.36,.06),(.03,.22,.14),(.25,.06,.3),(.6,.55,.48),(.05,.28,.34),(.12,.12,.14)])]
GLASS=mat('glass',(.01,.012,.02),.04,coat=1);TYRE=mat('tyre',(.012,.012,.012),.8);RIM=mat('rim',(.6,.6,.65),.3,metal=1)
HEAD=mat('head',(1,1,1),.2,emit=12,ecol=(1,.85,.6));TAIL=mat('tail',(1,.02,.02),.2,emit=9,ecol=(1,.02,.01))
CARM=[mat('car%d'%i,c,.25,metal=.35,coat=1,snow=.38) for i,c in enumerate([(.5,.02,.02),(.7,.7,.72),(.02,.07,.3),(.55,.35,.03),(.02,.02,.025),(.03,.25,.22)])]
# ---------- mesh builder
class MB:
    def __init__(s):s.v=[];s.f=[];s.m=[];s.uv=[];s.sm=[];s.mats=[]
    def mi(s,m):
        if m not in s.mats:s.mats.append(m)
        return s.mats.index(m)
    def add(s,vs,fs,m,uv=None,smooth=True):
        o=len(s.v);s.v+=[tuple(v) for v in vs];k=s.mi(m)
        for i,f in enumerate(fs):s.f.append([o+a for a in f]);s.m.append(k);s.sm.append(smooth);s.uv.append(uv[i] if uv else [(0,0)]*len(f))
    def box(s,c,sz,m,M=None,bev=0):
        x,y,z=sz[0]/2,sz[1]/2,sz[2]/2;V=[Vector((a*x,b*y,d*z)) for a in(-1,1) for b in(-1,1) for d in(-1,1)]
        V=[(M@v if M else v)+Vector(c) for v in V]
        s.add(V,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,smooth=False)
    def rev(s,prof,n,m,uvk=None,c=(0,0,0),M=None,noise=0,sy=1):
        V=[];F=[];U=[];k=len(prof);q=random.Random(n+k)
        for i in range(n):
            a=i/n*2*pi
            for j,(r,z) in enumerate(prof):
                rr=r*(1+(noise*(q.random()-.5)));p=Vector((rr*cos(a),rr*sin(a)*sy,z+noise*2*(q.random()-.5)));p=(M@p if M else p)+Vector(c);V.append(p)
        for i in range(n):
            for j in range(k-1):
                b=(i+1)%n;F.append((i*k+j,b*k+j,b*k+j+1,i*k+j+1))
                if uvk:u0,u1=i/n*uvk,(i+1)/n*uvk;U.append([(u0,j/(k-1)),(u1,j/(k-1)),(u1,(j+1)/(k-1)),(u0,(j+1)/(k-1))])
        s.add(V,F,m,U or None)
    def ball(s,c,r,m,n=8,sz=1):s.rev([(max(1e-4,r*sin(j/(n//2+1)*pi)),-r*sz*cos(j/(n//2+1)*pi)) for j in range(n//2+2)],n,m,c=c)
    def tube(s,a,b,r,m,n=8,r2=None):
        a,b=Vector(a),Vector(b);d=b-a;q=d.to_track_quat('Z','Y').to_matrix();s.rev([(1e-4,0),(r,0),(r if r2 is None else r2,d.length),(1e-4,d.length)],n,m,c=a,M=q)
    def mesh(s,name):
        me=bpy.data.meshes.new(name);me.from_pydata(s.v,[],s.f)
        for m in s.mats:me.materials.append(m)
        me.polygons.foreach_set('material_index',s.m);me.polygons.foreach_set('use_smooth',s.sm)
        u=me.uv_layers.new();u.data.foreach_set('uv',[x for f in s.uv for p in f for x in p]);me.update();return me
def ob(me,loc=(0,0,0),rot=(0,0,0),sc=1,name=None):
    o=bpy.data.objects.new(name or me.name,me);o.location=loc;o.rotation_euler=rot;o.scale=(sc,)*3 if not hasattr(sc,'__len__') else sc;COL.objects.link(o);return o
# ---------- yurt tower
FH=3.5
def garland(b,Rr,z,n,sag,step=.62,r=.085):
    for i in range(n):
        k=max(5,int(2*pi*Rr/n/step))
        for j in range(k):
            u=j/k;a=(i+u)/n*2*pi;zz=z-sag*4*u*(1-u);b.ball((Rr*cos(a),Rr*sin(a),zz),r,BULB[(i*k+j)%5],6)
def tower(fl,Rr,seed):
    q=random.Random(seed);b=MB();n=72;F=FELT if seed%2 else FELT2
    b.rev([(Rr+.5,-.3),(Rr+.5,.35),(Rr,.36)],n,CURB)
    for f in range(fl):
        z=.35+f*FH;r=Rr*(1-.012*f)
        b.rev([(r,z),(r+.05,z+.3),(r+.05,z+FH-1.0),(r,z+FH-.95)],n,F)
        for h in(.42,2.05):b.rev([(r+.05,z+h-.05),(r+.13,z+h),(r+.05,z+h+.05)],n,ROPE)
        b.rev([(r+.10,z+FH-1.0),(r+.16,z+FH-.12)],n,ORN,uvk=round(2*pi*r/3.2))
        b.rev([(r,z+FH-.12),(r+.42,z+FH-.12),(r+.42,z+FH+.02),(r-.2,z+FH+.04)],n,RED)
        b.rev([(r+.47,z+FH),(r+.5,z+FH+.1),(r+.36,z+FH+.24),(r-.1,z+FH+.26)],n,SNOWR,noise=.012)
        garland(b,r+.5,z+FH-.16,int(2*pi*r/3.4),.42)
        nw=int(2*pi*r/2.5)
        for i in range(nw):
            a=(i+.5)/nw*2*pi
            M=Matrix.Rotation(a,3,'Z')
            if f==0 and abs(((a+pi)%(2*pi))-pi)<1.5/r*1.0:continue
            if f==0 and i%2:continue
            c=M@Vector((r+.08,0,z+1.25));w=1.15;h=1.45
            b.box(c,(.10,w,h),q.choices(WIN,(5,4,3))[0],M)
            for dy in(-w/2,0,w/2):b.box(c+M@Vector((.04,dy,0)),(.16,.09 if dy else .05,h+.1),FRAME,M)
            for dz in(-h/2,h/2,.2):b.box(c+M@Vector((.05,0,dz)),(.2 if dz!=.2 else .12,w+.16,.1 if dz!=.2 else .05),FRAME,M)
            b.box(c+M@Vector((.16,0,-h/2+.09)),(.24,w+.12,.09),SNOWR,M)
    # door
    c=Vector((Rr+.16,0,1.55));b.box(c,(.3,2.3,2.5),WOOD);b.box(c+Vector((.12,-.52,-.05)),(.16,.94,2.2),RED);b.box(c+Vector((.12,.52,-.05)),(.16,.94,2.2),RED)
    for s in(-1,1):
        b.box(c+Vector((.2,s*.52,.45)),(.08,.6,.8),WIN[0]);b.box(c+Vector((.2,s*.52,-.55)),(.08,.55,.7),GOLD);b.box(c+Vector((.22,s*.52,-.55)),(.08,.45,.6),RED)
    b.box((Rr+.9,0,3.0),(1.9,3.2,.14),RED);b.box((Rr+.9,0,3.12),(1.95,3.25,.16),SNOWR)
    for s in(-1,1):b.tube((Rr+1.7,s*1.4,.2),(Rr+1.7,s*1.4,3),.07,WOOD)
    # dome
    z=.35+fl*FH;r=Rr*(1-.012*fl);H=r*.78
    pr=[(r+.35,z+.12)]+[(r*.20+(r*.83)*(1-u**1.25),z+.12+H*(u**.86)) for u in [i/14 for i in range(15)]]
    b.rev(pr,n,DOME)
    for i in range(24):
        a=i/24*2*pi;t=(-sin(a),cos(a));V=[];Fc=[]
        for j,(rr,zz) in enumerate(pr[1:]):
            for s in(-1,1):V.append(((rr+.05)*cos(a)+t[0]*.07*s,(rr+.05)*sin(a)+t[1]*.07*s,zz+.05))
        for j in range(len(pr)-2):Fc.append((2*j,2*j+1,2*j+3,2*j+2))
        if i%2==0:b.add(V,Fc,RED)
        else:
            for j in range(1,len(pr)-1):b.ball((V[2*j][0],V[2*j][1],V[2*j][2]+.08),.075,WARM,5)
    b.rev([(r+.1,z+.14),(r+.12,z+.8),(r*.97,z+.95)],n,ORN,uvk=round(2*pi*r/3.2))
    zt=z+.12+H;rt=r*.2;b.rev([(rt*1.12,zt-.12),(rt*1.2,zt+.1),(rt*1.12,zt+.32),(rt*.9,zt+.32),(rt*.9,zt-.1)],32,RED)
    for i in range(4):
        a=i/4*pi;p=[(rt*cos(a)*x,rt*sin(a)*x,zt+.25+.55*rt*(1-x*x)) for x in[k/5-1 for k in range(11)]]
        for j in range(10):b.tube(p[j],p[j+1],.06,WOOD,5)
    top=zt+.25+.55*rt;b.tube((0,0,top-.3),(0,0,top+3.4),.05,METAL,6);b.ball((0,0,top+3.45),.13,GOLD)
    V=[];Fc=[];U=[]
    for i in range(13):
        for j in range(2):V.append((i/12*2.4,.16*sin(i*.75)*(i/12),top+3.3-1.25*(1-j)-.04*i/12))
    for i in range(12):Fc.append((2*i,2*i+2,2*i+3,2*i+1));U.append([(i/12,0),((i+1)/12,0),((i+1)/12,1),(i/12,1)])
    b.add(V,Fc,FLAG,U);return b.mesh('tower%d'%seed)
TW=[(1,6.2),(2,7),(3,7),(4,7.4),(5,7.6),(6,7.4),(8,7.2),(10,7.4)]
TM=[tower(f,r,i) for i,(f,r) in enumerate(TW)]
# ---------- layout: street along +Y, plaza & tree at y=150
PY=150
seq_l=[3,5,2,6,4,1,5,3];seq_r=[4,2,6,3,7,2,4,3]
for side,seq in((-1,seq_l),(1,seq_r)):
    for i,k in enumerate(seq):
        y=-18+i*18.6+(0 if side<0 else 6);r=TW[k][1];ob(TM[k],(side*(13.4+r),y,0),(0,0,0 if side<0 else pi))
        k2=R.choice([4,5,6,7]);ob(TM[k2],(side*(38+R.random()*6),y+8,0),(0,0,R.random()*6))
        if i%2==0:ob(TM[R.choice([5,6,7])],(side*(64+R.random()*8),y+3,0),(0,0,R.random()*6))
for i in range(15):
    a=-.25+i/14*(pi+.5);ob(TM[R.choice([1,2,3,4,5,6])],(62*cos(a)+R.uniform(-3,3),PY+6+62*sin(a),0),(0,0,a+pi))
for i in range(22):
    a=-.1+i/21*(pi+.2);ob(TM[R.choice([4,5,6,7,7])],(94*cos(a)+R.uniform(-6,6),PY+6+94*sin(a)+R.uniform(-5,5),0),(0,0,a+pi))
# ground
def grid(nx,ny,x0,x1,y0,y1,fz,m,name):
    b=MB();V=[(x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny,0) for i in range(nx+1) for j in range(ny+1)];V=[(x,y,fz(x,y)) for x,y,_ in V]
    b.add(V,[(i*(ny+1)+j,(i+1)*(ny+1)+j,(i+1)*(ny+1)+j+1,i*(ny+1)+j+1) for i in range(nx) for j in range(ny)],m);return ob(b.mesh(name))
from mathutils import noise as MN
ob_g=grid(4,4,-1500,1500,-500,2500,lambda x,y:-.08,SNOW,'ground')
def bank(x,y):return 0
b=MB();b.add([(-7,-120,0),(7,-120,0),(7,PY-34,0),(-7,PY-34,0)],[(0,1,2,3)],ROAD);b.rev([(26,.0),(34,.0)],96,ROAD,c=(0,PY,0))
for s in(-.17,.17):b.add([(s-.07,-120,.012),(s+.07,-120,.012),(s+.07,PY-35,.012),(s-.07,PY-35,.012)],[(0,1,2,3)],LINE)
for s in(-3.5,3.5):
    for i in range(38):y=-115+i*6;y<PY-38 and b.add([(s-.06,y,.012),(s+.06,y,.012),(s+.06,y+2.6,.012),(s-.06,y+2.6,.012)],[(0,1,2,3)],LINE)
for s in(-1,1):
    b.box((s*7.15,(PY-34-120)/2,.08),(.3,PY-34+120,.24),CURB);b.box((s*10.2,(PY-34-120)/2,.05),(5.8,PY-34+120,.16),WALK)
b.rev([(.01,.12),(25.6,.12),(25.9,.0)],96,WALK,c=(0,PY,0));ob(b.mesh('road'))
for s in(-1,1): # ploughed snow bank
    b=MB();n=420;V=[];Fc=[];pr=[-.95,-.7,-.4,0,.35,.7,.95]
    for i in range(n+1):
        y=-110+i*(PY-36+110)/n
        for j,p in enumerate(pr):
            h=(1-(p/.95)**2)*(.34+.34*MN.noise(Vector((y*.5,s*9,j*.12)))+.12*MN.noise(Vector((y*2.2,s*3,j*.6))));V.append((s*(8.15+p*(.8+.25*MN.noise(Vector((y*.7,s,2))))),y,.1+max(0,h)))
    k=len(pr)
    for i in range(n):
        for j in range(k-1):Fc.append((i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1))
    b.add(V,Fc,SNOWR);ob(b.mesh('bank%d'%s))
# mountains
MNT=mat('mnt',(.10,.09,.13),.9,snow=.62,fog=.30);MNT.node_tree.nodes
def mz(x,y):
    v=Vector((x*.0042,y*.0042,3.1));h=MN.ridged_multi_fractal(v,1,2.1,6,1,2);d=max(0,min(1,(y-520)/330));return -3+h*92*d*(1-.35*max(0,min(1,(y-1000)/300)))
grid(230,90,-900,900,480,1300,mz,MNT,'mnt')
# lamps + cross garlands
b=MB();b.tube((0,0,0),(0,0,6.2),.09,METAL,8,.06);b.tube((0,0,6.1),(1.5,0,6.6),.05,METAL,6);b.rev([(.01,6.62),(.34,6.5),(.38,6.38)],12,METAL,c=(1.5,0,0));b.ball((1.5,0,6.36),.24,LAMP,10,.7);b.rev([(.2,0),(.16,.7),(.09,.75)],10,METAL);b.rev([(.42,6.62),(.2,6.76),(.01,6.8)],10,SNOWR,c=(1.5,0,0))
for i in range(5):b.ball((0,0,2+i*.8),.07,BULB[i],6)
LM=b.mesh('lamp')
def light(loc,p,col,r=.25):
    l=bpy.data.lights.new('l','POINT');l.energy=p;l.color=col;l.shadow_soft_size=r;o=bpy.data.objects.new('l',l);o.location=loc;COL.objects.link(o);return o
ys=[-24+i*18.6 for i in range(8)]
for i,y in enumerate(ys):
    for s in(-1,1):
        yy=y+(4 if s>0 else 13)
        if yy>96:continue
        ob(LM,(s*7.9,yy,.1),(0,0,pi if s>0 else 0));light((s*6.4,yy,5.95),700,(1,.62,.32))
b=MB()
for i in range(9):
    y=-20+i*12.4;n=52
    for lay,(z0,sg) in enumerate(((12.6,2.6),)):
        P=[(-13+26*j/n,y+.0,z0-sg*4*(j/n)*(1-j/n)) for j in range(n+1)]
        for j in range(n):b.tube(P[j],P[j+1],.018,BLK,4)
        for j in range(1,n):b.ball((P[j][0],P[j][1],P[j][2]-.12),.105,WARM if i%2 else BULB[j%5],6)
        c=P[n//2];V=[]
        for k in range(10):a=pi/2+k*pi/5;rr=.95 if k%2==0 else .4;V.append((c[0]+rr*cos(a),y,c[2]-1.15+rr*sin(a)))
        V+= [(c[0],y-.18,c[2]-1.15),(c[0],y+.18,c[2]-1.15)];b.add(V,[(k,(k+1)%10,10) for k in range(10)]+[((k+1)%10,k,11) for k in range(10)],STAR,smooth=False)
ob(b.mesh('cross'))
# ---------- tree
def branch(L,seed):
    q=random.Random(seed);b=MB();b.tube((0,0,0),(L,0,-.12*L),.05*L/3,BARK,5,.012)
    def needles(p,d,l,n):
        for i in range(n):
            u=i/n;c=Vector(p)+Vector(d)*l*u
            for s in range(4):
                a=q.random()*6.28;up=Vector((0,cos(a),sin(a)*.75));e=(Vector(d)*.75+up).normalized()*q.uniform(.26,.42);w=Vector(d).cross(up).normalized()*.028
                b.add([c-w,c+w,c+e],[(0,1,2)],NEEDLE,smooth=False)
    m=int(L*5)
    needles((0,0,0),Vector((1,0,-.12)),L,int(L*9))
    for i in range(m):
        u=.12+.86*i/m
        for s in(-1,1):
            l=L*.42*(1-u*.8);d=Vector((.75,s*.72,-.18-.12*q.random())).normalized();p=(L*u,0,-.12*L*u);b.tube(p,Vector(p)+d*l,.012,BARK,3,.004);needles(p,d,l,int(l*9)+1)
    return b.mesh('br%d'%seed)
BR=[branch(3.4,i) for i in range(4)]
TH=34;n=0;orn=MB();lev=44
for i in range(lev):
    u=i/lev;z=3.2+u*(TH-3.6);r=9.6*(1-u)**.92*(1+.09*((i%5)/4-.5))+.5;k=int(8+26*(1-u))
    for j in range(k):
        a=(j+R.random()*.7)/k*2*pi+i*.7;t=-.10-.32*(1-u)+R.uniform(-.1,.1);L=min(3.4,max(1.1,r*.62));s=L/3.4
        o=ob(R.choice(BR),((r-L)*cos(a),PY+(r-L)*sin(a),z),(0,-t,a),s);o.rotation_euler=Euler((R.uniform(-.2,.2),-t,a),'XYZ')
        if R.random()<.85:orn.ball((r*.97*cos(a),PY+r*.97*sin(a),z+t*L-.18),.11,BULB[R.randrange(5)],6)
        if R.random()<.2:orn.ball((r*.95*cos(a+.05),PY+r*.95*sin(a+.05),z+t*L-.55),.34+.12*R.random(),R.choice(BALL),14)
core=MB();core.rev([(.55,0),(.5,3),(6.6,3.6),(4.2,13),(2.2,23),(.2,TH)],24,mat('core',(.004,.02,.01),1),c=(0,PY,0));ob(core.mesh('core'))
for i in range(620):
    u=i/620;a=u*2*pi*9;r=(9.6*(1-u)**.92+.55);orn.ball((r*cos(a),PY+r*sin(a),3+u*(TH-4)),.10,WARM,6)
V=[];zc=TH+1.5
for k in range(16):a=pi/2+k*pi/8;rr=(2.1 if k%4==0 else 1.5) if k%2==0 else .62;V.append((rr*cos(a),PY,zc+rr*sin(a)))
V+=[(0,PY-.5,zc),(0,PY+.5,zc)];orn.add(V,[(k,(k+1)%16,16) for k in range(16)]+[((k+1)%16,k,17) for k in range(16)],STAR,smooth=False);ob(orn.mesh('orn'))
light((0,PY,zc),2500,(1,.6,.2),1)
for i in range(6):a=i/6*2*pi;light((13*cos(a),PY+13*sin(a),2.6),900,[(1,.5,.2),(1,.25,.2),(.4,.6,1)][i%3],.5)
gb=MB()
for i in range(34):
    a=i/34*2*pi+R.random()*.2;r=8.3+R.random()*2;w=.8+R.random()*.9;M=Matrix.Rotation(R.random()*3,3,'Z');c=(r*cos(a),PY+r*sin(a),.12+w/2);m=R.choice([COATS[0],COATS[3],COATS[1],COATS[2],COATS[4]]);gb.box(c,(w,w,w),m,M);gb.box(c,(w*1.02,w*.16,w*1.02),GOLD,M);gb.box(c,(w*.16,w*1.02,w*1.02),GOLD,M)
ob(gb.mesh('gifts'))
# ---------- people
def person(ci,female,seed):
    b=MB();c=COATS[ci]
    b.rev([(.01,.36),(.34 if female else .28,.36),(.27,.75),(.215,1.08),(.24,1.30),(.20,1.42),(.09,1.5),(.01,1.5)],18,c,sy=.74)
    b.rev([(.345 if female else .285,.35),(.36 if female else .30,.40),(.34 if female else .28,.46)],18,FUR,sy=.76);b.rev([(.225,1.04),(.235,1.08),(.225,1.12)],18,GOLD,sy=.76)
    b.rev([(.08,1.44),(.15,1.49),(.14,1.55),(.08,1.57)],14,COATS[(ci+2)%8]);b.ball((0,0,1.68),.135,SKIN,14,1.15)
    if female:b.ball((0,.045,1.68),.142,BLK,12,1.1);b.tube((0,.11,1.62),(0,.17,1.02),.05,BLK,8,.03)
    else:b.ball((0,.03,1.70),.138,BLK,12)
    for s in(-1,1):b.ball((s*.05,-.122,1.70),.017,BLK,6)
    if seed%2:b.rev([(.155,1.75),(.175,1.79),(.155,1.84)],14,FUR);b.rev([(.15,1.8),(.12,1.92),(.01,1.97 if female else 2.04)],14,COATS[0] if female else FELT2)
    else:b.rev([(.15,1.74),(.165,1.8),(.13,1.9),(.01,1.93)],14,FUR)
    up=seed%5==0
    for s in(-1,1):
        sh=(s*.23,0,1.36);el=(s*.34,-.04,1.12 if not up else 1.52);ha=(s*.31,-.14,.90 if not up else 1.82);b.tube(sh,el,.075,c,8,.068);b.ball(sh,.08,c);b.ball(el,.068,c);b.tube(el,ha,.066,c,8,.058);b.ball(ha,.055,BLK)
    return b.mesh('p%d'%seed)
def leg():
    b=MB();b.tube((0,0,0),(0,0,-.42),.075,DARK,8,.065);b.tube((0,0,-.3),(0,0,-.5),.085,BLK,8);b.ball((0,-.05,-.46),.085,BLK,8,.7);return b.mesh('leg')
PM=[person(i%8,i%2==0,i) for i in range(16)];LEG=leg();WALK_=[]
def man(x,y,ang,k,v=0,s=1,ph=0):
    o=ob(PM[k%16],(x,y,.13),(0,0,ang),s);L=[]
    for q in(-1,1):l=ob(LEG,(q*.1,0,.5));l.parent=o;L.append(l)
    WALK_.append((o,L,x,y,ang,v,ph));return o
for i in range(150):
    r=12.2+abs(R.gauss(0,1))*6;a=R.random()*2*pi
    if r>25:continue
    x,y=r*cos(a),PY+r*sin(a);man(x,y,math.atan2(-x,(y-PY))+R.uniform(-.4,.4) ,i,0,R.choice([1,1,1.04,.72,.95]),R.random()*6)
for i in range(58):
    s=R.choice((-1,1));d=R.choice((-1,1));y=R.uniform(-30,82) if d>0 else R.uniform(0,108);x=s*R.uniform(9.4,12.4);man(x,y,pi if d>0 else 0,i*3+1,1.15+R.random()*.3,R.choice([1,1,1.03,.74]),R.random()*6)
# ---------- cars
def car(m):
    bm=MB();sec=[(-2.2,.42,.80,.70),(-2.12,.30,.92,.84),(-1.45,.24,.99,.91),(-.6,.22,1.02,.92),(.5,.22,1.0,.92),(1.3,.24,.93,.91),(2.0,.30,.80,.84),(2.16,.40,.66,.70)]
    V=[];Fc=[]
    for y,z0,z1,w in sec:V+=[(-w*.92,y,z0),(-w,y,z0+.16),(-w,y,(z0+z1)/2+.08),(-w*.9,y,z1),(w*.9,y,z1),(w,y,(z0+z1)/2+.08),(w,y,z0+.16),(w*.92,y,z0)]
    for i in range(len(sec)-1):
        for j in range(8):a=i*8+j;c=i*8+(j+1)%8;Fc.append((a,c,c+8,a+8))
    Fc+=[tuple(range(7,-1,-1)),tuple(range(56,64))];bm.add(V,Fc,m)
    cab=[(-1.95,.94,.80),(-1.25,1.42,.66),(-.2,1.50,.68),(.35,1.44,.66),(1.15,.95,.78)]
    V=[];Fc=[];
    for y,z,w in cab:V+=[(-w,y,z),(w,y,z)]
    V2=[(-.84,y,.93) for y,_,_ in cab]+[(.84,y,.93) for y,_,_ in cab];o=len(V);V+=V2
    bm.add(V,[(0,1,3,2),(6,7,9,8)],GLASS,smooth=False)
    bm.add(V,[(2,3,5,4),(4,5,7,6)],m,smooth=True)
    bm.add(V,[(0,2,o+1,o),(2,4,o+2,o+1),(4,6,o+3,o+2),(6,8,o+4,o+3),(3,1,o+5,o+6),(5,3,o+6,o+7),(7,5,o+7,o+8),(9,7,o+8,o+9)],GLASS,smooth=False)
    for y in(-1.25,1.3):
        for s in(-1,1):
            M=Matrix.Rotation(pi/2,3,'Y');bm.rev([(.01,-.12),(.29,-.12),(.335,-.08),(.335,.08),(.29,.12),(.01,.12)],20,TYRE,c=(s*.84,y,.335),M=M);bm.rev([(.01,-.135),(.2,-.13),(.2,.13),(.01,.135)],10,RIM,c=(s*.84,y,.335),M=M)
    for s in(-1,1):
        bm.box((s*.62,2.09,.62),(.36,.14,.13),HEAD);bm.box((s*.66,-2.17,.74),(.34,.1,.12),TAIL);bm.box((s*.98,.75,.98),(.16,.1,.12),m)
    bm.box((0,2.15,.45),(.9,.06,.14),BLK);bm.box((0,-2.2,.55),(.5,.03,.12),SNOWR);return bm.mesh('car')
CM=[car(m) for m in CARM];CARS=[]
for me in CM:
    for p in me.polygons:pass
def addcar(k,lane,y0,v):
    o=ob(CM[k],(lane,y0,0),(0,0,0 if v>0 else pi),1.08);md=o.modifiers.new('b','BEVEL');md.width=.05;md.segments=2;md.limit_method='ANGLE'
    l=bpy.data.lights.new('h','SPOT');l.energy=900;l.color=(1,.88,.7);l.spot_size=1.1;l.spot_blend=.6;l.shadow_soft_size=.15;h=bpy.data.objects.new('h',l);h.location=(0,2.3,.7);h.rotation_euler=(pi/2-.12,0,0);h.parent=o;COL.objects.link(h);CARS.append((o,lane,y0,v))
for i,(lane,y,v) in enumerate([(5.1,-34,7),(5.1,22,6.5),(5.1,62,6),(1.9,-8,8),(1.9,44,8),(-1.9,40,-8),(-1.9,86,-8),(-1.9,150,-8),(-5.1,28,-6.5),(-5.1,70,-6),(-5.1,112,-6.5),(1.9,-60,8),(0,3.6,6),(0,4.5,6),(0,5.5,6),(0,.9,6)]):addcar((i*5+i//6)%6,lane,y,v)
# ---------- snowfall (instances recycled round the camera)
# ---------- world
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;nt=w.node_tree;L=nt.links.new;nt.nodes.clear();out=N(nt,'ShaderNodeOutputWorld');bg=N(nt,'ShaderNodeBackground');tc=N(nt,'ShaderNodeTexCoord');sx=N(nt,'ShaderNodeSeparateXYZ');cr=N(nt,'ShaderNodeValToRGB')
L(tc.outputs['Generated'],sx.inputs[0]);L(sx.outputs[2],cr.inputs[0]);e=cr.color_ramp;e.elements[0].position=0;e.elements[0].color=(.75,.30,.22,1);e.elements[1].position=1;e.elements[1].color=(.008,.014,.06,1)
for p,c in((.07,(.55,.20,.30,1)),(.17,(.20,.11,.32,1)),(.36,(.045,.05,.19,1))):q=e.elements.new(p);q.color=c
vo=N(nt,'ShaderNodeTexVoronoi');vo.inputs['Scale'].default_value=130;L(tc.outputs['Generated'],vo.inputs['Vector']);mr=N(nt,'ShaderNodeMapRange');mr.inputs['From Min'].default_value=.0;mr.inputs['From Max'].default_value=.075;mr.inputs['To Min'].default_value=1.6;mr.inputs['To Max'].default_value=0;L(vo.outputs['Distance'],mr.inputs[0])
cl=N(nt,'ShaderNodeTexNoise');cl.inputs['Scale'].default_value=2.6;cl.inputs['Detail'].default_value=7;mp=N(nt,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,3.2);L(tc.outputs['Generated'],mp.inputs[0]);L(mp.outputs[0],cl.inputs['Vector']);cm=N(nt,'ShaderNodeMapRange');cm.inputs['From Min'].default_value=.5;cm.inputs['From Max'].default_value=.78;cm.inputs['To Max'].default_value=.6;L(cl.outputs[0],cm.inputs[0])
mx=N(nt,'ShaderNodeMix',data_type='RGBA');L(cm.outputs[0],mx.inputs[0]);L(cr.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.36,.19,.33,1)
ad=N(nt,'ShaderNodeMix',data_type='RGBA',blend_type='ADD');ad.inputs[0].default_value=1;L(mx.outputs[2],ad.inputs[6]);L(mr.outputs[0],ad.inputs[7]);L(ad.outputs[2],bg.inputs[0]);bg.inputs[1].default_value=.75;L(bg.outputs[0],out.inputs[0])
sl=bpy.data.lights.new('sun','SUN');sl.energy=.55;sl.color=(.55,.62,1);sl.angle=.12;so=bpy.data.objects.new('sun',sl);so.rotation_euler=(.85,.35,-.5);COL.objects.link(so)
# ---------- camera shots
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);COL.objects.link(co);S.camera=co;cam.clip_end=4000;cam.sensor_fit='VERTICAL';cam.sensor_height=36
def lerp(a,b,u):return a+(b-a)*u
def ss(u):u=max(0,min(1,u));return u*u*(3-2*u)
def V3(a,b,u):return Vector([lerp(p,q,u) for p,q in zip(a,b)])
SHOTS=[(0,5.2,((3,-62,47),(1,-10,25)),((0,95,2),(0,120,13)),(30,30)),
 (5.2,9.6,((-3.4,-14,2.1),(-3.4,14,2.6)),((1.2,40,7.5),(1.0,70,8.5)),(27,27)),
 (9.6,13.2,((3.8,24,3.0),(1.5,30,7.5)),((-13,47,3.5),(-14,46,13)),(33,33)),
 (13.2,20.1,((-8,PY-47,2.0),(8,PY-51,8.5)),((0,PY,15),(0,PY,15.5)),(27,25))]
def setf(t):
    for a,z,P,T,F in SHOTS:
        if a<=t<z:
            u=(t-a)/(z-a);u=lerp(u,ss(u),.55);p=V3(*P,u);g=V3(*T,u);cam.lens=lerp(*F,u);p.x+=.05*sin(t*1.3);p.z+=.04*sin(t*1.7+1);co.location=p;co.rotation_euler=(g-p).to_track_quat('-Z','Y').to_euler();break
    for o,L,x,y,a,v,ph in WALK_:
        if v:
            d=1 if a else -1;o.location.y=y+d*v*t;s=.62*sin(t*6.6+ph);L[0].rotation_euler.x=s;L[1].rotation_euler.x=-s;o.location.z=.13+.03*abs(cos(t*6.6+ph))
        else:o.location.z=.13+.05*max(0,sin(t*3+ph));o.rotation_euler.y=.035*sin(t*1.8+ph)
    for i,(o,x,y,v) in enumerate(CARS):
        if i<12:o.location.y=-72+(y+72+v*t)%166
        else:
            a=y+v*t/30;o.location=(30*cos(a),PY+30*sin(a),0);o.rotation_euler.z=a
    for i,m in enumerate(BULB):
        k=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0];k.inputs['Emission Strength'].default_value=1.6+3.4*(.5+.5*sin(t*4+i*1.256))
# ---------- render
c=S.cycles;c.device='CPU';c.use_adaptive_sampling=True;c.adaptive_threshold=.06;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=4;c.diffuse_bounces=2;c.glossy_bounces=2;c.transmission_bounces=1;c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=4;c.sample_clamp_direct=40;c.use_light_tree=True
S.render.use_persistent_data=True;S.view_settings.view_transform='AgX'
try:S.view_settings.look='AgX - Medium High Contrast'
except Exception as e:print(e)
S.view_settings.exposure=.12;S.render.image_settings.file_format='JPEG';S.render.image_settings.quality=95
