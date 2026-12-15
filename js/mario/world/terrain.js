/* Les deux terres : l'île principale (pelouse, collines, chemin de sable) et l'île-plage (sable, lagon).
   Chaque terre est une super-ellipse avec une fonction de hauteur ; le même constructeur fabrique le dessus et la falaise. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { mulberry32, smooth } from '../core/utils.js';
import { M } from './materials.js';

/* ---------- île principale ---------- */
export const IA = 34, IB = 46;                 // demi-largeur (x) et demi-longueur (z)
const superR = (a, b, e) => th => 1 / Math.pow(Math.pow(Math.abs(Math.cos(th)) / a, e) + Math.pow(Math.abs(Math.sin(th)) / b, e), 1 / e);
export const edgeRadius = superR(IA, IB, 4);
export const insideIsland = (x, z, m = 1) => Math.pow(Math.abs(x) / IA, 4) + Math.pow(Math.abs(z) / IB, 4) < m;

export const HILLS = [
  { x: -22, z: 30, r: 8, h: 3 }, { x: 22, z: -28, r: 8, h: 2.5 }, { x: -24, z: -18, r: 9, h: 3.5 }, { x: 24, z: 30, r: 7, h: 2 }
];
export function H(x, z){
  let h = 0;
  for (const k of HILLS) { const d = Math.hypot(x - k.x, z - k.z) / k.r; if (d < 1) h += k.h * (1 - d * d) * (1 - d * d); }
  return h;
}
/** zones de sable de l'île principale : chemin central, place de la fontaine, cour du château */
export function sandAmount(x, z){
  const path = Math.abs(x) < 2.4 && z > -29 && z < 43 ? 1 - smooth(1.6, 2.4, Math.abs(x)) : 0;
  const plaza = 1 - smooth(6.2, 7.2, Math.hypot(x, z - 4));
  const court = (Math.abs(x) < 10 && z < -25 && z > -43) ? 1 - smooth(9, 10, Math.abs(x)) : 0;
  const quay = z > 14 && z < 22 && x > 26 ? smooth(26, 31, x) : 0;                 // sable vers le pont de la plage
  return Math.max(path, plaza, court, quay);
}

/* ---------- île-plage (reliée par un pont à l'est) ---------- */
export const BEACH = { x: 50, z: 20, a: 14, b: 16 };
export const LAGOON = { x: 51, z: 23, y: -0.35 };                              // y = niveau de l'eau
const beachEdge = superR(BEACH.a, BEACH.b, 3);
export const insideBeach = (x, z, m = 1) => Math.pow(Math.abs(x - BEACH.x) / BEACH.a, 3) + Math.pow(Math.abs(z - BEACH.z) / BEACH.b, 3) < m;
export function HB(x, z){
  let h = 0.25 + 0.45 * Math.exp(-((x - 60) ** 2 + (z - 31) ** 2) / 14) + 0.35 * Math.exp(-((x - 41) ** 2 + (z - 9) ** 2) / 10);  // petites dunes
  const dl = Math.hypot(x - LAGOON.x, z - LAGOON.z);
  return h - 2.3 * (1 - smooth(4.5, 9.6, dl));                                  // cuvette du lagon (fond à -2)
}

export const groundAt = (x, z) => insideIsland(x, z, 0.985) ? H(x, z) : insideBeach(x, z, 0.98) ? HB(x, z) : -999;

/* ---------- constructeur commun ---------- */
function buildLand({ cx, cz, edge, height, color, cliff, R = 64, S = 200, depth = 1, mat = M.ground }){
  const rnd = mulberry32(cx * 7 + 12), c = new THREE.Color();
  const pos = [], col = [], uv = [], idx = [];
  for (let i = 0; i <= R; i++) {
    const t = Math.pow(i / R, 0.8);
    for (let j = 0; j <= S; j++) {
      const th = j / S * Math.PI * 2, er = edge(th) * t, x = cx + Math.cos(th) * er, z = cz + Math.sin(th) * er;
      const y = height(x, z) - (t > 0.985 ? (t - 0.985) * 12 : 0);
      pos.push(x, y, z); uv.push(x / 6, z / 6); color(x, z, y, c); col.push(c.r, c.g, c.b);
    }
  }
  const row = S + 1;
  for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = i * row + j, b = a + row; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  top.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  top.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  top.setIndex(idx); top.computeVertexNormals();
  const topMesh = new THREE.Mesh(top, mat); topMesh.receiveShadow = true; game.scene.add(topMesh);
  // falaise en strates qui rentrent vers l'intérieur, puis pointe rocheuse
  const LV = [[0, 1.0], [-0.6, 1.01], [-2.5, 0.97], [-5, 0.93], [-8, 0.86], [-11, 0.78], [-14, 0.66], [-18, 0.5], [-23, 0.3], [-30, 0.08], [-34, 0]];
  const band = ['#7a5a32', '#c88a4a', '#a86a3a', '#d89a5a', '#9a6a44', '#b87a4a', '#8a5a3a', '#a07050', '#7a5a4a', '#6a4a3a', '#5a3a2a'];
  const cp = [], cc = [], ci = [];
  for (let l = 0; l < LV.length; l++) {
    const [dy, k] = LV[l];
    for (let j = 0; j <= S; j++) {
      const th = j / S * Math.PI * 2, wob = l > 0 && l < LV.length - 1 ? 1 + (rnd() - 0.5) * 0.04 : 1, er = edge(th) * k * wob;
      const x = cx + Math.cos(th) * er, z = cz + Math.sin(th) * er;
      cp.push(x, l === 0 ? height(x, z) - 0.18 : dy * depth + (rnd() - 0.5) * 0.6, z);
      c.set(l === 0 ? cliff : band[l]).offsetHSL(0, 0, (rnd() - 0.5) * 0.05); cc.push(c.r, c.g, c.b);
    }
  }
  for (let l = 0; l < LV.length - 1; l++) for (let j = 0; j < S; j++) { const a = l * row + j, b = a + row; ci.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
  g.setIndex(ci); g.computeVertexNormals();
  const cliffMesh = new THREE.Mesh(g, M.cliff); cliffMesh.receiveShadow = true; game.scene.add(cliffMesh);
}

export function buildIsland(){
  const grassA = new THREE.Color('#58c64a'), grassB = new THREE.Color('#8fe05a'), grassHi = new THREE.Color('#b6ec6a'), sand = new THREE.Color('#f3dca8');
  buildLand({ cx: 0, cz: 0, edge: edgeRadius, height: H, cliff: '#58b844', color: (x, z, y, c) => {
    const n = 0.5 + 0.5 * Math.sin(x * 0.21 + Math.sin(z * 0.17) * 2) * Math.cos(z * 0.13);
    c.copy(grassA).lerp(grassB, n * 0.7).lerp(grassHi, Math.min(1, y / 4) * 0.6).lerp(sand, sandAmount(x, z));
  } });
  // plage : sable clair, sable mouillé au bord de l'eau, fond turquoise sous le lagon
  const dry = new THREE.Color('#f6e2b0'), wet = new THREE.Color('#d9b877'), deep = new THREE.Color('#1aa9b8'), shallow = new THREE.Color('#7fe0d0'), grass = new THREE.Color('#7fd65a');
  buildLand({ cx: BEACH.x, cz: BEACH.z, edge: beachEdge, height: HB, cliff: '#e8c98c', R: 44, S: 160, depth: 0.8, mat: M.beach, color: (x, z, y, c) => {
    const w = LAGOON.y;
    if (y < w) c.copy(shallow).lerp(deep, smooth(w, -2, y));
    else c.copy(wet).lerp(dry, smooth(w, w + 0.45, y));
    const eastGrass = smooth(0.55, 0.85, Math.pow(Math.abs(x - BEACH.x) / BEACH.a, 3) + Math.pow(Math.abs(z - BEACH.z) / BEACH.b, 3)) * (x > 55 ? 1 : 0);
    c.lerp(grass, eastGrass * 0.7);
  } });
}

/** contour de l'île-plage (pour la carte) */
export const beachEdgeRadius = beachEdge;
