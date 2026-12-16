/* Multivers Escape · Stranger Things — la ville de Hawkins sur son île flottante
   Relief, routes, trottoirs, bâtiments (dont 4 où l'on entre), arbres, décor de rue, carrière, antenne, laboratoire clôturé.
   Tout le décor fixe est fusionné par matériau (peu d'appels de dessin) ; les collisions sont enregistrées au fur et à mesure.
   Coordonnées en mètres : x vers l'est, z vers le sud. L'arrivée est au sud de la rue principale (0, 90). */
import * as THREE from 'three';
import { mulberry32, clamp, lerp, smooth, bruit2, boite, dalle, matrice, Lot, std, envers, decal, U, DECOUPE } from './outils.js';
const DECOUPE_SOL = DECOUPE;
import { enseigne } from './textures.js';

export const CENTRE = { x: 0, z: -8 }, ILE = { A: 125, B: 122 };
const PI = Math.PI, H = PI / 2;

/* ---------- plan de la ville ---------- */
export const ROUTES = [ // routes goudronnées (rectangles), sens = direction de la voie
  { id: 'principale', x0: -4, x1: 4, z0: -48, z1: 100, sens: 'ns' },
  { id: 'elm', x0: -92, x1: 90, z0: 6, z1: 14, sens: 'eo' },
  { id: 'chene', x0: -56, x1: -4, z0: 70, z1: 78, sens: 'eo' },
  { id: 'erable', x0: -56, x1: -48, z0: 14, z1: 70, sens: 'ns' },
  { id: 'nord', x0: -58, x1: 96, z0: -48, z1: -40, sens: 'eo' },
  { id: 'labo', x0: -58, x1: -50, z0: -66, z1: -48, sens: 'ns' }
];
const CARREFOURS = [[-4, 4, 6, 14], [-4, 4, 70, 78], [-56, -48, 6, 14], [-56, -48, 70, 78], [-4, 4, -48, -40], [-58, -50, -48, -40]];
const PARKINGS = [[14, 34, -30, -2], [42, 96, -74, -48], [-30, -4, 80, 96], [-92, -50, -77, -66], [22, 34, 30, 40]];
const TROTTOIRS = [ // x0 x1 z0 z1
  [-7, -4, 17, 70], [-7, -4, 81, 100], [4, 7, 17, 100],
  [-48, -7, 3, 6], [7, 90, 3, 6], [-92, -59, 3, 6], [-45, -7, 14, 17], [7, 90, 14, 17], [-92, -59, 14, 17],
  [-59, -56, 17, 70], [-48, -45, 17, 67], [-45, -7, 67, 70], [-45, -7, 78, 81]
];
export const CHEMINS = [ // chemins de terre (polylignes)
  [[0, -48], [-2, -58], [-9, -65], [-14, -70.5]],
  [[-2, -58], [6, -70], [16, -84], [26, -94], [28, -98]],
  [[-58, -40], [-70, -30], [-80, -12], [-82, 3]]
];
const CARRIERE = { x: 84, z: 76, r: 19, fond: -9, eau: -7 };
const ANTENNE = { x: -84, z: 84 };
// emprises à aplanir et à garder libres d'arbres : [x0, x1, z0, z1, marge]
const PADS = [
  [-27.5, -7.5, 42, 58, 2], [-23.5, -7.5, 29, 40, 2], [-22.5, -7.5, 17, 27, 2], [7.5, 21.5, 44, 58, 2], [7.5, 23.5, 29, 41, 2], [7.5, 19.5, 17, 27, 2],
  [-76, -59.5, 19, 33, 2], [-76, -59.5, 37, 56, 2], [-76, -59.5, 55, 69, 2], [-44.5, -28.5, 19, 33, 2], [-44.5, -28.5, 37, 51, 2], [-44.5, -28.5, 54, 68, 2],
  [8, 25, 66, 78, 2], [8, 25, 82, 94, 2], [-23.5, -8.5, -84, -67, 4], [-29.5, -24.5, -81.5, -76.5, 2], [22.5, 33.5, -107.5, -96.5, 4],
  [34, 82, -36, -5, 2], [45, 93, -103, -71, 3], [-97, -63, -103, -73, 3], [-51.5, -45.5, -70.5, -64.5, 1], [-31, -8, 82, 95.5, 1], [65.5, 74.5, 35.5, 44.5, 2]
];
const EMPRISES = []; // contours des bâtiments pour la carte

export function rayonIle(a){ const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return 1 / Math.pow(Math.pow(c / ILE.A, 5) + Math.pow(s / ILE.B, 5), 1 / 5) * (1 + 0.025 * Math.sin(a * 7) + 0.015 * Math.sin(a * 13 + 1)); }
export function dansIle(x, z, marge = 0){ const dx = x - CENTRE.x, dz = z - CENTRE.z; return Math.hypot(dx, dz) < rayonIle(Math.atan2(dz, dx)) - marge; }
const dansRect = (x, z, r, m = 0) => x > r[0] - m && x < r[1] + m && z > r[2] - m && z < r[3] + m;
function distRect(x, z, r){ const dx = Math.max(r[0] - x, 0, x - r[1]), dz = Math.max(r[2] - z, 0, z - r[3]); return Math.hypot(dx, dz); }
function distSeg(px, pz, a, b){ const vx = b[0] - a[0], vz = b[1] - a[1], t = clamp(((px - a[0]) * vx + (pz - a[1]) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(px - a[0] - vx * t, pz - a[1] - vz * t); }
export const distChemin = (x, z) => { let d = 1e9; for (const c of CHEMINS) for (let i = 0; i < c.length - 1; i++) d = Math.min(d, distSeg(x, z, c[i], c[i + 1])); return d; };

/* ---------- construction ---------- */
export function construireMonde(ctx){
  const { scene, T, col, qualite } = ctx, PERF = qualite === 'performance';
  const n2 = bruit2(83), lot = new Lot(48), elec = [], interieurs = [], lampes = [], vitres = [];
  const rnd = mulberry32(1983);
  const R = (a, b) => a + rnd() * (b - a);

  /* matériaux */
  // couleurs unies : un matériau de base par type de surface, la couleur est portée par les sommets (bien moins d'appels de dessin)
  const bases = new Map();
  const cleO = o => JSON.stringify(o, (k, v) => v && v.isTexture ? v.uuid : v);
  const C = (hex, o = {}, e = {}) => { const k = cleO(o) + cleO(e); if (!bases.has(k)) bases.set(k, std(Object.assign({ vertexColors: true }, o), e)); return { teinte: true, base: bases.get(k), color: new THREE.Color(hex) }; };
  const NT = (t, k = 1) => ({ map: t.map, normalMap: t.normal || null, normalScale: new THREE.Vector2(k, k) });
  // sol : mélange de quatre textures (herbe, feuilles mortes, terre, roche) selon des poids portés par les sommets
  const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: T.herbe.map, normalMap: T.litiere.normal, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.96 });
  terrainMat.onBeforeCompile = sh => {
    sh.uniforms.tLit = { value: T.litiere.map }; sh.uniforms.tTerre = { value: T.terre.map }; sh.uniforms.tRoche = { value: T.roche.map };
    sh.fragmentShader = 'uniform sampler2D tLit, tTerre, tRoche;\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      vec2 uvS = vStW.xz / 3.4;
      vec3 cH = texture2D(map, uvS).rgb * 0.7 + texture2D(map, vStW.xz / 23.0).rgb * 0.3;
      vec3 cL = texture2D(tLit, uvS * 1.2 + 0.37).rgb, cT = texture2D(tTerre, uvS * 0.9).rgb, cR = texture2D(tRoche, vStW.xz / 7.0 + vStW.y * 0.04).rgb;
      float nz = stN(vStW * 0.32) * 0.6 + stN(vStW * 1.4) * 0.4;
      vec4 W = vec4(vColor, clamp(1.0 - vColor.r - vColor.g - vColor.b, 0.0, 1.0));
      W = pow(max(W * (0.55 + vec4(nz, 1.0 - nz, nz * 0.8 + 0.2, 1.0 - nz * 0.5) * 0.9), 0.0), vec4(2.2)); W /= max(dot(W, vec4(1.0)), 1e-4);
      diffuseColor.rgb *= cH * W.x + cL * W.y + cT * W.z + cR * W.w;`).replace('#include <color_fragment>', '');
  };
  const M = {
    terrain: envers(terrainMat, { sol: true, macro: true }),
    route: decal(std({ ...NT(T.route, 0.6), roughness: 0.82 }), 1), asphalte: decal(std({ ...NT(T.asphalte, 0.6), roughness: 0.86 }), 2),
    beton: std({ ...NT(T.beton, 0.8), roughness: 0.92 }),
    chemin: decal(std({ map: T.terre.map, normalMap: T.terre.normal, color: '#c8b8a0', roughness: 1 }), 1),
    brique: std({ ...NT(T.brique, 1), roughness: 0.9 }, { pied: true }),
    briqueClaire: std({ ...NT(T.brique, 1), roughness: 0.9, color: '#e8d8c8' }, { pied: true }),
    bardeaux: std({ ...NT(T.bardeaux, 1), roughness: 0.92, color: '#9a9a9a' }),
    bardeauxBrun: std({ ...NT(T.bardeaux, 1), roughness: 0.92, color: '#b89a84' }),
    toitPlat: std({ ...NT(T.asphalte, 0.5), color: '#d2cec4', roughness: 0.95 }),
    planches: std({ ...NT(T.planches, 1), roughness: 0.82 }),
    parquet: std({ ...NT(T.planches, 0.7), roughness: 0.55, color: '#c09a70' }),
    porche: std({ ...NT(T.planches, 1), roughness: 0.82, color: '#a9aea8' }, { pied: true }),
    rondins: std({ ...NT(T.rondins, 1.2), roughness: 0.9 }, { pied: true }),
    ecorce: std({ ...NT(T.ecorce, 1.4), roughness: 0.95 }),
    roche: std({ ...NT(T.roche, 1.2), roughness: 0.95 }),
    metal: std({ map: T.metal.map, metalness: 0.55, roughness: 0.45 }),
    tole: std({ map: T.tole.map, normalMap: T.tole.normal, metalness: 0.5, roughness: 0.5 }),
    chrome: std({ color: '#dfe4e8', metalness: 1, roughness: 0.16 }, { veines: false }),
    verre: std({ color: '#141c24', metalness: 0.4, roughness: 0.05 }, { veines: false }),
    fenetre: decal(std({ map: T.fenetre, emissiveMap: T.fenetreL, emissive: '#ffffff', emissiveIntensity: 0, roughness: 0.22, metalness: 0.15 }, { veines: false }), 2),
    porte: c => C(c, { map: T.porte, roughness: 0.6 }),
    bardage: c => C(c, { map: T.bardage.map, normalMap: T.bardage.normal, roughness: 0.82 }, { pied: true }),
    damier: std({ ...NT(T.damier, 0.4), roughness: 0.35 }), moquette: std({ map: T.moquette.map, roughness: 1 }),
    papier: std({ map: T.papier.map, roughness: 0.9 }), carrelage: std({ ...NT(T.carrelage, 0.5), roughness: 0.4 }), parpaing: std({ ...NT(T.parpaing, 0.8), roughness: 0.9 }, { pied: true }),
    eau: std({ color: '#16303a', roughness: 0.06, metalness: 0.3 }, { veines: false }),
    feuillage: envers(new THREE.MeshStandardMaterial({ map: T.feuilles.map, normalMap: T.feuilles.normal, roughness: 0.85, vertexColors: true, side: THREE.DoubleSide }), { feuilles: true, veines: false, macro: true })
  };
  elec.push({ mat: M.fenetre, type: 'fenetre', base: 1.25 });
  const neons = new Map();
  const neon = (hex, base = 2.2, type = 'neon') => { const k = hex + base + type; if (neons.has(k)) return neons.get(k); const m = envers(new THREE.MeshStandardMaterial({ color: '#111', emissive: hex, emissiveIntensity: base, roughness: 0.4 }), { veines: false, force: 0.4 }); m.userData.sansOmbre = true; elec.push({ mat: m, type, base, ph: rnd() * 10 }); neons.set(k, m); return m; };
  const panneauTex = (tex, base = 1.6, type = 'neon', o = {}) => { const m = decal(envers(new THREE.MeshStandardMaterial(Object.assign({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: base, roughness: 0.5, transparent: true, alphaTest: 0.02 }, o)), { veines: false, force: 0.5 }), 3); m.userData.sansOmbre = true; elec.push({ mat: m, type, base, ph: rnd() * 10 }); return m; };
  const peint = (tex, o = {}) => std(Object.assign({ map: tex, roughness: 0.75 }, o), { veines: true });

  /* ---------- relief : grille de hauteurs (aussi utilisée pour marcher) ---------- */
  const G = 1.6, N = 164, O = -N * G / 2; // de -131 à 131 m
  const HF = new Float32Array((N + 1) * (N + 1));
  function aplat(x, z){
    let w = 0;
    for (const r of ROUTES) w = Math.max(w, 1 - smooth(4, 12, distRect(x, z, [r.x0, r.x1, r.z0, r.z1])));
    for (const r of PARKINGS) w = Math.max(w, 1 - smooth(3, 10, distRect(x, z, r)));
    for (const p of PADS) w = Math.max(w, 1 - smooth(p[4], p[4] + 9, distRect(x, z, p)));
    w = Math.max(w, 1 - smooth(3, 7, distChemin(x, z)) * 0.75);
    return w;
  }
  function hBrute(x, z){
    let h = 0;
    const nord = smooth(-38, -78, z), ouest = smooth(-62, -108, x), est = smooth(60, 100, x) * smooth(40, -20, z);
    h += (n2.fbm(x * 0.022, z * 0.022, 4) - 0.42) * 8 * nord + (n2.fbm(x * 0.03 + 5, z * 0.03, 3) - 0.3) * 6 * ouest + (n2.fbm(x * 0.03, z * 0.03 + 9, 3) - 0.35) * 5 * est;
    h += 9.5 * Math.exp(-((x - ANTENNE.x) ** 2 + (z - ANTENNE.z) ** 2) / (2 * 11 * 11));
    h *= 1 - aplat(x, z);
    const dq = Math.hypot(x - CARRIERE.x, z - CARRIERE.z); if (dq < CARRIERE.r + 1) h = lerp(h, CARRIERE.fond + n2(x * 0.3, z * 0.3) * 0.8, smooth(CARRIERE.r + 1, CARRIERE.r - 3.5, dq));
    const dx = x - CENTRE.x, dz = z - CENTRE.z, re = rayonIle(Math.atan2(dz, dx)), d = Math.hypot(dx, dz); h -= smooth(re - 6, re, d) * 0.8;
    return h;
  }
  function hauteur(x, z){
    const gx = clamp((x - O) / G, 0, N - 1.001), gz = clamp((z - O) / G, 0, N - 1.001), i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j;
    const a = HF[j * (N + 1) + i], b = HF[j * (N + 1) + i + 1], c = HF[(j + 1) * (N + 1) + i], d = HF[(j + 1) * (N + 1) + i + 1];
    return fx + fz < 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz); // même découpe que le maillage
  }
  const sol = (x, z, y = 99) => col.surface(x, z, y, hauteur(x, z));
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) HF[j * (N + 1) + i] = hBrute(O + i * G, O + j * G);

  /* ---------- outil de construction : repère d'un bâtiment (façade vers +z local) ---------- */
  class Rep {
    constructor(x, z, ry, y = 0, l = lot){ this.x = x; this.z = z; this.ry = ry; this.y = y; this.cs = Math.cos(ry); this.sn = Math.sin(ry); this.m = matrice(x, y, z, ry); this.lot = l; }
    w(lx, lz){ return [this.x + lx * this.cs + lz * this.sn, this.z - lx * this.sn + lz * this.cs]; }
    box(mat, w, h, d, lx, ly, lz, t = 1, tv, r = 0){ this.lot.ajouter(mat, boite(w, h, d, t, tv), matrice(lx, ly, lz, r), this.m); }
    geo(mat, g, lx, ly, lz, ry = 0, rx = 0, rz = 0, s = 1){ this.lot.ajouter(mat, g, matrice(lx, ly, lz, ry, rx, rz, s), this.m); }
    col(lx, lz, hx, hz, y0, y1, o = {}, r = 0){ const [x, z] = this.w(lx, lz); return col.boite(x, z, hx, hz, this.ry + r, this.y + y0, this.y + y1, o); }
    pad(x0, x1, z0, z1){ const a = this.w(x0, z0), b = this.w(x1, z1); EMPRISES.push([Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])]); }
  }
  const fenGeo = new Map();
  function geoFenetre(w, h, k){ const key = w + 'x' + h + ':' + k; if (!fenGeo.has(key)) { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv, u0 = (k % 2) * 0.5, v0 = k < 2 ? 0.5 : 0; for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * 0.5, v0 + uv.getY(i) * 0.5); fenGeo.set(key, g); } return fenGeo.get(key); }
  // fenêtre plaquée sur une façade (face : 0 avant, 1 droite +x, 2 arrière, 3 gauche -x)
  function fenetre(rep, lx, ly, lz, w, h, face = 0, k = null, volets = null){
    const ry = [0, H, PI, -H][face], kk = k ?? ((rnd() * 4) | 0);
    rep.geo(M.fenetre, geoFenetre(w, h, kk), lx, ly, lz, ry);
    const ox = Math.cos(ry), oz = -Math.sin(ry), nx = Math.sin(ry) * 0.05, nz = Math.cos(ry) * 0.05; // ox oz : axe de la façade
    rep.box(C('#e8e4da'), w + 0.16, 0.08, 0.12, lx + nx, ly - h / 2 - 0.04, lz + nz, 1, 1, ry); // appui
    if (volets) for (const s of [-1, 1]) rep.box(volets, w * 0.42, h * 1.02, 0.05, lx + ox * s * (w * 0.5 + w * 0.23) + nx * 0.6, ly, lz + oz * s * (w * 0.5 + w * 0.23) + nz * 0.6, 1, 1, ry);
  }
  // toit à deux pans (faîtage selon x local) sur une emprise w × d dont la façade est en z = 0
  function toit(rep, w, d, hMur, pente, mat, pignon, debord = 0.5, l){
    const r = l || rep, hh = d / 2 * pente, a = Math.atan(pente), L = Math.hypot(d / 2, hh) + debord;
    for (const s of [-1, 1]) { const g = boite(w + debord * 2, 0.18, L, 2, 2); r.lot.ajouter(mat, g, matrice(0, hMur + hh - Math.sin(a) * L / 2 + 0.1, -d / 2 + s * Math.cos(a) * L / 2, 0, s * a), r.m); }
    const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, hh); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false }); g.rotateY(H);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2, uv.getY(i) / 2);
    for (const s of [-1, 1]) r.lot.ajouter(pignon, g, matrice(s * w / 2 - 0.1, hMur, -d / 2, 0), r.m);
    return hh;
  }
  // toit plat avec acrotère
  function toitPlat(rep, w, d, h, mur, l){
    const r = l || rep; r.box(M.toitPlat, w - 0.1, 0.2, d - 0.1, 0, h - 0.1, -d / 2, 3);
    for (const [lx, lz, ww, dd] of [[0, -0.15, w, 0.3], [0, -d + 0.15, w, 0.3], [-w / 2 + 0.15, -d / 2, 0.3, d], [w / 2 - 0.15, -d / 2, 0.3, d]]) r.box(mur, ww, 0.7, dd, lx, h + 0.35, lz, 1.6);
    r.box(C('#cfc8bb'), w + 0.1, 0.12, 0.42, 0, h + 0.72, -0.15, 1);
  }
  // fenêtres sur les côtés et l'arrière (faces 1 droite, 2 arrière, 3 gauche)
  function fenetresCotes(rep, w, d, h, etages = 1, k = 3, faces = [1, 2, 3]){
    for (let e = 0; e < etages; e++) { const y = 1.7 + e * 3.2; if (y > h - 1) break;
      if (faces.includes(2)) for (let x = -w / 2 + 2; x <= w / 2 - 1.9; x += 3.2) fenetre(rep, x, y, -d - 0.02, 1.1, 1.3, 2, k);
      for (const f of [1, 3]) if (faces.includes(f)) for (let z = -2.2; z >= -d + 1.8; z -= 3.6) fenetre(rep, f === 1 ? w / 2 + 0.02 : -w / 2 - 0.02, y, z, 1.1, 1.3, f, k); }
  }
  // murs pleins (bâtiment où l'on n'entre pas) : un bloc, une collision
  function bloc(rep, w, d, h, mur, t = 2){ rep.box(mur, w, h, d, 0, h / 2, -d / 2, t); rep.col(0, -d / 2, w / 2, d / 2, 0, h + 1); rep.pad(-w / 2, w / 2, -d, 0); }
  // murs creux avec une porte en façade (bâtiment où l'on entre)
  function coque(rep, w, d, h, ext, int, porteL, porteH, l = lot){
    const e = 0.25, gx = porteL / 2;
    const seg = (mat, ww, lx, lz, dd, hh = h, ly = hh / 2) => rep.box(mat, ww, hh, dd, lx, ly, lz, 2);
    // façade en deux morceaux + linteau
    const wl = w / 2 - gx; seg(ext, wl, -gx - wl / 2, -e / 2, e); seg(ext, wl, gx + wl / 2, -e / 2, e); seg(ext, porteL, 0, -e / 2, e, h - porteH, porteH + (h - porteH) / 2);
    rep.col(-gx - wl / 2, -e / 2, wl / 2, e / 2, 0, h); rep.col(gx + wl / 2, -e / 2, wl / 2, e / 2, 0, h);
    seg(ext, w, 0, -d + e / 2, e); rep.col(0, -d + e / 2, w / 2, e / 2, 0, h);
    seg(ext, e, -w / 2 + e / 2, -d / 2, d); rep.col(-w / 2 + e / 2, -d / 2, e / 2, d / 2, 0, h);
    seg(ext, e, w / 2 - e / 2, -d / 2, d); rep.col(w / 2 - e / 2, -d / 2, e / 2, d / 2, 0, h);
    // revêtement intérieur
    const ri = (ww, lx, lz, dd) => rep.box(int, ww, h - 0.02, dd, lx, h / 2, lz, 2);
    ri(w / 2 - gx - e, -gx - (w / 2 - gx - e) / 2 - 0.0, -e - 0.01, 0.02); ri(w / 2 - gx - e, gx + (w / 2 - gx - e) / 2, -e - 0.01, 0.02);
    ri(w - 2 * e, 0, -d + e + 0.01, 0.02); ri(0.02, -w / 2 + e + 0.01, -d / 2, d - 2 * e); ri(0.02, w / 2 - e - 0.01, -d / 2, d - 2 * e);
    rep.pad(-w / 2, w / 2, -d, 0);
  }
  // intérieur : sol, plafond et toit à part (cachés quand on est dedans), lumière
  function interieur(nom, rep, w, d, h, solMat, opts = {}){
    const gT = new THREE.Group(), lt = new Lot(), rT = new Rep(rep.x, rep.z, rep.ry, rep.y, lt);
    rep.box(solMat, w - 0.5, 0.1, d - 0.5, 0, 0.05, -d / 2, opts.tSol || 2);
    rep.col(0, -d / 2, w / 2 - 0.25, d / 2 - 0.25, -0.5, 0.1, { sol: true, camera: false });
    rT.box(opts.plafond || C('#e6e2d8', { roughness: 0.95 }), w - 0.5, 0.08, d - 0.5, 0, h - 0.04, -d / 2, 2);
    const it = { nom, rep, w, d, h, groupe: gT, lot: lt, r: rT, dedans: false, lum: opts.lum || '#ffd6a0', lumI: opts.lumI ?? 1 };
    interieurs.push(it); return it;
  }
  const fini = it => { it.lot.construire(it.groupe); scene.add(it.groupe); };

  /* ---------- enseignes ---------- */
  function panneau(rep, tex, w, h, lx, ly, lz, ry = 0, base = 1.6, type = 'neon', fond = null){
    if (fond) rep.box(fond, w + 0.2, h + 0.2, 0.12, lx - Math.sin(ry) * 0.07, ly, lz - Math.cos(ry) * 0.07, 1, 1, ry);
    rep.geo(panneauTex(tex, base, type), new THREE.PlaneGeometry(w, h), lx, ly, lz, ry);
  }

  /* =====================================================================
     BÂTIMENTS
     ===================================================================== */
  const blancCasse = C('#e8e4da'), noirMat = C('#1c1c1e', { roughness: 0.6 }), rougeSombre = C('#7a2a24'), boisFonce = C('#5b3d28', { roughness: 0.8 });

  /* --- cinéma (ouest) : marquise à ampoules, enseigne verticale --- */
  {
    const r = new Rep(-7.5, 50, H), w = 16, d = 20, h = 9.5;
    bloc(r, w, d, h, M.briqueClaire, 1.6); toitPlat(r, w, d, h, M.briqueClaire); fenetresCotes(r, w, d, h, 2, 3, [2]);
    r.box(rougeSombre, w, 3.2, 0.3, 0, 1.6, 0.15, 2); // soubassement
    r.box(M.verre, 4.2, 2.6, 0.06, 0, 1.4, 0.32); r.box(M.chrome, 4.4, 0.1, 0.1, 0, 2.75, 0.33);
    for (const s of [-1, 1]) { r.box(noirMat, 1.6, 2.2, 0.1, s * 5.2, 1.5, 0.34); panneau(r, enseigne('', { w: 256, h: 360, fond: s < 0 ? '#1c2a4a' : '#4a1c22', lignes: s < 0 ? ['SÉANCE', '20 H'] : ['CE SOIR', '★★★'], police: '700 70px Oswald, Impact, sans-serif', couleur: '#f4e7c4' }), 1.4, 1.95, s * 5.2, 1.5, 0.4, 0, 0.5, 'neon'); }
    // marquise
    r.box(C('#2a2a2e'), w * 0.85, 0.35, 3.4, 0, 4.1, 1.7, 1); r.box(C('#f2ead8', { roughness: 0.5 }), w * 0.85, 1.3, 0.12, 0, 4.85, 3.4, 1);
    panneau(r, enseigne('', { w: 1024, h: 180, fond: '#f2ead8', couleur: '#1a1a1a', lignes: ['FILM D’HORREUR  ·  DOUBLE PROGRAMME'], police: '700 92px Oswald, Impact, sans-serif' }), w * 0.8, 1.05, 0, 4.85, 3.47, 0, 0.9, 'neon');
    const amp = neon('#ffcf7a', 2.6, 'chenillard'); const g = new THREE.SphereGeometry(0.07, 8, 6);
    for (let i = 0; i <= 26; i++) { const x = -w * 0.42 + i * w * 0.84 / 26; r.geo(amp, g, x, 5.55, 3.42); r.geo(amp, g, x, 4.15, 3.42); }
    // enseigne verticale
    r.box(C('#2a2a2e'), 0.5, 6.2, 1.8, w * 0.36, 7.4, 1.1);
    panneau(r, enseigne('', { w: 256, h: 1024, lignes: ['C', 'I', 'N', 'É', 'M', 'A'], police: '700 150px Oswald, Impact, sans-serif', couleur: '#fff3d0', neon: '#ff4a2a' }), 1.6, 5.9, w * 0.36 + 0.27, 7.4, 1.1, H, 2.2);
    panneau(r, enseigne('', { w: 256, h: 1024, lignes: ['C', 'I', 'N', 'É', 'M', 'A'], police: '700 150px Oswald, Impact, sans-serif', couleur: '#fff3d0', neon: '#ff4a2a' }), 1.6, 5.9, w * 0.36 - 0.27, 7.4, 1.1, -H, 2.2);
    for (let k = 0; k < 3; k++) fenetre(r, -5 + k * 5, 7.4, 0.02, 1.6, 1.8, 0, 3);
  }
  /* --- bazar (ouest) : vitrine et auvent rayé --- */
  {
    const r = new Rep(-7.5, 34.5, H), w = 11, d = 16, h = 6;
    bloc(r, w, d, h, M.brique); toitPlat(r, w, d, h, M.brique); fenetresCotes(r, w, d, h, 1, 1);
    r.box(C('#3d5a3a'), w, 3, 0.2, 0, 1.5, 0.1, 2); r.box(M.verre, 3.6, 2.2, 0.05, -2.8, 1.5, 0.22); r.box(M.verre, 3.6, 2.2, 0.05, 2.8, 1.5, 0.22);
    r.geo(M.porte('#3d5a3a'), new THREE.PlaneGeometry(1.1, 2.3), 0, 1.15, 0.22);
    const ray = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f0e8d8' : '#2f6d4a'; x.fillRect(i * 8, 0, 8, 8); } return c; })()); ray.colorSpace = THREE.SRGBColorSpace; ray.wrapS = THREE.RepeatWrapping;
    const auvent = std({ map: ray, roughness: 0.9, side: THREE.DoubleSide }); const ga = new THREE.PlaneGeometry(w - 0.4, 1.8); const uv = ga.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 6);
    r.geo(auvent, ga, 0, 3.3, 0.8, 0, -0.95);
    panneau(r, enseigne('BAZAR GÉNÉRAL', { fond: '#f0e8d8', couleur: '#2f4a32', police: '700 120px Oswald, Impact, sans-serif' }), 6.5, 1.1, 0, 4.7, 0.05, 0, 0.35, 'neon');
    for (let k = 0; k < 3; k++) fenetre(r, -3.5 + k * 3.5, 4.9, 0.02, 1.2, 1.3, 0, 1);
  }
  /* --- salle d'arcade (ouest, on entre) --- */
  const arcade = (() => {
    const r = new Rep(-7.5, 22, H), w = 10, d = 15, h = 5.4;
    coque(r, w, d, h, M.brique, C('#1e1a2e', { roughness: 0.9 }), 2.2, 2.6);
    const it = interieur('arcade', r, w, d, h, M.moquette, { lum: '#b48cff', lumI: 0.6, tSol: 3, plafond: C('#14121c') });
    toitPlat(r, w, d, h, M.brique, it.r);
    r.box(noirMat, w, 0.8, 0.35, 0, 3.15, 0.18); // bandeau
    panneau(r, enseigne('ARCADE', { police: '400 180px Monoton, Oswald, Impact, sans-serif', couleur: '#ffffff', neon: '#ff2fa0' }), 5.2, 1.3, 0, 4.25, 0.12, 0, 2.6);
    panneau(r, enseigne('JEUX VIDÉO · FLIPPERS', { police: '700 110px Oswald, Impact, sans-serif', couleur: '#e9fbff', neon: '#2ee6ff' }), 4, 0.6, 0, 3.15, 0.37, 0, 2.2);
    r.box(M.verre, 2.4, 1.6, 0.05, -3.4, 1.6, 0.04); r.box(M.verre, 2.4, 1.6, 0.05, 3.4, 1.6, 0.04);
    // bornes d'arcade le long des murs (écrans animés)
    const ecrans = [];
    for (let k = 0; k < 4; k++) for (const s of [-1, 1]) {
      const lz = -3.5 - k * 2.5, lx = s * (w / 2 - 0.85);
      r.box(C(['#1b2b6b', '#6b1b4b', '#1b5b3b', '#5b3b1b'][k]), 0.8, 1.8, 0.8, lx, 0.9, lz); r.box(noirMat, 0.82, 0.25, 0.6, lx - s * 0.05, 1.95, lz);
      r.col(lx, lz, 0.4, 0.4, 0, 2);
      ecrans.push({ lx: lx - s * 0.41, lz, ry: -s * H });
    }
    const it2 = it; it2.ecrans = ecrans.map(e => { const [x, z] = r.w(e.lx, e.lz); return { x, y: 1.45, z, ry: r.ry + e.ry }; });
    // comptoir des lots, néons au plafond
    r.box(C('#3a2a4a'), 3.2, 1.05, 0.7, 0, 0.52, -d + 1.4); r.box(C('#ffd23a', { roughness: 0.4 }), 3.3, 0.06, 0.8, 0, 1.08, -d + 1.4); r.col(0, -d + 1.4, 1.6, 0.35, 0, 1.1);
    const nr = neon('#ff2fa0', 2.4), nb = neon('#2ee6ff', 2.4);
    it.r.box(nr, 0.06, 0.06, d - 2, -w / 2 + 0.4, h - 0.3, -d / 2); it.r.box(nb, 0.06, 0.06, d - 2, w / 2 - 0.4, h - 0.3, -d / 2);
    fini(it); return it;
  })();
  /* --- diner (est, on entre) : façade chromée, damier, banquettes, juke-box --- */
  const diner = (() => {
    const r = new Rep(7.5, 51, -H), w = 14, d = 14, h = 5;
    const ext = C('#d9dee2', { metalness: 0.75, roughness: 0.25 });
    coque(r, w, d, h, ext, C('#e9dcc4', { roughness: 0.8 }), 2, 2.5);
    const it = interieur('diner', r, w, d, h, M.damier, { lum: '#ffe2b8', lumI: 1.1, tSol: 1.2 });
    toitPlat(r, w, d, h, ext, it.r);
    r.box(C('#b8262c', { roughness: 0.4 }), w + 0.02, 0.5, 0.06, 0, 1.0, 0.03); r.box(C('#b8262c', { roughness: 0.4 }), w + 0.02, 0.3, 0.06, 0, 3.4, 0.03);
    for (const s of [-1, 1]) r.box(M.verre, 4.4, 1.6, 0.05, s * 4.2, 2.1, 0.05);
    panneau(r, enseigne('DINER', { police: '400 190px Monoton, Oswald, Impact, sans-serif', couleur: '#fff4f0', neon: '#ff3030' }), 5, 1.4, 0, 4.35, 0.1, 0, 2.6);
    panneau(r, enseigne('OUVERT', { police: '700 130px Oswald, Impact, sans-serif', couleur: '#e8fff0', neon: '#30ff8a' }), 1.3, 0.42, 3.4, 2.65, 0.1, 0, 2.2);
    // comptoir + tabourets
    r.box(C('#e8e2d4', { roughness: 0.4 }), 8, 1.05, 0.7, 1, 0.52, -9.2); r.box(C('#c8303a', { roughness: 0.35 }), 8.1, 0.07, 0.85, 1, 1.08, -9.2); r.col(1, -9.2, 4, 0.35, 0, 1.1);
    r.box(C('#cfc6b0'), 8, 1.9, 0.5, 1, 0.95, -d + 0.5); r.col(1, -d + 0.5, 4, 0.25, 0, 2);
    const tab = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 16), pied = new THREE.CylinderGeometry(0.05, 0.08, 0.7, 8), rouge = C('#c8303a', { roughness: 0.35 });
    for (let k = 0; k < 6; k++) { r.geo(rouge, tab, -2.2 + k * 1.3, 0.78, -8.25); r.geo(M.chrome, pied, -2.2 + k * 1.3, 0.38, -8.25); }
    // banquettes contre la façade
    for (let k = 0; k < 3; k++) { const lx = -5 + k * 3.6; for (const dz of [-0.9, 0.9]) { r.box(rouge, 1.5, 0.5, 0.55, lx, 0.25, -1.9 + dz); r.box(rouge, 1.5, 0.75, 0.18, lx, 0.85, -1.9 + dz * 1.38); } r.box(C('#e8e2d4', { roughness: 0.3 }), 1.4, 0.06, 0.8, lx, 0.78, -1.9); r.geo(M.chrome, new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), lx, 0.38, -1.9); r.col(lx, -1.9, 0.8, 1.15, 0, 1.0); }
    // juke-box (point d'anecdote)
    r.box(C('#5a2a1a', { roughness: 0.5 }), 0.95, 1.5, 0.6, -4.6, 0.75, -d + 0.65); r.col(-4.6, -d + 0.65, 0.5, 0.3, 0, 1.6);
    const jb = neon('#ffb030', 2.2, 'neon'); r.geo(jb, new THREE.TorusGeometry(0.4, 0.05, 8, 24, PI), -4.6, 1.2, -d + 0.97); r.box(neon('#ff3a8a', 1.8), 0.7, 0.35, 0.03, -4.6, 0.75, -d + 0.96);
    it.r.box(neon('#fff0d8', 1.4, 'neon'), 0.3, 0.05, 0.3, -3, h - 0.1, -5); it.r.box(neon('#fff0d8', 1.4, 'neon'), 0.3, 0.05, 0.3, 3, h - 0.1, -5);
    fini(it); return it;
  })();
  /* --- poste de police (est) --- */
  {
    const r = new Rep(7.5, 35, -H), w = 12, d = 16, h = 6.5;
    bloc(r, w, d, h, M.brique); toitPlat(r, w, d, h, M.brique); fenetresCotes(r, w, d, h, 2, 3);
    r.box(C('#c9c3b5'), 3.6, 3.2, 0.5, 0, 1.6, 0.25); r.geo(M.porte('#2a3a5a'), new THREE.PlaneGeometry(1.6, 2.4), 0, 1.2, 0.51);
    panneau(r, enseigne('POLICE', { fond: '#c9c3b5', couleur: '#1f2a44', police: '700 150px Oswald, Impact, sans-serif' }), 3.2, 0.8, 0, 2.85, 0.52, 0, 0.35, 'neon');
    const bleu = neon('#4a8aff', 2.4, 'lampe'); r.geo(bleu, new THREE.SphereGeometry(0.18, 12, 8), 2.1, 2.6, 0.35); r.geo(bleu, new THREE.SphereGeometry(0.18, 12, 8), -2.1, 2.6, 0.35);
    for (let k = 0; k < 4; k++) { fenetre(r, -4.6 + k * 3.07 + (k > 1 ? 0 : 0), 1.7, 0.02, 1.1, 1.4, 0, 3); fenetre(r, -4.6 + k * 3.07, 4.6, 0.02, 1.1, 1.4, 0, 3); }
    const mat = new THREE.CylinderGeometry(0.06, 0.08, 9, 8); r.geo(M.chrome, mat, 5.4, 4.5, 2.2); col.cyl(...r.w(5.4, 2.2), 0.12, 0, 9);
  }
  /* --- radio-télévision (est) : téléviseurs allumés en vitrine --- */
  const tvs = [];
  {
    const r = new Rep(7.5, 22, -H), w = 10, d = 12, h = 5;
    bloc(r, w, d, h, M.bardage('#8a9aa0')); toitPlat(r, w, d, h, M.bardage('#8a9aa0')); fenetresCotes(r, w, d, h, 1, 2);
    r.box(C('#2c3440'), w, 2.8, 0.2, 0, 1.4, 0.1); r.box(M.verre, 6.4, 2, 0.05, -0.6, 1.5, 0.22); r.geo(M.porte('#2c3440'), new THREE.PlaneGeometry(1.1, 2.3), 3.8, 1.15, 0.22);
    panneau(r, enseigne('RADIO · TÉLÉVISION', { fond: '#f1e6c8', couleur: '#8a2a1a', police: '700 110px Oswald, Impact, sans-serif' }), 6.5, 0.9, 0, 3.6, 0.05, 0, 0.35, 'neon');
    for (let k = 0; k < 4; k++) { const lx = -3.1 + k * 1.65; r.box(C('#4a3424', { roughness: 0.6 }), 1.1, 0.9, 0.7, lx, 1.05, -0.6); const [x, z] = r.w(lx, -0.24); tvs.push({ x, y: 1.1, z, ry: r.ry }); }
  }
  /* --- maisons : bardage, porche, toit à deux pans, volets, parfois garage --- */
  const COULEURS_MAISON = ['#d9d4c4', '#b7c4c8', '#d8c7a0', '#a8b49a', '#c9b2a0', '#9fb0bf', '#e2dccd'];
  function maison(x, z, ry, o = {}){
    const r = new Rep(x, z, ry), w = o.w || 11, d = o.d || 9, h = o.h || 3.2, couleur = o.couleur || COULEURS_MAISON[(rnd() * COULEURS_MAISON.length) | 0];
    const mur = M.bardage(couleur), vol = C(o.volets || ['#2d3a2e', '#30343a', '#5a2a24'][(rnd() * 3) | 0], { roughness: 0.6 });
    if (!o.creux) bloc(r, w, d, h, mur);
    const hh = toit(r, w, d, h, o.pente || 0.55, o.toitMat || (rnd() < 0.5 ? M.bardeaux : M.bardeauxBrun), mur, 0.5, o.toitLot);
    r.col(0, -d / 2, w / 2 + 0.4, d / 2 + 0.4, h, h + hh + 0.3, o.creux ? { camera: false } : {});
    if (!o.creux) r.box(C('#8a8478'), w + 0.1, 0.5, d + 0.1, 0, 0.25, -d / 2, 1.6); // soubassement
    // porche
    const pw = o.porche ?? w * 0.6, px = o.porcheX ?? 0;
    if (pw) {
      r.box(M.porche, pw, 0.45, 2.2, px, 0.225, 1.1, 2); r.col(px, 1.1, pw / 2, 1.1, 0, 0.45, { sol: true });
      r.box(M.porche, 1.6, 0.22, 0.4, px, 0.11, 2.4); r.col(px, 2.4, 0.8, 0.2, 0, 0.22, { sol: true });
      const poteau = new THREE.BoxGeometry(0.16, 2.6, 0.16);
      for (const s of [-1, 1]) { r.geo(blancCasse, poteau, px + s * (pw / 2 - 0.15), 1.75, 2.05); r.col(px + s * (pw / 2 - 0.15), 2.05, 0.1, 0.1, 0, 3); }
      r.box(o.toitMat || M.bardeaux, pw + 0.5, 0.14, 2.6, px, 3.1, 1.1, 2, 2, 0);
      for (const s of [-1, 1]) r.box(blancCasse, pw / 2 - 1, 0.08, 0.06, px + s * (pw / 4 + 0.4), 1.25, 2.1);
    }
    if (!o.creux) r.geo(M.porte(o.porte || '#7a2e2a'), new THREE.PlaneGeometry(1, 2.15), px + (o.porteX || 0), 1.53, 0.02);
    const nf = Math.max(1, Math.round((w - 3) / 3.2));
    for (let k = 0; k < nf; k++) { const lx = -w / 2 + 1.6 + k * (w - 3.2) / Math.max(1, nf - 1); if (Math.abs(lx - px) < 1) continue; fenetre(r, lx, 1.75, 0.02, 1.1, 1.35, 0, null, vol); }
    for (const s of [1, 3]) for (const lz of [-d * 0.3, -d * 0.72]) fenetre(r, s === 1 ? w / 2 + 0.02 : -w / 2 - 0.02, 1.75, lz, 1.0, 1.3, s, null);
    if (o.cheminee) { r.box(M.brique, 0.9, h + hh + 1.2, 0.9, w / 2 - 1.2, (h + hh + 1.2) / 2, -d * 0.55, 1.6); }
    if (o.garage) { const g = new Rep(...r.w(o.garage * (w / 2 + 2.6), -1), ry); g.box(mur, 4.8, 2.8, 6, 0, 1.4, -3, 2); g.col(0, -3, 2.4, 3, 0, 3.2); toit(g, 4.8, 6, 2.8, 0.4, o.toitMat || M.bardeaux, mur, 0.3); g.geo(C('#e8e4da', { map: T.bardage.map, roughness: 0.7 }), new THREE.PlaneGeometry(3.6, 2.3), 0, 1.15, 0.02); g.pad(-2.4, 2.4, -6, 0); }
    if (o.sousSol) for (const lx of [-2, 2]) { const m = neon('#ffb060', 1.6, 'fenetre'); r.box(m, 0.9, 0.3, 0.03, lx, 0.25, 0.07); }
    if (o.boite !== false) { r.box(C('#3a3a3a', { metalness: 0.5, roughness: 0.5 }), 0.25, 0.25, 0.5, w / 2 - 0.5, 1.1, 5.6); r.box(boisFonce, 0.08, 1, 0.08, w / 2 - 0.5, 0.5, 5.6); }
    // barrière blanche
    if (o.barriere) { const lame = new THREE.BoxGeometry(0.09, 0.9, 0.03); for (let k = 0; k < Math.floor(w * 2.2); k++) { const lx = -w / 2 - 1 + k * 0.48; if (Math.abs(lx - px) < 1.1) continue; r.geo(blancCasse, lame, lx, 0.45, 6.4); } r.box(blancCasse, w + 2, 0.06, 0.05, 0, 0.62, 6.42); r.box(blancCasse, w + 2, 0.06, 0.05, 0, 0.28, 6.42); }
    r.pad(-w / 2 - 1, w / 2 + 1, -d - 1, 6.5, 2);
    return r;
  }
  // banlieue (rue de l'Érable)
  maison(-66, 26, H, { barriere: true, cheminee: true });
  maison(-66, 44, H, { w: 12, garage: -1, sousSol: true, couleur: '#c9c2ae', cheminee: true });
  maison(-66, 62, H, { barriere: true, w: 10 });
  maison(-38, 26, -H, { couleur: '#b7c4c8' });
  maison(-38, 44, -H, { barriere: true, cheminee: true });
  maison(-38, 61, -H, { w: 10, couleur: '#d8c7a0' });
  maison(15, 72, -H, { w: 10, barriere: true });
  maison(15, 88, -H, { w: 10, couleur: '#a8b49a', cheminee: true });

  /* --- maison isolée dans les bois (on entre) : salon, cuisine, guirlandes --- */
  const maisonBois = (() => {
    const r = new Rep(-16, -73.5, 0), w = 12, d = 9, h = 3.2, mur = M.bardage('#9c9488');
    coque(r, w, d, h, mur, M.papier, 1.4, 2.2);
    const it = interieur('maison', r, w, d, h, M.parquet, { lum: '#ffc890', lumI: 0.9 });
    maison(-16, -73.5, 0, { w, d, h, creux: true, couleur: '#9c9488', toitMat: M.bardeauxBrun, toitLot: it.r, porche: 6.4, boite: false, cheminee: false });
    r.box(M.brique, 1, 6, 1, -w / 2 + 0.8, 3, -d + 1.2, 1.6); // cheminée
    // salon : canapé, fauteuil, table basse, télé, lampe, téléphone mural
    const tissu = C('#7a6a48', { roughness: 1 }), tissu2 = C('#6a4a3a', { roughness: 1 });
    r.box(tissu, 2.4, 0.45, 0.9, -3.2, 0.32, -7.8); r.box(tissu, 2.4, 0.7, 0.25, -3.2, 0.7, -8.25); r.col(-3.2, -7.8, 1.2, 0.5, 0, 0.9);
    r.box(tissu2, 0.95, 0.45, 0.9, -5.2, 0.32, -5.2); r.box(tissu2, 0.25, 0.7, 0.9, -5.6, 0.7, -5.2); r.col(-5.2, -5.2, 0.5, 0.5, 0, 0.9);
    r.box(boisFonce, 1.3, 0.42, 0.7, -3.2, 0.31, -6.4); r.col(-3.2, -6.4, 0.65, 0.35, 0, 0.5);
    r.box(C('#5b4030'), 1.0, 0.6, 0.5, -3.2, 0.4, -4.6); r.box(C('#3a2c20', { roughness: 0.4 }), 0.82, 0.62, 0.55, -3.2, 1.0, -4.6); r.col(-3.2, -4.6, 0.5, 0.3, 0, 1.4);
    const [tx, tz] = r.w(-3.2, -4.32); tvs.push({ x: tx, y: 1.02, z: tz, ry: PI, s: 0.55 });
    r.box(C('#e8dcc0'), 0.05, 1.5, 0.05, -5.6, 0.75, -7.9); r.box(neon('#ffd890', 1.2, 'fenetre'), 0.4, 0.35, 0.4, -5.6, 1.6, -7.9);
    r.box(C('#d8c890', { roughness: 0.5 }), 0.2, 0.32, 0.12, -w / 2 + 0.33, 1.5, -3);
    // cuisine : plan de travail, frigo, table et chaises
    r.box(C('#c9b98a', { roughness: 0.6 }), 3.6, 0.95, 0.65, 3.2, 0.48, -d + 0.6); r.box(C('#e8e2d4', { roughness: 0.4 }), 3.7, 0.05, 0.7, 3.2, 0.97, -d + 0.6); r.col(3.2, -d + 0.6, 1.8, 0.33, 0, 1);
    r.box(C('#d8d0b8', { roughness: 0.35 }), 0.85, 1.8, 0.75, 5.4, 0.9, -d + 0.65); r.col(5.4, -d + 0.65, 0.42, 0.37, 0, 1.8);
    r.box(C('#8a6a48', { roughness: 0.7 }), 1.4, 0.06, 0.9, 3.5, 0.76, -6); for (const [a, b] of [[-0.6, -0.38], [0.6, -0.38], [-0.6, 0.38], [0.6, 0.38]]) r.box(C('#6a4a30'), 0.06, 0.74, 0.06, 3.5 + a, 0.37, -6 + b); r.col(3.5, -6, 0.7, 0.45, 0, 0.8);
    for (const s of [-1, 1]) { r.box(C('#6a4a30'), 0.45, 0.06, 0.45, 3.5 + s * 1.05, 0.46, -6); r.box(C('#6a4a30'), 0.06, 0.55, 0.45, 3.5 + s * 1.27, 0.75, -6); }
    // guirlandes multicolores au plafond (elles clignotent dans le Monde à l'envers)
    const cols = ['#ff3b3b', '#3bff6a', '#3b8bff', '#ffd83b', '#ff8a2a', '#e04bff'], ga = new THREE.SphereGeometry(0.055, 8, 6);
    const ampoules = cols.map(c => neon(c, 2.4, 'guirlande'));
    for (let row = 0; row < 3; row++) for (let i = 0; i < 22; i++) { const lx = -w / 2 + 0.6 + i * (w - 1.2) / 21, lz = -1.8 - row * 2.6, sag = Math.sin(i / 21 * PI) * 0.35; r.geo(ampoules[(i + row) % 6], ga, lx, h - 0.2 - sag, lz); }
    const fil = C('#1e2a1e'); for (let row = 0; row < 3; row++) r.box(fil, w - 1.2, 0.012, 0.012, 0, h - 0.32, -1.8 - row * 2.6);
    // abri de jardin, bûches
    const ab = new Rep(-27, -78, 0.3); ab.box(M.planches, 3, 2.4, 3, 0, 1.2, -1.5, 2); ab.col(0, -1.5, 1.5, 1.5, 0, 2.6); toit(ab, 3, 3, 2.4, 0.35, M.tole, M.planches, 0.2); ab.pad(-1.5, 1.5, -3, 0);
    const buche = new THREE.CylinderGeometry(0.13, 0.13, 0.7, 10); for (let k = 0; k < 18; k++) r.geo(M.ecorce, buche, -7.5 + (k % 6) * 0.27, 0.13 + Math.floor(k / 6) * 0.24, 1.8, 0, 0, H);
    r.col(-6.8, 1.8, 0.85, 0.4, 0, 0.8);
    fini(it); return it;
  })();
  // boîte aux lettres au bout du chemin (point d'anecdote, décor toujours présent)
  { const r = new Rep(-10.4, -68.6, 0); r.box(boisFonce, 0.1, 1.1, 0.1, 0, 0.55, 0); r.geo(C('#5a6a72', { metalness: 0.5, roughness: 0.5 }), new THREE.CylinderGeometry(0.16, 0.16, 0.5, 14, 1, false, 0, PI), 0, 1.15, 0, 0, H, 0); r.box(C('#5a6a72', { metalness: 0.5, roughness: 0.5 }), 0.32, 0.12, 0.5, 0, 1.12, 0); r.box(C('#c8302a'), 0.03, 0.22, 0.05, 0.18, 1.25, 0.1); col.cyl(-10.4, -68.6, 0.25, 0, 1.3); }

  /* --- cabane en rondins dans les bois --- */
  {
    const r = new Rep(28, -100, 0), w = 8, d = 6, h = 3;
    bloc(r, w, d, h, M.rondins); const hh = toit(r, w, d, h, 0.55, M.bardeauxBrun, M.rondins, 0.6); r.col(0, -d / 2, w / 2 + 0.6, d / 2 + 0.6, h, h + hh + 0.3);
    r.box(M.planches, w, 0.4, 2.2, 0, 0.2, 1.1, 2); r.col(0, 1.1, w / 2, 1.1, 0, 0.4, { sol: true });
    for (const s of [-1, 1]) { r.box(M.ecorce, 0.22, 2.6, 0.22, s * (w / 2 - 0.2), 1.6, 2.05); r.col(s * (w / 2 - 0.2), 2.05, 0.12, 0.12, 0, 3); }
    r.box(M.bardeauxBrun, w + 0.6, 0.12, 2.6, 0, 2.95, 1.1, 2);
    r.geo(M.porte('#5a3a22'), new THREE.PlaneGeometry(1, 2.1), 0.8, 1.45, 0.02); fenetre(r, -2.2, 1.7, 0.02, 1, 1.1, 0, 1);
    r.box(M.brique, 0.8, 5.5, 0.8, w / 2 - 0.5, 2.75, -d / 2, 1.6);
    r.box(M.planches, 1.4, 0.06, 0.7, -1.8, 1.15, 1.25); for (const [a, b] of [[-0.6, -0.28], [0.6, -0.28], [-0.6, 0.28], [0.6, 0.28]]) r.box(boisFonce, 0.06, 0.72, 0.06, -1.8 + a, 0.76, 1.25 + b); r.col(-1.8, 1.25, 0.7, 0.35, 0.4, 1.2);
    r.box(M.planches, 0.9, 0.06, 0.5, 2.5, 1.0, 1.4); r.col(2.5, 1.4, 0.45, 0.25, 0.4, 1.05);
    const buche = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 10); for (let k = 0; k < 24; k++) r.geo(M.ecorce, buche, -w / 2 - 0.6, 0.15 + Math.floor(k / 6) * 0.28, -0.6 - (k % 6) * 0.31, H, 0, H);
    r.col(-w / 2 - 0.6, -1.4, 0.45, 1, 0, 1.2);
  }

  /* --- collège : briques, deux étages, perron, mât, car scolaire garé à part --- */
  {
    const r = new Rep(58, -12, 0), w = 44, d = 22, h = 8.5;
    bloc(r, w, d, h, M.brique); toitPlat(r, w, d, h, M.brique);
    for (let k = 0; k < 12; k++) { const lx = -w / 2 + 2.2 + k * (w - 4.4) / 11; if (Math.abs(lx) < 3.5) continue; fenetre(r, lx, 2.2, 0.02, 1.8, 1.6, 0, 3); fenetre(r, lx, 5.9, 0.02, 1.8, 1.6, 0, 3); }
    for (let k = 0; k < 5; k++) for (const s of [1, 3]) { fenetre(r, s === 1 ? w / 2 + 0.02 : -w / 2 - 0.02, 2.2, -3 - k * 4, 1.6, 1.5, s, 3); fenetre(r, s === 1 ? w / 2 + 0.02 : -w / 2 - 0.02, 5.9, -3 - k * 4, 1.6, 1.5, s, 3); }
    r.box(C('#cfc8b8'), 9, 0.4, 3.4, 0, 3.6, 1.6); for (const s of [-1, 1]) for (const t of [-1, 1]) { r.box(C('#e2dccd'), 0.4, 3.4, 0.4, s * (t > 0 ? 4.1 : 1.6), 1.7, 3.0); r.col(s * (t > 0 ? 4.1 : 1.6), 3, 0.2, 0.2, 0, 3.6); }
    r.box(C('#cfc8b8'), 9, 0.3, 4.4, 0, 0.15, 1.9, 2); r.col(0, 1.9, 4.5, 2.2, 0, 0.3, { sol: true }); r.box(C('#cfc8b8'), 9, 0.16, 1, 0, 0.08, 4.5, 2); r.col(0, 4.5, 4.5, 0.5, 0, 0.16, { sol: true });
    for (const s of [-1, 1]) r.geo(M.porte('#3a4a5a'), new THREE.PlaneGeometry(1.4, 2.4), s * 0.9, 1.5, 0.02);
    panneau(r, enseigne('COLLÈGE', { fond: '#cfc8b8', couleur: '#2a2a2a', police: '700 160px Oswald, Impact, sans-serif' }), 6, 1.1, 0, 4.5, 3.32, 0, 0.3, 'neon');
    const mat = new THREE.CylinderGeometry(0.07, 0.09, 10, 8); r.geo(M.chrome, mat, 7, 5, 8); col.cyl(...r.w(7, 8), 0.12, 0, 10);
    r.pad(-w / 2 - 2, w / 2 + 2, -d - 2, 14, 2);
  }
  /* --- centre commercial : grand volume, entrée vitrée, enseigne néon --- */
  {
    const r = new Rep(69, -76, 0), w = 46, d = 26, h = 11;
    bloc(r, w, d, h, M.briqueClaire, 1.6); toitPlat(r, w, d, h, M.briqueClaire);
    r.box(C('#3a3f4a', { roughness: 0.5 }), w, 1.4, 0.4, 0, h - 1.6, 0.2);
    r.box(M.verre, 14, 4.2, 0.08, 0, 2.6, 0.06); r.box(M.chrome, 14.2, 0.2, 0.2, 0, 4.8, 0.1); for (let k = 0; k <= 7; k++) r.box(M.chrome, 0.1, 4.2, 0.12, -7 + k * 2, 2.6, 0.08);
    r.box(C('#e6dfd0'), 18, 0.4, 4, 0, 5.4, 2, 2); for (const s of [-1, 1]) { r.box(C('#e6dfd0'), 0.5, 5.2, 0.5, s * 8.5, 2.6, 3.7); r.col(s * 8.5, 3.7, 0.25, 0.25, 0, 5.4); }
    panneau(r, enseigne('MALL', { police: '400 200px Monoton, Oswald, Impact, sans-serif', couleur: '#ffffff', neon: '#ff9a2a' }), 9, 2.2, 0, h - 3.6, 0.45, 0, 2.6);
    panneau(r, enseigne('CENTRE COMMERCIAL', { police: '700 110px Oswald, Impact, sans-serif', couleur: '#f4f8ff', neon: '#3a8aff' }), 8, 0.9, 0, 6.5, 0.45, 0, 2);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const lx = s * (10 + k * 4.4); r.box(C(['#8a2a3a', '#2a5a8a', '#3a7a4a'][k], { roughness: 0.6 }), 3.8, 0.7, 0.2, lx, 3.9, 0.12); r.box(M.verre, 3.6, 2.8, 0.06, lx, 1.8, 0.04); }
    // bancs devant l'entrée
    for (const s of [-1, 1]) { r.box(M.planches, 2.2, 0.08, 0.5, s * 4.5, 0.48, 3.0); r.box(noirMat, 0.08, 0.45, 0.4, s * 4.5 - 0.9, 0.23, 3); r.box(noirMat, 0.08, 0.45, 0.4, s * 4.5 + 0.9, 0.23, 3); r.col(s * 4.5, 3, 1.1, 0.25, 0, 0.55); }
  }
  /* --- laboratoire national : béton, rubans de fenêtres, hall où l'on entre, faille au fond --- */
  const labo = (() => {
    const r = new Rep(-80, -78, 0), w = 32, d = 24, h = 12, beton = C('#b8b4aa', { map: T.beton.map, normalMap: T.beton.normal, roughness: 0.95 }, { pied: true });
    // bâtiment principal autour du hall (hall : 16 × 12 au centre de la façade)
    const ail = (lx, ww) => { r.box(beton, ww, h, d, lx, h / 2, -d / 2, 3); r.col(lx, -d / 2, ww / 2, d / 2, 0, h + 1); };
    ail(-12, 8); ail(12, 8); r.box(beton, 16, h, 12, 0, h / 2, -18, 3); r.col(0, -18, 8, 6, 0, h + 1);
    coque(new Rep(-80, -78, 0), 16, 12, 4.2, beton, M.parpaing, 2.6, 2.8);
    const it = interieur('labo', r, 16, 12, 4.2, M.carrelage, { lum: '#dff0ff', lumI: 0.9, plafond: C('#d8dcde') });
    it.r.box(beton, 16, h - 4.2, 12, 0, 4.2 + (h - 4.2) / 2, -6, 3);
    r.pad(-w / 2, w / 2, -d, 0);
    toitPlat(r, w, d, h, beton);
    for (let e = 0; e < 3; e++) for (const s of [-1, 1]) { r.box(M.verre, 7, 1.2, 0.06, s * 12, 2.4 + e * 3.5, 0.03); } for (let e = 1; e < 3; e++) it.r.box(M.verre, 14, 1.2, 0.06, 0, 2.4 + e * 3.5, 0.03);
    r.box(C('#8a8680'), 6, 0.35, 3, 0, 3.6, 1.5); for (const s of [-1, 1]) { r.box(C('#8a8680'), 0.3, 3.4, 0.3, s * 2.8, 1.7, 2.9); r.col(s * 2.8, 2.9, 0.15, 0.15, 0, 3.6); }
    panneau(it.r, enseigne('LABORATOIRE NATIONAL', { fond: '#2a2c30', couleur: '#e8e8e2', police: '700 110px Oswald, Impact, sans-serif' }), 9, 1, 0, 6.2, 0.05, 0, 0.6, 'neon');
    panneau(r, enseigne('ACCÈS RESTREINT · PERSONNEL AUTORISÉ', { fond: '#c8a22a', couleur: '#1a1a1a', police: '700 90px Oswald, Impact, sans-serif' }), 3.2, 0.5, 4.2, 1.6, 0.05, 0, 0.35, 'neon');
    // antenne parabolique et projecteurs sur le toit
    r.geo(C('#d8d8d2', { metalness: 0.4, roughness: 0.4 }), new THREE.SphereGeometry(2, 20, 10, 0, PI * 2, 0, 1.0), -9, h + 2.4, -12, 0, -0.9);
    r.box(M.metal, 0.3, 2, 0.3, -9, h + 1, -12);
    // intérieur : accueil, chaises, panneaux, la faille
    r.box(C('#6a6e72', { metalness: 0.3, roughness: 0.5 }), 4, 1.1, 0.8, -4, 0.55, -4); r.col(-4, -4, 2, 0.4, 0, 1.1);
    for (let k = 0; k < 4; k++) { r.box(C('#2c3e58'), 0.5, 0.45, 0.5, 4 + k * 0.7, 0.23, -1.2); r.box(C('#2c3e58'), 0.5, 0.5, 0.08, 4 + k * 0.7, 0.68, -0.98); }
    r.col(5.05, -1.2, 1.4, 0.3, 0, 0.9);
    panneau(r, enseigne('ZONE C · ACCÈS INTERDIT', { fond: '#b42a24', couleur: '#ffffff', police: '700 100px Oswald, Impact, sans-serif' }), 2.6, 0.45, 5.6, 2.6, -11.73, 0, 0.6, 'neon');
    it.r.box(neon('#e8f4ff', 1.6, 'neon'), 2.4, 0.05, 0.25, -4, 4.12, -6); it.r.box(neon('#e8f4ff', 1.6, 'neon'), 2.4, 0.05, 0.25, 4, 4.12, -6);
    fini(it);
    return it;
  })();
  // la faille : déchirure lumineuse dans le mur du fond (toujours rouge, même en Hawkins normal)
  const faille = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d'), rr = mulberry32(66);
    const g = x.createRadialGradient(256, 256, 10, 256, 256, 250); g.addColorStop(0, 'rgba(255,230,190,1)'); g.addColorStop(0.18, 'rgba(255,110,40,.95)'); g.addColorStop(0.45, 'rgba(190,20,20,.65)'); g.addColorStop(1, 'rgba(60,0,10,0)');
    x.fillStyle = g; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, rad = (i % 2 ? 90 : 230) * (0.6 + rr() * 0.5) * (Math.abs(Math.sin(a)) * 0.5 + 0.5); x.lineTo(256 + Math.cos(a) * rad * 0.55, 256 + Math.sin(a) * rad); } x.fill();
    x.strokeStyle = 'rgba(255,200,140,.9)'; x.lineWidth = 3; for (let k = 0; k < 14; k++) { let px = 256, py = 256; x.beginPath(); x.moveTo(px, py); const a = rr() * 6.283; for (let s = 0; s < 8; s++) { px += Math.cos(a + (rr() - 0.5)) * 22; py += Math.sin(a + (rr() - 0.5)) * 28; x.lineTo(px, py); } x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: '#ff6a48', toneMapped: false });
    const me = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.9), m); me.position.set(-80, 2.1, -89.72); scene.add(me);
    // racines organiques autour de la faille
    const vr = std({ color: '#2a0d12', roughness: 0.55, emissive: '#3a0606', emissiveIntensity: 0.6 }, { veines: false, force: 0.2 });
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, pts = []; for (let s = 0; s < 6; s++) pts.push(new THREE.Vector3(-80 + Math.cos(a) * (0.9 + s * 0.55) + (rnd() - 0.5) * 0.3, 2.1 + Math.sin(a) * (1.1 + s * 0.45), -89.62 + rnd() * 0.08)); lot.ajouter(vr, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.07 - k * 0.003, 5)); }
    return { mesh: me, x: -80, y: 2.1, z: -89.4 };
  })();

  /* --- clôture du labo, guérite, barrière --- */
  {
    const x0 = -106, x1 = -46, z0 = -114, z1 = -64, gate = [-58, -50];
    const grillage = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.strokeStyle = '#c8ccd0'; x.lineWidth = 2.2; for (let i = -64; i < 128; i += 12) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.stroke(); x.beginPath(); x.moveTo(i + 64, 0); x.lineTo(i, 64); x.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
    const mg = envers(new THREE.MeshStandardMaterial({ map: grillage, alphaMap: grillage, transparent: false, alphaTest: 0.4, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.5, color: '#9aa0a6' }), { veines: false });
    const poteau = new THREE.CylinderGeometry(0.05, 0.05, 2.8, 6);
    const pan = (ax, az, bx, bz) => {
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 3)), ry = Math.atan2(-(bz - az), bx - ax);
      for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, cx = ax + (bx - ax) * (t0 + t1) / 2, cz = az + (bz - az) * (t0 + t1) / 2, l = L / n;
        const g = new THREE.PlaneGeometry(l, 2.3); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * l / 0.6, uv.getY(k) * 2.3 / 0.6);
        const y = hauteur(cx, cz); lot.ajouter(mg, g, matrice(cx, y + 1.25, cz, ry)); lot.ajouter(M.metal, poteau, matrice(ax + (bx - ax) * t0, hauteur(ax + (bx - ax) * t0, az + (bz - az) * t0) + 1.4, az + (bz - az) * t0));
        lot.ajouter(M.metal, new THREE.CylinderGeometry(0.015, 0.015, l, 4), matrice(cx, y + 2.55, cz, ry, 0, H)); lot.ajouter(M.metal, new THREE.CylinderGeometry(0.015, 0.015, l, 4), matrice(cx, y + 2.72, cz, ry, 0, H)); }
      col.boite((ax + bx) / 2, (az + bz) / 2, L / 2, 0.08, ry, -5, 30, { camera: false });
    };
    pan(x0, z1, gate[0], z1); pan(gate[1], z1, x1, z1); pan(x1, z1, x1, z0); pan(x1, z0, x0, z0); pan(x0, z0, x0, z1);
    const gu = new Rep(-48.5, -67.5, -H); gu.box(C('#d8d4c8'), 2.2, 2.6, 2.2, 0, 1.3, -1.1, 2); gu.col(0, -1.1, 1.1, 1.1, 0, 2.8); gu.box(M.verre, 1.6, 1, 0.05, 0, 1.7, 0.02); gu.box(C('#5a5a5a'), 2.6, 0.15, 2.6, 0, 2.68, -1.1); gu.pad(-1.2, 1.2, -2.2, 0, 1);
    const barr = new Rep(-50.6, -64.6, 0); barr.box(C('#d8d4c8'), 0.3, 1, 0.3, 0, 0.5, 0); const rayure = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 8; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f0f0f0' : '#d02a24'; x.fillRect(i * 8, 0, 8, 8); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    barr.box(std({ map: rayure }), 6.6, 0.12, 0.12, -3.3, 0.95, 0); col.cyl(-50.6, -64.6, 0.2, 0, 1.1);
    panneau(new Rep(-60.5, -63.9, 0), enseigne('', { fond: '#e8e4d8', couleur: '#b42a24', lignes: ['PROPRIÉTÉ DU GOUVERNEMENT', 'ENTRÉE INTERDITE'], police: '700 92px Oswald, Impact, sans-serif', bord: '#b42a24' }), 2, 1, 0, 1.6, 0.06, 0, 0.3, 'neon');
  }

  /* --- station-service : auvent, pompes, kiosque --- */
  {
    const r = new Rep(-18, 88, 0);
    r.box(C('#e8e2d4'), 12, 0.6, 8, 0, 4.6, 0, 2); r.box(C('#c8302a', { roughness: 0.5 }), 12.1, 0.35, 8.1, 0, 4.25, 0, 2);
    for (const [a, b] of [[-5, -3], [5, -3], [-5, 3], [5, 3]]) { r.box(C('#e8e2d4'), 0.35, 4.2, 0.35, a, 2.1, b); r.col(a, b, 0.2, 0.2, 0, 4.6); }
    for (const b of [-1.6, 1.6]) { r.box(C('#cfc8b8'), 5, 0.18, 1.1, 0, 0.09, b, 2); for (const a of [-1.4, 1.4]) { r.box(C('#d8d2c4', { roughness: 0.5 }), 0.6, 1.5, 0.45, a, 0.93, b); r.box(C('#c8302a'), 0.62, 0.3, 0.47, a, 1.55, b); r.box(neon('#f0ffd8', 0.9, 'ecran'), 0.4, 0.2, 0.47, a, 1.2, b); r.col(a, b, 0.32, 0.25, 0, 1.7); } }
    const k = new Rep(-27.5, 92, H); k.box(M.bardage('#e8e2d4'), 6, 3.4, 5, 0, 1.7, -2.5, 2); k.col(0, -2.5, 3, 2.5, 0, 3.6); toitPlat(k, 6, 5, 3.4, M.bardage('#e8e2d4')); k.box(M.verre, 3.6, 1.6, 0.05, -0.8, 1.6, 0.03); k.geo(M.porte('#c8302a'), new THREE.PlaneGeometry(1, 2.2), 2, 1.1, 0.03); k.pad(-3, 3, -5, 0, 1);
    panneau(k, enseigne('STATION-SERVICE', { fond: '#c8302a', couleur: '#ffffff', police: '700 110px Oswald, Impact, sans-serif' }), 4.6, 0.7, 0, 3.0, 0.06, 0, 0.8, 'neon');
    const p = new Rep(-6.5, 81.5, H); p.box(C('#5a5a5a'), 0.2, 6, 0.2, 0, 3, 0); col.cyl(-6.5, 81.5, 0.15, 0, 6); panneau(p, enseigne('', { fond: '#f4efe2', couleur: '#1a1a1a', lignes: ['ESSENCE', '1,19 $'], police: '700 120px Oswald, Impact, sans-serif', bord: '#c8302a' }), 1.8, 1.8, 0, 5.4, 0.12, 0, 0.9, 'neon');
    panneau(p, enseigne('', { fond: '#f4efe2', couleur: '#1a1a1a', lignes: ['ESSENCE', '1,19 $'], police: '700 120px Oswald, Impact, sans-serif', bord: '#c8302a' }), 1.8, 1.8, 0, 5.4, -0.12, PI, 0.9, 'neon');
  }
  /* --- parc : kiosque, tables de pique-nique, bancs, balançoire --- */
  {
    const r = new Rep(43, 39, 0), poteau = new THREE.BoxGeometry(0.16, 2.8, 0.16);
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; r.geo(blancCasse, poteau, Math.cos(a) * 3, 1.85, Math.sin(a) * 3); col.cyl(...r.w(Math.cos(a) * 3, Math.sin(a) * 3), 0.12, 0, 3); }
    r.geo(M.porche, new THREE.CylinderGeometry(3.4, 3.4, 0.45, 8), 0, 0.225, 0); col.cyl(43, 39, 3.3, 0, 0.45, { sol: true });
    r.geo(M.bardeaux, new THREE.ConeGeometry(4, 1.8, 8), 0, 4.15, 0); r.geo(blancCasse, new THREE.SphereGeometry(0.18, 10, 8), 0, 5.1, 0);
    const table = (x, z, ry) => { const t = new Rep(x, z, ry); t.box(M.planches, 2, 0.07, 0.8, 0, 0.76, 0); for (const s of [-1, 1]) { t.box(M.planches, 2, 0.06, 0.3, 0, 0.45, s * 0.7); t.box(boisFonce, 0.07, 0.8, 1.6, s * 0.8, 0.4, 0, 1, 1, 0); } t.col(0, 0, 1, 0.85, 0, 0.8); };
    table(34, 26, 0.2); table(52, 28, -0.3); table(36, 52, 0.5);
    const banc = (x, z, ry) => { const b = new Rep(x, z, ry); b.box(M.planches, 1.8, 0.06, 0.45, 0, 0.46, 0); b.box(M.planches, 1.8, 0.4, 0.05, 0, 0.75, -0.22); for (const s of [-1, 1]) b.box(noirMat, 0.06, 0.46, 0.45, s * 0.8, 0.23, 0); b.col(0, 0, 0.9, 0.25, 0, 0.5); };
    banc(30, 40, H); banc(56, 40, -H); banc(43, 22, 0); banc(43, 56, PI);
    const sw = new Rep(52, 50, 0.4); for (const s of [-1, 1]) { sw.geo(M.metal, new THREE.CylinderGeometry(0.05, 0.05, 2.7, 8), s * 1.6, 1.25, -0.5, 0, 0.35); sw.geo(M.metal, new THREE.CylinderGeometry(0.05, 0.05, 2.7, 8), s * 1.6, 1.25, 0.5, 0, -0.35); } sw.geo(M.metal, new THREE.CylinderGeometry(0.05, 0.05, 3.4, 8), 0, 2.5, 0, 0, 0, H); col.cyl(52, 50, 1.2, 0, 2.6, { camera: false });
    for (const s of [-0.7, 0.7]) { sw.box(noirMat, 0.5, 0.05, 0.2, s, 0.55, 0); sw.box(M.metal, 0.02, 1.9, 0.02, s - 0.22, 1.5, 0); sw.box(M.metal, 0.02, 1.9, 0.02, s + 0.22, 1.5, 0); }
  }
  /* --- château d'eau --- */
  {
    const r = new Rep(70, 40, 0.3), peintCe = C('#c9d2d6', { roughness: 0.5, metalness: 0.3 });
    for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { r.geo(peintCe, new THREE.CylinderGeometry(0.22, 0.28, 16, 8), a * 0.85, 8, b * 0.85, 0, a * 0.02, -b * 0.02); col.cyl(...r.w(a * 0.85, b * 0.85), 0.35, 0, 16); }
    for (const y of [5, 10]) for (const [a, b, ry] of [[0, -2.6, 0], [0, 2.6, 0], [-2.6, 0, H], [2.6, 0, H]]) r.geo(M.metal, new THREE.CylinderGeometry(0.05, 0.05, 5.2, 6), a, y, b, ry, 0, H);
    r.geo(peintCe, new THREE.CylinderGeometry(4.2, 4.2, 5, 28), 0, 18.4, 0); r.geo(peintCe, new THREE.ConeGeometry(4.4, 2, 28), 0, 21.9, 0); r.geo(peintCe, new THREE.SphereGeometry(4.2, 28, 8, 0, PI * 2, PI / 2, PI / 2), 0, 15.9, 0);
    r.geo(M.metal, new THREE.TorusGeometry(4.5, 0.05, 6, 40), 0, 16.2, 0, 0, H);
    const bal = neon('#ff2a2a', 3, 'balise'); r.geo(bal, new THREE.SphereGeometry(0.2, 10, 8), 0, 23.1, 0);
  }
  /* --- antenne radio sur la colline --- */
  {
    const y0 = hauteurBrute(ANTENNE.x, ANTENNE.z), r = new Rep(ANTENNE.x, ANTENNE.z, 0, y0 - 0.2), barre = new THREE.CylinderGeometry(0.06, 0.06, 1, 5), peintR = C('#c83a2a', { metalness: 0.4, roughness: 0.5 }), peintB = C('#e8e4da', { metalness: 0.4, roughness: 0.5 });
    const Ht = 22, seg = 11;
    for (let i = 0; i < seg; i++) { const ya = i * Ht / seg, yb = (i + 1) * Ht / seg, ra = 1.4 - i * 0.1, rb = 1.4 - (i + 1) * 0.1, m = i % 2 ? peintB : peintR;
      for (let k = 0; k < 3; k++) { const a = k / 3 * 6.283, b2 = (k + 1) / 3 * 6.283; const pa = new THREE.Vector3(Math.cos(a) * ra, ya, Math.sin(a) * ra), pb = new THREE.Vector3(Math.cos(a) * rb, yb, Math.sin(a) * rb), pc = new THREE.Vector3(Math.cos(b2) * rb, yb, Math.sin(b2) * rb);
        for (const [u, v] of [[pa, pb], [pa, pc]]) { const L = u.distanceTo(v), mid = u.clone().add(v).multiplyScalar(0.5), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().sub(u).normalize()); const mm = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, L, 1)); r.lot.ajouter(m, barre, mm, r.m); } } }
    col.cyl(ANTENNE.x, ANTENNE.z, 1.6, y0 - 1, y0 + Ht);
    const bal = neon('#ff2a2a', 3.2, 'balise'); r.geo(bal, new THREE.SphereGeometry(0.22, 10, 8), 0, Ht + 0.2, 0); r.geo(bal, new THREE.SphereGeometry(0.16, 10, 8), 0.9, Ht * 0.55, 0);
    r.box(C('#d8d4c8'), 2.4, 2.2, 2, 3.2, 1.1, 1.5, 2); col.boite(...r.w(3.2, 1.5), 1.2, 1, 0, y0 - 1, y0 + 2.2);
  }
  function hauteurBrute(x, z){ return hBrute(x, z); }

  /* =====================================================================
     RELIEF (après les emprises, pour aplanir sous les bâtiments)
     ===================================================================== */
  /* dessous de l'île : cône de roche déchiquetée, racines pendantes */
  {
    const NA = 160, rings = [[1, 0.2], [0.985, -2.5], [0.93, -8], [0.8, -18], [0.6, -32], [0.36, -48], [0.14, -62], [0.0, -74]], pos = [], uvs = [], idx = [];
    for (let k = 0; k < rings.length; k++) for (let i = 0; i <= NA; i++) {
      const a = i / NA * 6.283, re = rayonIle(a), [f, y] = rings[k], jitter = k === 0 ? 0 : (n2(i * 0.35, k * 3.1) - 0.5) * 6 * (k < 6 ? 1 : 0.4), r = re * f + jitter;
      const x = CENTRE.x + Math.cos(a) * r, z = CENTRE.z + Math.sin(a) * r, yy = k === 0 ? hauteur(x, z) - 0.05 : y + (n2(i * 0.5 + 3, k) - 0.5) * 5;
      pos.push(x, yy, z); uvs.push(i / NA * re * 6.283 / 9, yy / 9);
    }
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < NA; i++) { const a = k * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
    const me = new THREE.Mesh(g, M.roche); me.matrixAutoUpdate = false; scene.add(me);
    const racine = std({ color: '#3a2a20', roughness: 0.9 }, { veines: false });
    for (let k = 0; k < (PERF ? 16 : 40); k++) { const a = rnd() * 6.283, re = rayonIle(a) * R(0.7, 0.98), x = CENTRE.x + Math.cos(a) * re, z = CENTRE.z + Math.sin(a) * re, y = -3 - (1 - re / rayonIle(a)) * 40; const pts = []; let px = x, py = y, pz = z; for (let s = 0; s < 6; s++) { pts.push(new THREE.Vector3(px, py, pz)); px += R(-1.2, 1.2); pz += R(-1.2, 1.2); py -= R(2, 4.5); } lot.ajouter(racine, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, R(0.08, 0.22), 5)); }
  }
  /* carrière : parois de roche, eau au fond, clôture et panneau */
  {
    const NA = 48, pos = [], uvs = [], idx = [];
    for (let k = 0; k < 2; k++) for (let i = 0; i <= NA; i++) { const a = i / NA * 6.283, r = CARRIERE.r - 2 + (n2(i * 0.6, 4) - 0.5) * 2 + (k ? -1.5 : 0.5), x = CARRIERE.x + Math.cos(a) * r, z = CARRIERE.z + Math.sin(a) * r; pos.push(x, k ? CARRIERE.fond - 0.5 : 0.3, z); uvs.push(i / NA * 12, k ? 0 : 1.2); }
    for (let i = 0; i < NA; i++) { const a = i, b = i + 1, c = i + NA + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
    const me = new THREE.Mesh(g, std({ map: T.roche.map, normalMap: T.roche.normal, roughness: 0.95, side: THREE.DoubleSide })); scene.add(me);
    const eau = new THREE.Mesh(new THREE.CircleGeometry(CARRIERE.r - 2.5, 40).rotateX(-H), M.eau); eau.position.set(CARRIERE.x, CARRIERE.eau, CARRIERE.z); scene.add(eau);
    for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, x = CARRIERE.x + Math.cos(a) * (CARRIERE.r + 1.2), z = CARRIERE.z + Math.sin(a) * (CARRIERE.r + 1.2); if (!dansIle(x, z, 2)) continue; const y = hauteur(x, z); lot.ajouter(boisFonce, boite(0.12, 1.1, 0.12), matrice(x, y + 0.55, z)); const b = (i + 1) / 40 * 6.283, x2 = CARRIERE.x + Math.cos(b) * (CARRIERE.r + 1.2), z2 = CARRIERE.z + Math.sin(b) * (CARRIERE.r + 1.2); lot.ajouter(boisFonce, boite(Math.hypot(x2 - x, z2 - z), 0.08, 0.06), matrice((x + x2) / 2, y + 0.9, (z + z2) / 2, -Math.atan2(z2 - z, x2 - x))); col.boite((x + x2) / 2, (z + z2) / 2, Math.hypot(x2 - x, z2 - z) / 2, 0.1, -Math.atan2(z2 - z, x2 - x), y - 2, y + 1.2, { camera: false }); }
    panneau(new Rep(CARRIERE.x - CARRIERE.r - 2.4, CARRIERE.z - 4, -H, hauteur(CARRIERE.x - CARRIERE.r - 2.4, CARRIERE.z - 4)), enseigne('', { fond: '#e8c02a', couleur: '#1a1a1a', lignes: ['DANGER', 'CARRIÈRE'], police: '700 120px Oswald, Impact, sans-serif', bord: '#1a1a1a' }), 1.4, 1, 0, 1.5, 0, 0, 0.3, 'neon');
  }

  /* =====================================================================
     ROUTES, TROTTOIRS, PARKINGS, CHEMINS
     ===================================================================== */
  const lignePeinte = decal(std({ color: '#e8e6dc', roughness: 0.75 }, { veines: true, macro: false }), 4);
  for (const r of ROUTES) {
    const w = r.x1 - r.x0, d = r.z1 - r.z0, ns = r.sens === 'ns';
    const g = ns ? dalle(w, d, 8, 8) : dalle(d, w, 8, 8);
    if (!ns) g.rotateY(H);
    lot.ajouter(M.route, g, matrice((r.x0 + r.x1) / 2, 0.02, (r.z0 + r.z1) / 2));
  }
  for (const c of CARREFOURS) lot.ajouter(M.asphalte, dalle(c[1] - c[0] + 0.02, c[3] - c[2] + 0.02, 6), matrice((c[0] + c[1]) / 2, 0.03, (c[2] + c[3]) / 2));
  for (const p of PARKINGS) {
    lot.ajouter(M.asphalte, dalle(p[1] - p[0], p[3] - p[2], 6), matrice((p[0] + p[1]) / 2, 0.025, (p[2] + p[3]) / 2));
    const ligne = lignePeinte, n = Math.floor((p[1] - p[0]) / 2.8);
    if (p[1] - p[0] > 15) for (let k = 0; k <= n; k++) lot.ajouter(ligne, dalle(0.12, 5), matrice(p[0] + 1.5 + k * 2.8, 0.035, p[2] + 3));
  }
  // passages piétons au grand carrefour
  { const ligne = lignePeinte; for (let k = 0; k < 8; k++) { lot.ajouter(ligne, dalle(0.45, 2.6), matrice(-3.4 + k * 0.97, 0.04, 15.6)); lot.ajouter(ligne, dalle(0.45, 2.6), matrice(-3.4 + k * 0.97, 0.04, 4.4)); } }
  for (const t of TROTTOIRS) { const w = t[1] - t[0], d = t[3] - t[2]; lot.ajouter(M.beton, boite(w, 0.15, d, 3), matrice((t[0] + t[1]) / 2, 0.075, (t[2] + t[3]) / 2)); col.boite((t[0] + t[1]) / 2, (t[2] + t[3]) / 2, w / 2, d / 2, 0, -1, 0.15, { sol: true, camera: false }); }
  // chemins de terre posés sur le relief
  for (const c of CHEMINS) for (let i = 0; i < c.length - 1; i++) {
    const a = c[i], b = c[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 1.5), nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L, pos = [], uvs = [], idx = [];
    for (let k = 0; k <= n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; for (const s of [-1.8, 1.8]) { const px = x + nx * s, pz = z + nz * s; pos.push(px, hauteur(px, pz) + 0.05, pz); uvs.push(px / 4, pz / 4); } }
    for (let k = 0; k < n; k++) { const q = k * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
    lot.ajouter(M.chemin, g);
  }

  /* =====================================================================
     DÉCOR DE RUE : lampadaires, poteaux électriques et fils, bouches d'incendie, feux, panneaux, poubelles
     ===================================================================== */
  const ampoule = neon('#ffe0a8', 2.6, 'lampe');
  const haloTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const haloM = decal(new THREE.MeshBasicMaterial({ map: haloTex, color: '#ffc880', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), 6);
  elec.push({ mat: haloM, type: 'lampe', base: 1, halo: true, ph: 3 });
  const haloG = new THREE.CircleGeometry(5.5, 24).rotateX(-H);
  function lampadaire(x, z, ry){
    const y = hauteur(x, z), r = new Rep(x, z, ry, y);
    r.geo(C('#3a3d40', { metalness: 0.6, roughness: 0.45 }), new THREE.CylinderGeometry(0.08, 0.13, 6, 8), 0, 3, 0); r.geo(C('#3a3d40', { metalness: 0.6, roughness: 0.45 }), new THREE.CylinderGeometry(0.05, 0.05, 1.8, 6), 0.8, 5.9, 0, 0, 0, H);
    r.box(C('#2c2e30', { metalness: 0.5, roughness: 0.5 }), 0.7, 0.18, 0.35, 1.6, 5.85, 0); r.box(ampoule, 0.5, 0.05, 0.25, 1.6, 5.74, 0);
    col.cyl(x, z, 0.16, y, y + 6);
    const [lx, lz] = r.w(1.6, 0); lampes.push({ x: lx, y: y + 5.6, z: lz });
    lot.ajouter(haloM, haloG, matrice(lx, sol(lx, lz, y + 1) + 0.04, lz));
  }
  for (let z = 20; z <= 96; z += 13) { lampadaire(-5.4, z, PI); lampadaire(5.4, z + 6, 0); }
  for (let x = -86; x <= 86; x += 16) { if (Math.abs(x) < 8) continue; lampadaire(x, 4.6, -H); }
  for (let z = 22; z <= 66; z += 15) lampadaire(-46.4, z, 0);
  for (let x = -50; x <= 90; x += 18) lampadaire(x, -38.6, -H);
  for (const [x, z] of [[50, -60], [70, -60], [88, -60], [-70, -72], [-84, -72], [-20, 84], [-10, 94]]) lampadaire(x, z, rnd() * 6.28);
  // poteaux électriques en bois et fils qui pendent
  {
    const poteau = new THREE.CylinderGeometry(0.12, 0.16, 9, 7), traverse = boite(2.2, 0.12, 0.12), fil = C('#1a1a1a', { roughness: 0.8 }), boisP = C('#5a4636', { roughness: 0.95, map: T.ecorce.map, normalMap: T.ecorce.normal });
    const ligne = pts => {
      for (const [x, z] of pts) { const y = hauteur(x, z); lot.ajouter(boisP, poteau, matrice(x, y + 4.5, z)); lot.ajouter(boisP, traverse, matrice(x, y + 8.4, z)); col.cyl(x, z, 0.2, y, y + 9); }
      for (let i = 0; i < pts.length - 1; i++) for (const s of [-0.9, 0, 0.9]) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], ya = hauteur(ax, az) + 8.5, yb = hauteur(bx, bz) + 8.5, cp = []; for (let k = 0; k <= 8; k++) { const t = k / 8; cp.push(new THREE.Vector3(ax + (bx - ax) * t + s * 0, ya + (yb - ya) * t - Math.sin(t * PI) * 0.7, az + (bz - az) * t + s)); } lot.ajouter(fil, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp), 10, 0.015, 3)); }
    };
    const p1 = []; for (let z = 96; z >= -46; z -= 24) p1.push([6.6, z]); ligne(p1);
    const p2 = []; for (let x = -88; x <= 88; x += 26) p2.push([x, 16.6]); ligne(p2);
    ligne([[-2, -50], [-6, -62], [-12, -68]]);
  }
  // bouches d'incendie, poubelles, distributeur de journaux, panneaux stop, feux tricolores
  {
    const rougeB = C('#b8282a', { roughness: 0.45, metalness: 0.2 });
    for (const [x, z] of [[5.2, 30], [-5.2, 44], [5.2, 64], [-46.2, 50], [30, 4.4], [-30, 15.6]]) { const y = hauteur(x, z) + 0.15; lot.ajouter(rougeB, new THREE.CylinderGeometry(0.15, 0.18, 0.75, 10), matrice(x, y + 0.38, z)); lot.ajouter(rougeB, new THREE.SphereGeometry(0.16, 10, 6, 0, PI * 2, 0, H), matrice(x, y + 0.75, z)); lot.ajouter(rougeB, new THREE.CylinderGeometry(0.06, 0.06, 0.45, 8), matrice(x, y + 0.5, z, 0, 0, H)); col.cyl(x, z, 0.2, y, y + 0.9); }
    for (const [x, z] of [[-6, 28], [6, 48], [-6, 60], [6, 20]]) { lot.ajouter(C('#3a4a3a', { metalness: 0.4, roughness: 0.6 }), new THREE.CylinderGeometry(0.3, 0.27, 0.9, 12, 1, true), matrice(x, 0.6, z)); col.cyl(x, z, 0.32, 0, 1); }
    lot.ajouter(C('#2a4a8a', { roughness: 0.5 }), boite(0.5, 1, 0.45), matrice(6.1, 0.65, 45.6, -H)); col.cyl(6.1, 45.6, 0.32, 0, 1.2);
    const stopT = enseigne('STOP', { w: 256, h: 256, police: '700 100px Oswald, Impact, sans-serif', fond: '#c0262a', couleur: '#ffffff' });
    const stopM = std({ map: stopT, roughness: 0.6 }, { veines: false });
    for (const [x, z, ry] of [[-47, 16, PI], [-57.6, 4.2, 0], [-47, 79.2, 0], [5, -38.8, -H], [-49, -38.8, H]]) { const y = hauteur(x, z) + 0.15; lot.ajouter(C('#8a8a8a', { metalness: 0.5 }), new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), matrice(x, y + 1.2, z)); lot.ajouter(stopM, new THREE.CylinderGeometry(0.4, 0.4, 0.03, 8), matrice(x, y + 2.3, z, ry, H, 0, 1).multiply(new THREE.Matrix4().makeRotationY(PI / 8))); col.cyl(x, z, 0.1, y, y + 2.6); }
  }
  // feu tricolore suspendu au grand carrefour (il marche en Hawkins normal)
  const feux = [];
  {
    const fil = C('#1a1a1a'); lot.ajouter(fil, new THREE.CylinderGeometry(0.02, 0.02, 15, 4), matrice(0, 7.2, 10, 0.75, 0, H));
    for (const [x, z] of [[-5.4, 4.6], [5.4, 15.4]]) { lot.ajouter(C('#4a4a4a', { metalness: 0.5 }), new THREE.CylinderGeometry(0.12, 0.15, 7.6, 8), matrice(x, 3.8, z)); col.cyl(x, z, 0.18, 0, 7.6); }
    const boitier = C('#c8a42a', { roughness: 0.5 }); lot.ajouter(boitier, boite(0.4, 1.15, 0.4), matrice(0, 6.4, 10, 0.75));
    for (const [k, c] of [[0, '#ff2a1a'], [1, '#ffb01a'], [2, '#2aff6a']]) { const m = neon(c, 2.4, 'feu'); m.userData.feu = k; for (const s of [-1, 1]) lot.ajouter(m, new THREE.CircleGeometry(0.11, 12), matrice(Math.sin(0.75) * 0.21 * s, 6.78 - k * 0.36, 10 + Math.cos(0.75) * 0.21 * s, 0.75 + (s < 0 ? PI : 0))); feux.push(m); }
  }

  /* =====================================================================
     ARBRES : pins et feuillus d'automne (instanciés), buissons
     ===================================================================== */
  const arbres = [];
  {
    const libre = (x, z) => {
      if (!dansIle(x, z, 4)) return false;
      for (const r of ROUTES) if (distRect(x, z, [r.x0, r.x1, r.z0, r.z1]) < 3.5) return false;
      for (const r of PARKINGS) if (distRect(x, z, r) < 2.5) return false;
      for (const t of TROTTOIRS) if (distRect(x, z, t) < 1.2) return false;
      for (const p of PADS) if (distRect(x, z, p) < Math.max(1.5, p[4] * 0.6)) return false;
      if (distChemin(x, z) < 3) return false;
      if (Math.hypot(x - CARRIERE.x, z - CARRIERE.z) < CARRIERE.r + 3) return false;
      if (x > -108 && x < -44 && z > -116 && z < -62) return x < -100 || z < -108 ? true : false; // dans l'enceinte du labo : seulement près de la clôture
      if (Math.hypot(x - ANTENNE.x, z - ANTENNE.z) < 5) return false;
      if (x > -30 && x < 30 && z > 14 && z < 62) return false; // centre-ville
      if (x > 28 && x < 58 && z > 20 && z < 58) return rnd() < 0.25; // parc : quelques arbres
      return true;
    };
    const densite = (x, z) => z < -40 ? 0.9 : x < -68 ? 0.55 : z > 60 && x > 30 ? 0.35 : x > 76 ? 0.4 : 0.12;
    const max = PERF ? 260 : qualite === 'equilibre' ? 430 : 620;
    for (let k = 0; k < 9000 && arbres.length < max; k++) {
      const x = R(-125, 125), z = R(-128, 115); if (rnd() > densite(x, z) || !libre(x, z)) continue;
      if (arbres.some(a => Math.abs(a.x - x) < 3.2 && Math.abs(a.z - z) < 3.2)) continue;
      arbres.push({ x, z, y: hauteur(x, z), pin: z < -40 ? rnd() < 0.55 : rnd() < 0.3, s: R(0.8, 1.35), ry: rnd() * 6.28 });
    }
    // arbres de rue dans la banlieue et le long de la route du sud
    for (let z = 22; z < 68; z += 9) for (const x of [-61.5, -42.5]) if (rnd() < 0.8) arbres.push({ x, z: z + R(-1, 1), y: 0, pin: false, s: R(0.9, 1.15), ry: rnd() * 6.28 });
  }
  const tronc = new THREE.CylinderGeometry(0.16, 0.3, 1, 7); tronc.translate(0, 0.5, 0);
  { const uv = tronc.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.5, uv.getY(i) * 3); }
  // feuillage : boules irrégulières (feuillus) et étages en étoile (pins), ombrées vers le bas (couleurs de sommets)
  function ombrer(g, y0, y1){ const p = g.attributes.position, c = new Float32Array(p.count * 3), nn = bruit2(7); for (let i = 0; i < p.count; i++) { const t = clamp((p.getY(i) - y0) / (y1 - y0), 0, 1), k = (0.42 + 0.58 * Math.pow(t, 0.8)) * (0.85 + nn(p.getX(i) * 3, p.getZ(i) * 3 + p.getY(i)) * 0.3); c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = k; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }
  // normales lissées : on moyenne celles des sommets confondus (les géométries non indexées sont sinon à facettes)
  function lisser(g){ const p = g.attributes.position, n = g.attributes.normal, acc = new Map(), key = i => Math.round(p.getX(i) * 1e3) + ',' + Math.round(p.getY(i) * 1e3) + ',' + Math.round(p.getZ(i) * 1e3);
    for (let i = 0; i < p.count; i++) { const k = key(i), a = acc.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); acc.set(k, a); }
    for (let i = 0; i < p.count; i++) { const a = acc.get(key(i)), l = Math.hypot(a[0], a[1], a[2]) || 1; n.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); } }
  function blob(seed, rx, ry, rz, det = 2){ const g = new THREE.IcosahedronGeometry(1, det), p = g.attributes.position, nn = bruit2(seed); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.74 + nn(x * 2.2 + 5, z * 2.2 + y * 1.7) * 0.34 + nn(x * 7 + 1, z * 7 + y * 6) * 0.12; p.setXYZ(i, x * rx * k, y * ry * k, z * rz * k); } g.computeVertexNormals(); lisser(g); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 10, uv.getY(i) * 7); return g; }
  function fusion(parts){ const out = []; for (const [g, x, y, z, s] of parts) { const c = g.clone(); c.scale(s, s, s); c.translate(x, y, z); out.push(c.index ? c.toNonIndexed() : c); } return mergeSimple(out); }
  function mergeSimple(list){ let n = 0; for (const g of list) n += g.attributes.position.count; const P = new Float32Array(n * 3), Nn = new Float32Array(n * 3), UV = new Float32Array(n * 2); let o = 0; for (const g of list) { P.set(g.attributes.position.array, o * 3); Nn.set(g.attributes.normal.array, o * 3); UV.set(g.attributes.uv.array, o * 2); o += g.attributes.position.count; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.BufferAttribute(UV, 2)); return g; }
  // version détaillée (proche) et version simplifiée (au loin) de chaque arbre
  const feuilluG = det => { const r2 = mulberry32(42), parts = [[blob(1, 1.5, 1.2, 1.5, det), 0, 4.5, 0, 1]], nb = det ? 11 : 5; for (let k = 0; k < nb; k++) { const a = k / nb * 6.283 + r2() * 0.4, rad = 1.1 + r2() * 0.7, y = 3.6 + r2() * 2.4; parts.push([blob(10 + k, 0.8 + r2() * 0.35 + (det ? 0 : 0.3), 0.7 + r2() * 0.25 + (det ? 0 : 0.2), 0.8 + r2() * 0.35 + (det ? 0 : 0.3), det), Math.cos(a) * rad * (1.2 - (y - 3.6) / 4), y, Math.sin(a) * rad * (1.2 - (y - 3.6) / 4), 1]); } return ombrer(fusion(parts), 2.8, 6.4); };
  const feuillu = feuilluG(qualite === 'performance' ? 1 : 2), feuilluLoin = feuilluG(0);
  const etage = (r, h, y, seed, seg = 16, hs = 4) => { const g = new THREE.ConeGeometry(r, h, seg, hs, true), p = g.attributes.position, nn = bruit2(seed); for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), bas = yy < -h / 2 + 0.01; let k = 0.86 + nn(x * 3 + yy, z * 3) * 0.24; if (bas) k *= (Math.round(a / (Math.PI / (seg / 2))) % 2 ? 1.12 : 0.8); p.setXYZ(i, x * k, yy - (bas ? nn(a * 3, seed) * 0.35 : 0), z * k); } g.computeVertexNormals(); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * 3); g.translate(0, y, 0); return g.index ? g.toNonIndexed() : g; };
  const pinG = ombrer(mergeSimple([etage(2.3, 2.6, 2.4, 1), etage(2.0, 2.4, 3.7, 2), etage(1.65, 2.2, 4.9, 3), etage(1.3, 2.0, 6.0, 4), etage(0.95, 1.8, 7.0, 5), etage(0.6, 1.5, 7.9, 6)]), 1.2, 8.6);
  const pinLoin = ombrer(mergeSimple([etage(2.3, 3.4, 2.8, 1, 8, 1), etage(1.75, 3.0, 4.9, 3, 8, 1), etage(1.1, 2.6, 6.8, 5, 8, 1)]), 1.2, 8.6);
  const troncLoin = new THREE.CylinderGeometry(0.16, 0.3, 1, 5); troncLoin.translate(0, 0.5, 0);
  const AUTOMNE = ['#c8641e', '#d8901e', '#b83a1c', '#e0b02c', '#8a6a24', '#6e7a2c', '#a8481a', '#d47a28'], PINS = ['#2f4a2a', '#344d2c', '#2a4226', '#3a5230'];
  // les arbres sont rangés par carrés de 48 m : chaque carré a ses versions proche et lointaine (la scène choisit selon la distance)
  const vegetation = [];
  {
    const d = new THREE.Object3D(), cc = new THREE.Color(), CEL = 48, carres = new Map();
    const buissons = [], bg = ombrer(blob(9, 1, 0.75, 1, 1), -0.8, 0.8);
    for (let k = 0; k < (PERF ? 60 : 150); k++) { const x = R(-120, 120), z = R(-120, 110); if (!dansIle(x, z, 5) || rnd() > 0.7) continue; let ok = true; for (const r of ROUTES) if (distRect(x, z, [r.x0, r.x1, r.z0, r.z1]) < 2.5) ok = false; for (const t of TROTTOIRS) if (distRect(x, z, t) < 0.5) ok = false; for (const p of PADS) if (dansRect(x, z, p, -0.2)) ok = false; for (const p of PARKINGS) if (distRect(x, z, p) < 1.5) ok = false; if (x > -30 && x < 30 && z > 14 && z < 62) ok = false; if (!ok || Math.hypot(x - CARRIERE.x, z - CARRIERE.z) < CARRIERE.r + 2 || distChemin(x, z) < 2.5 || (x > -108 && x < -44 && z > -116 && z < -62)) continue; buissons.push({ x, z, y: hauteur(x, z), s: R(0.5, 1.1), ry: rnd() * 6.28, buisson: true }); }
    arbres.forEach((a, i) => { a.i = i; }); buissons.forEach((a, i) => { a.i = i; });
    for (const a of [...arbres, ...buissons]) { const k = Math.floor(a.x / CEL) + ',' + Math.floor(a.z / CEL); if (!carres.has(k)) carres.set(k, []); carres.get(k).push(a); }
    const pose = (a, o) => { if (a.buisson) { o.position.set(a.x, a.y + 0.4 * a.s, a.z); o.rotation.set(0, a.ry, 0); o.scale.setScalar(a.s); } else { o.position.set(a.x, a.y, a.z); o.rotation.set(0, a.ry, 0); a.pin ? o.scale.set(a.s, a.s * 1.15, a.s) : o.scale.setScalar(a.s); } };
    const poseTronc = (a, o) => { o.position.set(a.x, a.y - 0.2, a.z); o.rotation.set(0, a.ry, 0); o.scale.set(a.s, a.s * (a.pin ? 3.2 : 4.4), a.s); };
    const couleur = a => { if (a.buisson) cc.set(['#4a5a2a', '#5a6a2c', '#6a5a24', '#7a4a20'][a.i % 4]); else { cc.set(a.pin ? PINS[(a.i * 7) % PINS.length] : AUTOMNE[(a.i * 5 + (a.x | 0)) % AUTOMNE.length]); cc.offsetHSL(0, 0, ((a.i * 37 % 100) / 100 - 0.5) * 0.08); } return cc; };
    const mk = (geo, mat, list, f, ombre, couleurs = true) => { if (!list.length) return null; const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((a, i) => { f(a, d); d.updateMatrix(); im.setMatrixAt(i, d.matrix); if (couleurs) im.setColorAt(i, couleur(a)); }); if (im.instanceColor) im.instanceColor.needsUpdate = true; im.castShadow = ombre && !PERF; im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); return im; };
    for (const [k, list] of carres) {
      const feu = list.filter(a => !a.pin && !a.buisson), pins = list.filter(a => a.pin), tr = list.filter(a => !a.buisson), bu = list.filter(a => a.buisson);
      const [cx, cz] = k.split(',').map(v => (+v + 0.5) * CEL);
      const proche = [mk(tronc, M.ecorce, tr, poseTronc, true, false), mk(feuillu, M.feuillage, feu, pose, true), mk(pinG, M.feuillage, pins, pose, true), mk(bg, M.feuillage, bu, pose, false)].filter(Boolean);
      const loin = [mk(troncLoin, M.ecorce, tr, poseTronc, false, false), mk(feuilluLoin, M.feuillage, feu, pose, false), mk(pinLoin, M.feuillage, pins, pose, false)].filter(Boolean);
      loin.forEach(m => { m.visible = false; });
      vegetation.push({ x: cx, z: cz, proche, loin, etat: 1 });
    }
    for (const a of arbres) col.cyl(a.x, a.z, 0.3 * a.s, a.y - 1, a.y + 6);
  }

  /* sol : maillage du relief, poids de mélange (herbe, feuilles mortes, terre, roche) dans les couleurs de sommets */
  {
    // densité d'arbres (feuilles mortes sous les arbres), rasterisée sur la grille du relief
    const dens = new Float32Array((N + 1) * (N + 1));
    for (const a of arbres) { const ci = Math.round((a.x - O) / G), cj = Math.round((a.z - O) / G); for (let dj = -3; dj <= 3; dj++) for (let di = -3; di <= 3; di++) { const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i > N || j > N) continue; dens[j * (N + 1) + i] += Math.exp(-(di * di + dj * dj) / 4) * (a.pin ? 0.6 : 1); } }
    const pos = [], cols = [], uvs = [], idx = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      let x = O + i * G, z = O + j * G; const dx = x - CENTRE.x, dz = z - CENTRE.z, a = Math.atan2(dz, dx), re = rayonIle(a), d = Math.hypot(dx, dz);
      if (d > re) { x = CENTRE.x + Math.cos(a) * re; z = CENTRE.z + Math.sin(a) * re; }
      const y = HF[j * (N + 1) + i];
      pos.push(x, y, z); uvs.push(x / 4, z / 4);
      const bois = clamp(smooth(-30, -55, z) + smooth(-55, -95, x) * 0.8, 0, 1), n = n2(x * 0.08, z * 0.08), dc = distChemin(x, z), sousArbres = clamp(dens[j * (N + 1) + i] * 0.45, 0, 1);
      const pente = Math.abs(y - (HF[j * (N + 1) + Math.min(N, i + 1)] ?? y)) + Math.abs(y - (HF[Math.min(N, j + 1) * (N + 1) + i] ?? y));
      let wl = clamp(bois * 0.85 + sousArbres * 0.7 + (n > 0.7 ? 0.15 : 0), 0, 1), wt = clamp(smooth(3, 1.2, dc) * 0.8 + (d > re - 3 ? 0.5 : 0) + (n < 0.18 ? 0.25 : 0), 0, 1), wr = 0;
      if (pente > 1.1 || Math.hypot(x - CARRIERE.x, z - CARRIERE.z) < CARRIERE.r - 1) wr = 0.85;
      let wh = Math.max(0, 1 - wl - wt - wr); const sum = wh + wl + wt + wr;
      cols.push(wh / sum, wl / sum, wt / sum);
    }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d2 = c + 1; idx.push(a, c, b, b, c, d2); }
    // découpé en 4 × 4 morceaux (la caméra ignore ceux qu'elle ne voit pas)
    const P = new THREE.Float32BufferAttribute(pos, 3), Cc = new THREE.Float32BufferAttribute(cols, 3), UVa = new THREE.Float32BufferAttribute(uvs, 2);
    const base = new THREE.BufferGeometry(); base.setAttribute('position', P); base.setAttribute('color', Cc); base.setAttribute('uv', UVa); base.setIndex(idx); base.computeVertexNormals();
    const Q = 4, pas = N / Q;
    for (let qj = 0; qj < Q; qj++) for (let qi = 0; qi < Q; qi++) {
      const sub = []; for (let j = qj * pas; j < (qj + 1) * pas; j++) for (let i = qi * pas; i < (qi + 1) * pas; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d2 = c + 1; sub.push(a, c, b, b, c, d2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', P); g.setAttribute('normal', base.attributes.normal); g.setAttribute('color', Cc); g.setAttribute('uv', UVa); g.setIndex(sub);
      g.boundingSphere = null; g.computeBoundingSphere();
      // la sphère englobante calculée sur tous les sommets est trop grande : on la recalcule sur ceux du morceau
      { const box = new THREE.Box3(), v = new THREE.Vector3(); for (const k of sub) { v.fromBufferAttribute(P, k); box.expandByPoint(v); } g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); g.boundingBox = box; }
      const me = new THREE.Mesh(g, M.terrain); me.receiveShadow = true; me.matrixAutoUpdate = false; scene.add(me); DECOUPE_SOL.push(me);
    }
  }

  /* limite de l'île : on ne tombe pas (barrière invisible juste avant le bord) */
  for (let i = 0; i < 96; i++) { const a = i / 96 * 6.283, b = (i + 1) / 96 * 6.283, ra = rayonIle(a) - 2.2, rb = rayonIle(b) - 2.2, x1 = CENTRE.x + Math.cos(a) * ra, z1 = CENTRE.z + Math.sin(a) * ra, x2 = CENTRE.x + Math.cos(b) * rb, z2 = CENTRE.z + Math.sin(b) * rb; col.boite((x1 + x2) / 2, (z1 + z2) / 2, Math.hypot(x2 - x1, z2 - z1) / 2 + 0.3, 0.3, -Math.atan2(z2 - z1, x2 - x1), -40, 60, { camera: false }); }

  /* fusion finale du décor fixe */
  const statiques = lot.construire(scene, { ombre: !PERF, recoit: true });

  /* ---------- carte vue de dessus (fond dessiné une fois) ---------- */
  function dessinerFond(S = 256){
    const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = S / 270, X = v => (v + 135) * k, Z = v => (v + 135) * k;
    x.fillStyle = '#05070b'; x.fillRect(0, 0, S, S);
    x.beginPath(); for (let i = 0; i <= 96; i++) { const a = i / 96 * 6.283, r = rayonIle(a); x.lineTo(X(CENTRE.x + Math.cos(a) * r), Z(CENTRE.z + Math.sin(a) * r)); } x.fillStyle = '#3d4a2c'; x.fill();
    x.fillStyle = 'rgba(38,52,30,.9)'; for (const a of arbres) { x.beginPath(); x.arc(X(a.x), Z(a.z), 1.8 * k * a.s, 0, 6.283); x.fill(); }
    x.fillStyle = '#5b5e62'; for (const p of PARKINGS) x.fillRect(X(p[0]), Z(p[2]), (p[1] - p[0]) * k, (p[3] - p[2]) * k);
    x.fillStyle = '#26282c'; for (const r of ROUTES) x.fillRect(X(r.x0), Z(r.z0), (r.x1 - r.x0) * k, (r.z1 - r.z0) * k);
    x.strokeStyle = '#8a7055'; x.lineWidth = 2.6 * k; for (const ch of CHEMINS) { x.beginPath(); ch.forEach(([a, b], i) => i ? x.lineTo(X(a), Z(b)) : x.moveTo(X(a), Z(b))); x.stroke(); }
    x.fillStyle = '#9c9a94'; for (const p of EMPRISES) x.fillRect(X(p[0]), Z(p[2]), (p[1] - p[0]) * k, (p[3] - p[2]) * k);
    x.fillStyle = '#1f3a46'; x.beginPath(); x.arc(X(CARRIERE.x), Z(CARRIERE.z), (CARRIERE.r - 2) * k, 0, 6.283); x.fill();
    x.strokeStyle = '#b8bcc0'; x.setLineDash([2, 2]); x.lineWidth = 1; x.strokeRect(X(-106), Z(-114), 60 * k, 50 * k); x.setLineDash([]);
    return c;
  }

  /* ---------- ancres pour le reste de la scène ---------- */
  const W = (rep, lx, lz) => rep.w(lx, lz);
  return {
    hauteur, sol, M, elec, lampes, interieurs, faille, tvs, feux, statiques, dessinerFond, arbres, vegetation,
    arcade, diner, maisonBois, labo,
    arrivee: { x: 0, z: 92, cap: PI },
    gaufres: [
      { id: 'diner', ...xyz(W(diner.rep, 3.5, -9.2), 1.11) },
      { id: 'maison', ...xyz(W(maisonBois.rep, 3.5, -6), 0.79) },
      { id: 'parc', x: 34.2, z: 26.1, y: 0.79 },
      { id: 'college', x: 58, z: -8.6, y: 0.31 },
      { id: 'mall', x: 64.5, z: -73, y: 0.52 },
      { id: 'station', x: -20.1, z: 86.4, y: 0.19 },
      { id: 'cabane', x: 30.5, z: -98.6, y: 1.03 }
    ],
    collect: { x: 26.2, z: -98.75, y: 1.18 }, // table du porche de la cabane
    velos: [{ x: 41.2, z: -7.4, ry: 0.05 }, { x: 42.6, z: -7.4, ry: 0.05 }, { x: -5.6, z: 26.5, ry: PI }, { x: -14.5, z: -69.6, ry: 2.2 }, { x: 31.5, z: 54.5, ry: 1.2 }],
    voitures: { boucle: [[2, 76], [2, 8], [-54, 8], [-54, 76]], garees: [{ x: 27, z: 33, ry: 0, type: 'police' }, { x: 47.7, z: -70.8, ry: PI, type: 'berline' }, { x: 53.3, z: -70.8, ry: PI, type: 'break' }, { x: 86.9, z: -70.8, ry: PI, type: 'pickup' }, { x: -66, z: -70.5, ry: 0, type: 'fourgon' }, { x: -16, z: 92.6, ry: H, type: 'break' }, { x: 20, z: -20, ry: 0, type: 'bus' }, { x: -62.6, z: 52.6, ry: H, type: 'berline' }] },
    trottoirs: [
      [[5.5, 96], [5.5, 18]], [[-5.5, 98], [-5.5, 82]], [[-5.5, 69], [-5.5, 18]], [[8, 4.5], [88, 4.5]], [[-8, 4.5], [-46, 4.5]], [[8, 15.5], [86, 15.5]], [[-8, 15.5], [-44, 15.5]],
      [[-57.5, 18], [-57.5, 69]], [[-46.5, 18], [-46.5, 66]], [[-8, 68.5], [-44, 68.5]], [[30, 30], [56, 30], [56, 50], [30, 50], [30, 30]], [[52, -50], [90, -50]], [[-60, 4.5], [-90, 4.5]]
    ],
    cap: (x, z) => Math.atan2(x, z)
  };
  function xyz([x, z], y){ return { x, z, y }; }
}
