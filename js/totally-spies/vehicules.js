/* Multivers Escape · Totally Spies — voitures
   - deux voitures à conduire : la décapotable rose (longue, basse, jantes violettes) et le coupé sport jaune ;
     on monte avec E, on conduit avec les mêmes touches que pour marcher, Maj (ou R2) pour le turbo,
     Espace (ou ✕) pour le klaxon, E (ou ○) pour descendre ;
   - la circulation : des voitures pastel qui tournent sur le boulevard et s'arrêtent devant un piéton. */
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { serie, verreSerie, ENCRE } from './batisseur.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function creerModeleVoiture(THREE, T, type = 'decapotable', c = '#ff3f8f'){
  const V3 = THREE.Vector3, PI = Math.PI, coul = new THREE.Color();
  const toon = serie(THREE, new THREE.MeshLambertMaterial({ vertexColors: true }), T);
  const contour = new THREE.MeshBasicMaterial({ color: ENCRE, side: THREE.BackSide }), lumM = new THREE.MeshBasicMaterial({ vertexColors: true });
  const verre = verreSerie(THREE, new THREE.MeshBasicMaterial({ color: '#bfefff', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
  const geos = [], hulls = [], lums = [], vitres = [];
  const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz));
  const peint = (g, col, liste) => { g = g.index ? g.toNonIndexed() : g; if (g.attributes.uv) g.deleteAttribute('uv'); coul.set(col); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([coul.r, coul.g, coul.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); liste.push(g); };
  const hull = g => { g = g.index ? g.toNonIndexed() : g; if (g.attributes.uv) g.deleteAttribute('uv'); g.deleteAttribute('normal'); hulls.push(g); };
  // boîte aux arêtes arrondies (rayon r)
  const box = (x, y, z, w, h, d, col, o = {}) => { const r = Math.min(o.r ?? 0.08, Math.min(w, h, d) * 0.49), m = mat4(x, y, z, o.rx, o.ry, o.rz); const G = (a, b, e, rr) => rr > 0.004 ? new RoundedBoxGeometry(a, b, e, 2, rr) : new THREE.BoxGeometry(a, b, e);
    if (o.vitre) { vitres.push(G(w, h, d, r).applyMatrix4(m)); return; }
    peint(G(w, h, d, r).applyMatrix4(m), col, o.lum ? lums : geos); if (o.contour !== false) hull(G(w + 0.05, h + 0.05, d + 0.05, r + 0.025).applyMatrix4(m)); };
  const sph = (x, y, z, r, col, o = {}) => { const m = mat4(x, y, z, o.rx, o.ry, o.rz, o.sx, o.sy, o.sz); peint(new THREE.SphereGeometry(r, 18, 12).applyMatrix4(m), col, o.lum ? lums : geos); if (o.contour !== false) hull(new THREE.SphereGeometry(r + 0.025, 18, 12).applyMatrix4(m)); };
  const cylP = (x, y, z, rt, rb, h, col, o = {}) => { const m = mat4(x, y, z, o.rx, o.ry, o.rz); peint(new THREE.CylinderGeometry(rt, rb, h, o.seg || 16).applyMatrix4(m), col, o.lum ? lums : geos); if (o.contour !== false) hull(new THREE.CylinderGeometry(rt + 0.02, rb + 0.02, h + 0.03, o.seg || 16).applyMatrix4(m)); };
  const g = new THREE.Group(), carrosserie = new THREE.Group(); g.add(carrosserie);
  const fonce = new THREE.Color(c).multiplyScalar(0.75).getStyle(), CHROME = '#eef0ff';
  let L = 4.4, W = 1.9;
  // ailes bombées au-dessus des roues
  const ailes = (zA, zR, y, r = 0.55) => { for (const z of [zA, zR]) for (const s of [-1, 1]) sph(s * (W / 2 - 0.12), y, z, r, c, { sx: 0.45, sy: 0.75, sz: 1.1, contour: false }); };
  const phares = (zA, zR, y) => { for (const s of [-1, 1]) { sph(s * 0.6, y, zA, 0.17, '#fff6c8', { lum: true, sz: 0.5, contour: false }); box(s * 0.62, y - 0.02, zR, 0.38, 0.13, 0.06, '#ff2f5a', { lum: true, contour: false, r: 0.03 }); } };
  const parechocs = (zA, zR, y) => { for (const z of [zA, zR]) box(0, y, z, W * 0.98, 0.16, 0.16, CHROME, { r: 0.07 }); };
  if (type === 'decapotable') {
    L = 4.8;
    box(0, 0.62, -0.05, W, 0.52, 4.5, c, { r: 0.24 }); sph(0, 0.7, 1.95, 0.95, c, { sx: 1.0, sy: 0.34, sz: 0.9 }); sph(0, 0.72, -2.0, 0.92, c, { sx: 1.0, sy: 0.32, sz: 0.7 });
    ailes(1.55, -1.45, 0.7);
    for (const s of [-1, 1]) box(s * 0.97, 0.66, 0, 0.04, 0.08, 4.2, CHROME, { contour: false, r: 0.02 });
    box(0, 0.75, -0.55, W * 0.86, 0.18, 2.3, '#ffe6f4', { contour: false, r: 0.06 });
    for (const s of [-1, 1]) { box(s * 0.42, 1.02, 0.12, 0.62, 0.55, 0.2, '#ffffff', { rx: -0.2, r: 0.1 }); box(s * 0.42, 0.86, 0.38, 0.62, 0.16, 0.56, '#ffffff', { r: 0.07 }); }
    box(0, 1.0, -1.25, 1.5, 0.5, 0.2, '#ffffff', { rx: -0.2, r: 0.1 }); box(0, 0.86, -1.0, 1.5, 0.16, 0.5, '#ffffff', { r: 0.07 });
    box(0, 1.17, 0.95, W * 0.9, 0.06, 0.06, CHROME, { rx: -0.9, r: 0.02 }); for (const s of [-1, 1]) box(s * 0.85, 1.06, 0.86, 0.06, 0.62, 0.06, CHROME, { rx: -0.5, r: 0.02 });
    box(0, 1.08, 1.0, W * 0.84, 0.48, 0.04, '', { vitre: true, rx: -0.5, r: 0.02 });
    cylP(-0.35, 1.0, 0.65, 0.17, 0.17, 0.05, '#2a1638', { rx: -1.1, seg: 18 });
    for (const s of [-1, 1]) sph(s * 1.02, 1.0, 0.85, 0.08, CHROME, { sx: 0.5, contour: false });
    phares(2.55, -2.42, 0.72); parechocs(2.62, -2.48, 0.45);
  } else {
    const h = type === 'suv' ? 0.75 : type === 'coupe' ? 0.48 : 0.58, toit = type === 'coupe' ? 0.48 : 0.6, zc = type === 'coupe' ? -0.45 : -0.2, lc = L * (type === 'coupe' ? 0.42 : 0.55);
    if (type === 'coupe') L = 4.5;
    box(0, 0.34 + h / 2, 0, W, h, L, c, { r: 0.26 });
    sph(0, 0.34 + h * 0.75, L * 0.36, 0.95, c, { sx: 1.0, sy: 0.26, sz: 0.75, contour: false });
    box(0, 0.32 + h + toit / 2, zc, W * 0.84, toit, lc, c, { r: 0.26 });
    for (const s of [-1, 1]) box(s * W * 0.425, 0.36 + h + toit * 0.48, zc, 0.04, toit * 0.68, lc * 0.86, '', { vitre: true, r: 0.02 });
    box(0, 0.36 + h + toit * 0.48, zc + lc / 2, W * 0.78, toit * 0.66, 0.04, '', { vitre: true, rx: -0.45, r: 0.02 }); box(0, 0.36 + h + toit * 0.48, zc - lc / 2, W * 0.78, toit * 0.6, 0.04, '', { vitre: true, rx: 0.5, r: 0.02 });
    ailes(L * 0.3, -L * 0.3, 0.34 + h * 0.6, 0.5);
    for (const s of [-1, 1]) { box(s * (W / 2 + 0.01), 0.34 + h * 0.55, zc + 0.1, 0.02, h * 0.7, 0.03, fonce, { contour: false, r: 0 }); sph(s * 1.0, 0.36 + h + 0.05, zc + lc / 2 + 0.1, 0.09, c, { sx: 0.5, contour: false }); }
    if (type === 'coupe') { box(0, 0.36 + h + 0.25, -L / 2 + 0.25, W * 0.9, 0.06, 0.42, c, { r: 0.03 }); for (const s of [-0.6, 0.6]) box(s, 0.34 + h, -L / 2 + 0.3, 0.06, 0.28, 0.06, fonce, { r: 0.02, contour: false }); for (const s of [-1, 1]) box(s * 0.35, 0.34 + h + 0.005, 0.3, 0.12, 0.02, L * 0.6, '#ffffff', { contour: false, r: 0 }); }
    phares(L / 2 + 0.02, -L / 2 - 0.02, 0.34 + h * 0.6); parechocs(L / 2 + 0.06, -L / 2 - 0.06, 0.38);
  }
  carrosserie.add(new THREE.Mesh(mergeGeometries(geos), toon)); carrosserie.add(new THREE.Mesh(mergeGeometries(hulls), contour)); if (lums.length) carrosserie.add(new THREE.Mesh(mergeGeometries(lums), lumM));
  if (vitres.length) { const v = new THREE.Mesh(mergeGeometries(vitres.map(x => { if (x.attributes.uv) x.deleteAttribute('uv'); return x.index ? x.toNonIndexed() : x; })), verre); v.renderOrder = 2; carrosserie.add(v); }
  for (const m of carrosserie.children) m.castShadow = true;
  // roues : pneu arrondi, jante chromée à rayons (elles tournent)
  const roues = [];
  const jante = type === 'decapotable' ? '#9b5cff' : type === 'coupe' ? '#2a1638' : '#e8e2f4';
  const mPneu = serie(THREE, new THREE.MeshLambertMaterial({ color: '#2a1638' }), T), mJ = serie(THREE, new THREE.MeshLambertMaterial({ color: jante }), T), mC = serie(THREE, new THREE.MeshLambertMaterial({ color: CHROME }), T);
  for (const [x, z] of [[-0.95, L * 0.32], [0.95, L * 0.32], [-0.95, -L * 0.3], [0.95, -L * 0.3]]) {
    const r = new THREE.Group(); r.position.set(x, 0.42, z);
    r.add(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.12, 10, 24).rotateY(PI / 2), mPneu));
    r.add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.26, 20).rotateZ(PI / 2), mPneu));
    r.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.28, 18).rotateZ(PI / 2), mJ));
    for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.36), mC); b.rotation.x = k / 5 * PI; r.add(b); }
    r.add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.32, 10).rotateZ(PI / 2), mC));
    g.add(r); roues.push(r);
  }
  const ombre = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.5, L + 0.5).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#2a1638', transparent: true, opacity: 0.28, depthWrite: false }));
  ombre.position.y = 0.03; g.add(ombre);
  return { g, roues, carrosserie, L, W };
}

/* la décapotable du joueur */
export function creerVoiture({ THREE, T, scene, monde, sons, spawn, type = 'decapotable', couleur = '#ff3f8f', nom = 'la décapotable rose' }){
  const V3 = THREE.Vector3;
  const m = creerModeleVoiture(THREE, T, type, couleur); scene.add(m.g);
  const v = { pos: new V3(spawn.x, 0, spawn.z), yaw: spawn.yaw, vit: 0, vy: 0, roule: 0, dedans: false };
  m.g.position.copy(v.pos); m.g.rotation.y = v.yaw;
  const tmp = new V3();
  // avance : -1..1 ; tourne : -1..1
  function conduire(dt, avance, tourne, turbo){
    const max = turbo ? 30 : 20, acc = avance > 0 ? 11 : avance < 0 ? (v.vit > 0.5 ? 22 : 8) : 0;
    if (avance > 0) v.vit = Math.min(max, v.vit + acc * dt); else if (avance < 0) v.vit = Math.max(-7, v.vit - acc * dt);
    else v.vit *= Math.max(0, 1 - dt * 0.9);
    if (v.vit > max) v.vit -= 12 * dt;
    v.yaw -= tourne * dt * Math.min(1, Math.abs(v.vit) / 5) * 1.9 * Math.sign(v.vit || 1);
    const ax = v.pos.x, az = v.pos.z;
    v.pos.x += Math.sin(v.yaw) * v.vit * dt; v.pos.z += Math.cos(v.yaw) * v.vit * dt;
    // collisions : trois cercles le long de la voiture
    let choc = 0;
    for (const k of [1.6, 0, -1.6]) { tmp.set(v.pos.x + Math.sin(v.yaw) * k, v.pos.y, v.pos.z + Math.cos(v.yaw) * k); const ox = tmp.x, oz = tmp.z; monde.pousser(tmp, 1.0, 1.2); const dx = tmp.x - ox, dz = tmp.z - oz; if (dx || dz) { v.pos.x += dx; v.pos.z += dz; choc = Math.max(choc, Math.hypot(dx, dz)); } }
    if (choc > 0.02 && Math.abs(v.vit) > 6) { sons.choc(Math.min(1, Math.abs(v.vit) / 20)); v.vit *= 0.35; }
    const sol = monde.hauteurSol(v.pos.x, v.pos.z, v.pos.y + 0.5);
    v.vy -= 22 * dt; v.pos.y += v.vy * dt; if (v.pos.y <= sol) { v.pos.y = sol; v.vy = 0; }
    v.roule += v.vit * dt / 0.42;
    void ax; void az;
  }
  function majModele(dt){
    m.g.position.copy(v.pos); m.g.rotation.y = v.yaw;
    for (const r of m.roues) r.rotation.x = v.roule;
    m.carrosserie.rotation.z = 0; m.carrosserie.position.y = v.dedans && Math.abs(v.vit) > 1 ? Math.sin(v.roule * 0.7) * 0.015 : 0;
  }
  return { v, m, conduire, majModele, nom, couleur };
}

/* circulation sur le boulevard */
export function creerTrafic({ THREE, T, scene, boucle, n = 6 }){
  const V3 = THREE.Vector3, segs = [];
  let total = 0;
  for (let i = 0; i < boucle.length; i++) { const a = boucle[i], b = boucle[(i + 1) % boucle.length], l = a.distanceTo(b); segs.push({ a, b, l, d: total }); total += l; }
  const point = s => { s = ((s % total) + total) % total; for (const sg of segs) if (s <= sg.d + sg.l) { const k = (s - sg.d) / sg.l; return { p: sg.a.clone().lerp(sg.b, k), yaw: Math.atan2(sg.b.x - sg.a.x, sg.b.z - sg.a.z) }; } return { p: boucle[0].clone(), yaw: 0 }; };
  const types = [['berline', '#7fdcff'], ['suv', '#ffd24a'], ['coupe', '#8ff0c8'], ['berline', '#c69bff'], ['coupe', '#ff9a4a'], ['suv', '#ffffff'], ['berline', '#ff9ad5']];
  const voitures = [];
  for (let i = 0; i < n; i++) { const [ty, c] = types[i % types.length], m = creerModeleVoiture(THREE, T, ty, c); scene.add(m.g); voitures.push({ m, s: i / n * total, v: 9, yaw: 0, pos: new V3() }); }
  function update(dt, obstacles){
    for (const c of voitures) {
      const devant = point(c.s + 6);
      let stop = false;
      for (const o of obstacles) if (Math.hypot(o.x - devant.p.x, o.z - devant.p.z) < 4.2) stop = true;
      for (const o of voitures) if (o !== c) { const ds = ((o.s - c.s) % total + total) % total; if (ds > 0 && ds < 9) stop = true; }
      c.v += ((stop ? 0 : 9) - c.v) * Math.min(1, dt * (stop ? 6 : 1.5));
      c.s += c.v * dt;
      const p = point(c.s); c.pos.copy(p.p);
      let d = p.yaw - c.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); c.yaw += d * Math.min(1, dt * 3);
      c.m.g.position.copy(c.pos); c.m.g.rotation.y = c.yaw;
      for (const r of c.m.roues) r.rotation.x += c.v * dt / 0.42;
    }
  }
  return { voitures, update };
}
