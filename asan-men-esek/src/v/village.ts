// The aul: painted ground, white-washed houses with blue trim, a yurt, Alatau panorama, the city on the horizon, and the cast
import * as THREE from "three";
import { Batch, V, lam, quad, tri, boxGeo, prop } from "./build";
import { ctex, rng, grassHD, roofHD, cloudHD, beam } from "./paint";
import { Pen, bodySide, drawDonkey, DonkeyOpts, Outfit, Expr, fxPuff, fxStars, fxBurst, FrontOpts, SideOpts } from "./toon";
import { LIGHTS, LOOK } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, Stage, SU, person, blob, lidAt, setSun, light2, CamInfo, Place } from "./cast";
import { D0, V3, clamp01, smooth } from "./story";
import { SHOTS, camAt, donkeyX, runX, BOLT_F, LAND_F } from "./plot";

const DS = 0.92; // donkey scale
const DGEO = (() => { const g = new THREE.PlaneGeometry(1400 * SU * DS, 1150 * SU * DS); g.translate((700 - 640) * SU * DS, (1110 - 575) * SU * DS, 0); return g; })();
type Who = { i: number; o: Outfit; okey: string };
const ASAN: Who = { i: 2, okey: "asan", o: { jacket: "#2f7fb8", pants: "#4a4038", boots: "#5a3423", hat: "taqiya", cap: "#23566f", moustache: "#2a201a", skin: "#f5c9a0", buttons: "#f3cf5e", sash: "#c8373f" } };
const SK = ["#f5c9a0", "#ffdcb8", "#ecc6a0", "#e0ad80"];
const FOLK: Who[] = [
  { i: 11, okey: "nb", o: { jacket: "#4f8a4a", pants: "#3b3f52", boots: "#4a3426", hat: "taqiya", cap: "#7c2f3c", skin: SK[2], build: "stout", moustache: "#4a3426", buttons: "#f3cf5e" } },
  { i: 12, okey: "ap", o: { jacket: "#7c3f63", pants: "#4a4152", boots: "#4a3426", hat: "bonnet", cap: "#f6efe0", dress: "#3f7f86", skin: SK[1] } },
  { i: 13, okey: "bo", o: { jacket: "#f08a2c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#e2453c", skin: SK[0], build: "kid" } },
  { i: 14, okey: "at", o: { jacket: "#8a5a34", pants: "#3d3a36", boots: "#3a2a20", hat: "taqiya", cap: "#2f5d3a", skin: SK[3], moustache: "#e9e4da", buttons: "#f3cf5e" } },
  { i: 15, okey: "ke", o: { jacket: "#c8474f", pants: "#4a4152", boots: "#4a3426", hat: "bonnet", cap: "#f0b83e", dress: "#c25a7a", skin: SK[1] } },
  { i: 16, okey: "ji", o: { jacket: "#5566b8", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2a201a", skin: SK[2] } },
  { i: 17, okey: "ma", o: { jacket: "#d9a441", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#3a2820", skin: SK[0], build: "stout" } },
  { i: 18, okey: "qy", o: { jacket: "#8fc3d9", pants: "#8c3b4a", boots: "#f4f1ea", hat: "hair", hair: "#4a2c1c", skin: SK[1], build: "kid" } },
];

// ---------------- painted textures ----------------
const road = () => ctex("auylRoad", 1024, 512, (g, r) => {
  g.fillStyle = "#cfa873"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? "rgba(235,205,150,.35)" : "rgba(130,90,55,.22)"; g.beginPath(); g.ellipse(r() * 1024, r() * 512, 10 + r() * 40, 3 + r() * 7, 0, 0, 7); g.fill(); }
  for (const y of [150, 350]) { g.fillStyle = "rgba(125,86,54,.3)"; g.fillRect(0, y - 22, 1024, 44); g.fillStyle = "rgba(90,58,36,.35)"; g.fillRect(0, y - 24, 1024, 6); }
  for (let i = 0; i < 60; i++) { const x = r() * 1024, y = r() * 512, s = 4 + r() * 8; g.fillStyle = "#a9927a"; g.strokeStyle = "rgba(60,40,35,.8)"; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, s * 1.4, s, 0, 0, 7); g.fill(); g.stroke(); }
});
const facade = (key: string, w: number, door: boolean, trim: string, wall: string) => ctex("af" + key, Math.round(w * 110), 330, (g, r) => {
  const W = Math.round(w * 110), H = 330;
  g.fillStyle = wall; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.25)" : "rgba(150,120,90,.12)"; g.beginPath(); g.ellipse(r() * W, r() * H, 20 + r() * 40, 6 + r() * 14, 0, 0, 7); g.fill(); }
  g.fillStyle = trim; g.fillRect(0, H - 50, W, 50); g.fillStyle = "rgba(20,20,40,.7)"; g.fillRect(0, H - 53, W, 4);
  const win = (x: number) => {
    g.lineWidth = 5; g.strokeStyle = "#2a2030";
    g.fillStyle = trim; g.beginPath(); g.moveTo(x - 66, 92); g.lineTo(x, 52); g.lineTo(x + 66, 92); g.closePath(); g.fill(); g.stroke();
    g.fillRect(x - 58, 90, 116, 142); g.strokeRect(x - 58, 90, 116, 142);
    g.fillStyle = "#fff8ea"; g.fillRect(x - 45, 103, 90, 115); g.fillStyle = "#5d8fb0"; g.fillRect(x - 38, 110, 76, 101);
    g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.moveTo(x - 38, 160); g.lineTo(x + 6, 110); g.lineTo(x + 26, 110); g.lineTo(x - 38, 182); g.fill();
    g.fillStyle = "#fff8ea"; g.fillRect(x - 4, 110, 8, 101); g.fillRect(x - 38, 146, 76, 7);
    g.strokeRect(x - 38, 110, 76, 101); g.fillStyle = "#fff8ea"; g.beginPath(); g.arc(x, 75, 8, 0, 7); g.fill();
  };
  if (door) {
    const x = W / 2; win(W * 0.18); win(W * 0.82);
    g.fillStyle = "#7a4b2a"; g.strokeStyle = "#2a2030"; g.lineWidth = 6; g.fillRect(x - 52, 88, 104, 232); g.strokeRect(x - 52, 88, 104, 232);
    g.lineWidth = 4; g.strokeRect(x - 36, 106, 72, 82); g.strokeRect(x - 36, 206, 72, 94); g.fillStyle = "#f3cf5e"; g.beginPath(); g.arc(x + 36, 200, 7, 0, 7); g.fill();
  } else { win(W * 0.3); win(W * 0.7); }
});
const yurtWall = () => ctex("yurtWall", 1024, 256, (g, r) => {
  g.fillStyle = "#f3e9d6"; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 50; i++) { g.fillStyle = "rgba(160,130,100,.13)"; g.fillRect(r() * 1024, 0, 6 + r() * 14, 256); }
  g.fillStyle = "#b8323c"; g.fillRect(0, 34, 1024, 74);
  g.strokeStyle = "#fbf1dc"; g.lineWidth = 9; g.lineCap = "round";
  for (let i = 0; i < 16; i++) { const x = 32 + i * 64; g.beginPath(); g.arc(x - 13, 66, 12, Math.PI * 0.6, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(x + 13, 66, 12, Math.PI, Math.PI * 2.4); g.stroke(); g.beginPath(); g.moveTo(x, 66); g.lineTo(x, 94); g.stroke(); }
  g.fillStyle = "#2a2030"; g.fillRect(0, 30, 1024, 5); g.fillRect(0, 108, 1024, 5);
});
const yurtRoof = () => ctex("yurtRoof", 1024, 256, (g) => {
  g.fillStyle = "#efe3cc"; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 12; i++) { const x = i * 85.3; g.fillStyle = "#b8323c"; g.beginPath(); g.moveTo(x, 256); g.lineTo(x + 42, 90); g.lineTo(x + 85, 256); g.fill(); g.fillStyle = "#efe3cc"; g.beginPath(); g.moveTo(x + 20, 256); g.lineTo(x + 42, 160); g.lineTo(x + 65, 256); g.fill(); }
});
const alatau = (gold: boolean) => ctex("alatau" + gold, 4096, 512, (g, r) => {
  const ridge = (base: number, amp: number, col: string, snow: string | null, sd: number) => {
    const y = (x: number) => { const t = (x / 4096) * Math.PI * 2; return base - amp * (0.5 + 0.28 * Math.sin(7 * t + sd) + 0.2 * Math.sin(17 * t + sd * 2) + 0.12 * Math.sin(41 * t + sd * 3) + 0.06 * Math.sin(97 * t)); };
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 512); for (let x = 0; x <= 4096; x += 8) g.lineTo(x, y(x)); g.lineTo(4096, 512); g.fill();
    if (snow) { g.fillStyle = snow; g.beginPath(); for (let x = 0; x <= 4096; x += 8) g.lineTo(x, y(x)); for (let x = 4096; x >= 0; x -= 26) g.lineTo(x, Math.max(y(x), Math.min(base - amp * 0.42 + (Math.round(x / 26) % 2 ? 26 : -18) + 14 * Math.sin(x), y(x) + 95))); g.fill(); }
  };
  ridge(470, 420, gold ? "#a27f9c" : "#7f9fd0", gold ? "#ffd9b8" : "#f4f8ff", 1.3);
  ridge(490, 210, gold ? "#8a6a8c" : "#7aa3b8", null, 4.1);
  ridge(512, 110, gold ? "#8d7560" : "#86b07c", null, 2.2);
  void r;
});
const tower = () => ctex("cityTower", 256, 512, (g, r) => {
  g.fillStyle = "#8fb0c8"; g.fillRect(0, 0, 256, 512);
  for (let y = 10; y < 512; y += 32) for (let x = 10; x < 256; x += 31) { g.fillStyle = r() < 0.42 ? "#ffe39a" : "#54799a"; g.fillRect(x, y, 21, 20); }
});

const yq = (a: number, x: number, y: number, z: number) => new THREE.Matrix4().makeRotationY(a).setPosition(x, y, z);
const flat = (x0: number, x1: number, z0: number, z1: number, u: number, v: number, dy = 0) => quad(V(x0, D0 + dy, z1), V(x1, D0 + dy, z1), V(x1, D0 + dy, z0), V(x0, D0 + dy, z0), u, v);

const auylHouse = (b: Batch, x: number, z: number, yaw: number, w: number, si: number) => {
  const trim = ["#3b86c4", "#3f9a86", "#4a78c8", "#5aa04c"][si % 4], wall = ["#f4ecdc", "#efe0c0", "#e6efe6", "#f3e3d0"][si % 4], rc = ["#a8573f", "#6d8a94", "#8a4a44", "#5f8a68"][si % 4];
  const m = yq(yaw, x, D0, z), h = 2.9, d = 5.4, hw = w / 2, hd = d / 2, rh = 1.75, o = 0.45;
  const F = lam(`af${si}_${w}`, () => ({ map: facade(`${si}_${w}`, w, true, trim, wall) })), Sd = lam(`as${si}`, () => ({ map: facade(`s${si}`, d, false, trim, wall) }));
  const G = lam("ag" + trim, () => ({ color: trim })), R = lam("ar" + rc, () => ({ map: roofHD(rc, true), side: THREE.DoubleSide }));
  b.add(quad(V(-hw, 0, hd), V(hw, 0, hd), V(hw, h, hd), V(-hw, h, hd)), F, m); b.add(quad(V(hw, 0, -hd), V(-hw, 0, -hd), V(-hw, h, -hd), V(hw, h, -hd)), F, m);
  b.add(quad(V(-hw, 0, -hd), V(-hw, 0, hd), V(-hw, h, hd), V(-hw, h, -hd)), Sd, m); b.add(quad(V(hw, 0, hd), V(hw, 0, -hd), V(hw, h, -hd), V(hw, h, hd)), Sd, m);
  b.add(tri(V(-hw, h, -hd), V(-hw, h, hd), V(-hw, h + rh, 0)), G, m); b.add(tri(V(hw, h, hd), V(hw, h, -hd), V(hw, h + rh, 0)), G, m);
  b.add(quad(V(-hw - o, h - 0.25, hd + o), V(hw + o, h - 0.25, hd + o), V(hw + o, h + rh, 0), V(-hw - o, h + rh, 0), 2.4, 0.9), R, m);
  b.add(quad(V(hw + o, h - 0.25, -hd - o), V(-hw - o, h - 0.25, -hd - o), V(-hw - o, h + rh, 0), V(hw + o, h + rh, 0), 2.4, 0.9), R, m);
  b.add(boxGeo(V(-hw - o, h - 0.33, hd + o - 0.06), V(hw + o, h - 0.17, hd + o + 0.04)), G, m);
  b.add(boxGeo(V(hw * 0.4, h + 0.6, -0.9), V(hw * 0.4 + 0.6, h + rh + 0.75, -0.3)), lam("achim", () => ({ color: "#d8c7b0" })), m);
};
const yurt = (b: Batch, x: number, z: number, R = 2.7) => {
  const m = yq(0.6, x, D0, z), wood = lam("ydoor", () => ({ map: beam(), color: "#d8865a" }));
  b.add(new THREE.CylinderGeometry(R, R, 1.7, 40, 1, true).translate(0, 0.85, 0), lam("yw", () => ({ map: yurtWall() })), m);
  b.add(new THREE.CylinderGeometry(0.62, R + 0.1, 1.35, 40, 4, true).translate(0, 2.37, 0), lam("yr", () => ({ map: yurtRoof() })), m);
  b.add(new THREE.SphereGeometry(0.64, 20, 8, 0, 6.29, 0, 1.4).scale(1, 0.5, 1).translate(0, 3.03, 0), wood, m);
  b.add(boxGeo(V(-0.6, 0, R - 0.18), V(0.6, 1.6, R + 0.08)), wood, yq(0.1, x, D0, z));
};
const fence = (b: Batch, x0: number, x1: number, z: number) => {
  const w = lam("fenceW", () => ({ map: beam() })), c = lam("fenceP", () => ({ color: "#5fa3cf" }));
  for (const y of [0.35, 0.8]) b.add(boxGeo(V(x0, D0 + y, z - 0.03), V(x1, D0 + y + 0.1, z + 0.03), 2), w);
  for (let x = x0; x < x1; x += 0.32) b.add(boxGeo(V(x, D0, z + 0.03), V(x + 0.19, D0 + 1.12 + 0.05 * Math.sin(x * 9), z + 0.08)), c);
};

const signTex = () => ctex("qalaSign", 512, 200, (g) => {
  g.fillStyle = "#2f78b8"; g.fillRect(0, 0, 512, 200); g.strokeStyle = "#fff"; g.lineWidth = 12; g.strokeRect(14, 14, 484, 172);
  g.fillStyle = "#fff"; g.font = "bold 104px 'DejaVu Sans', sans-serif"; g.textBaseline = "middle"; g.fillText("ҚАЛА", 40, 104);
  g.beginPath(); g.moveTo(376, 84); g.lineTo(424, 84); g.lineTo(424, 54); g.lineTo(478, 102); g.lineTo(424, 150); g.lineTo(424, 120); g.lineTo(376, 120); g.fill();
});

export class World {
  root = new THREE.Group();
  private pool = new Pool(); private actors: Actor[] = []; private fxs: Fx[] = []; private donkey: Actor;
  private sun = new THREE.DirectionalLight("#fff", 2.6); private hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 1);
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial; private fog = new THREE.Fog("#bccbec", 25, 420);
  private clouds: THREE.Mesh[] = []; private cm: Record<"day" | "golden", THREE.Texture[]>; private mtn: THREE.Mesh; private disc: THREE.Sprite;
  private suns = new Map<number, THREE.Vector3>();
  constructor() {
    const R = this.root, b = new Batch();
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0,c1,c2,c3,c4; uniform vec4 e; varying vec3 vP; void main(){ float el = asin(clamp(normalize(vP).y,-1.0,1.0));
        vec3 c = mix(c0,c1,smoothstep(0.0,e.x,el)); c = mix(c,c2,smoothstep(e.x,e.y,el)); c = mix(c,c3,smoothstep(e.y,e.z,el)); c = mix(c,c4,smoothstep(e.z,e.w,el)); gl_FragColor = vec4(c,1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat); this.sky.renderOrder = -3; this.sky.frustumCulled = false; this.sky.layers.set(NOINK); R.add(this.sky);
    this.mtn = new THREE.Mesh(new THREE.CylinderGeometry(800, 800, 210, 96, 1, true), new THREE.MeshBasicMaterial({ map: alatau(false), side: THREE.BackSide, transparent: true, depthWrite: false, fog: false }));
    this.mtn.renderOrder = -1; this.mtn.layers.set(NOINK); this.mtn.frustumCulled = false; R.add(this.mtn);
    const dt = ctex("sunD", 128, 128, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); });
    this.disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: dt, color: new THREE.Color(5, 3.6, 2), fog: false, depthWrite: false, alphaTest: 0.5 })); this.disc.renderOrder = -2; this.disc.layers.set(NOINK); R.add(this.disc);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    R.add(this.hemi, this.sun, this.sun.target);
    this.cm = { day: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.day.cloud)), golden: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.golden.cloud)) };
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2 + 0.2, w = 150 + (i % 4) * 40, m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }));
      m.position.set(Math.cos(a) * 760, 240 + (i % 3) * 55, Math.sin(a) * 760); m.scale.set(w, w / 2, 1); m.layers.set(NOINK); m.renderOrder = -2; this.clouds.push(m); R.add(m);
    }
    const gr = lam("grassHD", () => ({ map: grassHD() })), rd = lam("auylRoad", () => ({ map: road() }));
    b.add(flat(-500, 500, -501.9, -1.9, 250, 125), gr); b.add(flat(-500, 500, 2.1, 502.1, 250, 125), gr); b.add(flat(300, 500, -1.9, 2.1, 50, 1), gr); b.add(flat(-500, -300, -1.9, 2.1, 50, 1), gr);
    b.add(flat(-300, 300, -1.9, 2.1, 75, 1, 0), rd);
    // houses behind the road, a few across it (seen by nobody in front of the lens)
    auylHouse(b, -8.2, -8.6, 0.06, 8, 0); auylHouse(b, 4.6, -11.5, -0.08, 7, 1); auylHouse(b, 14.5, -9.2, 0.04, 8, 2); auylHouse(b, -19, -10, 0, 7, 3);
    auylHouse(b, -3, -24, 0.1, 8, 2); auylHouse(b, 11, -27, 0, 7, 3); auylHouse(b, -16, -26, -0.1, 8, 1); auylHouse(b, 24, -20, 0.2, 7, 0); auylHouse(b, -31, -14, 0.1, 8, 0); auylHouse(b, -44, -9, 0, 7, 2);
    yurt(b, -1.4, -8.4); yurt(b, 20, -13, 2.4);
    fence(b, -14, -4.8, -4.6); fence(b, 1.6, 8.6, -5.2); fence(b, 10.2, 19, -4.9); fence(b, -28, -15.6, -4.8);
    const T = (n: string, x: number, z: number, h: number) => prop(b, {}, n, x, D0, z, h);
    for (const [x, z, h] of [[-3.9, -12, 8.5], [-3, -13, 9.5], [8.9, -13.5, 9], [10, -14.5, 10], [-13.6, -13, 9], [-24, -14, 10], [18, -18, 10.5]] as V3[]) T("tree", x, z, h);
    for (const [x, z, h] of [[1.2, -14, 5.5], [-12.5, -17, 6], [16, -22, 6.5], [6, -20, 6]] as V3[]) T("tree_oak", x, z, h);
    for (const [x, z, h] of [[-4.4, -5, 0.9], [9.4, -5.4, 1.1], [1.0, -5.6, 0.8], [-15, -5, 1]] as V3[]) T("plant_bush", x, z, h);
    const r = rng(77);
    for (let i = 0; i < 70; i++) { const x = 30 + r() * 170, s = r() < 0.55 ? -1 : 1; T(["tree", "tree_oak", "plant_bush"][i % 3], x, s * (7 + r() * 22), i % 3 === 2 ? 1 + r() : 5 + r() * 5); }
    for (let i = 0; i < 26; i++) T("tree_oak", -60 + r() * 110, -40 - r() * 30, 5 + r() * 4);
    // haystack
    b.add(new THREE.SphereGeometry(1.25, 18, 12, 0, 6.29, 0, 1.6).scale(1.15, 1.2, 1), lam("hay", () => ({ color: "#e5b94a" })), yq(0, 9.6, D0, -7.4));
    // power poles along the road
    const pole = lam("fenceW", () => ({ map: beam() }));
    for (let x = 26; x < 180; x += 17) { b.add(boxGeo(V(x - 0.1, D0, -4.1), V(x + 0.1, D0 + 6.2, -3.9), 2), pole); b.add(boxGeo(V(x - 0.06, D0 + 5.5, -4.8), V(x + 0.06, D0 + 5.65, -3.2), 2), pole); }
    // the city at the end of the road
    const tw = lam("cityTower", () => ({ map: tower() }));
    for (let i = 0; i < 26; i++) { const q = -62 + i * 5 + r() * 2, x = 140 + q * 0.74 + r() * 22, z = -108 + q * 0.67 - r() * 22, h = 12 + r() * 30, w = 3 + r() * 3; b.add(boxGeo(V(x, D0, z - w), V(x + 7, D0 + h, z + w)), tw); }
    const bx = 124, bz = -94, white = lam("bWhite", () => ({ color: "#f3f1ea" }));
    b.add(new THREE.CylinderGeometry(2.6, 3.4, 30, 16, 1, true).translate(0, 15, 0), white, yq(0, bx, D0, bz)); b.add(new THREE.CylinderGeometry(6, 2.4, 9, 16, 1, true).translate(0, 33, 0), white, yq(0, bx, D0, bz));
    b.add(new THREE.SphereGeometry(5.2, 24, 16).translate(0, 38.5, 0), lam("bGold", () => ({ color: "#f5bf3a" })), yq(0, bx, D0, bz));
    // road sign
    for (const x of [60]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.94), new THREE.MeshBasicMaterial({ map: signTex() })); p.position.set(x, D0 + 2.5, -3.0); p.rotation.y = -0.45; p.layers.set(NOINK); R.add(p);
      b.add(boxGeo(V(-1.25, 1.98, -0.12), V(1.25, 3.02, -0.04)), pole, yq(-0.45, x, D0, -3.0)); for (const s of [-0.85, 0.85]) b.add(boxGeo(V(s - 0.06, 0, -0.18), V(s + 0.06, 2.1, -0.06)), pole, yq(-0.45, x, D0, -3.0));
    }
    b.build(R);
    this.donkey = new Actor(R, DGEO, true);
  }
  private shotSun(id: number) {
    let v = this.suns.get(id); if (v) return v;
    const s = SHOTS[id - 1], L = LIGHTS[s.light], c = camAt(id, (s.a + s.b) >> 1);
    let fx = c.look[0] - c.pos[0], fz = c.look[2] - c.pos[2]; const n = Math.hypot(fx, fz); fx /= n; fz /= n;
    const az = ((s.az ?? 118) * Math.PI) / 180, el = ((s.el ?? L.el) * Math.PI) / 180;
    v = new THREE.Vector3((fx * Math.cos(az) - fz * Math.sin(az)) * Math.cos(el), Math.sin(el), (fz * Math.cos(az) + fx * Math.sin(az)) * Math.cos(el)).normalize();
    this.suns.set(id, v); return v;
  }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const s = SHOTS[id - 1], L = LIGHTS[s.light], K = LOOK[s.light], c = camAt(id, f), t = f / 30;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll); cam.fov = c.fov; cam.near = 1; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const focus = V(...c.look), sd = this.shotSun(id), dist = cam.position.distanceTo(focus);
    this.hemi.intensity = L.hemiI; this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = s.light === "golden" ? 30 : THREE.MathUtils.clamp(dist * 1.3 + 9, 14, 40);
    this.sun.position.copy(focus).addScaledVector(sd, 220); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera; sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias * 1.5; this.sun.shadow.normalBias = L.normalBias * (Rr / 8);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...K.bounce); TONE.uSat.value = K.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    const su = this.skyMat.uniforms; K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((d) => (d * Math.PI) / 180); su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position); this.mtn.position.set(cam.position.x, D0 + 82, cam.position.z); this.mtn.rotation.y = 0.9;
    (this.mtn.material as THREE.MeshBasicMaterial).map = alatau(s.light === "golden");
    untone(L.fog, this.fog.color); this.fog.near = s.light === "golden" ? 60 : L.fogNear; this.fog.far = L.fogFar; scene.fog = this.fog; scene.background = null;
    this.disc.visible = s.light === "golden"; this.disc.position.copy(cam.position).addScaledVector(sd, 950); this.disc.scale.setScalar(70);
    this.clouds.forEach((m, i) => { m.lookAt(cam.position.x, m.position.y, cam.position.z); (m.material as THREE.MeshBasicMaterial).map = this.cm[s.light][i % 4]; });
    // ---- cast ----
    const info: CamInfo = { pos: cam.position, right: V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0) };
    setSun(sd, s.light);
    const { st, d } = act(id, f, t, info);
    const yawTo = (x: number, z: number) => Math.atan2(cam.position.x - x, cam.position.z - z), used: Actor[] = [];
    let ai = 0;
    for (const p of st.places) {
      while (this.actors.length <= ai) this.actors.push(new Actor(this.root));
      const a = this.actors[ai++], q = p.scale ?? 1, [w, h, k] = p.size!;
      a.r = this.pool.req(p.key, w, h, k, p.draw); a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z);
      a.mesh.rotation.set(0, yawTo(p.x, p.z), p.roll ?? 0); a.mesh.scale.set(p.mirror ? -q : q, q, q); a.mesh.castShadow = L.actorShadow; used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    const D = this.donkey; D.mesh.visible = !!d;
    if (d) {
      const lt = light2(info), o: DonkeyOpts = { ...d.o, light: lt }, near = cam.position.distanceTo(V(d.x, D0 + 1, 0)), k = near < 5 ? 1.6 : near < 12 ? 1.1 : 0.6;
      D.r = this.pool.req("donkey|" + JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 200) / 200 : v)), Math.round(1400 * k), Math.round(1150 * k), k, (p) => drawDonkey(p, o));
      D.mesh.position.set(d.x, D0 + d.y, 0); D.mesh.rotation.set(0, yawTo(d.x, 0), d.roll ?? 0); D.mesh.scale.set(d.flip ? -1 : 1, 1, 1); D.mesh.castShadow = L.actorShadow; used.push(D);
    }
    let fi = 0; const fu: Fx[] = [];
    for (const p of st.fx) {
      while (this.fxs.length <= fi) this.fxs.push(new Fx(this.root));
      const x = this.fxs[fi++]; x.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw); x.use(!!p.soft); x.mesh.visible = true; x.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) x.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0); else { x.mesh.quaternion.copy(cam.quaternion); x.mesh.rotateZ(p.rot ?? 0); }
      x.mesh.scale.set(p.w, p.h, 1); fu.push(x);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush(); for (const a of used) a.bind(); for (const x of fu) x.bind();
    return focus;
  }
}

// ---------------- acting ----------------
type Dk = { x: number; y: number; o: DonkeyOpts; roll?: number; flip?: boolean };
const SIDE = { side: true, mirror: false }, FRONT = { side: false, mirror: false };
/** pushers: [who, x, z] behind the donkey (which stands at x = 0) */
const CREW: [number, number, number][] = [[0, -1.12, 0.12], [5, -1.62, -0.3], [6, -1.95, 0.3], [1, -2.45, -0.2], [3, -2.85, 0.35], [4, -3.35, -0.25], [2, -3.65, 0.4], [7, -4.05, 0.05]];
const act = (id: number, f: number, t: number, cam: CamInfo): { st: Stage; d: Dk | null } => {
  const st: Stage = { places: [], fx: [] }, lid = lidAt(t, 5), P = (w: Who, x: number, y: number, z: number, v: typeof SIDE, fo: FrontOpts, so: SideOpts) => { const q: Place = person(cam, w, x, D0 + y, z, v, fo, so, w.o.build === "kid" ? 0.8 : 1); st.places.push(q); return q; };
  const shadow = (x: number, z: number, k = 1) => blob(st, x, D0, z, k);
  const puff = (f0: number, x: number, z: number, w: number, len = 16, y = 0.25) => { const u = (f - f0) / len; if (u >= 0 && u < 1) { const q = Math.round(u * 30) / 30; st.fx.push({ key: `puff${q}`, cw: 300, ch: 300, draw: (p) => fxPuff(p, q), x, y: D0 + y, z, w: w * (0.6 + 0.8 * u), h: w * (0.6 + 0.8 * u), soft: true }); } };
  const ride = (dx: number, dy: number, expr: Expr, reins: number, pose: number, roll = 0) => { const q = P(ASAN, dx - 0.13, 0.7 + dy, 0.06, SIDE, {}, { mode: "swing", expr, reins, pose, blink: lidAt(t, 2) }); q.roll = roll; };
  let d: Dk | null = null;
  if (id === 1) {
    const x = donkeyX(f), go = f < 66, ph = ((x / 0.95) % 1 + 1) % 1, by = go ? 0.03 * Math.abs(Math.sin(ph * 6.28)) : 0;
    d = { x, y: 0, o: { gait: go ? "walk" : "stand", phase: ph, expr: "bored", ear: 0.1, head: go ? 3 * Math.sin(ph * 12.56) : 0, lid, tail: t * 0.7 } };
    ride(x, by, f < 60 ? "grin" : "smile", 1, 0.1 * Math.sin(ph * 6.28)); shadow(x - 0.4, 0, 1.5); shadow(x + 0.4, 0, 1.5);
    for (let k = 0; k < 6; k++) puff(k * 11, donkeyX(k * 11) - 0.7, 0.1, 0.5);
    // a neighbour waves from the fence
    P(FOLK[2], 1.45, 0, -3.2, FRONT, { mode: "stand", expr: "grin", wave: Math.sin(t * 9), blink: lidAt(t, 9) }, {}); shadow(1.45, -3.2, 0.8);
  }
  if (id === 2) {
    const kick = f > 84 ? Math.max(0, Math.sin((f - 84) * 0.55)) : 0, br = smooth((f - 70) / 5);
    d = { x: 0, y: 0, o: { gait: "stand", brace: br, expr: "stubborn", ear: 0.35 + 0.25 * smooth((f - 104) / 5), head: -4 * smooth((f - 106) / 6), lid: f > 121 && f < 126 ? 1 : 0, tail: t * 0.8 } };
    ride(0, -0.02 + 0.05 * kick, f < 84 ? "shock" : "stern", f < 84 ? 1 : 1 + smooth((f - 84) / 6), 0.7 * kick); shadow(-0.4, 0, 1.5); shadow(0.4, 0, 1.5); puff(70, 0.8, 0.2, 0.8);
  }
  if (id === 3) {
    const w = f < 174 ? 0.5 + 0.5 * Math.sin((f - 140) * 0.42) : 0.2, push = f < 174;
    d = { x: 0.02 * w, y: 0, o: { gait: "stand", brace: 1, expr: push ? "stubborn" : "bored", ear: push ? 0.55 : 0.15, chew: f > 172 ? f / 14 : 0, lid, tail: t * (push ? 0.8 : 1.6) } };
    ride(0.02 * w, 0.02 * w, push ? "stern" : "nervous", push ? 1.9 : 1, push ? 0.4 * w : 0);
    P(FOLK[0], -1.12 + 0.03 * w, 0, 0.12, SIDE, {}, { mode: "push", pose: push ? 0.75 + 0.25 * w : 0.45, expr: push ? "pained" : "nervous", blink: lidAt(t, 11) });
    shadow(-0.4, 0, 1.5); shadow(0.4, 0, 1.5); shadow(-1.12, 0.12); if (push) for (const k of [141, 156, 171]) puff(k, -1.4, 0.2, 0.55, 14, 0.12);
  }
  if (id === 4 || id === 5) {
    const w = 0.5 + 0.5 * Math.sin(f * 0.5), cu = id === 5;
    d = { x: 0.03 * w, y: 0, o: { gait: "stand", brace: 1, expr: cu ? "bored" : "stubborn", ear: cu ? 0.1 + 0.12 * Math.max(0, Math.sin(f * 0.5)) : 0.5, chew: cu ? f / 12 : 0, head: cu ? 2 * Math.sin(f * 0.1) : 0, lid: cu ? (f > 296 && f < 304 ? 1 : 0) : lid, tail: t } };
    ride(0.03 * w, 0.02 * w, cu ? "pained" : "shock", 1.9, 0.5 * w);
    CREW.forEach(([i, x, z], n) => {
      const ar = id === 4 ? smooth((f - 205 - n * 3) / 12) : 1, u = 0.5 + 0.5 * Math.sin(f * 0.5 - n * 0.35), run = ar < 1;
      const xx = x - (1 - ar) * 3.2 + 0.05 * u;
      P(FOLK[i], xx, 0, z, SIDE, {}, run ? { mode: "march", phase: (f / 13 + n * 0.3) % 1, expr: "grin", stomp: 1.4 } : { mode: "push", pose: 0.7 + 0.3 * u, expr: n % 3 === 1 ? "pained" : n % 3 === 2 ? "laugh" : "stern", blink: lidAt(t, 30 + n) }); shadow(xx, z, FOLK[i].o.build === "kid" ? 0.8 : 1);
      if (n % 2 === 0) for (let k = 0; k < 4; k++) puff(226 + n * 2 + k * 15, x - 0.3, z + 0.15, 0.6, 14, 0.1);
    });
    shadow(-0.4, 0, 1.5); shadow(0.4, 0, 1.5);
  }
  if (id === 6) {
    const jump = 350, land = LAND_F, u = clamp01((f - jump) / (land - jump));
    d = { x: 0, y: f >= jump + 4 && f < jump + 12 ? 0.02 : 0, o: { gait: "stand", brace: 1 - 0.4 * smooth((f - jump) / 10), expr: "bored", ear: 0.35, chew: f < 352 ? f / 14 : 0, lid, tail: t * 0.8 } };
    if (f < jump) { ride(0, -0.03 * smooth((f - 318) / 14), "relief", 1, 0.05, 0.1 * smooth((f - 320) / 14)); }
    else {
      const x = -0.13 + 0.38 * u, z = 0.1 + 0.75 * u, y = u < 1 ? 0.7 * (1 - u) * (1 + 1.6 * u) : 0, sq = f >= land && f < land + 5 ? 0.06 : 0;
      P(ASAN, x, y - sq, z, FRONT, { mode: u < 1 ? "fall" : "stand", expr: u < 1 ? "nervous" : "pained", tilt: u < 1 ? 10 * (1 - u) : 0, headTilt: u >= 1 ? 8 * smooth((f - land) / 8) : 0, blink: u >= 1 && f > 378 ? 1 : 0 }, {}); shadow(x, z);
    }
    puff(land, -0.05, 0.95, 0.7); puff(land, 0.5, 0.95, 0.7);
    P(FOLK[0], -1.2, 0, 0.12, SIDE, {}, { mode: "push", pose: 0.4, expr: "nervous", blink: lidAt(t, 11) }); shadow(-1.2, 0.12);
    shadow(-0.4, 0, 1.5); shadow(0.4, 0, 1.5);
  }
  if (id === 7) {
    const x = donkeyX(f), run = f >= BOLT_F, perk = smooth((f - 396) / 5), ph = ((f - BOLT_F) / 11) % 1;
    d = { x, y: 0, roll: f >= 410 && f < BOLT_F ? 0.05 * smooth((f - 410) / 5) : 0, o: run ? { gait: "gallop", phase: ph, expr: "happy", ear: 0.4, tail: f / 9, lid: 0 } : { gait: "stand", brace: 1 - perk, expr: perk > 0.5 ? "happy" : "bored", ear: 0.35 * (1 - perk) - 0.06 * perk, head: -8 * perk, tail: t * (1 + perk), lid: f > 394 && f < 398 ? 1 : 0 } };
    if (!run) { shadow(-0.4, 0, 1.5); shadow(0.4, 0, 1.5); } else shadow(x, 0, 2);
    const turn = f >= BOLT_F + 4;
    P(ASAN, 0.45, turn && f < BOLT_F + 10 ? 0.12 * Math.sin(((f - BOLT_F - 4) / 6) * 3.14) : 0, 0.95, FRONT, { mode: "stand", expr: turn ? "shock" : f < 400 ? "pained" : "neutral", look: turn ? 1 : 0, facing: turn ? 1 : 0, blink: turn ? 0 : lidAt(t, 2) }, {}); shadow(0.45, 0.95);
    CREW.forEach(([i, cx, z], n) => {
      const f0 = BOLT_F + 5 + n * 2, u = clamp01((f - f0) / 9), kid = FOLK[i].o.build === "kid" ? 0.8 : 1;
      if (f < f0) P(FOLK[i], cx, 0, z, SIDE, {}, { mode: "push", pose: 0.75 + 0.1 * Math.sin(f * 0.3 + n), expr: n % 2 ? "pained" : "stern" });
      else if (u < 1) { const q = P(FOLK[i], cx + 0.45 * u, 0.25 * Math.sin(3.14 * u), z, FRONT, { mode: "fall", expr: "shock" }, {}); q.roll = -0.7 * Math.sin(3.14 * u); }
      else { P(FOLK[i], cx + 0.45, 0, z, FRONT, { mode: "sit", expr: n % 2 ? "dazed" : "pained", headTilt: 5 * Math.sin(t * 3 + n) }, {});
        if (n % 2) { const q = Math.round(((t * 0.9 + n * 0.21) % 1) * 30) / 30; st.fx.push({ key: `stars${q}`, cw: 420, ch: 210, draw: (p) => fxStars(p, q), x: cx + 0.45, y: D0 + 1.45 * kid, z, w: 0.75, h: 0.375 }); } }
      shadow(cx + 0.45 * u, z, kid); puff(f0 + 9, cx + 0.45, z + 0.1, 1.0, 18, 0.15);
    });
    for (let k = 0; k < 12; k++) puff(BOLT_F + k * 3, donkeyX(BOLT_F + k * 3) - 0.7, 0.1, 1.5, 22, 0.35);
    const bu = (f - 396) / 8; if (bu >= 0 && bu < 1) { const q = Math.round(bu * 30) / 30; st.fx.push({ key: `burst${q}`, cw: 500, ch: 500, draw: (p) => fxBurst(p, q), x: 1.0, y: D0 + 2.35, z: -0.1, w: 0.9, h: 0.9 }); }
  }
  if (id === 8) {
    const x = runX(f), ph = ((f - 488) / 12) % 1; shadow(x, 0, 2);
    d = { x, y: 0, o: { gait: "gallop", phase: ph, expr: "happy", ear: 0.3 + 0.15 * Math.sin(ph * 6.28), tail: f / 10, lid: 0 } };
    for (let k = -8; k < 26; k++) puff(488 + k * 3, runX(488 + k * 3) - 1.0, 0.1, 1.3, 22, 0.3);
  }
  if (id === 9) {
    const beat = f >= 611;
    P(ASAN, 0, 0, 0.3, FRONT, { mode: "stand", expr: f < 572 ? "shock" : beat ? "stern" : "neutral", facing: beat ? 0 : 1, look: beat ? 0 : 1, headTilt: beat ? 0 : 4, blink: f >= 609 && f < 613 ? 1 : lidAt(t, 2) }, {}); shadow(0, 0.3);
    const mates: [number, number, number, Expr][] = [[0, -0.95, -0.8, "dazed"], [3, 1.0, -1.1, "nervous"], [1, -1.9, -1.6, "nervous"], [2, 0.55, -1.9, "smile"], [5, 1.8, -2.2, "neutral"]];
    mates.forEach(([i, x, z, e], n) => { P(FOLK[i], x, 0, z, FRONT, { mode: "stand", expr: f > 615 && (n === 1 || n === 3) ? "laugh" : e, facing: x < 0 ? 1 : -1, look: x < 0 ? 1 : -1, blink: lidAt(t, 60 + n), headTilt: 4 * Math.sin(t * 2 + n) }, {}); shadow(x, z); });
  }
  void bodySide;
  return { st, d };
};
