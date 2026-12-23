import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
import {FontLoader,Font} from 'three/addons/loaders/FontLoader.js';
import {TTFLoader} from 'three/addons/loaders/TTFLoader.js';
import {ImprovedNoise} from 'three/addons/math/ImprovedNoise.js';
import {clamp,lerp,ss,rng,noiseArr,texFrom,canvasTex} from './engine.js';
const P=new ImprovedNoise();export const pn=(x,y,z)=>P.noise(x,y,z);
export const fbm=(x,y,z,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*P.noise(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return s};
const N=512,n1=noiseArr(N,6,3,4),n2=noiseArr(N,5,9,16);
export const T={};
T.rough=texFrom(n1,N,(v,x,y)=>{const s=clamp(.62+(v-.5)*1.1+(n2[y*N+x]-.5)*.35);return[s,s,s]});
T.bump=texFrom(n2,N,(v,x,y)=>{const s=clamp(v*.6+n1[y*N+x]*.4);return[s,s,s]});
T.brush=texFrom(n1,N,(v,x,y)=>{const s=.5+.5*(n2[((y*7)%N)*N+(x>>5)]-.5)+.2*(v-.5);return[s,s,s]});
const rep=(t,a,b=a)=>{const c=t.clone();c.repeat.set(a,b);c.needsUpdate=true;return c};
export function metal(color,rough=.35,o={}){return new THREE.MeshStandardMaterial({color,metalness:1,roughness:rough*1.5,roughnessMap:rep(T.rough,o.rep||2),bumpMap:rep(T.bump,o.brep||6),bumpScale:o.bump??.22,envMapIntensity:o.env??1})}
export function matte(color,rough=.9,o={}){return new THREE.MeshStandardMaterial({color,metalness:0,roughness:rough,bumpMap:rep(T.bump,o.brep||3),bumpScale:o.bump??2,envMapIntensity:o.env??.6})}
export const glow=(r,g,b)=>new THREE.MeshBasicMaterial({color:new THREE.Color(r,g,b)});
export const mesh=(g,m,p,r,cast=true)=>{const x=new THREE.Mesh(g,m);if(p)x.position.set(...p);if(r)x.rotation.set(...r);x.castShadow=x.receiveShadow=cast;return x};
export const rbox=(w,h,d,r=.05,s=3)=>new RoundedBoxGeometry(w,h,d,s,r);
export const sprTex=canvasTex(128,128,(c)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.2,'rgba(255,255,255,.55)');g.addColorStop(.5,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
export const smokeTex=canvasTex(256,256,(c)=>{const im=c.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){const r=Math.hypot(x-128,y-128)/128,v=n1[(y*2)*N+x*2],a=clamp((1-r)*1.5)*clamp((v-.32)*2.4)*clamp((1-r)*3);const i=(y*256+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=a*255}c.putImageData(im,0,0)});
export function halo(r,g,b,s,o=1){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:sprTex,color:new THREE.Color(r,g,b),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:o,fog:false}));m.scale.setScalar(s);return m}
export function smoke(n,seed,box,size,color,op,add=false){const R=rng(seed),g=new THREE.Group();for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTex,color,opacity:op*(.6+R()*.6),transparent:true,depthWrite:false,rotation:R()*6.28,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));
  s.position.set((R()-.5)*box[0],R()*box[1],(R()-.5)*box[2]);const k=size*(.7+R()*.7);s.scale.set(k,k*.75,1);s.userData={x:s.position.x,v:(R()-.3)*.25,r:s.material.rotation,w:(R()-.5)*.12};g.add(s)}
  g.tick=t=>g.children.forEach(s=>{s.position.x=s.userData.x+s.userData.v*t;s.material.rotation=s.userData.r+s.userData.w*t});return g}
// ---------- text
let font;export async function loadFont(u){const b=await(await fetch(u)).arrayBuffer();font=new Font(new TTFLoader().parse(b))}
export function text3d(str,size,depth,mat,o={}){const g=new TextGeometry(str,{font,size,depth,curveSegments:8,bevelEnabled:true,bevelThickness:size*.035,bevelSize:size*.022,bevelSegments:3});g.computeBoundingBox();const b=g.boundingBox;g.translate(-(b.min.x+b.max.x)/2,o.base?-b.min.y:-(b.min.y+b.max.y)/2,-depth/2);
  if(o.fit){const k=o.fit/(b.max.x-b.min.x);g.scale(k,k,1)}
  const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/size*.5,(p.getY(i)+p.getZ(i))/size*.5);const m=mesh(g,mat);m.userData.w=b.max.x-b.min.x;return m}
export function rockGeo(seed,det=4,amp=.35,freq=1.3){const g=new THREE.IcosahedronGeometry(1,det),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=fbm(v.x*freq+seed*7,v.y*freq,v.z*freq,4),c=Math.abs(pn(v.x*2+seed,v.y*2,v.z*2));v.multiplyScalar(1+n*amp*2-c*amp*.6);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
export function gear(r,teeth,w,mat){const s=new THREE.Shape(),n=teeth*4;for(let i=0;i<n;i++){const a=(i+(i%4==1?-.15:i%4==2?.15:0))/n*6.283,q=(i%4==1||i%4==2)?r*1.0:r*.88;i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const sp=5,ri=r*.74,ro=r*.26;for(let k=0;k<sp;k++){const h=new THREE.Path(),a0=(k+.10)/sp*6.283,a1=(k+.90)/sp*6.283;h.absarc(0,0,ri,a0,a1,false);h.absarc(0,0,ro,a1-.12,a0+.12,true);h.closePath();s.holes.push(h)}
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelThickness:r*.015,bevelSize:r*.015,bevelSegments:2,curveSegments:24});g.translate(0,0,-w/2);return mesh(g,mat)}

