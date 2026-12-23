import * as THREE from 'three';
export const W=1080,H=1920;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
export const lin=(a,b,t)=>clamp((t-a)/(b-a));
export const outBack=x=>{x=clamp(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export const outExpo=x=>x>=1?1:x<=0?0:1-Math.pow(2,-10*x);
export const inCub=x=>{x=clamp(x);return x*x*x};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// smooth keyframes: rows [t, v0, v1, ...]; monotone-ish cubic hermite
export function keys(K){const n=K[0].length-1;return t=>{
  if(t<=K[0][0])return K[0].slice(1);const L=K.length-1;if(t>=K[L][0])return K[L].slice(1);
  let i=0;while(t>K[i+1][0])i++;const a=K[i],b=K[i+1],h=b[0]-a[0],u=(t-a[0])/h,o=[];
  for(let k=1;k<=n;k++){const d=(b[k]-a[k])/h;
    const sl=(j)=>{if(j<=0||j>=L)return 0;const d0=(K[j][k]-K[j-1][k])/(K[j][0]-K[j-1][0]),d1=(K[j+1][k]-K[j][k])/(K[j+1][0]-K[j][0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)};
    const m0=i==0?d*.6:sl(i),m1=i+1==L?d*.3:sl(i+1),u2=u*u,u3=u2*u;
    o.push((2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*h*m0+(-2*u3+3*u2)*b[k]+(u3-u2)*h*m1)}
  return o}}
// tileable fbm
export function noiseArr(N,oct=5,seed=1,base=4){const R=rng(seed),out=new Float32Array(N*N);let amp=1,tot=0,f=base;
  for(let o=0;o<oct;o++){const g=new Float32Array(f*f).map(()=>R());
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const fx=x/N*f,fy=y/N*f,ix=fx|0,iy=fy|0;let u=fx-ix,v=fy-iy;u=u*u*(3-2*u);v=v*v*(3-2*v);
      const a=g[iy*f+ix],b=g[iy*f+(ix+1)%f],c=g[((iy+1)%f)*f+ix],d=g[((iy+1)%f)*f+(ix+1)%f];
      out[y*N+x]+=amp*lerp(lerp(a,b,u),lerp(c,d,u),v)}
    tot+=amp;amp*=.5;f*=2}
  return out.map(v=>v/tot)}
export function texFrom(arr,N,fn,srgb=false,rep=1){const d=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++){const c=fn(arr[i],i%N,i/N|0);d[i*4]=c[0]*255;d[i*4+1]=c[1]*255;d[i*4+2]=c[2]*255;d[i*4+3]=255}
  const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t}
export function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}

export const renderer=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);renderer.toneMapping=THREE.NoToneMapping;renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const pm=new THREE.PMREMGenerator(renderer);
export function makeEnv(amb,panels){const s=new THREE.Scene();const back=new THREE.Mesh(new THREE.SphereGeometry(50,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{a:{value:new THREE.Color(...amb[0])},b:{value:new THREE.Color(...amb[1])}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.4,.7,p.y)),1.);}'}));s.add(back);
  for(const[p,sz,c]of panels){const m=new THREE.Mesh(new THREE.PlaneGeometry(...sz),new THREE.MeshBasicMaterial({color:new THREE.Color(...c),side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);s.add(m)}
  return pm.fromScene(s,.02).texture}

const HF={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
export let RS=1; let rtS,rtA,rtB,q1,q2,q3,q4,dofRT;
export function setup(scale=1,samples=4){RS=scale;const w=Math.round(W*scale),h=Math.round(H*scale);renderer.setSize(w,h,false);
  rtS=new THREE.WebGLRenderTarget(w,h,{...HF,depthBuffer:true,samples});rtS.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
  rtA=new THREE.WebGLRenderTarget(w,h,HF);
  dofRT=new THREE.WebGLRenderTarget(w>>1,h>>1,HF);
  q1=new THREE.WebGLRenderTarget(w>>2,h>>2,HF);q2=q1.clone();q3=new THREE.WebGLRenderTarget(w>>4,h>>4,HF);q4=q3.clone()}
const cam2=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fs=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fsS=new THREE.Scene();fsS.add(fs);fs.frustumCulled=false;
const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const M=(f,u,o={})=>new THREE.ShaderMaterial({vertexShader:V,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,...o});
function pass(m,rt){fs.material=m;renderer.setRenderTarget(rt);renderer.render(fsS,cam2)}
const mAdd=M('varying vec2 v;uniform sampler2D t;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(60.))*w,1.);}',{t:{value:null},w:{value:1}},{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,transparent:true});
const COC=`uniform float n,f,foc,ap;uniform sampler2D dt;float dep(vec2 p){float z=texture2D(dt,p).x;return n*f/(f-z*(f-n));}
float coc(vec2 p){float d=dep(p);return clamp(ap*abs(d-foc)/d,0.,1.);}`;
const U={dt:{value:null},n:{value:.1},f:{value:100},foc:{value:5},ap:{value:0}};
const mDof=M(`varying vec2 v;uniform sampler2D t;uniform vec2 px;${COC}
void main(){float c0=coc(v),d0=dep(v);vec3 s=vec3(0.);float w=0.;for(int i=0;i<48;i++){float r=sqrt((float(i)+.5)/48.),a=float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*r;vec2 p=v+o*px*22.;float c=coc(p);float di=dep(p);
 float use=di<d0?c:min(c,c0);float k=smoothstep(r-.12,r+.12,use+.02);vec3 q=min(texture2D(t,p).rgb,vec3(9.));k*=1.+dot(q,vec3(.04));s+=q*k;w+=k;}
gl_FragColor=vec4(w>0.01?s/w:texture2D(t,v).rgb,c0);}`,{...U,t:{value:null},px:{value:new THREE.Vector2()}});
const mBr=M('varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(t,v+o*px).rgb,vec3(30.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th*2.5,l),1.);}',{t:{value:null},px:{value:new THREE.Vector2()},th:{value:1}});
const mBl=M('varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-9;i<=9;i++){float k=exp(-float(i*i)/32.);s+=texture2D(t,v+d*float(i)).rgb*k;w+=k;}gl_FragColor=vec4(s/w,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
const mF=M(`varying vec2 v;uniform sampler2D t,df,b1,b2;uniform float ap,ex,bl,flash,seed,vig,sat,ca,fade;uniform vec3 fc,sh,hi;
vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 base(vec2 p){vec3 c=texture2D(t,p).rgb;if(ap>0.){vec4 d=texture2D(df,p);c=mix(c,d.rgb,smoothstep(.03,.14,d.a));}return c;}
void main(){vec2 c=v-.5;vec2 o=c*dot(c,c)*ca;vec3 x=vec3(base(v+o).r,base(v).g,base(v-o).b);
x+=(texture2D(b1,v).rgb*.55+texture2D(b2,v).rgb*.75)*bl;x*=ex;x+=fc*flash;
x*=1.-vig*smoothstep(.12,.75,dot(c*vec2(1.,.8),c*vec2(1.,.8))*2.2);
x=aces(x);float l=dot(x,vec3(.2126,.7152,.0722));x=mix(vec3(l),x,sat);x=mix(x*sh,x*hi,smoothstep(0.,.75,l))+ (sh-1.)*.02;
x=pow(max(x,0.),vec3(1./2.2));x+=(h(gl_FragCoord.xy+seed*61.7)-.5)*.035*(1.-l*.6);gl_FragColor=vec4(x*fade,1.);}`,
 {t:{value:null},df:{value:null},b1:{value:null},b2:{value:null},ap:{value:0},ex:{value:1},bl:{value:.5},flash:{value:0},seed:{value:0},vig:{value:.55},sat:{value:1.05},ca:{value:.012},fade:{value:1},fc:{value:new THREE.Color(1,1,1)},sh:{value:new THREE.Vector3(.93,.99,1.08)},hi:{value:new THREE.Vector3(1.05,1.0,.94)}});
// draw(t) -> {scene,camera,focus,aperture,exposure,bloom,flash,...}
export function frame(update,t,sub,shutter){
  renderer.setRenderTarget(rtA);renderer.setClearColor(0,1);renderer.clear();let o;const w=rtS.width,h=rtS.height;
  for(let k=0;k<sub;k++){o=update(t+(sub>1?(k/(sub-1)-.5)*shutter:0));
    const j=[(k+.5)/sub-.5,((k*7%sub)+.5)/sub-.5];o.camera.setViewOffset(w,h,j[0],j[1],w,h);
    renderer.setRenderTarget(rtS);renderer.setClearColor(0,1);renderer.clear();renderer.render(o.scene,o.camera);
    mAdd.uniforms.t.value=rtS.texture;mAdd.uniforms.w.value=1/sub;renderer.autoClear=false;pass(mAdd,rtA);renderer.autoClear=true}
  U.dt.value=rtS.depthTexture;U.n.value=o.camera.near;U.f.value=o.camera.far;U.foc.value=o.focus;U.ap.value=o.aperture||0;
  if(o.aperture>0){mDof.uniforms.t.value=rtA.texture;mDof.uniforms.px.value.set(1/W,1/H);pass(mDof,dofRT)}
  mBr.uniforms.t.value=rtA.texture;mBr.uniforms.px.value.set(1/w,1/h);mBr.uniforms.th.value=o.thresh||1.1;pass(mBr,q1);
  const B=(a,b)=>{mBl.uniforms.t.value=a.texture;mBl.uniforms.d.value.set(1.2/a.width,0);pass(mBl,b);mBl.uniforms.t.value=b.texture;mBl.uniforms.d.value.set(0,1.2/a.height);pass(mBl,a)};
  B(q1,q2);mBl.uniforms.t.value=q1.texture;mBl.uniforms.d.value.set(1/q3.width/4,0);pass(mBl,q3);B(q3,q4);
  const u=mF.uniforms;u.t.value=rtA.texture;u.df.value=dofRT.texture;u.b1.value=q1.texture;u.b2.value=q3.texture;u.ap.value=o.aperture||0;u.ex.value=o.exposure||1;u.bl.value=o.bloom??.5;u.flash.value=o.flash||0;u.seed.value=Math.round(t*24)%97;u.fade.value=o.fade??1;u.sat.value=o.sat??1.05;u.ca.value=o.ca??.012;
  u.fc.value.setRGB(...(o.flashColor||[1,1,1]));pass(mF,null);return o}
