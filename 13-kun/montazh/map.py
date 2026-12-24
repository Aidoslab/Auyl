import os
S=[(5.2,'../k13/fr',0),(9.6,'../k13/fr',156),(20.6,'../e13/sh/ring',0),(26.1,'../e13/sh/hotel1',0),(31.1,'../e13/sh/hotel2',0),(36.1,'../e13/sh/tow1',0),(43.1,'../e13/sh/tow2',0),(46.3,'../e13/sh/ment',0),(52.8,'../e13/sh/metro',0),(55.8,'../e13/sh/tunnel',0),(59.8,'../e13/sh/hatch',0),(68.4,'../e13/sh/bunk',0),(76.9,'../e13/sh/gate',0),(83.77,'../k13/fr',396),(90,'../e13/sh/fin',0)]
a=0;L=[]
for z,d,s in S:
    z=round(z*30)
    for i in range(a,z):L.append(f"{d}/{i-a+s:04d}.jpg")
    a=z
if __name__=='__main__':
    m=sorted({x for x in L if not os.path.exists(x)});print(len(L),'missing',len(m),m[:1],m[-1:])
    for k in range(3):open(f'l{k}.txt','w').write(''.join(f"file '{x}'\n" for x in L[k*900:(k+1)*900]))
