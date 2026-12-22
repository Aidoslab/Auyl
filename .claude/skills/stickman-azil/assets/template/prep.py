"""story/lines.json + voice/<id>.mp3 → out/timeline.js (сөз таймингі, ерін үшін қаттылық) + out/voice.wav
Дауыс файлы жоқ реплика ДРАФТ болады: ұзақтығы әріп санымен шамаланады, дыбысы жоқ — кадрларды кредит жұмсамай тексеруге болады."""
import json,os,re,subprocess,wave,sys
import numpy as np
R=44100;D=os.path.dirname(os.path.abspath(__file__));os.makedirs(D+'/out',exist_ok=True)
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(R),'-'],capture_output=True,check=True).stdout,np.float32).copy()
def rms(x,n=2205):
    x=x[:max(1,len(x)//n)*n];x=np.pad(x,(0,max(0,n-len(x))));return np.sqrt((x.reshape(-1,n)**2).mean(1)+1e-12)
S=json.load(open(D+'/story/lines.json',encoding='utf8'));out=[];clips=[];cur=.15;draft=[];ids=set()
for l in S['lines']:
    assert l['id'] not in ids,'қайталанған id '+l['id'];ids.add(l['id'])
    pages=[p.split() for p in l['text'].split('|')];words=sum(pages,[]);pg=[i for i,p in enumerate(pages) for _ in p];
    if max(sum(len(w)+1 for w in p) for p in pages)>36 and not l.get('pos','low').startswith('stack'):print(f"ТЕКСЕР {l['id']}: субтитр ұзын — text ішіне «|» қойып бетке бөл")
    wt=[len(re.sub(r'\W','',w))+1.2+(2.5 if re.search(r'[.…!?,]$',w) else 0) for w in words]
    p=next((f"{D}/voice/{l['id']}{e}" for e in('.mp3','.wav','.m4a') if os.path.exists(f"{D}/voice/{l['id']}{e}")),None)
    at=l.get('at') if l.get('at') is not None else cur+l.get('gap',.35 if out else 0)
    if p:
        x=load(p);r=rms(x,441);on=np.where(r>r.max()*.03)[0];v0,v1=on[0]*.01,min(len(x)/R,(on[-1]+1)*.01)
        x*=l.get('gain',1)*.12/np.percentile(rms(x[int(v0*R):int(v1*R)]),75)
    else: x=None;v0,v1=0,sum(wt)*.072;draft.append(l['id'])
    if l.get('words') and p:
        q=l['words'];assert len(q)==2*len(words),f"{l['id']}: words саны {len(q)}, керегі {2*len(words)} (әр сөзге басы, соңы)"
        w=[[words[i],q[2*i],q[2*i+1]] for i in range(len(words))]
    else:
        c=np.concatenate([[0],np.cumsum(wt)])/sum(wt);w=[[words[i],v0+c[i]*(v1-v0),v0+c[i+1]*(v1-v0)-.04] for i in range(len(words))]
    if p:
        f=rms(x);L=np.percentile(f,75)
        for t,a,b in w:
            k=f[int(a/.05):max(int(a/.05)+1,int(b/.05))]
            if len(k) and k.max()<L*.22 and len(t)>2:print(f"ТЕКСЕР {l['id']}: «{t}» тым ақырын ({20*np.log10(k.max()/L):.0f} dB) — осы репликаны қайта дауыстандыр")
    cur=at+(v1 if p else v1);clips.append((at,x))
    out.append(dict(id=l['id'],pos=l.get('pos','low'),y=l.get('y'),end=l.get('end'),a=round(at+w[0][1],3),b=round(at+w[-1][2],3),w=[[t.upper(),round(at+a,3),round(at+b,3),pg[i]] for i,(t,a,b) in enumerate(w)]))
dur=S.get('dur') or round(cur+S.get('tail',1.2),2)
if cur>dur:sys.exit(f'дауыс {cur:.2f} с-та бітеді, ал ролик {dur} с')
for i,o in enumerate(out):
    nx=out[i+1]['a']-.13 if i+1<len(out) else dur-.2
    if o['end'] is None:o['end']=round(min(nx,o['b']+.9),3)
    if i and o['a']<out[i-1]['b']-.02:print(f"ТЕКСЕР {o['id']}: алдыңғы репликаға мініп тұр")
    if o['y'] is None:del o['y']
n=int(dur*R);v=np.zeros(n)
for at,x in clips:
    if x is None:continue
    f=min(500,len(x)//4);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int(at*R);x=x[:n-i];v[i:i+len(x)]+=x
if v.any():
    e=np.array([np.sqrt(np.mean(v[int(i/30*R):int((i+1)/30*R)]**2)) for i in range(int(dur*30))]);env=np.clip(e/np.percentile(e[e>.01],88),0,1).round(3).tolist()
else:env=[]
# драфт реплика тұсында ерін қаттылыққа қарамай қимылдасын
for o in out:
    if o['id'] in draft and env:
        for i in range(int(o['a']*30),min(len(env),int(o['b']*30)+1)):env[i]=.8
open(D+'/out/timeline.js','w',encoding='utf8').write(f'const DUR={dur};\nconst LINES={json.dumps(out,ensure_ascii=False)};\nconst ENV={json.dumps(env)};\n')
np.save(D+'/out/voice.npy',v.astype(np.float32))
for o in out:print(o['id'],f"{o['a']:.2f}–{o['b']:.2f}",' '.join(w[0] for w in o['w']),'(ДРАФТ)' if o['id'] in draft else '')
print('Ұзақтығы',dur,'с')
