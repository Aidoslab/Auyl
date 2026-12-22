// node render.js            → out/frames + out/video.mp4 (дыбыссыз)
// node render.js 1.2 5.6 …  → тек сол сәттердің кадры
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const FPS=30,DUR=14.2,ts=process.argv.slice(2).map(Number),dir=path.join(__dirname,'out',ts.length?'stills':'frames');fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const env=fs.existsSync(__dirname+'/assets/env.json')?fs.readFileSync(__dirname+'/assets/env.json','utf8'):'[]';
(async()=>{const b=await chromium.launch(),n=Math.round(FPS*DUR),jobs=ts.length?ts.map(t=>[t,`${t.toFixed(2)}.jpg`]):Array.from({length:n},(_,i)=>[i/FPS,`${String(i).padStart(4,'0')}.jpg`]);let k=0;
 await Promise.all(Array.from({length:4},async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+__dirname+'/index.html');await p.evaluate(e=>{ENV=e;return ready},JSON.parse(env));
  while(k<jobs.length){const[t,f]=jobs[k++];const u=await p.evaluate(t=>shot(t),t);fs.writeFileSync(path.join(dir,f),Buffer.from(u.split(',')[1],'base64'))}}));
 await b.close();
 if(!ts.length)execFileSync('ffmpeg',['-v','error','-y','-framerate',FPS,'-i',dir+'/%04d.jpg','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',path.join(__dirname,'out/video.mp4')])})();
