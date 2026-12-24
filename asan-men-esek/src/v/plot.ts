// "Асан мен есек": timing (from the voice word times), cameras, lens blur
import { D0, V3, glide, clamp01 } from "./story";
export const TOTAL = 648;
export type Shot = { id: number; a: number; b: number; light: "day" | "golden"; az?: number; el?: number };
export const SHOTS: Shot[] = [
  { id: 1, a: 0, b: 70, light: "day" },              // rides out
  { id: 2, a: 70, b: 135, light: "day" },            // donkey won't move
  { id: 3, a: 135, b: 207, light: "day" },           // neighbour pushes
  { id: 4, a: 207, b: 268, light: "day" },           // the whole village pushes
  { id: 5, a: 268, b: 316, light: "day" },           // still nothing: donkey close-up
  { id: 6, a: 316, b: 390, light: "day" },           // Asan climbs off
  { id: 7, a: 390, b: 488, light: "day" },           // the donkey bolts, everybody falls
  { id: 8, a: 488, b: 562, light: "golden", az: -28, el: 9 }, // gallop to the city
  { id: 9, a: 562, b: TOTAL, light: "golden", az: 150, el: 16 }, // Asan left behind
];
const XF: Record<number, number> = { 8: 8 };
export const layersAt = (f: number) => {
  const s = SHOTS.find((q) => f >= q.a && f < q.b) ?? SHOTS[SHOTS.length - 1], x = XF[s.id];
  if (x && f < s.a + x) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - s.a + 1) / (x + 1) }];
  return [{ id: s.id, alpha: 1 }];
};
export const BOLT_F = 418, LAND_F = 368;
/** donkey x: rides in and stops at 0; leaves at BOLT_F */
export const donkeyX = (f: number) => {
  if (f < 70) { const u = (70 - f) / 30; return -1.25 * u + (f > 54 ? 0.0 : 0); }
  if (f < BOLT_F) return 0;
  const t = (f - BOLT_F) / 30;
  return 9 * t - 3.0 * (1 - Math.exp(-3 * t));
};
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
type K = { pos: V3; look: V3; fov: number; roll?: number };
/** keys per shot: [frame, key]; glides between, everything creeps */
const Y = D0;
const KEYS: Record<number, [number, K][]> = {
  1: [[0, { pos: [1.9, Y + 2.5, 11.4], look: [-0.7, Y + 2.35, 0], fov: 34 }], [70, { pos: [1.1, Y + 1.8, 8.6], look: [0.25, Y + 2.05, 0], fov: 34 }]],
  2: [[70, { pos: [1.6, Y + 1.45, 6.0], look: [0.3, Y + 1.5, 0], fov: 37 }], [135, { pos: [1.3, Y + 1.4, 4.9], look: [0.36, Y + 1.6, 0], fov: 37, roll: 0.03 }]],
  3: [[135, { pos: [-0.2, Y + 1.7, 9.4], look: [-0.25, Y + 1.85, 0], fov: 36 }], [207, { pos: [-0.1, Y + 1.5, 8.2], look: [-0.2, Y + 1.85, 0], fov: 36, roll: -0.025 }]],
  4: [[207, { pos: [7.4, Y + 3.3, 10.2], look: [-1.15, Y + 1.75, -0.1], fov: 37 }], [268, { pos: [6.4, Y + 2.7, 9.0], look: [-1.05, Y + 1.90, -0.1], fov: 37 }]],
  5: [[268, { pos: [1.5, Y + 1.5, 3.3], look: [0.72, Y + 1.42, 0], fov: 34 }], [316, { pos: [1.25, Y + 1.5, 2.6], look: [0.78, Y + 1.5, 0], fov: 34, roll: 0.05 }]],
  6: [[316, { pos: [0.7, Y + 1.7, 7.4], look: [0.2, Y + 1.75, 0.2], fov: 37 }], [390, { pos: [0.5, Y + 1.55, 6.6], look: [0.28, Y + 1.60, 0.3], fov: 37 }]],
  7: [[390, { pos: [2.0, Y + 1.7, 8.6], look: [0.15, Y + 1.90, 0], fov: 37 }], [416, { pos: [1.8, Y + 1.65, 8.2], look: [0.25, Y + 1.90, 0], fov: 37 }], [434, { pos: [2.2, Y + 1.9, 9.6], look: [0.2, Y + 1.70, 0], fov: 38 }], [488, { pos: [2.6, Y + 2.3, 9.8], look: [-0.9, Y + 1.60, 0], fov: 38 }]],
  8: [[488, { pos: [-6.6, Y + 1.9, 8.2], look: [0.9, Y + 2.0, 0], fov: 42 }], [562, { pos: [-5.2, Y + 1.5, 6.6], look: [0.8, Y + 2.1, 0], fov: 42 }]],
  9: [[562, { pos: [0.6, Y + 1.7, 6.2], look: [-0.25, Y + 1.25, 0], fov: 37 }], [604, { pos: [0.2, Y + 1.6, 5.0], look: [-0.1, Y + 1.35, 0], fov: 36 }], [648, { pos: [0.0, Y + 1.6, 3.9], look: [-0.02, Y + 1.5, 0], fov: 35 }]],
};
const KICK: [number, number][] = [[70, 0.025], [LAND_F, 0.025], [BOLT_F, 0.025], [434, 0.04]];
export const camAt = (id: number, f: number) => {
  const ks = KEYS[id]; let i = 0;
  while (i < ks.length - 2 && f >= ks[i + 1][0]) i++;
  const [f0, a] = ks[i], [f1, b] = ks[i + 1], lin = clamp01((f - f0) / (f1 - f0)), u = 0.55 * lin + 0.45 * glide(lin);
  const c = { pos: mix(a.pos, b.pos, u), look: mix(a.look, b.look, u), fov: a.fov + (b.fov - a.fov) * u, roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * u };
  if (id === 8) { const x = runX(f); c.pos[0] += x; c.look[0] += x; }
  if (id === 1) { const x = donkeyX(f) * 0.55; c.pos[0] += x; c.look[0] += x; }
  for (const [k, amp] of KICK) { const n = Math.floor(f - k); if (n >= 0 && n < 7) { const d = amp * (1 - n / 7) * (n % 2 ? -1 : 1); c.look[1] += d; c.pos[1] += d * 0.3; } }
  return c;
};
/** golden gallop, far down the road */
export const runX = (f: number) => 40 + 0.25 * (f - 488);
export const dofOf = (id: number) => [0, 5, 13, 9, 3, 15, 9, 4, 6, 10][id];
