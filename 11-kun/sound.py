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
    r=roots[bar%4];calm=11<t<14 or 78<t<86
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
for x in(10.65,23.6,41.9,49.25,56.05,61.1,67.05,71.8,77.9,86.2,91,98.25,102.15,106.5,109.6): add(fx,x-.22,whoosh(),.32)
for x in(.1,3.3,5.8,24,43.95,51.1,56.2,61.2,67.2,71.9,80,86.8,102.3,109.7): add(fx,x,pop(),.35)
for i in range(9): add(fx,14.3+i*.22,pop(300+i*45),.25)
for pg in range(4):
    for i in range(8): add(fx,27+pg*3.7+i*.06,pop(480+i*40),.13)
for x in(45.9,48.1,104.3): add(fx,x,bell(),.16);add(fx,x+.12,bell(1175),.13)
for x in(77.95,92.75,94.59,96.43): add(fx,x,boom(),.5)
for i in range(9): add(fx,109.9+i*1.05,boom(),.22)
q=np.arange(int(.35*SR))/SR;horn=(np.sign(np.sin(2*np.pi*440*q))+np.sign(np.sin(2*np.pi*554*q)))*.5*np.minimum(1,(.35-q)*20)
add(fx,62.3,horn,.07);add(fx,62.75,horn,.07)
for k in range(12):
    x=67.05+(np.pi/2+k*np.pi*2)/7
    if x<71.7: add(fx,x,kick,.5)
def save(n,x):
    x=x[:N].copy();x[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR));x=np.tanh(x*.9)
    w=wave.open(n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*30000).astype('<i2').tobytes())
save('mus.wav',mu);save('fx.wav',fx)
