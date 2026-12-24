import sys;sys.path.insert(0,'pylib')
from fontTools.ttLib import TTFont;from fontTools.merge import Merger
D='../anime/node_modules/@fontsource/montserrat/files/montserrat-';P=[]
for k in('latin','cyrillic','cyrillic-ext'):
    f=TTFont(D+k+'-900-normal.woff2');f.flavor=None
    for t in('GSUB','GPOS','GDEF'):
        if t in f:del f[t]
    f.save(k+'.ttf');P.append(k+'.ttf')
m=Merger().merge(P);m.save('M.ttf');c=m.getBestCmap();print([x for x in 'АӘБВГҒДЕЖЗИЙКҚЛМНҢОӨПРСТУҰҮФХҺЦЧШЩЫІЭЮЯabcxyz0189_.@' if ord(x) not in c])
