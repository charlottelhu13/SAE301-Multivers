/* Multivers Escape · Stranger Things — outils communs aux modules de la scène
   Hasard reproductible, bruit, boîtes aux UV en mètres, fusion des géométries statiques,
   collisions (boîtes orientées, cylindres) et matériaux qui basculent dans le Monde à l'envers. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ---------- hasard et petits calculs ---------- */
export function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
export const angleProche = (a, b, k) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return a + d * k; };

// bruit de valeur 2D (côté JS : relief, placement des arbres)
export function bruit2(seed = 1){
  const r = mulberry32(seed), N = 512, p = new Uint16Array(N * 2), v = new Float32Array(N);
  for (let i = 0; i < N; i++) { p[i] = i; v[i] = r(); }
  for (let i = N - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < N; i++) p[i + N] = p[i];
  const h = (x, y) => v[p[(p[x & (N - 1)] + y) & (N - 1)]];
  const n = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), w = yf * yf * (3 - 2 * yf);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w; };
  n.fbm = (x, y, o = 4) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += n(x, y) * a; t += a; a *= 0.5; x *= 2.03; y *= 2.03; } return s / t; };
  return n;
}

/* ---------- géométries ---------- */
// boîte dont les UV sont en mètres / tuile : la texture garde la même taille sur tous les murs
export function boite(w, h, d, tuile = 1, tuileV = tuile){
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; // +x -x +y -y +z -z
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / tuile, uv.getY(i) * dims[f][1] / tuileV); }
  return g;
}
// plan horizontal aux UV en mètres
export function dalle(w, d, tuile = 1, tuileV = tuile){
  const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tuile, uv.getY(i) * d / tuileV);
  return g;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S1 = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3();
export function matrice(x, y, z, ry = 0, rx = 0, rz = 0, s = 1){ E.set(rx, ry, rz, 'YXZ'); Q.setFromEuler(E); P.set(x, y, z); return new THREE.Matrix4().compose(P, Q, typeof s === 'number' ? S1.clone().setScalar(s) : s); }

/* ---------- lot de géométries statiques : tout ce qui partage un matériau devient un seul maillage ----------
   Avec une taille de cellule, le décor est découpé en carrés : chaque carré est un maillage à part,
   que la caméra peut ignorer quand il est hors de l'écran ou trop loin (liste DECOUPE). */
export const DECOUPE = [];
export class Lot {
  constructor(cellule = 0){ this.par = new Map(); this.cellule = cellule; }
  // geo est copiée puis transformée ; parent : matrice d'un groupe (bâtiment tourné, etc.)
  // mat peut être une teinte { teinte: true, base, color } : la couleur passe dans les sommets, le matériau de base est partagé
  ajouter(mat, geo, m, parent){
    let teinte = null; if (mat.teinte) { teinte = mat.color; mat = mat.base; }
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    if (mat.vertexColors && (!g.attributes.color || teinte)) { const n = g.attributes.position.count, c = new Float32Array(n * 3); if (teinte) for (let i = 0; i < n; i++) { c[i * 3] = teinte.r; c[i * 3 + 1] = teinte.g; c[i * 3 + 2] = teinte.b; } else c.fill(1); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); }
    if (!mat.vertexColors && g.attributes.color) g.deleteAttribute('color');
    if (m) g.applyMatrix4(m); if (parent) g.applyMatrix4(parent);
    let cle = mat;
    if (this.cellule) { g.computeBoundingBox(); const b = g.boundingBox, C = this.cellule; cle = Math.floor((b.min.x + b.max.x) / 2 / C) + ',' + Math.floor((b.min.z + b.max.z) / 2 / C); }
    if (!this.par.has(mat)) this.par.set(mat, new Map());
    const m2 = this.par.get(mat); if (!m2.has(cle)) m2.set(cle, []); m2.get(cle).push(g);
    return g;
  }
  // un matériau peu chargé reste en un seul morceau (un découpage ne ferait qu'ajouter des appels de dessin)
  _groupes(cellules){
    if (!this.cellule) return [...cellules.values()];
    let n = 0; for (const l of cellules.values()) for (const g of l) n += g.attributes.position.count;
    return n < 24000 ? [[...cellules.values()].flat()] : [...cellules.values()];
  }
  construire(parent, { ombre = true, recoit = true } = {}){
    const meshes = [];
    for (const [mat, cellules] of this.par) for (const list of this._groupes(cellules)) {
      const g = mergeGeometries(list, false); if (!g) continue;
      g.computeBoundingSphere();
      const me = new THREE.Mesh(g, mat); me.castShadow = ombre && !mat.transparent && !mat.userData.sansOmbre; me.receiveShadow = recoit; me.matrixAutoUpdate = false;
      parent.add(me); meshes.push(me); if (this.cellule) DECOUPE.push(me);
      list.forEach(x => x.dispose());
    }
    this.par.clear();
    return meshes;
  }
}

/* ---------- collisions : boîtes orientées et cylindres, rangés dans une grille de 8 m ---------- */
export class Collisions {
  constructor(){ this.liste = []; this.grille = new Map(); this.C = 8; }
  _cases(minx, minz, maxx, maxz, f){ const C = this.C; for (let gz = Math.floor(minz / C); gz <= Math.floor(maxz / C); gz++) for (let gx = Math.floor(minx / C); gx <= Math.floor(maxx / C); gx++) f(gx + ',' + gz); }
  _ranger(c){
    const r = c.type === 'cyl' ? c.r : Math.hypot(c.hx, c.hz);
    this._cases(c.x - r, c.z - r, c.x + r, c.z + r, k => { if (!this.grille.has(k)) this.grille.set(k, []); this.grille.get(k).push(c); });
    this.liste.push(c); return c;
  }
  // boîte centrée en (x, z), demi-tailles hx hz, tournée de rot, de y0 à y1. sol : on peut marcher dessus (marche, trottoir, plancher)
  boite(x, z, hx, hz, rot, y0, y1, o = {}){ return this._ranger({ type: 'boite', x, z, hx, hz, rot, cs: Math.cos(rot), sn: Math.sin(rot), y0, y1, ...o }); }
  cyl(x, z, r, y0, y1, o = {}){ return this._ranger({ type: 'cyl', x, z, r, y0, y1, ...o }); }
  autour(x, z, r = 2){ const vus = new Set(), out = []; this._cases(x - r, z - r, x + r, z + r, k => { const l = this.grille.get(k); if (l) for (const c of l) if (!vus.has(c)) { vus.add(c); if (c.actif !== false) out.push(c); } }); return out; }
  // hauteur du sol sous (x, z) pour quelqu'un dont les pieds sont à y (on monte les marches de moins de 0,55 m)
  surface(x, z, y, solTerrain){
    let s = solTerrain;
    for (const c of this.autour(x, z, 1)) {
      if (c.y1 > y + 0.55 || c.y1 <= s) continue;
      if (c.type === 'cyl') { if (Math.hypot(x - c.x, z - c.z) < c.r) s = c.y1; continue; }
      const dx = x - c.x, dz = z - c.z, lx = dx * c.cs - dz * c.sn, lz = dx * c.sn + dz * c.cs;
      if (Math.abs(lx) < c.hx && Math.abs(lz) < c.hz) s = c.y1;
    }
    return s;
  }
  // pousse un cercle (rayon r, de y à y + h) hors des obstacles ; renvoie true s'il a touché quelque chose
  resoudre(p, r, y, h){
    let touche = false;
    for (const c of this.autour(p.x, p.z, r + 1)) {
      if (c.y1 <= y + 0.55 || c.y0 >= y + h) continue;
      if (c.type === 'cyl') {
        const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + r;
        if (d < m) { const k = d > 1e-4 ? (m - d) / d : 0; p.x += dx * k; p.z += dz * k; touche = true; }
        continue;
      }
      const dx = p.x - c.x, dz = p.z - c.z, lx = dx * c.cs - dz * c.sn, lz = dx * c.sn + dz * c.cs;
      const qx = clamp(lx, -c.hx, c.hx), qz = clamp(lz, -c.hz, c.hz), ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez);
      if (d >= r) continue;
      let nx, nz;
      if (d > 1e-4) { const k = (r - d) / d; nx = lx + ex * k; nz = lz + ez * k; }
      else { const px = c.hx - Math.abs(lx), pz = c.hz - Math.abs(lz); if (px < pz) { nx = Math.sign(lx || 1) * (c.hx + r); nz = lz; } else { nx = lx; nz = Math.sign(lz || 1) * (c.hz + r); } }
      p.x = c.x + nx * c.cs + nz * c.sn; p.z = c.z - nx * c.sn + nz * c.cs; touche = true;
    }
    return touche;
  }
  // segment a → b (caméra) : fraction du trajet libre avant le premier obstacle
  rayon(a, b){
    let tmin = 1;
    const mx = Math.min(a.x, b.x), Mx = Math.max(a.x, b.x), mz = Math.min(a.z, b.z), Mz = Math.max(a.z, b.z);
    const vus = new Set();
    this._cases(mx - 1, mz - 1, Mx + 1, Mz + 1, k => { const l = this.grille.get(k); if (!l) return; for (const c of l) {
      if (vus.has(c) || c.actif === false || c.camera === false) continue; vus.add(c);
      const t = c.type === 'cyl' ? segCyl(a, b, c) : segBoite(a, b, c); if (t < tmin) tmin = t;
    } });
    return tmin;
  }
}
function segBoite(a, b, c){
  const ax = a.x - c.x, az = a.z - c.z, bx = b.x - c.x, bz = b.z - c.z;
  const o = [ax * c.cs - az * c.sn, a.y, ax * c.sn + az * c.cs], e = [bx * c.cs - bz * c.sn, b.y, bx * c.sn + bz * c.cs];
  const lo = [-c.hx, c.y0, -c.hz], hi = [c.hx, c.y1, c.hz]; let t0 = 0, t1 = 1;
  for (let i = 0; i < 3; i++) { const d = e[i] - o[i]; if (Math.abs(d) < 1e-6) { if (o[i] < lo[i] || o[i] > hi[i]) return 1; continue; } let ta = (lo[i] - o[i]) / d, tb = (hi[i] - o[i]) / d; if (ta > tb) [ta, tb] = [tb, ta]; t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) return 1; }
  return t0;
}
function segCyl(a, b, c){
  const dx = b.x - a.x, dz = b.z - a.z, fx = a.x - c.x, fz = a.z - c.z, A = dx * dx + dz * dz, B = 2 * (fx * dx + fz * dz), Cc = fx * fx + fz * fz - c.r * c.r;
  if (A < 1e-8) return 1; const D = B * B - 4 * A * Cc; if (D < 0) return 1; const t = (-B - Math.sqrt(D)) / (2 * A);
  if (t < 0 || t > 1) return 1; const y = a.y + (b.y - a.y) * t; return (y >= c.y0 && y <= c.y1) ? t : 1;
}

/* ---------- matériaux : bascule commune vers le Monde à l'envers ----------
   U.uEnvers (0 = Hawkins normal, 1 = Monde à l'envers) est partagé par tous les matériaux de la ville :
   couleurs désaturées et bleutées, veines sombres qui rampent depuis le sol, feuillage qui disparaît. */
export const U = { uEnvers: { value: 1 }, uTemps: { value: 0 } };
const GLSL_BRUIT = `
uniform float uEnvers; uniform float uTemps; varying vec3 vStW;
float stH(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float stN(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(stH(i), stH(i + vec3(1,0,0)), f.x), mix(stH(i + vec3(0,1,0)), stH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(stH(i + vec3(0,0,1)), stH(i + vec3(1,0,1)), f.x), mix(stH(i + vec3(0,1,1)), stH(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
export function envers(mat, { veines = true, feuilles = false, force = 1, sol = false, macro = veines, pied = false } = {}){
  const avant = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    if (avant) avant(sh, r);
    sh.uniforms.uEnvers = U.uEnvers; sh.uniforms.uTemps = U.uTemps;
    sh.vertexShader = 'varying vec3 vStW;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 stW = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        stW = instanceMatrix * stW;
      #endif
        vStW = (modelMatrix * stW).xyz; }`);
    let f = GLSL_BRUIT + sh.fragmentShader;
    if (feuilles) f = f.replace('#include <alphatest_fragment>', `#include <alphatest_fragment>
      if (stN(vStW * 2.6) < uEnvers * 0.8) discard;
      { float fr = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))); if (stN(vStW * 7.0) * 0.8 + stN(vStW * 19.0) * 0.2 < smoothstep(0.42, 0.95, fr) * 0.95) discard; }`);
    f = f.replace('#include <tonemapping_fragment>', `{
      vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(0.299, 0.587, 0.114));
      float k = uEnvers * ${force.toFixed(2)};
      ${macro ? 'c *= 0.84 + 0.3 * stN(vStW * 0.045 + 5.0) * (0.7 + 0.3 * stN(vStW * 0.31));' : ''}
      ${pied ? 'c *= mix(0.62, 1.0, smoothstep(0.0, 1.5, vStW.y)) * mix(0.9, 1.0, smoothstep(0.25, 0.75, stN(vec3(vStW.x * 2.0, 0.0, vStW.z * 2.0))));' : ''}
      c = mix(c, vec3(l * 0.6, l * 0.66, l * 0.92) * 0.78, k * 0.82);
      ${veines ? `
      vec3 q = vStW * vec3(0.5, 0.36, 0.5);
      float n1 = stN(q), n = n1 * 0.6 + stN(q * 2.3 + 7.3) * 0.4, m = stN(vStW * vec3(1.5, 1.1, 1.5) + 3.1);
      float veine = 1.0 - smoothstep(0.004, 0.024, abs(n - 0.5)), veine2 = 1.0 - smoothstep(0.003, 0.016, abs(m - 0.5));
      float bas = 1.0 - smoothstep(${sol ? '-50.0, 50.0' : '0.2, 5.5'}, vStW.y);
      float tache = smoothstep(0.42, 0.66, stN(vStW * 0.055 + 11.0));
      float zone = clamp(bas + tache * 0.75, 0.0, 1.0) * k;
      c *= 1.0 - k * 0.25 * tache;
      c = mix(c, vec3(0.018, 0.01, 0.014), max(veine, veine2 * 0.55) * zone * 0.92);
      c += vec3(0.3, 0.02, 0.015) * veine * zone * (0.5 + 0.5 * sin(uTemps * 1.3 + n1 * 23.0)) * 0.018;` : ''}
      gl_FragColor.rgb = c; }
      #include <tonemapping_fragment>`);
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => 'envers' + veines + feuilles + force + sol + macro + pied;
  return mat;
}
// matériau standard de la ville (bascule comprise)
export function std(o = {}, e = {}){ return envers(new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.85, metalness: 0 }, o)), e); }

// décalque (route posée sur le sol, vitre sur un mur…) : décalage de profondeur pour éviter le scintillement de loin
export function decal(mat, k = 1){ mat.polygonOffset = true; mat.polygonOffsetFactor = -k; mat.polygonOffsetUnits = -k * 2; return mat; }
