import re
q=open('sound.py').read()
q=q.replace('N=int(120*SR)','N=int(20*SR)').replace('while t<119:','while t<19.5:').replace('calm=85<t<89','calm=5.3<t<8').replace('k*b/2<118.5','k*b/2<19.5').replace('while t<118:','while t<19:')
i=q.index('CUT=');j=q.index('# sleigh');q=q[:i]+'''
for x in (2.95,5.42,8.02,9.02,11.55,14.8): add(fx,x-.22,whoosh(),.32)
for x in (.1,.5,3,8.1,11.65,14.9,15.3,18.3): add(fx,x,pop(),.35)
w=np.arange(int(.4*SR))/SR;add(fx,3.95,np.sign(np.sin(2*np.pi*150*w))*np.exp(-w*5),.13);add(fx,6.25,boom(),.6)
for x in (8.55,9.1,15.8):
    for k,f in enumerate((880,1109,1319,1760)): add(fx,x+k*.09,bell(f),.15)
for k in range(8): add(fx,11.8+k*.11,pop(400+k*90),.2)
'''+q[j:]
exec(q)
v=__import__('wave').open('v.wav');v=np.frombuffer(v.readframes(v.getnframes()),np.int16)/32768.
o=np.zeros(N)
for a,b,d in((0,7.32,.3),(7.32,10.58,.7),(10.58,13.42,1.0),(13.42,30,1.4)):
    s=v[int(a*SR):int(b*SR)].copy();m=60;s[:m]*=np.linspace(0,1,m);s[-m:]*=np.linspace(1,0,m);k=int((a+d)*SR);s=s[:N-k];o[k:k+len(s)]+=s
e=np.convolve(abs(o),np.ones(4410)/4410,'same');g=np.convolve(1-.68*np.clip(e/.03,0,1),np.ones(11025)/11025,'same')
x=o+np.tanh(mu[:N]*.9)*.4*g+np.tanh(fx[:N]*.9)*.4;x[-SR//2:]*=np.linspace(1,0,SR//2);x/=max(1,abs(x).max()/.98)
w=wave.open('pre.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32000).astype('<i2').tobytes())
