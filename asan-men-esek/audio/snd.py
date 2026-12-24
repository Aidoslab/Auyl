import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR=48000; T=648/30; N=int(T*SR); R=np.random.default_rng(3)
f2t=lambda f:f/30
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def tt(d): return np.arange(int(d*SR))/SR
def put(b,x,t,g=1.,p=0.):
    i=int(t*SR); 
    if i>=N or i<0: return
    x=x[:N-i]; b[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2)*1.414; b[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)*1.414
m2f=lambda m:440*2**((m-69)/12)
# --- dombra-like plucked string (Karplus-Strong), two-string strums
def pluck(m,d=.7,br=.5):
    f=m2f(m); P=SR/f; n=int(P); fr=P-n; L=int(d*SR); y=np.zeros(L+n+2); ex=R.uniform(-1,1,n); ex=lp(ex,2500+5000*br); k=int(n*.18); ex=ex-np.roll(ex,k); y[1:n+1]=ex
    for s in range(n+1,L+n+1,n-1):
        e=min(s+n-1,L+n+1); a=np.arange(s,e); y[a]=.9925*(.5*(1-fr)*y[a-n+0]+.5*y[a-n]*fr+.5*y[a-n-1])
    y=y[n+1:]; y=y/(abs(y).max()+1e-9); body=bp(y,180,900)*.7; y=y+body
    return y*np.exp(-tt(len(y)/SR)*3.2)*np.minimum(1,np.arange(len(y))/60)
C={}
def pk(m,d=.7,b=.5):
    if (m,d,b) not in C: C[(m,d,b)]=pluck(m,d,b)
    return C[(m,d,b)]
def knock(f=150,d=.12): t=tt(d); return np.sin(2*np.pi*f*t*(1-.8*t))*np.exp(-t*38)+.25*bp(R.normal(size=len(t)),400,1800)*np.exp(-t*90)
def thud(d=.3): t=tt(d); return np.sin(2*np.pi*(95*t-90*t*t))*np.exp(-t*14)+.3*lp(R.normal(size=len(t)),500)*np.exp(-t*25)
def boing(d=.5,f=240): t=tt(d); return np.sin(2*np.pi*np.cumsum(f*(1+.35*np.sin(2*np.pi*11*t)*np.exp(-t*5))*(1+.5*t))/SR)*np.exp(-t*7)
def whoosh(d=.5,lo=300,hi=2500): n=int(d*SR); return bp(R.normal(size=n),lo,hi)*np.sin(np.pi*np.linspace(0,1,n))**2
def dust(d=.35): t=tt(d); return lp(R.normal(size=len(t)),900)*np.exp(-t*9)*np.minimum(1,t*60)
def ding(m,d=1): t=tt(d); f=m2f(m); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*8))*np.exp(-t*5)
def voicey(f0,dur,form,buzz=8):  # glottal pulse through formants
    n=len(f0); ph=np.cumsum(f0)/SR; s=(2*(ph%1)-1)+.15*R.normal(size=n); o=sum(g*bp(s,f*.82,f*1.2) for f,g in form); return o*np.minimum(1,np.arange(n)/600)*np.minimum(1,(n-np.arange(n))/1500)
def donkey(k=1.):
    out=np.zeros(int(1.5*SR)); p=0
    for i,(d,f,inn) in enumerate([(.24,620,1),(.36,290,0),(.2,600,1),(.36,270,0)]):
        n=int(d*SR); u=np.linspace(0,1,n); f0=(f*(1+.25*np.sin(np.pi*u)) if inn else f*(1.1-.35*u))*(1+.04*np.sign(np.sin(2*np.pi*31*u*d)))
        x=voicey(f0,d,[(700,1),(1250,.8),(2600,.5)] if not inn else [(1100,.7),(2300,.8),(3400,.4)]); out[p:p+n]+=x*(.55 if inn else 1); p+=n+int(.02*SR)
    return out/abs(out).max()*k
def grunt(f=130,d=.3): n=int(d*SR); u=np.linspace(0,1,n); x=voicey(f*(1.15-.3*u),d,[(520,1),(950,.6),(2300,.2)]); return x/abs(x).max()
sfx=np.zeros((N,2)); mus=np.zeros((N,2))
def S(f,x,g,p=0): put(sfx,x,f2t(f),g,p)
for i,f in enumerate(range(2,66,8)): S(f,knock(170+30*(i%2)),.35,-.2)
S(69,whoosh(.25,500,3000),.3); S(70,boing(.5,200),.35); S(71,dust(),.4)
for f in (88,99,111,122): S(f,knock(120),.3)
S(106,donkey(.6)[:int(.62*SR)],.33,.3)
for f in (141,156,171): S(f,grunt(120+R.uniform(-10,10)),.28,-.3); S(f,dust(.25),.35,-.3)
S(176,boing(.35,320),.2)
for n in range(8): S(208+n*4,knock(200+20*n,.08),.25,-.4)
for k in range(5):
    for g in (105,130,160,210): S(222+k*12+R.integers(0,3),grunt(g*(1+R.uniform(-.05,.05)),.26),.12,-.3+R.uniform(-.2,.3))
    S(222+k*12,dust(.25),.3,-.3)
S(268,whoosh(.25),.25)
for f in (274,281,288,296,304): S(f,knock(320,.06),.16,.2)
S(300,ding(60,.6),.12); S(347,whoosh(.4,400,1800),.3); S(368,thud(),.7); S(369,dust(),.4)
S(396,ding(88,.8),.25,.3); S(398,ding(93,.8),.2,.3); S(402,donkey(1),.42,.3)
S(418,whoosh(.8,300,3500),.6,.3)
for i in range(9): S(418+i*5.5,knock(150+25*(i%2)),.5*np.exp(-i*.22),min(.9,.1+i*.12)); 
for n in range(8): S(432+n*2,thud(.22),.42,-.4+.05*n); S(424+n*2,grunt(110+n*18,.22),.13,-.4)
S(446,ding(84,.7),.08,-.4); S(454,ding(86,.7),.08,-.3); S(462,ding(83,.7),.08,-.4)
for i in range(13): 
    for d,g in ((0,.45),(2,.3),(4.5,.38)): S(488+i*6+d,knock(150+20*(i%3),.1),g,.1)
S(508,donkey(.8),.28,.2); S(488,whoosh(.4),.3)
S(611,ding(55,.9),.16); S(616,sum(np.pad(grunt(300+60*k,.12),(int(k*.13*SR),int((3-k)*.13*SR))) for k in range(4)),.13,.4)
# --- music: own galloping dombra tune, 150 bpm, A-dorian drone
bt=60/150; sc=[57,59,60,62,64,66,67,69,71,72,74,76]
A=[7,7,9,8,7,5,4,5,7,9,11,9,8,7,8,7]; B=[4,4,5,7,5,4,2,4,5,7,5,4,2,1,0,0]
def play(t0,t1,mel,g,gallop=True,oct=0):
    t=t0;i=0
    while t<t1-.05:
        m=sc[mel[i%len(mel)]]+oct
        for off,v in ((0,1),(.5,.55),(.75,.7)) if gallop else ((0,1),):
            put(mus,pk(m,.6),t+off*bt,g*v*R.uniform(.9,1),.12); put(mus,pk(45+12*(i%4==3),.6,.3),t+off*bt+.006,g*.6*v,-.15)
        if gallop: put(mus,knock(85,.15),t,g*.5)
        t+=bt; i+=1
play(0,2.3,A,.35)                      # ride out, dead stop with the donkey
play(4.5,5.75,B,.24); 
play(6.93,8.93,A[::-1],.32); 
for k,t in enumerate((9.35,9.9,10.4)): put(mus,pk(57-2*k,.9,.3),t,.3)
play(10.55,12.2,B,.2,False)
for k in range(8): put(mus,pk(57+k*2,.3),13.15+k*.09,.12+.02*k)
play(13.93,18.73,A,.42)
play(18.76,20.4,B[8:],.22,False)
for m,d in ((57,0),(64,.03),(69,.06)): put(mus,pk(m,1.2),20.85+d,.4,0)
mus=np.stack([lp(mus[:,c],6500) for c in(0,1)],1)
amb=np.stack([bp(R.normal(size=N),200,900),bp(R.normal(size=N),200,900)],1)*.012
subprocess.run(['ffmpeg','-v','error','-y','-i','audio/voice.mp3','-ar',str(SR),'-ac','1','-c:a','pcm_f32le','audio/v.wav'],check=True)
v=wavfile.read('audio/v.wav')[1].astype(float); v=np.pad(v,(0,max(0,N-len(v))))[:N]; v/=abs(v).max()
env=lp(abs(v),6); duck=1/(1+7*np.clip(env,0,.2)); 
mix=v[:,None]*.8+ (mus*.62+sfx*.55)*duck[:,None]+amb
fo=np.ones(N); k=int(.25*SR); fo[-k:]=np.linspace(1,0,k); mix*=fo[:,None]
print('rms v/mus/sfx',[round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1) for x in (v*.8,mus*.62*duck[:,None],sfx*.55*duck[:,None])])
mix=np.tanh(mix*1.05); wavfile.write('audio/mix_raw.wav',SR,(mix/max(1,abs(mix).max())).astype(np.float32))
subprocess.run('ffmpeg -v error -y -i audio/mix_raw.wav -af loudnorm=I=-14:TP=-1.2:LRA=7 -ar 48000 audio/mix.wav',shell=True,check=True)
