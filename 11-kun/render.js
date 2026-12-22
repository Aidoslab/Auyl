const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/scene.html');await p.evaluate(()=>Promise.all(['Әқ','Кк','Aa'].map(s=>document.fonts.load('900 50px M',s))));
const g=t=>p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]},t).then(s=>Buffer.from(s,'base64'));
if(process.argv[2]=='s'){for(const t of [1,5.5])fs.writeFileSync(`s${t}.jpg`,await g(t))}
else{const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','anime_qala_ulgi.mp4'],{stdio:['pipe','inherit','inherit']});for(let i=0;i<210;i++)if(!f.stdin.write(await g(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})()
