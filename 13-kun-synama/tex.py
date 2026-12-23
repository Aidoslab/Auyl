from PIL import Image,ImageDraw
import math
W,H=1024,512;S=1
im=Image.new('RGB',(W,H),(112,14,32));d=ImageDraw.Draw(im);G=(226,168,62);C=(245,228,190)
for y in(0,H-34):d.rectangle([0,y,W,y+34],fill=G);d.rectangle([0,y+12,W,y+22],fill=(112,14,32))
def sp(cx,cy,sx,sy,col,w):
    p=[]
    for i in range(90):
        a=i/89*math.pi*2.6;r=92*(1-i/89*.8);p.append((cx+sx*(r*math.sin(a)),cy+sy*(-r*math.cos(a))))
    for x,y in p:d.ellipse([x-w,y-w,x+w,y+w],fill=col)
for k in range(2):
    x=256+k*512
    for s in(-1,1):
        sp(x+s*108,H/2-28,s,1,G,17)
        d.line([(x,H-60),(x+s*20,H/2+10),(x+s*108,H/2-120)],fill=G,width=30,joint='curve')
    d.polygon([(x,H/2-70),(x+34,H/2-20),(x,H/2+30),(x-34,H/2-20)],fill=C)
for k in range(3):
    x=k*512;d.polygon([(x,90),(x+52,H/2),(x,H-90),(x-52,H/2)],fill=G);d.polygon([(x,150),(x+28,H/2),(x,H-150),(x-28,H/2)],fill=(112,14,32))
im.save('tex/orn.png')
f=Image.new('RGB',(600,300),(0,150,180));d=ImageDraw.Draw(f);d.ellipse([240,70,360,190],fill=(255,205,50))
for i in range(24):
    a=i/24*6.283;d.line([(300+70*math.cos(a),130+70*math.sin(a)),(300+92*math.cos(a),130+92*math.sin(a))],fill=(255,205,50),width=7)
d.arc([215,110,385,235],20,160,fill=(255,205,50),width=14)
for y in range(10,300,40):d.ellipse([20,y,46,y+26],outline=(255,205,50),width=6)
f.save('tex/flag.png')
