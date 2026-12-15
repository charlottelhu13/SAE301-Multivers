/* Le Voyageur : le personnage commun à tout le multivers (modèle dans js/commun/perso.js).
   Ce fichier fabrique ses textures (peluche, tricot, toile, feuille) ; le skin choisi vient de js/commun/skins.js. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { maxAniso } from '../core/renderer.js';
import { mulberry32, clamp } from '../core/utils.js';
import { addRim } from '../world/materials.js';
import { TQ } from '../core/store.js';
import { creerPerso } from '../../commun/perso.js';
import { lireSkin } from '../../commun/skins.js';

const V3 = THREE.Vector3;
const TEX = {};
function mesh(geo, m, { x = 0, y = 0, z = 0, cast = true, recv = false } = {}){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me; }
function makeVNoise(seed){
  const r = mulberry32(seed), N = 256, tb = new Float32Array(N * N); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py;
    const g = (i, j) => tb[wx(i) * N + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

const VN = makeVNoise(77);

const fbm = (u, v, fx, fy, oct) => { let s = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { s += a * VN(u * fx, v * fy, fx, fy); n += a; a *= 0.5; fx *= 2; fy *= 2; } return s / n; };

const hashN = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); };

function texFrom(size0, fn){
  // mode Performance : textures calculées en moitié moins de pixels (mêmes motifs)
  const size = Math.max(16, Math.round(size0 * TQ)), kk = size0 / size;
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const c = fn(x / size, y / size, Math.floor(x * kk), Math.floor(y * kk)), i = (y * size + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = maxAniso;
  return t;
}

const gray = k => [k, k, k];

function canvasTex(S, draw, srgb = true, H = S){
  const cv = document.createElement('canvas'); cv.width = S; cv.height = H; const x = cv.getContext('2d'); draw(x, S, H);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t;
}

function texClone(key, rx = 1, ry = 1){ const t = TEX[key].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }

// le Voyageur est le personnage commun à tout le multivers (js/commun/perso.js), habillé selon le skin choisi
export const persoD = () => ({ THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX });
export function makePlayer(){ return creerPerso(persoD(), lireSkin()); }

export function buildPlayerTextures(){
  TEX.fuzz = texFrom(256, (u, v, x, y) => gray(clamp(0.8 + 0.12 * fbm(u, v, 32, 32, 3) + (hashN(x, y) - 0.5) * 0.16, 0, 1)));
  TEX.knit = texFrom(256, (u, v) => {
    const cx = u * 8, cy = v * 16, fx = cx - Math.floor(cx) - 0.5, fy = cy - Math.floor(cy), sd = fx < 0 ? -1 : 1;
    const lx = fx - sd * 0.24, ly = fy - 0.5, ca = Math.cos(sd * 0.55), sa = Math.sin(sd * 0.55), ex = (lx * ca - ly * sa) / 0.2, ey = (lx * sa + ly * ca) / 0.62;
    return gray(clamp(0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)), 0, 1));
  });
  TEX.weave = texFrom(256, (u, v, x, y) => {
    const a = u * 40, b = v * 40, ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib;
    const h = (ia + ib) & 1 ? Math.sin(fb * Math.PI) * (0.75 + 0.25 * Math.sin(fa * Math.PI)) : Math.sin(fa * Math.PI) * (0.75 + 0.25 * Math.sin(fb * Math.PI));
    return gray(clamp(0.62 + 0.3 * h + (hashN(x, y) - 0.5) * 0.08, 0, 1));
  });
  TEX.leaf1 = canvasTex(256, (x, S) => {
    const g = x.createLinearGradient(0, 0, S, 0); g.addColorStop(0, '#3f9a32'); g.addColorStop(1, '#93df5c'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = 'rgba(225,255,195,.6)'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke();
    x.lineWidth = 3; for (let k = 1; k < 7; k++) { const px = k / 7 * S * 0.92; for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(px, S / 2); x.quadraticCurveTo(px + S * 0.08, S / 2 + sd * S * 0.18, px + S * 0.17, S / 2 + sd * S * 0.42); x.stroke(); } }
  });
}

