import numpy as np,wave
SR=44100;N=int(120*SR);rng=np.random.default_rng(3)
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
while t<119:
    r=roots[bar%4];calm=85<t<89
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
CUT=[8.25,15.5,18.85,25.1,29,32.4,49.72,51.6,56.7,60.47,64.8,68.4,71.1,73,77.9,80,81.3,82.3,85.3,89.7,95.3,98.3,101.9,106.45,113.6]
for x in CUT: add(fx,x-.22,whoosh(),.32)
for x in (.1,2.4,4.8,18.9,22.3,25.2,29.1,51.7,56.8,60.6,64.9,68.5,71.2,73.1,78,80,81.3,82.3,89.8,95.4,102,106.7,109.2,111.2,113.7,116.5): add(fx,x,pop(),.35)
for i in range(13): add(fx,32.4+i*17.32/13,pop(480),.22)
for i,x in enumerate((8.5,10.35,12.35)):
    for k in range(9): add(fx,x+k*.11,pop(300+k*60),.18)
for x in (13.3,15.6,22.95,88,92.6,98.4):
    for k,f in enumerate((880,1109,1319,1760)): add(fx,x+k*.09,bell(f),.13)
for x in (13.3,15.5,22.25): add(fx,x,boom(),.5)
for i in range(8): add(fx,98.4+i*.4,boom(),.2)
for i in range(14): add(fx,113.7+i*.42,boom(),.2)
n=int(3*SR);e=np.arange(n)/n;jet=np.convolve(rng.normal(size=n),np.ones(24)/24,'same')*np.sin(np.pi*e)**1.5;add(fx,73.8,jet,1.1)
q=np.arange(int(.35*SR))/SR;horn=(np.sign(np.sin(2*np.pi*440*q))+np.sign(np.sin(2*np.pi*554*q)))*.5*np.minimum(1,(.35-q)*20)
add(fx,71.7,horn,.06);add(fx,92.4,horn,.06)
q=np.arange(int(.9*SR))/SR;add(fx,81.35,np.sin(2*np.pi*(750*q+250/(2*np.pi*2.2)*np.sin(2*np.pi*2.2*q)))*np.sin(np.pi*q/.9),.10)
# sleigh bells + bell melody
jn=np.arange(int(.16*SR))/SR;jg=sum(np.sin(2*np.pi*f*jn) for f in(5200,6350,7480,8900))*np.exp(-jn*30)*.25
k=0
while k*b/2<118.5:
    add(mu,k*b/2,jg,.20 if k%2==0 else .10);k+=1
bar=0;t=0
while t<118:
    for i in (0,2,3,6): add(mu,t+i*b/2,bell(D3*4*A**sc[mel[bar%4][i]]),.075)
    t+=4*b;bar+=1
def save(n,x):
    x=x[:N].copy();x[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR));x=np.tanh(x*.9)
    w=wave.open(n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*30000).astype('<i2').tobytes())
save('mus.wav',mu);save('fx.wav',fx)
