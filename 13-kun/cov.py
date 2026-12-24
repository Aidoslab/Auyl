exec(open('s13.py').read())
S.render.resolution_x=1080;S.render.resolution_y=1920;c.use_adaptive_sampling=False;c.use_light_tree=False;c.samples=24;S.render.threads_mode='FIXED';S.render.threads=4
setf('gate',240);S.render.filepath=os.path.abspath('st/cover.png');S.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
