"""out/voice.npy + story/sound.json → out/mix.wav. Барлық эффект кодпен синтезделеді (лицензия мәселесі жоқ).
fx: ["аты", уақыт, күші=1, ұзақтығы?]. Тізімі: python3 sound.py list"""
import json,os,sys,wave
import numpy as np
R=44100;D=os.path.dirname(os.path.abspath(__file__));rng=np.random.default_rng(4)
T=lambda d:np.arange(int(d*R))/R
sin=lambda f,t:np.sin(6.2832*f*t)
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R)+1e-9;return np.fft.irfft(F/np.sqrt((1+(lo/f)**4)*(1+(f/hi)**4)),len(x))
def noise(d,lo,hi):return bp(rng.standard_normal(int(d*R)),lo,hi)
def bell(d,a=.15):x=T(d)/d;return np.minimum(x/a,1)*(1-x)**1.5
def dec(d):return np.linspace(1,0,int(d*R))
def pad(d,*xs):
    y=np.zeros(int(d*R)+1)
    for t,x in xs:i=int(t*R);x=x[:max(0,len(y)-i)];y[i:i+len(x)]+=x
    return y
def pluck(f,d=.5):t=T(d);return(sin(f,t)+.35*sin(2*f,t)*np.exp(-t*9)+.12*sin(3*f,t)*np.exp(-t*14))*np.exp(-t*7)*np.minimum(t/.004,1)
def thud(d=.35,f=80):t=T(d);return np.sin(6.283*(f*t+1-np.exp(-t*30)))*np.exp(-t*16)*.6
def alarm(d=1.3):
    t=T(.075);h=np.hanning(len(t));b=(np.sign(sin(1950,t))*.5+sin(3900,t)*.2)*h*.1;return pad(d+.1,*[(k*.27+j*.1,b) for k in range(max(1,int(d/.27)))for j in(0,1)])
def snore(d=.6):t=T(d);return bp(np.maximum(0,sin(34,t))**6*rng.standard_normal(len(t))+.4*np.sign(sin(68,t)),120,1400)*np.sin(np.pi*t/d)**1.5*.2
def shock(d=.7):t=T(d);return pad(d+.1,(0,thud(.4,70)*1.1),(0,sum(np.sin(6.283*f*t+2*sin(5,t)) for f in(311,440,622,880))*np.exp(-t*5)*.045))
def crunch(d=.5):return pad(d+.1,*[(k*.13,noise(.06,900,6000)*dec(.06)*.3) for k in range(max(1,int(d/.13)))])
def slide(f0,f1,d,g):t=T(d);return sin(1,f0*t+(f1-f0)*t*t/(2*d))*np.sin(np.pi*t/d)**2*g
FX=dict(rustle=lambda d=.8:noise(d,700,4500)*bell(d,.3)*.13,whoosh=lambda d=.25:noise(d,500,5000)*np.sin(np.pi*T(d)/d)**2*.12,alarm=alarm,
 slap=lambda d=.25:pad(.3,(0,thud(.25,130)),(0,noise(.05,1500,7000)*dec(.05)*.28)),thud=thud,blip=lambda d=.18:slide(500,1000,d,.1),blop=lambda d=.16:slide(700,300,d,.12),
 ticks=lambda d=.7:pad(d+.1,*[(k*.075,noise(.02,2500,8000)*dec(.02)*.18) for k in range(int(d/.075))]),riser=lambda d=.75:slide(260,900,d,.06),shock=shock,snore=snore,
 button=lambda d=.8:pluck(130.8,d)*.25+pluck(196,d)*.15,click=lambda d=.05:noise(.04,900,5000)*dec(.04)*.25,step=lambda d=.12:thud(.12,110)*.3,crunch=crunch,
 gulp=lambda d=.2:slide(420,150,d,.2),creak=lambda d=.6:bp(np.sign(sin(1,110*T(d)+40*T(d)**2))*.5,400,2500)*np.sin(np.pi*T(d)/d)*.05,
 hum=lambda d=2:(sin(100,T(d))+.5*sin(200,T(d)))*np.minimum(1,np.minimum(T(d)/.1,(d-T(d))/.2))*.02,ding=lambda d=.9:(sin(1568,T(d))+.4*sin(3136,T(d)))*np.exp(-T(d)*6)*.09,notify=lambda d=.4:pad(.5,(0,pluck(880,.3)*.12),(.1,pluck(1175,.35)*.12)))
MOOD=dict( # қадам(с), жоғары нота, төменгі нота — 0 = үзіліс
 cozy=(.25,[392,0,494,587,0,494,440,0,523,659,0,0],[98,0,0,98,0,0,131,0,0,131,0,0]),sad=(.35,[392,370,349,330,0,0,0,0],[98,0,0,82,0,0,0,0]),
 sneaky=(.22,[220,0,262,0,247,0,208,0,220,0,0,0],[110,0,0,0,104,0,0,0,110,0,82,0]),proud=(.2,[523,523,659,784,0,659,784,0],[131,0,196,0,131,0,196,0]))
if __name__=='__main__':
    if sys.argv[1:]==['list']:print('fx:',*FX);print('mood:',*MOOD);print('ambience: night birds');sys.exit()
    vo=np.load(D+'/out/voice.npy').astype(float);n=len(vo);DUR=n/R;S=json.load(open(D+'/story/sound.json',encoding='utf8'));fx=np.zeros(n);mu=np.zeros(n);am=np.zeros(n)
    def put(b,t,x):
        i=int(t*R)
        if 0<=i<n:x=x[:n-i];b[i:i+len(x)]+=x
    for a in S.get('fx',[]):
        name,t,g,*d=(list(a)+[1])[:3] if len(a)<4 else a
        if name not in FX:sys.exit(f'эффект жоқ: {name}. Бары: '+' '.join(FX))
        if t>DUR:print(f'ТЕКСЕР: {name} {t} с — ролик біткеннен кейін')
        put(fx,t,FX[name](*d)*g)
    for m in S.get('music',[]):
        st,hi,lo=MOOD[m['mood']];t=m['from'];i=0;once=m['mood']=='sad'
        while t<m.get('to',DUR-.6) and not(once and i>=len(hi)):
            if hi[i%len(hi)]:put(mu,t,pluck(hi[i%len(hi)]/2,.7)*.13*m.get('gain',1))
            if lo[i%len(lo)]:put(mu,t,pluck(lo[i%len(lo)],.6)*.17*m.get('gain',1))
            t+=st;i+=1
    for a in S.get('ambience',[]):
        t0,t1=a['from'],min(DUR,a.get('to',DUR));put(am,t0,noise(t1-t0,80,400)*.006)
        if a['kind']=='birds':
            while t0<t1-.2:t=T(.09);put(am,t0+rng.random()*.2,np.sin(6.283*(3200+rng.random()*1500)*t+4*sin(28,t))*np.hanning(len(t))*.012);t0+=.47
    e=np.convolve(np.abs(vo),np.ones(3000)/3000,'same');m=np.tanh((vo*1.15+fx*1.05+mu*(1-.5*np.clip(e/.06,0,1))+am)*1.1)
    k=int(.12*R);m[-k:]*=np.linspace(1,0,k);m=(m/max(1e-6,np.abs(m).max())*.92*32767).astype('<i2')
    with wave.open(D+'/out/mix.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(m.tobytes())
