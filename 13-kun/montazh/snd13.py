import numpy as np,wave
SR=44100;N=int(90*SR);rng=np.random.default_rng(3)
mu=np.zeros(N+SR*4);fx=np.zeros(N+SR*4)
def add(b,t,x,g=1.):
    i=int(t*SR)
    if i<N: b[i:i+len(x)]+=x*g
def pluck(f,d=.9,br=.5):  # Karplus-Strong, dombra-like
    n=int(SR*d);p=int(SR/f);y=np.zeros(n+p);y[:p]=rng.uniform(-1,1,p)
    y[:p]=br*y[:p]+(1-br)*np.roll(y[:p],1)
    for k in range(p,n+p,p-1):
        e=min(k+p-1,n+p);seg=np.arange(k,e);y[seg]=.497*(y[seg-p]+y[seg-p+1])
    y=y[p:];return y*np.exp(-np.arange(n)/SR*2.2)
A=2**(1/12);D3=146.83
sc=[0,3,5,7,10,12,15,17,19]
cache={}
def pl(s,d=.9):
    if (s,d) not in cache: cache[(s,d)]=pluck(D3*A**s,d)
    return cache[(s,d)]
bpm=116;b=60/bpm
kick=(lambda t:np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*30))))*np.exp(-t*9))(np.arange(int(.35*SR))/SR)
nz=rng.normal(size=int(.12*SR));hat=np.diff(nz,prepend=0)*np.exp(-np.arange(len(nz))/SR*70)*.3
clap=np.diff(rng.normal(size=int(.2*SR)),prepend=0)*np.exp(-np.arange(int(.2*SR))/SR*24)*.35
mel=[[5,4,3,4, 5,7,5,4],[3,4,3,2, 3,1,2,0],[5,5,7,5, 4,3,4,5],[4,3,2,1, 2,1,0,0]]
roots=[0,-4,3,-2]
t=0;bar=0
while t<89.5:
    r=roots[bar%4];calm=55.6<t<64.5 or 71.8<t<73.2
    for i in range(8):
        add(mu,t+i*b/2,pl(sc[mel[bar%4][i]]+0,.8),.30)
        if i%2==0: add(mu,t+i*b/2+b/4,pl(r+0,.5),.16)
        add(mu,t+i*b/2,pl(r-12 if i%4==0 else r,.7),.20)
    tt=np.arange(int(4*b*SR))/SR;pad=sum(np.sin(2*np.pi*D3*A**(r+k)*tt+k) for k in((0,7,12,15) if r in(0,) else (0,7,12,16)))*np.sin(np.pi*tt/tt[-1])**.6
    add(mu,t,pad,.045)
    if not calm and t>.5:
        for i in range(4): add(mu,t+i*b,kick,.55)
        for i in(1,3): add(mu,t+i*b,clap,.30)
        for i in range(8): add(mu,t+i*b/2,hat,.35 if i%2 else .15)
    t+=4*b;bar+=1
def whoosh(d=.45):
    n=int(d*SR);x=np.cumsum(rng.normal(size=n));x-=np.convolve(x,np.ones(200)/200,'same');return x/abs(x).max()*np.sin(np.pi*np.arange(n)/n)**2
def pop(f=520):
    q=np.arange(int(.12*SR))/SR;return np.sin(2*np.pi*(f*q+f*3*q*q))*np.exp(-q*32)
def bell(f=880):
    q=np.arange(int(.9*SR))/SR;return (np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*2.76*q))*np.exp(-q*5)
def boom():
    q=np.arange(int(1.1*SR))/SR;return np.sin(2*np.pi*(40*q+6*(1-np.exp(-q*14))))*np.exp(-q*4)+.12*rng.normal(size=len(q))*np.exp(-q*6)
CUT=[5.2,9.6,20.6,26.1,31.1,36.1,43.1,46.3,52.8,55.8,59.8,68.4,76.9,83.77]
for x in CUT: add(fx,x-.22,whoosh(),.32)
for x in (.1,5.4,9.8,20.8,31.3,43.3,57.4,64.3,68.7,73.3,77.1,78.5,79.9,81.4,84,86.7): add(fx,x,pop(),.35)
for k in range(9): add(fx,10.2+k*1.1,pop(480),.2)
for x in (.1,23.25,73.3,86.7): add(fx,x,boom(),.5)
for x in (13.85,23.3,73.35,73.8,86.75):
    for k,f in enumerate((880,1109,1319,1760)): add(fx,x+k*.09,bell(f),.14)
n=int(5.6*SR);e=np.arange(n)/n;tr=np.convolve(rng.normal(size=n),np.ones(40)/40,'same')*np.sin(np.pi*np.clip(e*1.15,0,1))**1.2;add(fx,46.5,tr,.6)
n=int(3*SR);e=np.arange(n)/n;q=np.arange(n)/SR;add(fx,52.8,np.convolve(rng.normal(size=n),np.ones(40)/40,'same')*np.sin(np.pi*e)**.5*(.65+.35*np.sign(np.sin(2*np.pi*4.2*q))),.7)
q=np.arange(int(.5*SR))/SR
for k,f in enumerate((988,784)): add(fx,49.98+k*.28,np.sin(2*np.pi*f*q)*np.exp(-q*6),.22)
n=int(1.6*SR);q=np.arange(n)/SR;add(fx,56.3,(np.sign(np.sin(2*np.pi*(55+8*q)*q))*.3+rng.normal(size=n)*.1)*np.sin(np.pi*np.arange(n)/n),.25)
add(fx,59.95,boom(),.6);add(fx,60.7,whoosh(1.2),.35)
# sleigh bells + bell melody
jn=np.arange(int(.16*SR))/SR;jg=sum(np.sin(2*np.pi*f*jn) for f in(5200,6350,7480,8900))*np.exp(-jn*30)*.25
k=0
while k*b/2<89.5:
    add(mu,k*b/2,jg,.20 if k%2==0 else .10);k+=1
bar=0;t=0
while t<89:
    for i in (0,2,3,6): add(mu,t+i*b/2,bell(D3*4*A**sc[mel[bar%4][i]]),.075)
    t+=4*b;bar+=1
def save(n,x):
    x=x[:N].copy();x[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR));x=np.tanh(x*.9)
    w=wave.open(n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*30000).astype('<i2').tobytes())
save('mus.wav',mu);save('fx.wav',fx)

w=wave.open('v44c.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
o=np.zeros(N)
for a,z,d in((0,7.62,.1),(7.62,16.8,2.2),(16.8,25.95,3.9),(25.95,30.6,5.15),(30.6,33.8,5.65),(33.8,35.5,9.4),(35.5,39.15,10.9),(39.15,41.0,11.2),(41.0,43.3,14.95),(43.3,46.05,14.55),(46.05,49.67,15.15),(49.67,55.7,18.95),(55.7,57.63,19.05),(57.63,64.15,19.4),(64.15,68.72,19.8)):
    s=v[int(a*SR):int(z*SR)].copy()*(1.45 if 41<=a<49.6 else 1);m=200;s[:m]*=np.linspace(0,1,m);s[-m:]*=np.linspace(1,0,m);k=int((a+d)*SR);s=s[:N-k];o[k:k+len(s)]+=s
def box(x,n):
    c=np.cumsum(np.concatenate([np.zeros(1),np.pad(x,(n//2,n-1-n//2),mode='edge')]));return (c[n:]-c[:-n])/n
e=box(abs(o),4410);g=box(1-.72*np.clip(box(e,26460)/.02,0,1),11025)
B0=np.tanh(mu[:N]*.9)*.4*box(1-.68*np.clip(e/.03,0,1),11025)+np.tanh(fx[:N]*.9)*.4
B=np.tanh(mu[:N]*.9)*.19*g+np.tanh(fx[:N]*.9)*.17*(.45+.55*g)
sp=e>.03;db=lambda z:10*np.log10(np.mean(z[sp]**2));print('voice/bed dB  old %.1f  new %.1f'%(db(o)-db(B0),db(o)-db(B)),'bed gap vs speech %.1f'%(10*np.log10(np.mean(B[~sp]**2))-db(B)))
x=o+B;x[-SR:]*=np.linspace(1,0,SR);x/=max(1,abs(x).max()/.98)
w=wave.open('pre.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32000).astype('<i2').tobytes())
