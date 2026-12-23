import json
w=json.load(open('audio/words.json'))
# (src_from, src_to, dst_start): voice segments re-spaced to 60 s
S=[(0,1.04,.9),(1.04,2.36,2.3),(2.36,4.3,4.1),(4.3,6.44,6.7),(6.44,7.85,9.7),(7.85,9.42,11.4),(9.42,11.8,13.3),(11.8,13.08,16.5),(13.08,14.82,18.0),(14.82,17.3,20.1),(17.3,21.69,23.3),(21.69,24.04,29.2),(24.04,25.615,33.95),(25.615,30.03,35.7),(30.03,32.26,40.5),(32.26,34.58,43.5),(34.58,37.72,46.4),(37.72,40.18,50.9),(40.18,42.19,54.2),(42.19,43.3,56.7)]
out=[];cur=[]
def flush():
    global cur
    if cur:out.append(cur);cur=[]
for a,b,d in S:
    for x in w:
        if a-.01<=x['start']<b-.01 and x['text']!='—':
            t=x['text'];e=dict(w=t,a=round(x['start']-a+d,3),b=round(x['end']-a+d,3))
            if cur and (len(cur)>=4 or sum(len(q['w'])+1 for q in cur)+len(t)>21):flush()
            cur.append(e)
            if t[-1] in '.,:!?':flush()
    flush()
json.dump(dict(seg=S,caps=out),open('src/timing.json','w'),ensure_ascii=False)
for c in out:print(c[0]['a'],c[-1]['b'],' '.join(q['w'] for q in c))
