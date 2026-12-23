// node render.mjs still <scale> <sub> t1 t2 ...   |   node render.mjs seq <from> <to> <sub> <outdir>
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const root=path.dirname(new URL(import.meta.url).pathname),mime={'.js':'text/javascript','.html':'text/html','.json':'application/json','.jpg':'image/jpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURI(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const port=srv.address().port,b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('console',m=>{const t=m.text();if(!/GPU stall|GL Driver/.test(t))console.log('>',t.slice(0,600))});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${port}/page.html`);await p.waitForFunction('window.ready',{timeout:20000});
const FAST=[[200,240],[355,392],[555,590],[672,695],[806,1036],[1036,1140]];
const [mode,...a]=process.argv.slice(2);const save=(f,d)=>fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));
if(mode=='still'){const[s,sub,...ts]=a;await p.evaluate(s=>F.init(s,4),+s);const o=process.env.OUT||'./stills';fs.mkdirSync(o,{recursive:true});for(const t of ts){const t0=Date.now();save(`${o}/${(+t).toFixed(2).padStart(5,'0')}.jpg`,await p.evaluate(([t,s])=>F.render(t,s),[+t,+sub]));console.log(t,Date.now()-t0,'ms')}}
else{const[from,to,sub,dir]=a;fs.mkdirSync(dir,{recursive:true});await p.evaluate(()=>F.init(1,4));for(let n=+from;n<+to;n++){const f=`${dir}/${String(n).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;save(f+'.tmp',await p.evaluate(([t,s])=>F.render(t,s,.95),[(n+.5)/24,FAST.some(([a,b])=>n>=a&&n<b)?Math.max(12,+sub):+sub]));fs.renameSync(f+'.tmp',f)}}
await b.close();srv.close();
