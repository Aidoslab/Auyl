exec(open('s13.py').read())
from bpy_extras.object_utils import world_to_camera_view as W
import json
out=[];S.render.resolution_x=720;S.render.resolution_y=1280
pts=[(i,Vector(h)) for i,h in enumerate(HOUSES) if math.hypot(h[0],h[1]-PY)<85]
for f in range(0,331,3):
    setf('ring',f);bpy.context.view_layer.update();r=[]
    for i,p in pts:
        a=W(S,co,p)
        if a.z>0 and -.1<a.x<1.1:r.append((i,round(a.x*1080),round((1-a.y)*1920),round(a.z,1)))
    out.append(r)
json.dump(dict(f=out,h=[list(h) for h in HOUSES]),open('proj.json','w'))
