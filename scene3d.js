// Нақты уақыттағы 3D: мата мен адам (басты экран) және кроссовка (айналдыру бөлімі)
import * as THREE from './vendor/three.module.min.js';

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const loader = new THREE.TextureLoader();
const tex = async (url, srgb, flip = true) => {
  const t = await loader.loadAsync(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = flip; t.anisotropy = 8; return t;
};
const pointer = { x: 0, y: 0 };
addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

// Студия жарығы: қараңғы бөлме және бірнеше жұмсақ жарық панелі
function studio(renderer, panels) {
  const room = new THREE.Scene(); room.background = new THREE.Color(0x0b0909);
  for (const [w, h, x, y, z, power] of panels) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(power, power * .97, power * .93), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  }
  const g = new THREE.PMREMGenerator(renderer), env = g.fromScene(room, .03).texture; g.dispose(); return env;
}

function stage(canvas, fov, draw, layout) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 1, .1, 60);
  let shown = false, frame = 0;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.6 : 1.75));
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); layout(w, h); once();
  };
  const tick = ms => { frame = 0; draw(ms / 1000); renderer.render(scene, camera); if (shown && !calm) once(); };
  const once = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const start = () => {
    new ResizeObserver(size).observe(canvas);
    new IntersectionObserver(e => { shown = e[e.length - 1].isIntersecting; if (shown) once(); }).observe(canvas);
    if (calm) addEventListener('scroll', once, { passive: true });
    size();
  };
  return { renderer, scene, camera, start, once };
}

async function hero() {
  const box = $('home'), group = new THREE.Group(), time = { value: 0 }, light = { value: new THREE.Vector2() };
  let words, man, fabric, base = 0, sx = 0, sy = 0;
  const s = stage($('heroCanvas'), 32, t => {
    const p = clamp(-box.getBoundingClientRect().top / box.offsetHeight);
    sx += (pointer.x - sx) * .05; sy += (pointer.y - sy) * .05;
    time.value = calm ? 4 : t;
    const idle = calm ? 0 : Math.sin(t * .5) * .05;
    group.rotation.y = sx * .2 + idle; group.rotation.x = sy * .04;
    group.position.y = base - p * .5;
    words.position.x = -sx * .22; words.position.y = words.userData.y + p * 1.6;
    light.value.set(sx * 1.2 + idle * 6, -sy);
    s.camera.position.set(sx * .3, -sy * .12, 10 - p * 2.2); s.camera.lookAt(0, 0, 0);
  }, (w, h) => {
    const vh = 2 * 10 * Math.tan(16 * Math.PI / 180), vw = vh * w / h, wide = w / h > 1.05;
    const size = vh * (wide ? .93 : .74); man.scale.setScalar(size);
    base = -vh / 2 + size / 2 - .12;
    fabric.scale.set(Math.max(1, vw / 12), 1, 1);
    paint(words, wide, vw * 1.06, vh);
  });
  s.scene.environment = studio(s.renderer, [[5, 9, -7, 3, 5, 9], [2, 9, 8, 1, 3, 12], [9, 2, 0, 8, 1, 5]]);

  // Мата: толқыны шейдерде есептеледі, жарық нақты физикалық материалмен түседі
  const cloth = new THREE.MeshPhysicalMaterial({ color: 0x7d1322, roughness: .5, sheen: .45, sheenRoughness: .4, sheenColor: 0xa01c30, side: THREE.DoubleSide });
  cloth.onBeforeCompile = sh => {
    sh.uniforms.uT = time;
    sh.vertexShader = `uniform float uT;
      float fold(vec2 p){ float t=uT*.35;
        vec2 q=p+vec2(sin(p.y*.55+t)*.7, cos(p.x*.4-t*.8)*.5);
        float a=q.x*1.25+q.y*.5;
        return sin(a+t)*.42+sin(a*2.1-t*1.3+q.y*.6)*.17+sin(a*3.9+q.y*1.4+t*1.7)*.055+sin(q.y*1.1-q.x*.5+t)*.22; }
      ` + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `float h0=fold(position.xy), e=.03;
        vec3 objectNormal=normalize(vec3((h0-fold(position.xy+vec2(e,0.)))/e,(h0-fold(position.xy+vec2(0.,e)))/e,1.));`)
      .replace('#include <begin_vertex>', 'vec3 transformed=position+vec3(0.,0.,h0);');
  };
  fabric = new THREE.Mesh(new THREE.PlaneGeometry(17, 11, 260, 160), cloth); fabric.position.z = -3; s.scene.add(fabric);

  words = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false }));
  words.position.z = -.9; words.userData.y = 0; s.scene.add(words);

  // Адам: нақты фото, тереңдік картасы арқылы көлемге айналған
  const [photo, depth] = await Promise.all([tex('3d/man.webp', true), tex('3d/man-depth.png'), document.fonts.load('700 200px "Roboto Condensed"').catch(() => {})]);
  const ratio = photo.image.width / photo.image.height;
  man = new THREE.Mesh(new THREE.PlaneGeometry(ratio, 1, 120, 220), new THREE.ShaderMaterial({
    transparent: true, uniforms: { map: { value: photo }, dep: { value: depth }, L: light },
    vertexShader: 'uniform sampler2D dep; varying vec2 u; void main(){ u=uv; vec3 p=position; p.z+=(texture2D(dep,uv).r-.5)*.17; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    fragmentShader: `uniform sampler2D map,dep; uniform vec2 L; varying vec2 u;
      void main(){ vec4 c=texture2D(map,u); if(c.a<.01) discard; vec2 e=vec2(.012,.006);
        vec2 n=vec2(texture2D(dep,u-vec2(e.x,0.)).r-texture2D(dep,u+vec2(e.x,0.)).r, texture2D(dep,u-vec2(0.,e.y)).r-texture2D(dep,u+vec2(0.,e.y)).r);
        c.rgb*=clamp(.96+dot(n,L)*2.4,.55,1.5); c.rgb*=mix(.35,1.,smoothstep(0.,.3,u.y));
        gl_FragColor=c;
        #include <colorspace_fragment>
      }`,
  }));
  group.add(man); s.scene.add(group);
  s.start(); box.classList.add('live');
}

function paint(mesh, wide, vw, vh) {
  const c = document.createElement('canvas'), W = c.width = 2048, H = c.height = wide ? 620 : 1500, x = c.getContext('2d');
  x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
  const line = (t, left, width, y) => { x.font = '700 400px "Roboto Condensed","Arial Narrow",sans-serif'; const k = width / x.measureText(t).width; x.font = `700 ${400 * k}px "Roboto Condensed","Arial Narrow",sans-serif`; x.fillText(t, left, y); };
  if (wide) { line('AIDOS', 50, 790, 480); line('STORE', 1208, 790, 480); } else { line('AIDOS', 90, 1868, 700); line('STORE', 90, 1868, 1440); }
  mesh.material.map?.dispose(); mesh.material.map = new THREE.CanvasTexture(c); mesh.material.map.colorSpace = THREE.SRGBColorSpace; mesh.material.map.anisotropy = 8; mesh.material.needsUpdate = true;
  mesh.scale.set(vw, vw * H / W, 1); mesh.userData.y = wide ? vh * .1 : vh * .5 - vw * H / W * .5 - vh * .1;
}

async function shoe() {
  const box = $('shoe'), panels = [...box.querySelectorAll('.panel')], spin = new THREE.Group(), pose = new THREE.Group();
  // әр кезең: айналу Y, X, Z, масштаб
  const keys = [[-.5, .16, 0, 1], [1.05, .3, .12, 1.08], [2.75, -.32, -.2, 1.04], [5.75, .22, 0, 1.02]];
  let wide = true, drag = 0, vel = 0, down = null, kick = 0, prog = 0, vh = 1, vw = 1, shade;
  const s = stage($('shoeCanvas'), 28, t => {
    const r = box.getBoundingClientRect(), target = clamp(-r.top / (r.height - innerHeight));
    prog += (target - prog) * (calm ? 1 : .12);
    const f = prog * (keys.length - 1), i = Math.min(keys.length - 2, Math.floor(f)), k = ease(f - i), v = keys[i].map((a, n) => mix(a, keys[i + 1][n], k));
    if (!down) { drag += vel; vel *= .94; }
    kick *= .93;
    pose.rotation.set(v[1], v[0] + drag + kick + (calm ? 0 : Math.sin(t * .6) * .06), v[2], 'ZXY');
    spin.scale.setScalar(v[3] * (wide ? Math.min(vw * .27, vh * .5) : vw * .46));
    spin.position.set(wide ? vw * .2 : 0, (wide ? 0 : vh * .17) + (calm ? 0 : Math.sin(t * 1.1) * .03), 0);
    shade.position.set(spin.position.x, spin.position.y - spin.scale.x * .72, 0); shade.scale.set(spin.scale.x * 2.7, spin.scale.x * .5, 1);
    const at = Math.round(prog * (panels.length - 1)); panels.forEach((p, n) => p.classList.toggle('on', n === at));
  }, (w, h) => { wide = w > 860; vh = 2 * 8 * Math.tan(14 * Math.PI / 180); vw = vh * w / h; });
  s.camera.position.z = 8;
  s.scene.environment = studio(s.renderer, [[6, 5, -4, 7, 4, 9], [3, 7, 8, 2, 3, 8], [8, 1.5, 0, -2, 8, 3], [3, 6, -8, 1, -3, 12]]);
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 5, 5); s.scene.add(key);

  const [geo, orm, normal, street, midnight, beach] = await Promise.all([fetch('3d/shoe.json').then(r => r.json()),
    tex('3d/shoe-orm.jpg', false, false), tex('3d/shoe-normal.jpg', false, false), ...['street', 'midnight', 'beach'].map(n => tex(`3d/shoe-${n}.jpg`, true, false))]);
  const maps = { street, midnight, beach }, raw = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(raw(geo.pos)), 3, true));
  g.setAttribute('normal', new THREE.BufferAttribute(new Int16Array(raw(geo.nor)), 3, true));
  g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(raw(geo.uv)), 2, true));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(raw(geo.idx)), 1));
  const mat = new THREE.MeshStandardMaterial({ map: street, roughnessMap: orm, metalnessMap: orm, aoMap: orm, normalMap: normal, normalScale: new THREE.Vector2(1, -1), metalness: 1, roughness: 1 });
  pose.add(new THREE.Mesh(g, mat)); spin.add(pose); s.scene.add(spin);

  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(20,2,5,.75)'); gr.addColorStop(1, 'rgba(20,2,5,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false })); shade.renderOrder = -1; s.scene.add(shade);

  const cv = $('shoeCanvas');
  cv.addEventListener('pointerdown', e => { down = e.clientX; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (down === null) return; vel = (e.clientX - down) * .008; drag += vel; down = e.clientX; if (calm) s.once(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { down = null; if (calm) vel = 0; });
  $('colors').addEventListener('click', e => {
    const b = e.target.closest('[data-color]'); if (!b) return;
    mat.map = maps[b.dataset.color]; if (!calm) kick = -Math.PI * 2;
    for (const o of $('colors').children) o.setAttribute('aria-pressed', o === b); s.once();
  });
  box.classList.add('live'); s.start();
}

// 3D іске қосылмаса, бетте кәдімгі фотолар қалады
hero().catch(e => console.warn('hero 3D', e));
shoe().catch(e => console.warn('shoe 3D', e));
