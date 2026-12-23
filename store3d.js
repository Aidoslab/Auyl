// 3D дүкен: есіктен кіріп, төмен жылжытқан сайын ішке қарай жүреміз. Өлшемдер метрмен.
import * as THREE from './vendor/three.module.min.js';
import { $, calm, clamp, mix, ease, tex, pointer, studio, stage, geometry, shoeAssets, cloth, LOGO, LOGO_STORE } from './scene3d.js';

const END = -20.5, WALL = 2.6, TOP = 3.2;
const FOG = 'float fogK(vec3 w){ return exp(-pow(max(0.,distance(w,cameraPosition)-2.)*.062,1.35)); }';
const OUT = '\n#include <colorspace_fragment>\n';

function sign(glow) {           // жарық түсетін ілгіш логотип
  const c = document.createElement('canvas'); c.width = 1600; c.height = 700; const x = c.getContext('2d');
  x.translate(256, 90); x.scale(2.8, 2.8); x.translate(10, 38); x.lineWidth = 14; x.lineCap = x.lineJoin = 'round';
  LOGO.forEach((d, i) => { x.strokeStyle = i ? '#fff' : '#ff3b4e'; x.shadowColor = i ? '#ffe9cf' : '#ff2038'; for (const b of glow ? [70, 26, 0] : [0]) { x.shadowBlur = b; x.stroke(new Path2D(d)); } });
  x.strokeStyle = '#fff'; x.shadowColor = '#ffe9cf'; x.lineWidth = 26;
  for (const [d, dx] of LOGO_STORE) { x.save(); x.translate(dx, 118); x.scale(.265, .265); for (const b of glow ? [22, 0] : [0]) { x.shadowBlur = b; x.stroke(new Path2D(d)); } x.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(1, 700 / 1600), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
}

export async function store() {
  const box = $('home'), canvas = $('heroCanvas'), phone = innerWidth < 700, time = { value: 0 };
  const doors = [], hung = [], clicks = [], look = new THREE.Vector3(), eye = new THREE.Vector3();
  const mirror = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 0 }), mirrorCam = new THREE.PerspectiveCamera(), mirrorM = { value: new THREE.Matrix4() };
  let sx = 0, sy = 0, prog = 0, t0 = 0, open = calm ? 1 : 0, tall = false, floor;

  const s = stage(canvas, 50, t => {
    t0 ||= t; time.value = calm ? 4 : t;
    const r = box.getBoundingClientRect(), goal = calm ? .1 : clamp(-r.top / (r.height - innerHeight));
    prog += (goal - prog) * (calm ? 1 : .09); sx += (pointer.x - sx) * .05; sy += (pointer.y - sy) * .05;
    const intro = calm ? 1 : ease(clamp((t - t0 - .3) / 2.4)), walk = clamp(prog / .93), z = mix(mix(6.4, 4.7, intro), END + (tall ? 5.6 : 5.2), walk < .5 ? walk * (1.12 - .24 * walk) : walk);
    open += (Math.max(intro * .35, clamp((5.3 - z) / 2)) - open) * (calm ? 1 : .08);
    doors.forEach(d => { d.rotation.y = d.userData.side * open * 1.62; });
    const inside = clamp((2 - z) / 4) * clamp((z - END - 5) / 3);
    eye.set(Math.sin(z * .55) * .3 * inside + sx * .16, 1.55 - sy * .05 + (calm ? 0 : Math.sin(z * 3.2) * .012), z);
    look.set(Math.sin(z * .55 - 1.1) * .75 * inside + sx * .5, 1.5 - sy * .16, z - 4);
    s.camera.position.copy(eye); s.camera.lookAt(look);
    if (!calm) for (const m of hung) m.rotation.z = Math.sin(t * .9 + m.userData.k) * .012 + Math.sin(t * 5 + m.userData.k) * .035 * Math.exp(-Math.pow(m.position.z - z + 1, 2));
    box.classList.toggle('in', prog > .05); box.classList.toggle('fin', prog > .9);
    $('walkBar').style.transform = `scaleX(${prog})`;
    // еденге айнадай шағылу
    const c = s.camera, v = mirrorCam; v.position.set(eye.x, -eye.y, eye.z); v.up.set(0, 1, 0); v.lookAt(look.x, -look.y, look.z); v.projectionMatrix.copy(c.projectionMatrix); v.projectionMatrixInverse.copy(c.projectionMatrixInverse); v.updateMatrixWorld();
    mirrorM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    floor.visible = false; s.renderer.setRenderTarget(mirror); s.renderer.clear(); s.renderer.render(s.scene, v); s.renderer.setRenderTarget(null); floor.visible = true;
  }, (w, h) => { tall = w / h < .85; s.camera.fov = tall ? 64 : 46; s.camera.updateProjectionMatrix(); const k = phone ? .5 : .6; mirror.setSize(Math.round(w * k), Math.round(h * k)); }, false);
  s.renderer.setClearColor(0x070606); s.scene.fog = new THREE.Fog(0x070606, 6, 24);
  s.scene.environment = studio(s.renderer, [[2, 12, -3, 7, 0, 7], [2, 12, 3, 7, 0, 7], [5, 5, 0, 2, 9, 2.4]]);
  const top = new THREE.DirectionalLight(0xfff1e0, 1.7); top.position.set(.6, 5, 2.5); s.scene.add(top);

  const D = '3d/store/', goods = ['bomber', 'denim', 'tee', 'long'];
  const [wood, rough, brick, manP, manD, sofaG, sofaN, sofaO, kit, ...rest] = await Promise.all([tex(D + 'floor-diffuse.jpg', true), tex(D + 'floor-roughness.jpg'), tex(D + 'brick.jpg'), tex('3d/man.webp', true), tex('3d/man-depth.png'),
    fetch(D + 'sofa.json').then(r => r.json()), tex(D + 'sofa-normal.jpg', false, false), tex(D + 'sofa-occlusion.jpg', false, false), shoeAssets(), ...[1, 2, 3].map(i => tex(D + `poster${i}.jpg`, true)), ...goods.flatMap(g => [tex(D + g + '.webp', true), tex(D + g + '-depth.png')])]);
  for (const t of [wood, rough, brick, sofaN]) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const posters = rest.slice(0, 3), photo = Object.fromEntries(goods.map((g, i) => [g, [rest[3 + i * 2], rest[4 + i * 2]]]));
  const add = (geo, mat, x, y, z, ry = 0, parent = s.scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; };
  const cube = (w, h, d, mat, x, y, z, ry, p) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, ry, p);
  const black = new THREE.MeshStandardMaterial({ color: 0x131212, roughness: .38, metalness: .85 }), matte = new THREE.MeshStandardMaterial({ color: 0x1a1817, roughness: .75 }), stone = new THREE.MeshStandardMaterial({ color: 0xb9b2ac, roughness: .55 });
  const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .95, .87), toneMapped: false, fog: false });

  // Еден
  floor = add(new THREE.PlaneGeometry(14, 34).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { map: { value: wood }, ro: { value: rough }, mir: { value: mirror.texture }, M: mirrorM },
    vertexShader: 'uniform mat4 M; varying vec3 w; varying vec4 q; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; q=M*p; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `uniform sampler2D map,ro,mir; varying vec3 w; varying vec4 q; ${FOG}
      void main(){ vec2 uv=w.xz*.42; vec3 c=texture2D(map,uv).rgb*vec3(.62,.55,.5); float r=texture2D(ro,uv).r;
        float inn=smoothstep(.15,-.6,w.z), a=(abs(w.x)-1.05)/.95;
        float L=mix(.16,.3+.85*exp(-a*a)*(.72+.28*cos(w.z*2.9)),inn); L*=1.-.55*smoothstep(1.7,2.6,abs(w.x));
        float far=distance(w,cameraPosition), bl=.0025+.011*r*min(1.,far*.12); vec2 p=q.xy/q.w; vec3 m=vec3(0.); 
        for(int i=0;i<9;i++){ float k=float(i)*2.4; m+=texture2D(mir,p+vec2(cos(k),sin(k)*2.2)*sqrt(float(i)/9.)*bl,1.5).rgb; } m=min(m/9.,vec3(1.4));
        float f=mix(.16,.8,pow(1.-clamp(normalize(cameraPosition-w).y,0.,1.),3.))*(1.15-r*.5);
        gl_FragColor=vec4((c*L+m*f)*mix(.03,1.,fogK(w)),1.); ${OUT} }`,
  }), 0, 0, -8.5);

  // Кірпіш қабырға, шам жарығы жоғарыдан түседі
  const wall = new THREE.ShaderMaterial({ uniforms: { map: { value: brick } }, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 w; varying float g; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; g=abs((modelMatrix*vec4(normal,0.)).x); gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `uniform sampler2D map; varying vec3 w; varying float g; ${FOG}
      void main(){ float s=g>.5?w.z:w.x, b=texture2D(map,vec2(s,w.y)*.48).r; vec3 c=vec3(.36,.335,.32)*pow(b,1.25)*1.25;
        float h=${TOP.toFixed(1)}-w.y, d=(fract(s/1.3)-.5)*1.3, L=.16+1.5*exp(-d*d/(.02+.16*h))*exp(-h*.62)*smoothstep(0.,.25,h);
        gl_FragColor=vec4(c*L*vec3(1.,.93,.84)*fogK(w),1.); ${OUT} }` });
  for (const d of [-1, 1]) add(new THREE.PlaneGeometry(-END, TOP), wall, d * WALL, TOP / 2, END / 2, -d * Math.PI / 2);
  add(new THREE.PlaneGeometry(WALL * 2, -END).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0b0a0a }), 0, TOP, END / 2);
  for (let z = -1.3; z > END + 1; z -= 2.2) for (const x of [-1.05, 1.05]) { cube(.1, .06, 1.7, black, x, TOP - .09, z); cube(.07, .02, 1.66, lamp, x, TOP - .125, z); }
  for (let z = -2.4; z > END; z -= 3.3) cube(WALL * 2, .16, .12, matte, 0, TOP - .08, z);

  // Кіреберіс: жоғарғы белдеу, витрина, екі жарма есік
  add(new THREE.PlaneGeometry(14, 2.2), wall, 0, 3.72, .1); cube(14, .1, .24, black, 0, 2.62, .06);
  for (const x of [-7, -4.6, -WALL, -1.24, 1.24, WALL, 4.6, 7]) cube(.08, 2.6, .12, black, x, 1.3, .06);
  cube(14, .1, .12, black, 0, .05, .06).scale.x = 1; s.scene.children.at(-1).visible = false;
  for (const d of [-1, 1]) { cube(1.36, .3, .12, black, d * 1.92, .15, .06); cube(4.4, 2.6, .05, matte, d * 4.8, 1.3, -.02); }
  const glass = new THREE.MeshStandardMaterial({ color: 0xdfe8ea, transparent: true, opacity: .09, roughness: .04, metalness: .2, envMapIntensity: 1.6, depthWrite: false });
  for (const d of [-1, 1]) add(new THREE.PlaneGeometry(1.3, 2.3), glass, d * 1.92, 1.45, .06);
  for (const d of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(d * 1.2, 0, .06); g.userData.side = d; s.scene.add(g); doors.push(g); const m = -d * .595;
    add(new THREE.PlaneGeometry(1.1, 2.46), glass, m, 1.3, 0, 0, g);
    for (const x of [0, -d * 1.15]) cube(.07, 2.52, .055, black, x - d * .02, 1.29, 0, 0, g); for (const y of [.1, 2.51]) cube(1.19, y < 1 ? .16 : .08, .055, black, m, y, 0, 0, g);
    for (const z of [.07, -.07]) add(new THREE.CylinderGeometry(.016, .016, .9, 12), stone, -d * 1.06, 1.15, z, 0, g);
  }
  const front = sign(true); front.position.set(0, 3.12, .24); front.scale.setScalar(2.25); s.scene.add(front);

  // Ілгіштегі киім: нақты фото мен тереңдік картасы
  const spots = new THREE.PlaneGeometry(1, 1, 26, 34), garment = {};
  const relief = (map, dep, deep, shade = 1) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, alphaToCoverage: true, uniforms: { map: { value: map }, dep: { value: dep }, sh: { value: shade } },
    vertexShader: `uniform sampler2D dep; varying vec2 u; varying vec3 w; void main(){ u=uv; vec4 p=modelMatrix*vec4(position+vec3(0.,0.,(texture2D(dep,uv).r-.5)*${deep.toFixed(3)}),1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: `uniform sampler2D map,dep; uniform float sh; varying vec2 u; varying vec3 w; ${FOG}
      void main(){ vec4 c=texture2D(map,u); float a=clamp((c.a-.5)/max(fwidth(c.a),.0001)+.5,0.,1.); if(a<.05) discard; vec2 e=vec2(.014,.01);
        float dx=texture2D(dep,u+vec2(e.x,0.)).r-texture2D(dep,u-vec2(e.x,0.)).r, dy=texture2D(dep,u+vec2(0.,e.y)).r-texture2D(dep,u-vec2(0.,e.y)).r;
        float L=clamp(1.-dy*1.6-dx*sign(w.x)*1.3,.5,1.4)*sh*mix(.62,1.12,smoothstep(.4,2.,w.y)); 
        gl_FragColor=vec4(c.rgb*L*vec3(1.,.965,.92)*fogK(w),a); ${OUT} }` });
  for (const g of goods) garment[g] = [1, .5].map(k => relief(photo[g][0], photo[g][1], .1, k));
  const high = { bomber: .84, denim: .8, tee: .88, long: .92 }, RAIL = 1.78, tube = (l, r = .014) => new THREE.CylinderGeometry(r, r, l, 12);
  const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,.72)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }); })();
  const shadow = (w, d, x, z, ry = 0) => add(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), blob, x, .006, z, ry);
  const rack = (side, z, kinds) => {
    const x = side * 1.72, n = 9; add(tube(2.1).rotateX(Math.PI / 2), black, x, RAIL, z);
    for (const e of [-1.03, 1.03]) { add(tube(RAIL), black, x, RAIL / 2, z + e); add(tube(.62).rotateZ(Math.PI / 2), black, x, .02, z + e); } shadow(1.5, 3, x, z);
    for (let i = 0; i < n; i++) {
      const kind = kinds[Math.floor(i / n * kinds.length)], first = i === 0 || kinds[Math.floor((i - 1) / n * kinds.length)] !== kind, t = photo[kind][0].image, h = high[kind];
      const p = new THREE.Group(); p.position.set(x, RAIL + .015, z + .88 - i * .215); p.rotation.y = -side * (.34 + ((i * 37) % 10) * .012); p.userData.k = i * 1.7 + z; s.scene.add(p); hung.push(p);
      const m = add(spots, garment[kind][first ? 0 : 1], 0, -h / 2, 0, 0, p); m.scale.set(h * t.width / t.height, h, 1); m.userData.item = kind; clicks.push(m);
    }
  };
  // Жарық плакат: костюм киген адамдардың фотосы
  const poster = (side, z, t) => {
    const g = new THREE.Group(); g.position.set(side * 1.86, 0, z); g.rotation.y = -side * .5; s.scene.add(g);
    cube(1.14, 2.16, .1, black, 0, 1.12, 0, 0, g); add(new THREE.PlaneGeometry(1.06, 1.06 * 1250 / 700), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(1.05, 1.02, .98), toneMapped: false }), 0, 1.13, .056, 0, g); shadow(1.7, 1, side * 1.86, z, -side * .5);
  };
  // Аяқ киім тұғыры
  const shoes = (side, z) => {
    cube(.95, .62, 1.5, stone, side * 1.75, .31, z); cube(.6, .3, .7, matte, side * 1.88, .77, z - .3); shadow(1.7, 2.3, side * 1.75, z);
    [['street', -.18, .62, .48, .5], ['midnight', .1, .92, -.3, -.4], ['beach', -.2, .62, -.02, 2.6]].forEach(([c, dx, y, dz, r]) => { const m = add(kit.geometry, kit.material(c), side * (1.75 + dx), y + .1, z + dz, side * r + (side < 0 ? 0 : Math.PI)); m.scale.setScalar(.19); m.userData.item = 'sneaker'; clicks.push(m); });
  };
  rack(-1, -2.6, ['bomber', 'tee']); rack(1, -3.7, ['denim']); shoes(-1, -5.3); poster(1, -6.2, posters[0]); rack(-1, -8.1, ['long', 'tee']); shoes(1, -8.3);
  poster(-1, -10.6, posters[1]); rack(1, -11, ['bomber']); rack(1, -14.6, ['tee', 'denim']); poster(-1, -15.2, posters[2]);

  // Диван
  const sofa = new THREE.Group(); sofa.position.set(-1.98, 0, -12.9); sofa.rotation.y = Math.PI / 2; s.scene.add(sofa); shadow(1.5, 2.8, -1.95, -12.9);
  sofaN.repeat.set(5, 5); const velvet = new THREE.MeshPhysicalMaterial({ color: 0x5a0d19, roughness: .7, normalMap: sofaN, normalScale: new THREE.Vector2(.6, -.6), aoMap: sofaO, sheen: 1, sheenRoughness: .5, sheenColor: 0xa03a48 });
  for (const [n, m] of [['fabric', velvet], ['legs', black], ['feet', stone]]) add(geometry(sofaG[n], true), m, 0, 0, 0, 0, sofa);

  // Соңында: қызыл перде, логотип және костюм киген адам
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(17, 11, 220, 60), cloth(time)); curtain.scale.set(.42, .36, .32); curtain.position.set(0, TOP / 2, END + .3); s.scene.add(curtain); curtain.material.fog = false;
  const back = sign(true); back.position.set(0, 2.56, END + .85); back.scale.setScalar(2.4); s.scene.add(back);
  const mh = 1.62, man = add(new THREE.PlaneGeometry(mh * manP.image.width / manP.image.height, mh, 90, 160), relief(manP, manD, .14), 0, mh / 2 + .3, END + 1.95); man.material.fragmentShader = man.material.fragmentShader.replace('mix(.62,1.12,smoothstep(.4,2.,w.y))', '1.03'); 
  cube(1.5, .62, .5, stone, 0, .31, END + 2.3);
  for (const d of [-1, 1]) cube(.62, TOP, .9, matte, d * 2.32, TOP / 2, END + .75); cube(WALL * 2, .22, .9, matte, 0, TOP - .11, END + .75); shadow(2.6, 1.6, 0, END + 2.3); man.userData.item = 'suit'; clicks.push(man);

  // Киімді басса, тауар терезесі ашылады
  const ray = new THREE.Raycaster(), at = new THREE.Vector2();
  const hit = e => { const r = canvas.getBoundingClientRect(); at.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(at, s.camera); ray.far = 9; return ray.intersectObjects(clicks, false)[0]?.object.userData.item; };
  let busy = false; canvas.addEventListener('pointermove', e => { if (busy || e.pointerType !== 'mouse') return; busy = true; setTimeout(() => { busy = false; canvas.style.cursor = hit(e) ? 'pointer' : ''; }, 90); });
  canvas.addEventListener('click', e => { const i = hit(e); if (i) window.openItem?.(i); });
  s.start(); box.classList.add('live');
}
