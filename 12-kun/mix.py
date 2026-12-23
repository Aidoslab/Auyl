import wave,numpy as np
SR=44100;N=120*SR
def rd(n):
    w=wave.open(n);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
v=rd('v44.wav');o=np.zeros(N);cuts=[0,17.85,35.22,62.2,78.6,83,200];g=[0,1,13.5,1.2,1,2.2];off=0
for i in range(6):
    off+=g[i];s=v[int(cuts[i]*SR):int(cuts[i+1]*SR)];k=int((cuts[i]+off)*SR);s=s[:N-k];o[k:k+len(s)]+=s
e=np.convolve(np.abs(o),np.ones(4410)/4410,'same');g=1-.68*np.clip(e/.03,0,1);g=np.convolve(g,np.ones(11025)/11025,'same')
m=o+rd('mus.wav')[:N]*.40*g+rd('fx.wav')[:N]*.40
m/=max(1,abs(m).max()/.98)
w=wave.open('pre.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32000).astype('<i2').tobytes())
