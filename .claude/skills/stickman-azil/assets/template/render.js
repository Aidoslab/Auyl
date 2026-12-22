// node render.js          → барлық кадр → out/video.mp4 (дыбыссыз)
// node render.js sheet    → out/sheet.jpg, 24 кадр бір бетте
// node render.js 1.2 5.6  → out/stills.jpg, тек сол сәттер, ірі
let pw;try{pw=require('playwright')}catch{console.error('playwright жоқ: npm i playwright && npx playwright install chromium');process.exit(1)}
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),ff=a=>execFileSync('ffmpeg',['-v','error','-y',...a]);
const O=path.join(__dirname,'out'),A=process.argv.slice(2),FPS=30;
const DUR=+/DUR=([\d.]+)/.exec(fs.readFileSync(O+'/timeline.js','utf8'))[1];
const sheet=A[0]=='sheet',ts=sheet?Array.from({length:24},(_,i)=>(i+.5)*DUR/24):A.map(Number),still=ts.length>0;
if(ts.some(t=>!(t>=0&&t<=DUR))){console.error(`уақыт 0…${DUR} аралығында болсын`);process.exit(1)}
const dir=path.join(O,still?'stills':'frames');fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const list=still?ts:Array.from({length:Math.round(DUR*FPS)},(_,i)=>i/FPS);
(async()=>{const b=await pw.chromium.launch();let k=0;
 await Promise.all(Array.from({length:Math.min(4,list.length)},async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error('Сахнада қате:',e.message);process.exit(1)});await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>ready);
  while(k<list.length){const i=k++,u=await p.evaluate(t=>shot(t),list[i]);fs.writeFileSync(`${dir}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'))}}));
 await b.close();
 if(still){const n=list.length,cols=sheet?8:Math.min(4,n);ff(['-i',dir+'/%04d.jpg','-vf',`scale=${sheet?270:480}:-1,tile=${cols}x${Math.ceil(n/cols)}`,'-frames:v','1',O+(sheet?'/sheet.jpg':'/stills.jpg')]);console.log(O+(sheet?'/sheet.jpg':'/stills.jpg'))}
 else ff(['-framerate',String(FPS),'-i',dir+'/%04d.jpg','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',O+'/video.mp4'])})().catch(e=>{console.error(e.message);process.exit(1)});
