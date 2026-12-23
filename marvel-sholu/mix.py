# builds audio/mix.wav: retimed voice + music cut on the bar grid + effects, -14 LUFS
import subprocess,json,numpy as np
SR=48000;N=60*SR
def load(f,ch=2):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,ch).copy()
def put(d,x,t,g=1.):
    i=int(t*SR);j=0
    if i<0:j=-i;i=0
    n=min(len(x)-j,N-i)
    if n>0:d[i:i+n]+=x[j:j+n]*g
def fade(x,a,b):
    x=x.copy();n=int(a*SR);m=int(b*SR)
    if n:x[:n]*=np.sin(np.linspace(0,np.pi/2,n))[:,None]
    if m:x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))[:,None]
    return x
V=load('audio/voice.mp3',1);vo=np.zeros((N,1),np.float32)
for a,b,d in json.load(open('src/timing.json'))['seg']:put(vo,fade(V[int(max(0,a-.01)*SR):int(min(b,len(V)/SR)*SR)],.008,.02),d)
vo=np.repeat(vo,2,1);vo/=np.abs(vo).max()
M=load('audio/music.mp3');mu=np.zeros((N,2),np.float32);X=.06
for src,a,b in[(0,0,28.8),(33.6,28.8,33.6),(50.4,33.6,43.2),(12.0,43.2,50.4),(55.2,50.4,60)]:
    s=max(0,src-X/2);put(mu,fade(M[int(s*SR):int((src+b-a+X/2)*SR)],X if src else 0,X),a-(X/2 if src else 0))
mu/=np.abs(mu).max()
env=np.abs(vo[:,0]);w=int(.03*SR);e=np.convolve(env[::48],np.ones(120)/120,'same');e=np.repeat(np.minimum(1,e/.05),48)[:N];e=np.pad(e,(0,N-len(e)))
sf={};fx=np.zeros((N,2),np.float32)
def S(n,t,db,rate=1.,cut=None,fo=.05):
    if n not in sf:
        x=load(f'audio/sfx/{n}.mp3');sf[n]=x/np.abs(x).max()
    x=sf[n]
    if rate!=1:
        k=np.arange(0,len(x)-1,rate);i=k.astype(int);x=x[i]*(1-(k-i))[:,None]+x[i+1]*(k-i)[:,None]
    if cut:x=x[:int(cut*SR)]
    # align the peak of percussive sounds to t
    if n in HIT:t-=np.argmax(np.abs(x).max(1)>.5)/SR
    put(fx,fade(x,.003,fo),t,10**(db/20))
HIT={'anvil1','anvil2','armor','boom','chime1','chime2','snap','ground','metal'}
S('power',.25,-9);S('metal',.3,-16,1.5,.5);S('boom',.32,-12)
for i in range(20):S('armor',.8+i*.42,-31+min(6,i),2.2,.12)      # projector ticking
S('chime1',.95,-17);S('chime2',2.4,-17);S('coins',4.15,-14,1,2.,.6);S('whoosh1',8.6,-10)
S('snap',9.72,-3,1,.7,.3);S('metal',9.72,-14,1.3,.6,.3)
for i in range(4):S('ground',10.95+i*.16,-11-i*.5,1+.05*i,1.6,.5)
S('boom',11.43,-9);S('chime2',13.4,-12);S('whoosh2',15.4,-9);
for i in range(11):S('whoosh2',17.45+i*.12,-24,1.3)
for i in range(20):S('chime1' if i%2 else 'chime2',19.9+i*.115,-23,1+.045*(i%7),.7,.4)
S('portal',20.0,-17);S('whoosh1',23.6,-13);
for i in range(12):S('metal',24.35+i*.075,-22,1.2+.03*i,.4,.2)
S('boom',25.35,-5);S('ground',25.35,-10);S('whoosh1',28.1,-9)
for i in range(14):S('whoosh2',29.2+i*.11,-27,1.5)
S('chime2',30.4,-17);S('chime1',31.2,-19);S('whoosh1',33.0,-9)
S('coins',33.7,-14);S('coins',36.6,-13,.95);S('coins',39.6,-14,1.05);S('boom',40.75,-3);S('anvil1',40.75,-11);S('whoosh2',42.6,-8)
for i in range(39):S('armor',43.5+i*2/39,-24+i*.12,1.9+.01*i,.12)
S('whoosh1',46.35,-8);S('boom',47.3,-4);S('coins',47.35,-15,1,2.4,1)
S('dust',50.5,-15);S('chime2',51.4,-16)
for t,g in((54.7,-10),(54.95,-9),(55.4,-5)):S('boom',t,g)
S('chime1',56.7,-14)
am=load('audio/sfx/amb.mp3');am/=np.abs(am).max()
for t in range(-1,60,18):put(fx,fade(am,1,1),t,10**(-27/20))
mix=vo*.80+mu*(.62-.36*e)[:,None]+fx*.75
t=np.arange(N)/SR;mix*=np.clip((59.98-t)/.9,0,1)[:,None]
import wave
def save(f,x):
    w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
save('audio/raw.wav',mix*.5)
f='loudnorm=I=-14:TP=-1.5:LRA=11'
o=subprocess.run(['ffmpeg','-hide_banner','-i','audio/raw.wav','-af',f+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr;d=json.loads(o[o.rindex('{'):])
subprocess.run(['ffmpeg','-v','error','-y','-i','audio/raw.wav','-af',f'volume={-14-float(d["input_i"])}dB,alimiter=limit=0.80:attack=3:release=60:level=0:latency=1','-ar',str(SR),'audio/mix.wav'],check=True)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);v=e>.8
print('voice over (music+fx) while speaking, dB:',round(rms((vo*.8)[v])-rms((mix-vo*.8)[v]),1))
