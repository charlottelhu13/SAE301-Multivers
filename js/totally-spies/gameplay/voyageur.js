/* Le Voyageur : le personnage du hall, repris à l'identique de l'univers Minecraft (même modèle, mêmes textures).
   Peluche crème, écharpe bleue tricotée, sac à dos vert et une pousse sur la tête. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { maxAniso } from '../core/renderer.js';
import { mulberry32, clamp } from '../core/utils.js';
import { addRim } from '../world/materials.js';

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

function texFrom(size, fn){
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const c = fn(x / size, y / size, x, y), i = (y * size + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; }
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

export function makePlayer(){
  const g = new THREE.Group();
  const fz = texClone('fuzz', 3, 3), kn = texClone('knit', 14, 2), knT = texClone('knit', 2, 3), wv = texClone('weave', 2, 2);
  const plush = (c, o = {}) => addRim(new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0.85, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color('#ffffff'), bumpMap: fz, bumpScale: 0.5 }, o)));
  const cream = plush('#f7f3ea'), blush = plush('#ffb3c3', { bumpMap: null });
  const scarf = plush('#22b5ff', { map: kn, bumpMap: kn, bumpScale: 1.6, sheenColor: new THREE.Color('#bfe9ff') });
  const scarfT = plush('#22b5ff', { map: knT, bumpMap: knT, bumpScale: 1.6, sheenColor: new THREE.Color('#bfe9ff') });
  const canvas = (c) => addRim(new THREE.MeshStandardMaterial({ color: c, map: wv, bumpMap: wv, bumpScale: 1.2, roughness: 0.9 }), 0.7);
  const bag = canvas('#4e9a3a'), bagL = canvas('#6cbf4f'), strap = canvas('#5aa843');
  const metal = new THREE.MeshStandardMaterial({ color: '#e8cf86', metalness: 0.9, roughness: 0.3 });
  const eyeM = new THREE.MeshPhysicalMaterial({ color: '#17202c', roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  const shine = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const shoe = addRim(new THREE.MeshPhysicalMaterial({ color: '#253041', roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color('#8fa6c8') }), 0.6);
  const sole = new THREE.MeshStandardMaterial({ color: '#d8cfbd', roughness: 0.8 });
  const leafM = new THREE.MeshStandardMaterial({ map: TEX.leaf1, side: THREE.DoubleSide, roughness: 0.55 }), stemM = new THREE.MeshStandardMaterial({ color: '#4fae3e', roughness: 0.6 });
  const body = mesh(new THREE.CapsuleGeometry(0.42, 0.5, 10, 28), cream, { y: 0.8 });
  const headG = new THREE.Group(); headG.position.y = 1.62;
  headG.add(mesh(new THREE.SphereGeometry(0.47, 40, 30), cream));
  for (const s of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(0.065, 20, 14), eyeM, { x: 0.16 * s, y: 0.06, z: 0.42, cast: false }); e.scale.y = 1.45; headG.add(e);
    headG.add(mesh(new THREE.SphereGeometry(0.019, 10, 8), shine, { x: 0.16 * s + 0.022, y: 0.11, z: 0.474, cast: false }));
    const b = mesh(new THREE.SphereGeometry(0.075, 14, 10), blush, { x: 0.27 * s, y: -0.07, z: 0.37, cast: false }); b.scale.z = 0.4; headG.add(b);
  }
  // pousse : tige courbe + feuille nervurée
  headG.add(mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new V3(0, 0.42, 0), new V3(-0.03, 0.56, 0), new V3(0.02, 0.68, 0)), 8, 0.024, 6), stemM));
  const sprout = new THREE.Group(); sprout.position.set(0.02, 0.68, 0); sprout.rotation.z = 0.5; headG.add(sprout);
  { const L = 0.34, Wd = 0.09, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(L * 0.3, Wd * 1.6, L * 0.75, Wd * 1.2, L, 0); sh.bezierCurveTo(L * 0.75, -Wd * 1.2, L * 0.3, -Wd * 1.6, 0, 0);
    const lg = new THREE.ShapeGeometry(sh, 14), lp = lg.attributes.position, lu = lg.attributes.uv;
    for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y = lp.getY(i); lu.setXY(i, x / L, y / (Wd * 2.6) + 0.5); lp.setXYZ(i, x, (x / L) ** 2 * 0.06 + Math.abs(y) * 0.35, y); }
    lg.computeVertexNormals(); sprout.add(mesh(lg, leafM)); }
  const ring = mesh(new THREE.TorusGeometry(0.36, 0.115, 18, 48), scarf, { y: 1.26 }); ring.rotation.x = Math.PI / 2;
  const tail = new THREE.Group(); tail.position.set(0.14, 1.24, -0.34);
  tail.add(mesh(new RoundedBoxGeometry(0.2, 0.56, 0.07, 2, 0.03), scarfT, { y: -0.26 }));
  for (let k = 0; k < 4; k++) tail.add(mesh(new THREE.CylinderGeometry(0.013, 0.01, 0.09, 5), scarfT, { x: -0.07 + k * 0.047, y: -0.58, cast: false }));
  const pack = mesh(new RoundedBoxGeometry(0.52, 0.56, 0.26, 3, 0.08), bag, { y: 0.98, z: -0.42 });
  pack.add(mesh(new RoundedBoxGeometry(0.55, 0.22, 0.29, 3, 0.07), bagL, { y: 0.2, cast: false }));
  pack.add(mesh(new RoundedBoxGeometry(0.32, 0.2, 0.08, 2, 0.035), bagL, { y: -0.1, z: -0.15, cast: false }));
  pack.add(mesh(new THREE.BoxGeometry(0.09, 0.065, 0.02), metal, { y: 0.12, z: -0.152, cast: false }));
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([new V3(0.17 * s, 0.95, -0.47), new V3(0.21 * s, 1.17, -0.38), new V3(0.27 * s, 1.31, 0), new V3(0.31 * s, 1.12, 0.29), new V3(0.335 * s, 0.86, 0.265)]);
    const st = mesh(new THREE.TubeGeometry(c, 24, 0.028, 6), strap, { cast: false }); st.scale.set(1, 1, 1); g.add(st);
  }
  const fl = mesh(new THREE.SphereGeometry(0.16, 18, 12), shoe, { x: -0.19, y: 0.12, z: 0.04 }); fl.scale.set(1, 0.7, 1.35);
  const sl = mesh(new THREE.SphereGeometry(0.165, 16, 8), sole, { y: -0.07, cast: false }); sl.scale.set(1.02, 0.35, 1.02); fl.add(sl);
  const fr = fl.clone(); fr.position.x = 0.19;
  const model = new THREE.Group(); model.add(body, headG, ring, tail, pack, fl, fr);
  g.children.slice().forEach(c => { g.remove(c); model.add(c); });
  g.add(model);
  return { g, model, body, headG, tail, fl, fr, sprout };
}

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

