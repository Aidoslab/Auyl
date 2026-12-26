const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/ov.html');await p.evaluate(()=>Promise.all(['Әқ','Кк','Aa'].map(s=>document.fonts.load('900 50px M',s))));fs.mkdirSync('ov',{recursive:true});
const L=process.argv[2].includes('-')?(([a,z])=>[...Array(z-a)].map((_,i)=>a+i))(process.argv[2].split('-').map(Number)):process.argv[2].split(',').map(Number);
for(const i of L){const d=await p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/png').split(',')[1]},i/30);fs.writeFileSync(`ov/${String(i).padStart(4,'0')}.png`,Buffer.from(d,'base64'))}await b.close()})()
