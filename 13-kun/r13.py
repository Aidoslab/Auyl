import sys;T_0=__import__('time').time();exec(open('s13.py').read());print('build',round(time.time()-T_0,1),flush=True)
# r13.py s SHOT:u,SHOT:u   |  r13.py v START STEP SHOT,SHOT
S.render.resolution_x=720;S.render.resolution_y=1280;c.samples=10;c.adaptive_threshold=.12;S.render.threads_mode='FIXED';S.render.threads=4
c.denoising_prefilter='FAST'
def go(s,f,p):
    g_=GRP.get(s,'city')=='city';c.use_adaptive_sampling=False;c.use_light_tree=not g_;c.samples=min(c.samples,8)
    a=time.time();setf(s,f);S.render.filepath=os.path.abspath(p);bpy.ops.render.render(write_still=True);print(p,round(time.time()-a,1),flush=True)
if sys.argv[1]=='s':
    for x in sys.argv[2].split(','):s,u=x.split(':');go(s,round(float(u)*DUR[s]*30),f'st/{s}_{u}.jpg')
elif sys.argv[1]=='p':
    S.render.resolution_x=270;S.render.resolution_y=480;c.samples=6;os.makedirs('pv',exist_ok=True)
    for s in sys.argv[2].split(','):
        for k in range(5):go(s,round(k/4*DUR[s]*30),f'pv/{s}{k}.jpg')
else:
    for s in sys.argv[4].split(','):
        os.makedirs('sh/'+s,exist_ok=True)
        for f in range(int(sys.argv[2]),round(DUR[s]*30)+1,int(sys.argv[3])):
            p=f'sh/{s}/{f:04d}.jpg'
            if not os.path.exists(p):go(s,f,p)
