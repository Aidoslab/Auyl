# Дыбыс: дауысты монтаж таймингіне қою + синтезделген эффектілер мен музыка → assets/env.json, out/mix.wav
import numpy as np,subprocess,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
R=44100;DUR=14.2;n=int(R*DUR);rng=np.random.default_rng(4)
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar','44100','-'],capture_output=True,check=True).stdout,np.float32).copy()
v=load('assets/voice.mp3');v2=load('assets/voice2.mp3');vo=np.zeros(n)
for src,a,b,sh,lv in[(v,0.05,2.35,0,1),(v,2.9,6.35,.3,1),(v,6.7,9.1,.8,1.25),(v2,0,3.1,10.22,1)]: # әр сөйлем бір деңгейге келтіріледі
    c=src[int(a*R):int(b*R)].copy();w=c[:len(c)//2205*2205].reshape(-1,2205);c*=lv*.12/np.percentile(np.sqrt((w**2).mean(1)),75);f=int(.012*R);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f);i=int((a+sh)*R);vo[i:i+len(c)]+=c
rms=np.array([np.sqrt(np.mean(vo[int(i/30*R):int((i+1)/30*R)]**2)) for i in range(int(DUR*30))]);json.dump([round(float(x),3) for x in np.clip(rms/np.percentile(rms,92),0,1)],open('assets/env.json','w'))
fx=np.zeros(n);mu=np.zeros(n)
def put(t,x,g=1,b=None):
    b=fx if b is None else b;i=int(t*R);x=x[:max(0,n-i)];b[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*R))/R
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=R,output='sos'),x)
def noise(d,lo,hi):return bp(rng.standard_normal(int(d*R)),lo,hi)
def bell(d,a=.15):x=T(d)/d;return np.minimum(x/a,1)*(1-x)**1.5
def whoosh(d=.35):return noise(d,500,5000)*np.sin(np.pi*T(d)/d)**2
def pluck(f,d=.5):t=T(d);return(np.sin(6.283*f*t)+.35*np.sin(12.566*f*t)*np.exp(-t*9)+.12*np.sin(18.85*f*t)*np.exp(-t*14))*np.exp(-t*7)*np.minimum(t/.004,1)
def thud(f=90,d=.25):t=T(d);return np.sin(6.283*(f*t+30*(1-np.exp(-t*30))/30))*np.exp(-t*18)
put(.35,noise(.8,700,4500)*bell(.8,.3),.16);put(1.5,noise(.6,500,3000)*bell(.6,.4),.08)   # көрпе
put(2.45,whoosh(.25),.13)
for k in range(5):                                                                          # оятқыш
    for j in range(2):t=T(.075);put(2.62+k*.27+j*.1,np.sign(np.sin(6.283*1950*t))*.5*np.hanning(len(t))+np.sin(6.283*3900*t)*.2*np.hanning(len(t)),.13)
put(3.7,whoosh(.2),.14);put(3.94,thud(130),.55);put(3.94,noise(.05,1500,7000)*np.linspace(1,0,int(.05*R)),.35) # шапалақ
t=T(.18);put(5.42,np.sin(6.283*(500*t+1400*t*t))*np.hanning(len(t)),.12)                    # көзін ашты
for k in range(9):put(6.56+k*.075,noise(.02,2500,8000)*np.linspace(1,0,int(.02*R)),.22)     # уақыт зыр
t=T(.75);put(6.58,np.sin(6.283*(260*t+420*t*t))*bell(.75,.7),.06)
put(7.26,whoosh(.22),.25);put(7.35,thud(70,.4),.8)
for f in(311,440,622,880):t=T(.7);put(7.36,np.sin(6.283*f*t+2*np.sin(6.283*5*t))*np.exp(-t*5),.055)
put(8.74,whoosh(.18),.12);put(9.1,thud(80,.3),.4)
put(10.05,whoosh(.28),.13);put(10.3,noise(.05,900,4000)*np.linspace(1,0,int(.05*R)),.12)
def snore(d):t=T(d);return bp(np.maximum(0,np.sin(6.283*(34*t)))**6*rng.standard_normal(len(t))+.4*np.sign(np.sin(6.283*68*t)),120,1400)*np.sin(np.pi*t/d)**1.5
put(13.35,snore(.6),.2);t=T(.5);put(13.4+.3,np.sin(6.283*(900*t+250*t*t))*np.sin(np.pi*t/.5)**2,.05)
for s0,f in((10.2,392),(10.55,370),(10.9,349),(11.25,330)):put(s0,pluck(f/2,.6),.16,mu)       # мұңды басқыш
put(13.3,pluck(130.8,.8),.25,mu);put(13.3,pluck(196,.8),.15,mu)
seq=[(0,392),(.5,494),(.75,587),(1.25,494),(1.5,440),(2,523),(2.25,659)]
for bar in(0,3):
    for o,f in seq:
        if o+bar<6.5:put(.1+o+bar,pluck(f/2,.7),.13,mu)
for k in range(9):
    if k*.75<6.4:put(.1+k*.75,pluck([98,131][k//2%2],.5),.17,mu)
amb=np.concatenate([noise(7.35,80,400)*.006,noise(DUR-7.35,80,400)*.006]);amb=np.pad(amb,(0,max(0,n-len(amb))))[:n]
for k in range(12):                                                                         # күндізгі құстар
    t=T(.09);f=3200+rng.random()*1500;put(7.9+k*.47+rng.random()*.2,np.sin(6.283*f*t+4*np.sin(6.283*28*t))*np.hanning(len(t)),.012)
e=np.convolve(np.abs(vo),np.ones(3000)/3000,'same');duck=1-.5*np.clip(e/.06,0,1)
m=vo*1.15+fx*.8+mu*duck+amb;m=np.tanh(m*1.1);m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
wavfile.write('out/mix.wav',R,(m/np.abs(m).max()*.92*32767).astype(np.int16))
