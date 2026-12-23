q=open('../12-kun/sound.py').read()
q=q.replace('N=int(120*SR)','N=int(20*SR)').replace('while t<119:','while t<19.5:').replace('calm=85<t<89','calm=11.6<t<13.2').replace('k*b/2<118.5','k*b/2<19.5').replace('while t<118:','while t<19:')
i=q.index('CUT=');j=q.index('# sleigh');q=q[:i]+'''
for x in (5.2,9.4,11.65,13.45): add(fx,x-.22,whoosh(),.32)
for x in (.1,3.5,11.7,13.5,18.5): add(fx,x,pop(),.35)
add(fx,.1,boom(),.5);add(fx,9.4,boom(),.4)
for x in (9.5,13.5,18.5):
    for k,f in enumerate((880,1109,1319,1760)): add(fx,x+k*.09,bell(f),.14)
'''+q[j:]
exec(q)
v=__import__('wave').open('v.wav');v=np.frombuffer(v.readframes(v.getnframes()),np.int16)/32768.
o=np.zeros(N)
for a,b,d in((0,3.2,.2),(3.2,8.99,.25),(8.99,10.95,.5),(10.95,12.8,.7),(12.8,14.1,.7),(14.1,30,1.0)):
    s=v[int(a*SR):int(b*SR)].copy();m=60;s[:m]*=np.linspace(0,1,m);s[-m:]*=np.linspace(1,0,m);k=int((a+d)*SR);s=s[:N-k];o[k:k+len(s)]+=s
e=np.convolve(abs(o),np.ones(4410)/4410,'same');g=np.convolve(1-.68*np.clip(e/.03,0,1),np.ones(11025)/11025,'same')
x=o+np.tanh(mu[:N]*.9)*.4*g+np.tanh(fx[:N]*.9)*.4;x[-SR//2:]*=np.linspace(1,0,SR//2);x/=max(1,abs(x).max()/.98)
w=wave.open('pre.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32000).astype('<i2').tobytes())
