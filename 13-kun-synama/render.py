import sys,os,time
T0=time.time();exec(open('scene.py').read());print('build',round(time.time()-T0,1),'tris',sum(len(m.polygons) for m in bpy.data.meshes),flush=True)
mode,w,spp,thr=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);S.render.resolution_x=w;S.render.resolution_y=w*16//9;c.samples=spp;c.adaptive_threshold=.12;S.render.threads_mode='FIXED';S.render.threads=thr
def go(t,p):
    a=time.time();setf(t);S.render.filepath=p;bpy.ops.render.render(write_still=True);print(p,round(time.time()-a,1),flush=True)
if mode=='s':
    for t in sys.argv[5].split(','):go(float(t),os.path.abspath(f'st/{float(t):05.1f}.jpg'))
else:
    a,z,st=map(int,sys.argv[5:8])
    for i in range(a,z,st):
        p=os.path.abspath(f'fr/{i:04d}.jpg')
        if not os.path.exists(p):go(i/30,p)
