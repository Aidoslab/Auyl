const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message,e.stack.slice(0,300)));
await p.goto('file://'+__dirname+'/story.html');await p.evaluate(()=>Promise.all(['Әқ','Кк','Aa'].map(s=>document.fonts.load('900 50px M',s))));
const g=t=>p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.93).split(',')[1]},t).then(s=>Buffer.from(s,'base64'));
const[,,m,a,z]=process.argv;if(m=='s'){for(const t of a.split(','))fs.writeFileSync(`st/${String((+t).toFixed(1)).padStart(5,'0')}.jpg`,await g(+t))}
else{const f=spawn('ffmpeg',['-y','-loglevel','error','-threads','1','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',`part_${String(a).padStart(4,'0')}.mp4`],{stdio:['pipe','inherit','inherit']});for(let i=+a;i<+z;i++)if(!f.stdin.write(await g(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r))}
await b.close()})()
