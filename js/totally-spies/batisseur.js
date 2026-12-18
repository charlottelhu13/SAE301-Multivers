/* Multivers Escape · Totally Spies — outils de construction et collisions
   Style dessin animé : chaque pièce est colorée (couleurs par sommet), éclairée en aplats à ombres colorées (voir serie())
   et entourée d'un contour sombre (une copie un peu plus grande, vue de l'intérieur).
   Toutes les pièces d'une zone sont fusionnées en quelques maillages : très peu d'appels de rendu.
   Collisions : boîtes alignées, cylindres, anneaux (rambardes rondes), toits en pente et dômes, rangés dans une grille de 8 m. */
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function creerPhysique(){
  const C = 8, grille = new Map(), objets = [];
  const cle = (i, j) => (i + 512) * 2048 + (j + 512);
  function ranger(o, x0, x1, z0, z1){
    for (let i = Math.floor((x0 - 1) / C); i <= Math.floor((x1 + 1) / C); i++) for (let j = Math.floor((z0 - 1) / C); j <= Math.floor((z1 + 1) / C); j++) {
      const k = cle(i, j); let l = grille.get(k); if (!l) grille.set(k, l = []); l.push(o);
    }
    objets.push(o); return o;
  }
  const boite = (x0, x1, y0, y1, z0, z1, o = {}) => ranger({ t: 'b', x0: Math.min(x0, x1), x1: Math.max(x0, x1), y0, y1, z0: Math.min(z0, z1), z1: Math.max(z0, z1), sol: o.sol !== false, off: false, tag: o.tag || null }, Math.min(x0, x1), Math.max(x0, x1), Math.min(z0, z1), Math.max(z0, z1));
  const cylindre = (cx, cz, r, y0, y1, o = {}) => ranger({ t: 'c', cx, cz, r, y0, y1, sol: o.sol !== false, off: false, tag: o.tag || null }, cx - r, cx + r, cz - r, cz + r);
  // anneau : on reste à l'intérieur (rambarde ronde), sauf dans l'ouverture (angle a ± l/2, angle = atan2(z, x))
  const anneau = (cx, cz, r, y0, y1, ouverture = null) => ranger({ t: 'a', cx, cz, r, y0, y1, ouverture, off: false }, cx - r, cx + r, cz - r, cz + r);
  // toits en pente (on marche dessus, à la hauteur de la pente) : pyramide (ax = az = 1) ou deux pans (faîtage le long de x : ax = 0)
  const toit = (cx, cz, hw, hd, y0, y1, o = {}) => ranger({ t: 'p', cx, cz, hw, hd, y0, y1, ax: o.ax ?? 1, az: o.az ?? 1, cam: o.cam !== false, sol: true, off: false, tag: o.tag || null }, cx - hw, cx + hw, cz - hd, cz + hd);
  // dôme (demi-sphère, éventuellement aplatie) ou cône : rayon r au sol y0, sommet y1
  const dome = (cx, cz, r, y0, y1, o = {}) => ranger({ t: 'd', cx, cz, r, y0, y1, cone: !!o.cone, cam: o.cam !== false, sol: true, off: false, tag: o.tag || null }, cx - r, cx + r, cz - r, cz + r);
  // hauteur de la surface d'un toit ou d'un dôme en (x, z), ou null si on n'est pas dessus
  function surface(o, x, z){
    if (o.t === 'p') { const u = Math.abs(x - o.cx) / o.hw, v = Math.abs(z - o.cz) / o.hd; if (u > 1 || v > 1) return null; return o.y0 + (o.y1 - o.y0) * (1 - Math.max(o.ax * u, o.az * v)); }
    const r2 = ((x - o.cx) ** 2 + (z - o.cz) ** 2) / (o.r * o.r); if (r2 > 1) return null;
    return o.y0 + (o.y1 - o.y0) * (o.cone ? 1 - Math.sqrt(r2) : Math.sqrt(1 - r2));
  }
  const vide = [];
  const autour = (x, z) => grille.get(cle(Math.floor(x / C), Math.floor(z / C))) || vide;

  // hauteur du sol sous les pieds (on monte tout seul les marches de 45 cm) ; terrain(x, z, y) donne le sol naturel
  function hauteurSol(x, z, y, terrain){
    let h = terrain(x, z, y);
    for (const o of autour(x, z)) {
      if (o.off || !o.sol || o.t === 'a') continue;
      if (o.t === 'p' || o.t === 'd') { const s = surface(o, x, z); if (s !== null && s <= y + 0.46 && s > h) h = s; continue; }
      if (o.y1 > y + 0.46) continue;
      if (o.t === 'b' ? (x >= o.x0 && x <= o.x1 && z >= o.z0 && z <= o.z1) : ((x - o.cx) ** 2 + (z - o.cz) ** 2 <= o.r * o.r)) if (o.y1 > h) h = o.y1;
    }
    return h;
  }
  // repousse un cylindre (pos = pieds, rayon r, hauteur h) hors des obstacles
  function pousser(p, r, h){
    for (let passe = 0; passe < 2; passe++) for (const o of autour(p.x, p.z)) {
      if (o.off || p.y + h <= o.y0 || o.t === 'p' || o.t === 'd') continue;   // toits et dômes : seulement un sol
      if (o.t === 'a') {
        if (p.y >= o.y1) continue;
        const dx = p.x - o.cx, dz = p.z - o.cz, d = Math.hypot(dx, dz), lim = o.r - r;
        if (d <= lim || d > o.r + 1.5) continue;
        if (o.ouverture) { let a = Math.atan2(dz, dx) - o.ouverture.a; a = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(a) < o.ouverture.l / 2) continue; }
        p.x = o.cx + dx / d * lim; p.z = o.cz + dz / d * lim; continue;
      }
      if (p.y >= o.y1 - 0.45) continue;             // assez bas pour monter dessus
      if (o.t === 'c') {
        const dx = p.x - o.cx, dz = p.z - o.cz, d = Math.hypot(dx, dz), lim = o.r + r;
        if (d >= lim) continue;
        if (d > 1e-6) { p.x = o.cx + dx / d * lim; p.z = o.cz + dz / d * lim; } else p.x = o.cx + lim;
        continue;
      }
      const qx = Math.max(o.x0, Math.min(p.x, o.x1)), qz = Math.max(o.z0, Math.min(p.z, o.z1)), dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-9) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; }
      else { const g = p.x - o.x0, dr = o.x1 - p.x, b = p.z - o.z0, t = o.z1 - p.z, mn = Math.min(g, dr, b, t);
        if (mn === g) p.x = o.x0 - r; else if (mn === dr) p.x = o.x1 + r; else if (mn === b) p.z = o.z0 - r; else p.z = o.z1 + r; }
    }
  }
  // un point est-il dans un obstacle ? (caméra)
  function dans(x, y, z, m = 0.15){
    for (const o of autour(x, z)) {
      if (o.off || o.t === 'a' || y < o.y0 - m || y > o.y1 + m) continue;
      if (o.t === 'p' || o.t === 'd') { if (!o.cam) continue; const s = surface(o, x, z); if (s !== null && y < s + m) return true; continue; }   // cam = false : verrière (la caméra voit à travers)
      if (o.t === 'b' ? (x > o.x0 - m && x < o.x1 + m && z > o.z0 - m && z < o.z1 + m) : ((x - o.cx) ** 2 + (z - o.cz) ** 2 < (o.r + m) ** 2)) return true;
    }
    return false;
  }
  // plafond au-dessus de la tête (pour ne pas sauter à travers)
  function plafond(x, z, y, h){
    let p = Infinity;
    for (const o of autour(x, z)) {
      if (o.off || o.t === 'a' || o.t === 'p' || o.t === 'd' || o.y0 < y + 0.3) continue;
      if (o.t === 'b' ? (x >= o.x0 && x <= o.x1 && z >= o.z0 && z <= o.z1) : ((x - o.cx) ** 2 + (z - o.cz) ** 2 <= o.r * o.r)) p = Math.min(p, o.y0);
    }
    return p;
  }
  return { boite, cylindre, anneau, toit, dome, surface, hauteurSol, pousser, dans, plafond, objets };
}

/* style de la série : aplats de couleur, ombres colorées (violettes le jour, rouges au coucher du soleil, bleues la nuit),
   murs un peu plus sombres en bas comme un décor peint à l'aérographe, motifs peints (herbe, dallage, tuiles, lames de bois).
   CEL : réglages communs à toutes les matières, changés par l'ambiance (monde.js). */
let CEL = null;
export function cel(THREE){
  return CEL || (CEL = { uLum: { value: new THREE.Color(1, 1, 1) }, uOmbre: { value: new THREE.Color(0.7, 0.62, 0.92) }, uSeuil: { value: 0.45 }, uDoux: { value: 0.12 }, uVoile: { value: new THREE.Vector4(0, 0, 0, 0) } });
}
export function serie(THREE, mat, T, { motifs = null } = {}){
  const C = cel(THREE);
  const U = { uMotifs: { value: motifs ? motifs.tex : null }, uEch: { value: T.ECHELLE || [] }, uDemi: { value: motifs ? 0.5 / motifs.S : 0 }, uLum: C.uLum, uOmbre: C.uOmbre, uSeuil: C.uSeuil, uDoux: C.uDoux, uVoile: C.uVoile };
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = (motifs ? 'attribute float motif;\nvarying float vMotif;\n' : '') + 'varying vec3 vMP;\nvarying vec3 vMN;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      ${motifs ? 'vMotif = motif;' : ''} vMP = (modelMatrix * vec4(transformed, 1.0)).xyz; vMN = normalize(mat3(modelMatrix) * objectNormal);`);
    let f = 'uniform vec3 uLum; uniform vec3 uOmbre; uniform float uSeuil; uniform float uDoux; uniform vec4 uVoile;\nvarying vec3 vMP;\nvarying vec3 vMN;\n' + (motifs ? 'uniform sampler2D uMotifs; uniform float uEch[16]; uniform float uDemi;\nvarying float vMotif;\n' : '') + sh.fragmentShader;
    if (motifs) f = f.replace('#include <color_fragment>', `#include <color_fragment>
      {
        vec3 an = abs(vMN);
        vec2 wuv = an.y > max(an.x, an.z) ? vMP.xz : (an.x > an.z ? vMP.zy : vMP.xy);
        int mi = int(vMotif + 0.5);
        vec2 u = wuv / uEch[mi], dx = dFdx(u), dy = dFdy(u), fr = fract(u);
        vec2 a = (vec2(mod(float(mi), 4.0), floor(float(mi) / 4.0)) + clamp(fr, vec2(uDemi), vec2(1.0 - uDemi))) / vec2(4.0, 4.0);
        vec3 d = textureGrad(uMotifs, a, dx / vec2(4.0, 4.0), dy / vec2(4.0, 4.0)).rgb;
        diffuseColor.rgb *= 0.5 + d.r;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.78, 0.92, 1.12) + vec3(0.0, 0.03, 0.0), d.g);   // nuance froide (feuillage, ombres peintes)
        diffuseColor.rgb += vec3(1.0, 0.96, 0.85) * d.b * 0.35;                                                          // reflets clairs peints
      }`);
    f = f.replace('#include <opaque_fragment>', `{
        float dI = dot(reflectedLight.directDiffuse, vec3(0.333)), iI = dot(reflectedLight.indirectDiffuse, vec3(0.333));
        float r = dI / max(0.0001, iI);
        float l = smoothstep(uSeuil - uDoux, uSeuil + uDoux, r);
        float forme = mix(0.9, 1.06, smoothstep(uSeuil, uSeuil * 4.5, r)) * mix(0.93, 1.04, vMN.y * 0.5 + 0.5);
        float hy = vMP.y - (vMP.y < -20.0 ? -40.0 : 0.0);
        float aero = mix(1.0, mix(0.82, 1.0, smoothstep(-0.3, 3.4, hy)), 1.0 - abs(vMN.y));
        outgoingLight = diffuseColor.rgb * mix(uOmbre, uLum * forme, l) * aero;
        outgoingLight = mix(outgoingLight, uVoile.rgb * (0.6 + 0.6 * l), uVoile.a) + totalEmissiveRadiance;
      }
      #include <opaque_fragment>`);
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => 'serie' + (motifs ? 'm' : '');
  return mat;
}
// ancien nom (compatibilité)
export const vintage = (THREE, mat, T, o = {}) => serie(THREE, mat, T, o);

/* vitres de dessin animé : bleu turquoise transparent et deux reflets blancs en biais */
export function verreSerie(THREE, mat){
  const C = cel(THREE);
  mat.onBeforeCompile = sh => {
    sh.uniforms.uLum = C.uLum;
    sh.vertexShader = 'varying vec3 vMP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vMP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = 'uniform vec3 uLum;\nvarying vec3 vMP;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      {
        float s = fract((vMP.x + vMP.z) * 0.085 + vMP.y * 0.13);
        float b = (smoothstep(0.0, 0.012, s) - smoothstep(0.05, 0.062, s)) + (smoothstep(0.085, 0.095, s) - smoothstep(0.11, 0.12, s));
        diffuseColor.rgb = mix(diffuseColor.rgb * mix(vec3(1.0), uLum, 0.7), vec3(1.0), b * 0.9);
        diffuseColor.a = mix(diffuseColor.a, 0.92, b);
      }`);
  };
  mat.customProgramCacheKey = () => 'verreSerie';
  return mat;
}

export const ENCRE = '#3a2257';   // couleur des contours (violet très foncé, plus doux que le noir)
export function creerBatisseur(THREE, T, phys, { motifs = null, arrondi = true } = {}){
  const V3 = THREE.Vector3;
  const mats = {
    toon: serie(THREE, new THREE.MeshLambertMaterial({ vertexColors: true }), T, { motifs }),
    contour: new THREE.MeshBasicMaterial({ color: ENCRE, side: THREE.BackSide }),
    lum: new THREE.MeshBasicMaterial({ vertexColors: true }),
    verre: verreSerie(THREE, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide })),
    panneau: new THREE.MeshBasicMaterial({ map: T.atlas, transparent: true, alphaTest: 0.05 })
  };
  const lots = {};
  let L = null;
  function lot(nom){ L = lots[nom] || (lots[nom] = { toon: [], contour: [], lum: [], verre: [], panneau: [] }); return L; }
  lot('ville');
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new V3(), _s = new V3(), coul = new THREE.Color();
  const placer = (geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz)); return geo.applyMatrix4(_m); };
  function peindre(geo, c, motif = 0){
    if (geo.index) geo = geo.toNonIndexed();
    coul.set(c); const n = geo.attributes.position.count, a = new Float32Array(n * 3), m = new Float32Array(n).fill(motif);
    for (let i = 0; i < n; i++) { a[i * 3] = coul.r; a[i * 3 + 1] = coul.g; a[i * 3 + 2] = coul.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); geo.setAttribute('motif', new THREE.BufferAttribute(m, 1));
    if (!geo.attributes.normal) geo.computeVertexNormals();
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'color', 'motif'].includes(k)) geo.deleteAttribute(k);
    return geo;
  }
  const nu = geo => { if (geo.index) geo = geo.toNonIndexed(); for (const k of Object.keys(geo.attributes)) if (k !== 'position') geo.deleteAttribute(k); return geo; };
  // aabb d'une géométrie déjà placée (pour les collisions)
  const aabb = geo => { geo.computeBoundingBox(); return geo.boundingBox; };

  /* boîte : (x, z) = centre, y = bas */
  function boite(x, y, z, w, h, d, c, o = {}){
    const { rx = 0, ry = 0, rz = 0, contour = true, ep = 0.035, kind = 'toon', solide = false, sol = true, tag = null, motif = 0 } = o;
    const mn = Math.min(w, h, d), R = o.arr !== undefined ? Math.min(o.arr, mn * 0.49) : (arrondi && kind !== 'verre' && mn >= 0.1 ? Math.min(0.16, mn * 0.22) : 0);
    const geoB = (a, b, c, r) => r > 0.005 ? new RoundedBoxGeometry(a, b, c, 1, r) : new THREE.BoxGeometry(a, b, c);
    const g = placer(geoB(w, h, d, R), x, y + h / 2, z, rx, ry, rz);
    let col = null;
    if (solide) { const b = aabb(g); col = phys.boite(b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z, { sol, tag }); }
    L[kind].push(peindre(g, c, motif));
    if (contour) L.contour.push(nu(placer(geoB(w + ep * 2, h + ep * 2, d + ep * 2, R > 0.005 ? R + ep : 0), x, y + h / 2, z, rx, ry, rz)));
    return col;
  }
  /* cylindre (ou cône si rt = 0) : (x, z) = centre, y = bas */
  function cyl(x, y, z, rt, rb, h, c, o = {}){
    const { rx = 0, ry = 0, rz = 0, seg = 16, contour = true, ep = 0.035, kind = 'toon', solide = false, sol = true, debut = 0, ang = Math.PI * 2, sx = 1, sz = 1, motif = 0, tag = null } = o;
    const g = placer(new THREE.CylinderGeometry(rt, rb, h, seg, 1, false, debut, ang), x, y + h / 2, z, rx, ry, rz, sx, 1, sz);
    let col = null;
    if (solide) col = phys.cylindre(x, z, Math.max(rt, rb) * Math.max(sx, sz), y, y + h, { sol, tag });
    L[kind].push(peindre(g, c, motif));
    if (contour) L.contour.push(nu(placer(new THREE.CylinderGeometry(rt > 0 ? rt + ep : 0, rb + ep, h + ep * 2, seg, 1, false, debut, ang), x, y + h / 2, z, rx, ry, rz, sx, 1, sz)));
    return col;
  }
  /* sphère : (x, y, z) = centre */
  function sphere(x, y, z, r, c, o = {}){
    const { sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, seg = 12, contour = true, ep = 0.035, kind = 'toon', haut = false, motif = 0 } = o;
    const geo = haut ? new THREE.SphereGeometry(r, seg, Math.ceil(seg / 2), 0, Math.PI * 2, 0, Math.PI / 2) : new THREE.SphereGeometry(r, seg, Math.ceil(seg * 0.7));
    L[kind].push(peindre(placer(geo, x, y, z, rx, ry, rz, sx, sy, sz), c, motif));
    if (contour) { const hg = haut ? new THREE.SphereGeometry(r + ep, seg, Math.ceil(seg / 2), 0, Math.PI * 2, 0, Math.PI / 2) : new THREE.SphereGeometry(r + ep, seg, Math.ceil(seg * 0.7)); L.contour.push(nu(placer(hg, x, y, z, rx, ry, rz, sx, sy, sz))); }
  }
  /* tore (anneaux, arches) : centre (x, y, z) */
  function tore(x, y, z, R, r, c, o = {}){
    const { rx = 0, ry = 0, rz = 0, arc = Math.PI * 2, seg = 32, contour = true, ep = 0.03, kind = 'toon', motif = 0, rseg = 8 } = o;
    L[kind].push(peindre(placer(new THREE.TorusGeometry(R, r, rseg, seg, arc), x, y, z, rx, ry, rz), c, motif));
    if (contour) L.contour.push(nu(placer(new THREE.TorusGeometry(R, r + ep, rseg, seg, arc), x, y, z, rx, ry, rz)));
  }
  /* géométrie libre déjà placée (contour facultatif : géométrie gonflée fournie) */
  function forme(geo, c, o = {}){ L[o.kind || 'toon'].push(peindre(geo, c, o.motif || 0)); if (o.contour) L.contour.push(nu(o.contour)); }
  /* panneau de l'atlas : enseigne, affiche… (plan orienté vers ry) */
  function panneau(id, x, y, z, w, h, ry = 0, rx = 0){
    const g = new THREE.PlaneGeometry(w, h), [u0, v0, u1, v1] = T.uv(id), uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0));
    L.panneau.push(placer(g, x, y, z, rx, ry, 0));
  }
  // zone de collision sans dessin
  const solide = (x0, x1, y0, y1, z0, z1, o) => phys.boite(x0, x1, y0, y1, z0, z1, o);

  // fusionne chaque lot en quelques maillages
  function finir(scene, ombres){
    const groupes = {};
    for (const [nom, l] of Object.entries(lots)) {
      const g = new THREE.Group(); g.name = nom; groupes[nom] = g; scene.add(g);
      const ombre = ombres && nom !== 'qg';
      for (const kind of ['toon', 'lum', 'verre', 'contour', 'panneau']) {
        if (!l[kind].length) continue;
        const geo = mergeGeometries(l[kind]); l[kind].length = 0;
        const m = new THREE.Mesh(geo, mats[kind]);
        if (kind === 'toon') { m.castShadow = ombre; m.receiveShadow = ombre; }
        if (kind === 'verre') m.renderOrder = 2;
        m.matrixAutoUpdate = false; m.updateMatrix(); g.add(m);
      }
    }
    return groupes;
  }
  return { lot, boite, cyl, sphere, tore, forme, panneau, solide, placer, peindre, nu, finir, mats };
}
