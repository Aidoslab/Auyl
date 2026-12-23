// Ортақ 3D құралдар және кроссовка бөлімі. Дүкеннің іші store3d.js файлында.
import * as THREE from './vendor/three.module.min.js';

export const $ = id => document.getElementById(id);
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = t => t * t * (3 - 2 * t);
const loader = new THREE.TextureLoader();
export const tex = async (url, srgb, flip = true) => {
  const t = await loader.loadAsync(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = flip; t.anisotropy = 8; return t;
};
export const pointer = { x: 0, y: 0 };
addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

// Студия жарығы: қараңғы бөлме және бірнеше жұмсақ жарық панелі
export function studio(renderer, panels) {
  const room = new THREE.Scene(); room.background = new THREE.Color(0x0b0909);
  for (const [w, h, x, y, z, power] of panels) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(power, power * .97, power * .93), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  }
  const g = new THREE.PMREMGenerator(renderer), env = g.fromScene(room, .03).texture; g.dispose(); return env;
}

export function stage(canvas, fov, draw, layout, alpha = true) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, 1, .1, 60);
  let shown = false, frame = 0, quality = 1, slow = 0, last = 0;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.6 : 1.75) * quality);
    renderer.setSize(w, h, false); camera.aspect = w / h; layout(w, h); camera.updateProjectionMatrix(); once();
  };
  const tick = ms => {
    frame = 0;
    // Құрылғы үлгермесе, сапаны біртіндеп төмендетеміз
    const gap = ms - last; last = ms; if (gap < 400) slow = slow * .95 + gap * .05;
    if (slow > 30 && quality > .7) { quality *= .82; slow = 0; size(); }
    draw(ms / 1000); renderer.render(scene, camera); if (shown && !calm) once(); };
  const once = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const start = () => {
    new ResizeObserver(size).observe(canvas);
    new IntersectionObserver(e => { shown = e[e.length - 1].isIntersecting; if (shown) once(); }).observe(canvas);
    if (calm) addEventListener('scroll', once, { passive: true });
    size();
  };
  return { renderer, scene, camera, start, once };
}

// Логотип сызықтары (бірінші сызық: ілгіштің ілмегі)
export const LOGO = ['M42 22V12Q42 3 50 -1Q60 -6 57 -17Q53 -29 41 -27Q31 -24 31 -14', 'M0 100L42 22L84 100M15 72H69', 'M114 22V100', 'M144 22H166Q205 22 205 61Q205 100 166 100H144Z', 'M301 61A39 39 0 1 1 223 61A39 39 0 1 1 301 61Z', 'M372 36Q362 22 346 22Q322 22 322 41Q322 58 347 61Q374 64 374 81Q374 100 347 100Q328 100 319 86'];

export const LOGO_STORE = [['M52 36Q42 22 26 22Q2 22 2 41Q2 58 27 61Q54 64 54 81Q54 100 27 100Q8 100 -1 86', 1], ['M0 22H64M32 22V100', 85], ['M78 61A39 39 0 1 1 0 61A39 39 0 1 1 78 61Z', 172], ['M0 100V22H30Q54 22 54 44Q54 66 30 66H0M30 66L56 100', 265], ['M50 22H0V100H50M0 61H44', 359]];

// Мата: толқыны шейдерде есептеледі, жарық нақты физикалық материалмен түседі
export function cloth(time) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0x8a1626, roughness: .5, sheen: .45, sheenRoughness: .4, sheenColor: 0xa01c30, side: THREE.DoubleSide });
  m.onBeforeCompile = sh => {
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
  return m;
}

const raw = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer;
export function geometry(d, float) {
  const g = new THREE.BufferGeometry(), F = Float32Array, set = (n, A, k) => g.setAttribute(n, new THREE.BufferAttribute(new A(raw(d[n === 'position' ? 'pos' : n === 'normal' ? 'nor' : 'uv'])), k, !float));
  set('position', float ? F : Int16Array, 3); set('normal', float ? F : Int16Array, 3); set('uv', float ? F : Uint16Array, 2);
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(raw(d.idx)), 1)); return g;
}
let kit;
export const shoeAssets = () => kit ||= Promise.all([fetch('3d/shoe.json').then(r => r.json()), tex('3d/shoe-orm.jpg', false, false), tex('3d/shoe-normal.jpg', false, false), ...['street', 'midnight', 'beach'].map(n => tex(`3d/shoe-${n}.jpg`, true, false))])
  .then(([geo, orm, normal, street, midnight, beach]) => { const maps = { street, midnight, beach }; return { maps, geometry: geometry(geo), material: c => new THREE.MeshStandardMaterial({ map: maps[c], roughnessMap: orm, metalnessMap: orm, aoMap: orm, normalMap: normal, normalScale: new THREE.Vector2(1, -1), metalness: 1, roughness: 1 }) }; });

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

  const kit = await shoeAssets(), maps = kit.maps, mat = kit.material('street');
  pose.add(new THREE.Mesh(kit.geometry.clone(), mat)); spin.add(pose); s.scene.add(spin);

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
import('./store3d.js').then(m => m.store()).catch(e => console.warn('store 3D', e)).finally(() => document.body.classList.add('ready'));
shoe().catch(e => console.warn('shoe 3D', e));
