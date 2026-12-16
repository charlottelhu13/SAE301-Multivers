/* La ville des espionnes : une seule terre (super-ellipse) qui descend en pente douce dans la mer.
   Pelouse et petite colline, rues pavées entre les lieux, plage tout autour, fond marin turquoise. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { smooth } from '../core/utils.js';
import { M } from './materials.js';

export const IA = 38, IB = 48;                 // demi-largeur (x) et demi-longueur (z) au bord de l'eau
export const SEA = -0.45;                      // niveau de la mer
/** rayon normalisé : 0 au centre, 1 au contour de l'île */
export const rho = (x, z) => Math.pow(Math.pow(Math.abs(x) / IA, 4) + Math.pow(Math.abs(z) / IB, 4), 0.25);
export const insideIsland = (x, z, m = 1) => Math.pow(Math.abs(x) / IA, 4) + Math.pow(Math.abs(z) / IB, 4) < m;
export const insideBeach = () => false;

export const HILLS = [
  { x: 24, z: -8, r: 9, h: 3.4 },      // colline de l'antenne
  { x: 30, z: 30, r: 6, h: 1.0 },      // petite dune près de la villa
  { x: -30, z: -24, r: 7, h: 1.4 }
];
function hills(x, z){
  let h = 0;
  for (const k of HILLS) { const d = Math.hypot(x - k.x, z - k.z) / k.r; if (d < 1) h += k.h * (1 - d * d) * (1 - d * d); }
  return h;
}
/** hauteur du sol partout (terre, plage et fond marin) */
export function H(x, z){
  const r = rho(x, z);
  return hills(x, z) * (1 - smooth(0.7, 0.86, r)) - 2.6 * smooth(0.82, 1.18, r) - 1.6 * smooth(1.2, 1.6, r);
}
export const groundAt = (x, z) => rho(x, z) < 1.75 ? H(x, z) : -4.2;

/* rues pavées : segments [x0, z0, x1, z1, largeur] */
const PATHS = [
  [0, 46, 0, -28, 2.8],                               // boulevard : arrivée → rond-point → Agence
  [-8, 0, -13, 0, 2.4], [6, 6, 11, 14, 2.0],          // centre commercial, villa
  [-5, 7, -13, 18, 2.2], [-13, 18, -13, 36, 2.0],     // rue des boutiques
  [6, -6, 12, -17, 2.0], [12, -17, 24, -19, 2.4],     // laboratoire et sa cour
  [-4, -25, -17, -25, 2.2], [7, -3, 17, -7, 1.8]      // couloir à lasers, antenne
];
function segDist(x, z, [x0, z0, x1, z1]){
  const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - x0 - dx * t, z - z0 - dz * t);
}
/** part de pavés (rues, rond-point, parvis) : 0 = pelouse, 1 = pavés */
export function paveAmount(x, z){
  let s = 1 - smooth(8.4, 9.4, Math.hypot(x, z));                                         // rond-point
  s = Math.max(s, (Math.abs(x) < 11 && z < -23 && z > -43) ? 1 - smooth(10, 11, Math.abs(x)) : 0);   // parvis de l'Agence
  s = Math.max(s, (x > 12 && x < 29 && z > -26 && z < -15) ? 1 : 0);                      // cour du laboratoire
  s = Math.max(s, (x > -23 && x < -11 && z > -42 && z < -24) ? 1 : 0);                    // couloir à lasers
  s = Math.max(s, (x > 12 && x < 27 && z > 8 && z < 29) ? 0.85 : 0);                      // terrasse de la villa
  for (const p of PATHS) s = Math.max(s, 1 - smooth(p[4] * 0.7, p[4], segDist(x, z, p)));
  return s;
}
/** sable ou pavés : sert à ne pas faire pousser d'herbe ni de fleurs */
export const sandAmount = (x, z) => Math.max(smooth(0.78, 0.84, rho(x, z)), paveAmount(x, z));

export function buildIsland(){
  const R = 130, S = 300, c = new THREE.Color();
  const grassA = new THREE.Color('#58c64a'), grassB = new THREE.Color('#8fe05a'), grassHi = new THREE.Color('#b6ec6a');
  const pave = new THREE.Color('#f2e4e8'), dry = new THREE.Color('#f6e2b0'), wet = new THREE.Color('#d9b877'), shallow = new THREE.Color('#7fe0d0'), deep = new THREE.Color('#1a9fb8');
  const pos = [], col = [], uv = [], idx = [];
  for (let i = 0; i <= R; i++) {
    const t = Math.pow(i / R, 0.85) * 1.7;
    for (let j = 0; j <= S; j++) {
      const th = j / S * Math.PI * 2, ct = Math.cos(th), st = Math.sin(th);
      const er = 1 / Math.pow(Math.pow(Math.abs(ct) / IA, 4) + Math.pow(Math.abs(st) / IB, 4), 0.25) * t;
      const x = ct * er, z = st * er, y = H(x, z);
      pos.push(x, y, z); uv.push(x / 6, z / 6);
      const n = 0.5 + 0.5 * Math.sin(x * 0.21 + Math.sin(z * 0.17) * 2) * Math.cos(z * 0.13);
      if (y < SEA) c.copy(shallow).lerp(deep, smooth(SEA, -3, y));
      else {
        c.copy(grassA).lerp(grassB, n * 0.7).lerp(grassHi, Math.min(1, y / 4) * 0.6);
        const sand = new THREE.Color().copy(wet).lerp(dry, smooth(SEA, SEA + 0.6, y));
        c.lerp(sand, smooth(0.78, 0.84, rho(x, z)));
        const pv = paveAmount(x, z); if (pv > 0) c.lerp(pave, pv * (1 - smooth(0.76, 0.8, rho(x, z))));
      }
      col.push(c.r, c.g, c.b);
    }
  }
  const row = S + 1;
  for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = i * row + j, b = a + row; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, M.ground); m.receiveShadow = true; game.scene.add(m);
}

/** contour de l'île au niveau de la mer (pour la carte) */
export const edgeRadius = th => 0.93 / Math.pow(Math.pow(Math.abs(Math.cos(th)) / IA, 4) + Math.pow(Math.abs(Math.sin(th)) / IB, 4), 0.25);
