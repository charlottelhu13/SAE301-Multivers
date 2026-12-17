/* Multivers Escape · Totally Spies — personnages
   Des humains de dessin animé (grande tête, grands yeux, contours sombres), tous inventés pour le projet :
   aucun personnage de la série n'est repris. Les sbires de la Docteure Paillettes utilisent le même modèle
   (combinaison violette, casque à visière). Chaque partie du corps est un seul maillage : légers à animer. */
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { serie, ENCRE } from './batisseur.js';

let MATS = null;
function mats(THREE, T){
  if (MATS) return MATS;
  MATS = {
    toon: serie(THREE, new THREE.MeshLambertMaterial({ vertexColors: true }), T),
    contour: new THREE.MeshBasicMaterial({ color: ENCRE, side: THREE.BackSide }),
    lum: new THREE.MeshBasicMaterial({ vertexColors: true })
  };
  return MATS;
}

/* look : { peau, cheveux, coupe, haut, bas, jupe, chaussures, lunettes, yeux, sbire, taille } */
export function creerHumain(THREE, T, look = {}){
  const M = mats(THREE, T), V3 = THREE.Vector3, PI = Math.PI;
  const L = Object.assign({ peau: '#f1c7a8', cheveux: '#6b3f1c', coupe: 'court', haut: '#ff6ec7', bas: '#2a4fd6', jupe: false, chaussures: '#ffffff', lunettes: false, yeux: '#3a7fd6', sbire: false, taille: 1 }, look);
  const coul = new THREE.Color();
  // petit assembleur : géométries colorées d'un même membre -> un maillage + son contour
  const membre = () => {
    const geos = [], hulls = [], lums = [];
    const ajout = (geo, c, hull, lum) => { if (geo.index) geo = geo.toNonIndexed(); coul.set(c); const n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = coul.r; a[i * 3 + 1] = coul.g; a[i * 3 + 2] = coul.b; } geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); geo.deleteAttribute('uv'); (lum ? lums : geos).push(geo); if (hull) { if (hull.index) hull = hull.toNonIndexed(); hull.deleteAttribute('uv'); hull.deleteAttribute('normal'); hulls.push(hull); } };
    const pos = (g, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { g.applyMatrix4(new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz))); return g; };
    return {
      sph(x, y, z, r, c, o = {}){ const s = o.seg || 12; ajout(pos(new THREE.SphereGeometry(r, s, Math.ceil(s * 0.7), 0, PI * 2, 0, o.demi ? PI / 2 : PI), x, y, z, o.rx, o.ry, o.rz, o.sx, o.sy, o.sz), c, o.contour === false ? null : pos(new THREE.SphereGeometry(r + 0.018, s, Math.ceil(s * 0.7), 0, PI * 2, 0, o.demi ? PI / 2 : PI), x, y, z, o.rx, o.ry, o.rz, o.sx, o.sy, o.sz), o.lum); },
      cyl(x, y, z, rt, rb, h, c, o = {}){ const s = o.seg || 10; ajout(pos(new THREE.CylinderGeometry(rt, rb, h, s), x, y, z, o.rx, o.ry, o.rz, o.sx || 1, 1, o.sz || 1), c, o.contour === false ? null : pos(new THREE.CylinderGeometry(rt + 0.018, rb + 0.018, h + 0.036, s), x, y, z, o.rx, o.ry, o.rz, o.sx || 1, 1, o.sz || 1), o.lum); },
      box(x, y, z, w, h, d, c, o = {}){ ajout(pos(new THREE.BoxGeometry(w, h, d), x, y, z, o.rx, o.ry, o.rz), c, o.contour === false ? null : pos(new THREE.BoxGeometry(w + 0.036, h + 0.036, d + 0.036), x, y, z, o.rx, o.ry, o.rz), o.lum); },
      fin(groupe){ if (geos.length) groupe.add(new THREE.Mesh(mergeGeometries(geos), M.toon)); if (lums.length) groupe.add(new THREE.Mesh(mergeGeometries(lums), M.lum)); if (hulls.length) groupe.add(new THREE.Mesh(mergeGeometries(hulls), M.contour)); for (const m of groupe.children) m.castShadow = true; return groupe; }
    };
  };
  const g = new THREE.Group(), corps = new THREE.Group(); g.add(corps); corps.scale.setScalar(L.taille);
  // jambes
  const jambes = [-1, 1].map(s => {
    const j = new THREE.Group(); j.position.set(s * 0.11, 0.88, 0); corps.add(j); const m = membre();
    m.cyl(0, -0.4, 0, 0.075, 0.06, 0.8, L.jupe ? L.peau : L.bas);
    m.box(0, -0.83, 0.05, 0.13, 0.1, 0.27, L.chaussures);
    return m.fin(j);
  });
  // buste (avec jupe éventuelle et ceinture)
  const buste = new THREE.Group(); buste.position.y = 0.88; corps.add(buste);
  { const m = membre();
    m.cyl(0, 0.27, 0, 0.19, 0.16, 0.54, L.haut, { seg: 12, sz: 0.75 });
    m.cyl(0, 0.02, 0, 0.17, 0.17, 0.08, L.sbire ? '#ff4fb4' : L.bas, { seg: 12, sz: 0.75 });
    if (L.jupe) m.cyl(0, -0.12, 0, 0.17, 0.3, 0.3, L.bas, { seg: 12, sz: 0.8 });
    if (L.sbire) { m.box(0, 0.3, 0.13, 0.16, 0.16, 0.03, '#ffe05a', { contour: false }); m.sph(0, 0.3, 0.14, 0.05, '#ff4fb4', { lum: true, contour: false, seg: 8 }); }
    m.cyl(0, 0.6, 0, 0.06, 0.07, 0.12, L.sbire ? L.haut : L.peau);
    m.fin(buste); }
  // bras
  const bras = [-1, 1].map(s => {
    const b = new THREE.Group(); b.position.set(s * 0.25, 0.48, 0); buste.add(b); const m = membre();
    m.cyl(0, -0.25, 0, 0.06, 0.05, 0.5, L.haut);
    m.sph(0, -0.53, 0, 0.065, L.sbire ? '#2a1638' : L.peau, { seg: 10 });
    return m.fin(b);
  });
  // tête : grands yeux de dessin animé, coiffure
  const tete = new THREE.Group(); tete.position.y = 0.88; buste.add(tete);
  { const m = membre(), R = 0.21;
    m.sph(0, 0, 0, R, L.sbire ? L.haut : L.peau, { sy: 1.08, seg: 16 });
    if (L.sbire) {
      m.sph(0, 0.02, 0.06, R + 0.03, '#2a1638', { sy: 1.05, seg: 16, demi: true, rx: PI / 2 });
      m.box(0, 0.02, R + 0.02, 0.3, 0.07, 0.03, '#ff4fb4', { lum: true, contour: false });
    } else {
      for (const s of [-1, 1]) {
        m.sph(s * 0.075, 0.0, R - 0.03, 0.052, '#ffffff', { sx: 0.85, sy: 1.25, sz: 0.4, contour: false, seg: 10 });
        m.sph(s * 0.075, -0.01, R - 0.01, 0.034, L.yeux, { sx: 0.9, sy: 1.25, sz: 0.4, contour: false, seg: 10 });
        m.sph(s * 0.075, -0.012, R + 0.003, 0.018, '#1a1030', { sy: 1.2, sz: 0.4, contour: false, seg: 8 });
        m.sph(s * 0.075 + 0.012, 0.018, R + 0.008, 0.008, '#ffffff', { contour: false, seg: 6, lum: true });
        m.box(s * 0.08, 0.075, R - 0.02, 0.07, 0.012, 0.02, '#2a1638', { contour: false, rz: -s * 0.15 });
      }
      m.box(0, -0.1, R - 0.01, 0.06, 0.012, 0.02, '#c2456a', { contour: false });
      if (L.lunettes) { for (const s of [-1, 1]) m.box(s * 0.075, 0.0, R + 0.02, 0.1, 0.06, 0.02, '#2a1638', { contour: false }); m.box(0, 0.01, R + 0.02, 0.06, 0.015, 0.02, '#2a1638', { contour: false }); }
      const c = L.cheveux, cp = L.coupe;
      if (cp !== 'chauve') m.sph(0, 0.04, -0.01, R + 0.025, c, { demi: true, sy: 1.05, seg: 16, rx: -0.25 });
      if (cp === 'queue') { m.sph(0, 0.14, -0.2, 0.07, c, { seg: 10 }); m.cyl(0, -0.08, -0.27, 0.05, 0.09, 0.42, c, { rx: 0.25 }); }
      else if (cp === 'chignon') m.sph(0, 0.26, -0.08, 0.1, c, { seg: 12 });
      else if (cp === 'carre') m.cyl(0, -0.04, -0.02, R + 0.03, R + 0.05, 0.22, c, { seg: 14, sz: 0.95 });
      else if (cp === 'long') { m.box(0, -0.16, -0.12, 0.42, 0.5, 0.14, c); }
      else if (cp === 'afro') m.sph(0, 0.08, -0.03, R + 0.11, c, { seg: 14 });
      else if (cp === 'pique') for (let i = 0; i < 5; i++) m.cyl(-0.12 + i * 0.06, 0.2, -0.02, 0, 0.06, 0.16, c, { rx: -0.3, rz: (i - 2) * 0.25, seg: 6 });
    }
    m.fin(tete); }
  // gants de combat des sbires
  const ombre = new THREE.Mesh(new THREE.CircleGeometry(0.35, 16).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: '#2a1638', transparent: true, opacity: 0.25, depthWrite: false }));
  ombre.position.y = 0.02; g.add(ombre);

  const e = { ph: 0, coup: 0, cote: 1, touche: 0, ko: 0, garde: 0, parle: 0, pose: null, discute: 0 };
  // anime : v = vitesse (m/s) ; états ponctuels : coup (0..1), touche (0..1), ko (0..1), parle
  function anim(dt, t, v = 0){
    e.ph += dt * v * 5.5;
    const s = Math.sin(e.ph), k = Math.min(1, v / 1.5);
    jambes[0].rotation.x = s * 0.6 * k; jambes[1].rotation.x = -s * 0.6 * k;
    bras[0].rotation.x = -s * 0.5 * k; bras[1].rotation.x = s * 0.5 * k;
    bras[0].rotation.z = -0.08; bras[1].rotation.z = 0.08;
    corps.position.y = Math.abs(s) * 0.04 * k;
    buste.rotation.x = 0; buste.rotation.z = 0; tete.rotation.set(0, 0, 0);
    if (e.parle > 0) { e.parle = Math.max(0, e.parle - dt); bras[1].rotation.x = -0.9 - Math.sin(t * 6) * 0.3; bras[1].rotation.z = 0.3; tete.rotation.z = Math.sin(t * 3) * 0.08; }
    if (e.garde > 0) { bras[0].rotation.x = bras[1].rotation.x = -1.4; bras[0].rotation.z = 0.5; bras[1].rotation.z = -0.5; }
    if (e.coup > 0) { const b = bras[e.cote > 0 ? 1 : 0], p = Math.sin(Math.min(1, e.coup) * PI); b.rotation.x = -1.6 * p - (e.coup < 0.5 ? 0.6 : 0); buste.rotation.y = e.cote * 0.3 * p; }
    if (e.touche > 0) { e.touche = Math.max(0, e.touche - dt * 3); buste.rotation.x = -0.45 * e.touche; tete.rotation.x = -0.3 * e.touche; }
    if (e.ko > 0) { corps.rotation.x = -Math.min(1, e.ko) * PI / 2; corps.position.y = 0.15 * Math.min(1, e.ko); } else corps.rotation.x = 0;
    // poses fixes : assis (sur un banc, une chaise), allongé (sur une serviette), discussion (gestes)
    if (e.pose === 'assis') { corps.position.y = -0.42; jambes[0].rotation.x = jambes[1].rotation.x = -PI / 2; if (!e.parle) { bras[0].rotation.x = bras[1].rotation.x = -0.5; } }
    else if (e.pose === 'allonge') { corps.rotation.x = -PI / 2; corps.position.y = 0.16; corps.position.z = 0.8; jambes[0].rotation.x = 0.05; jambes[1].rotation.x = -0.05; bras[0].rotation.x = bras[1].rotation.x = -2.6; tete.rotation.x = 0.2; }
    else corps.position.z = 0;
    if (e.discute && !e.parle && v < 0.05) { const k2 = Math.max(0, Math.sin(t * 1.3 + e.discute * 2.1)); bras[e.discute % 2].rotation.x = -0.6 - k2 * 0.6; bras[e.discute % 2].rotation.z = (e.discute % 2 ? 0.3 : -0.3) * k2; tete.rotation.y = Math.sin(t * 0.7 + e.discute) * 0.25; buste.rotation.y = Math.sin(t * 0.5 + e.discute) * 0.08; }
  }
  return { g, corps, buste, tete, bras, jambes, etat: e, anim, look: L };
}

/* gestion des passants et des personnages à qui parler */
export function creerPnjs({ THREE, T, scene, monde, liste }){
  const V3 = THREE.Vector3, pnjs = [];
  for (const d of liste) {
    const h = creerHumain(THREE, T, d.look);
    const p = { ...d, h, pos: new V3(...d.pos), yaw: d.yaw || 0, k: 0, sens: 1, pause: 0, v: 0, cible: 0 };
    h.g.position.copy(p.pos); h.g.rotation.y = p.yaw; scene.add(h.g);
    if (d.pose) { h.etat.pose = d.pose; p.regardeJoueur = false; }
    if (d.discute) h.etat.discute = d.discute;
    if (d.chemin) { p.k = Math.random() * (d.chemin.length - 1); p.cible = Math.ceil(p.k); }
    pnjs.push(p);
  }
  function update(dt, t, P, sousTerre){
    for (const p of pnjs) {
      const loin = Math.abs(p.pos.x - P.x) > 90 || Math.abs(p.pos.z - P.z) > 90 || (p.pos.y < -20) !== sousTerre;
      p.h.g.visible = !loin; if (loin) continue;
      const dJ = Math.hypot(P.x - p.pos.x, P.z - p.pos.z);
      p.v = 0;
      if (p.chemin && dJ > 2.6 && !p.parle) {
        if (p.pause > 0) p.pause -= dt;
        else {
          const c = p.chemin[p.cible], dx = c.x - p.pos.x, dz = c.z - p.pos.z, L = Math.hypot(dx, dz), vit = p.vitesse || 1.25;
          if (L < 0.2) { if (p.cible === p.chemin.length - 1) p.sens = -1; else if (p.cible === 0) p.sens = 1; p.cible += p.sens; if (Math.random() < 0.3) p.pause = 1 + Math.random() * 3; }
          else { const s = Math.min(L, vit * dt); p.pos.x += dx / L * s; p.pos.z += dz / L * s; p.pos.y = c.y; p.v = vit; const a = Math.atan2(dx, dz); let d = a - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); p.yaw += d * Math.min(1, dt * 6); }
        }
      } else if (dJ < 4 && !p.chemin && p.regardeJoueur !== false || (p.chemin && dJ <= 2.6) || p.parle) {
        const a = Math.atan2(P.x - p.pos.x, P.z - p.pos.z); let d = a - p.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); p.yaw += d * Math.min(1, dt * 4);
      }
      p.h.g.position.copy(p.pos); p.h.g.rotation.y = p.yaw; p.h.anim(dt, t, p.v);
    }
  }
  function plusProche(P, max = 2.4){
    let best = null, bd = max;
    for (const p of pnjs) { if (!p.lignes || !p.h.g.visible) continue; const d = Math.hypot(P.x - p.pos.x, (P.y + 0.9) - (p.pos.y + 1.2), P.z - p.pos.z); if (d < bd) { bd = d; best = p; } }
    return best;
  }
  return { pnjs, update, plusProche };
}

/* le chien Biscuit (petit chien de dessin animé, inventé) */
export function creerChien(THREE, T){
  const M = mats(THREE, T), PI = Math.PI, g = new THREE.Group(), corps = new THREE.Group(); g.add(corps);
  const coul = new THREE.Color(), geos = [], hulls = [];
  const aj = (geo, c, x, y, z, sx = 1, sy = 1, sz = 1, contour = true) => { geo = geo.toNonIndexed(); geo.scale(sx, sy, sz); geo.translate(x, y, z); coul.set(c); const n = geo.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = coul.r; a[i * 3 + 1] = coul.g; a[i * 3 + 2] = coul.b; } geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'color'].includes(k)) geo.deleteAttribute(k); geos.push(geo);
    if (contour) { const h = geo.clone(); h.computeBoundingSphere(); const c0 = new THREE.Vector3(x, y, z); const p = h.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i).sub(c0); v.multiplyScalar(1 + 0.03 / Math.max(0.05, v.length())); v.add(c0); p.setXYZ(i, v.x, v.y, v.z); } h.deleteAttribute('color'); h.deleteAttribute('normal'); hulls.push(h); } };
  const S = (r, s = 12) => new THREE.SphereGeometry(r, s, Math.ceil(s * 0.7));
  aj(S(0.26), '#f4c27a', 0, 0.42, 0, 1, 0.85, 1.5);
  aj(S(0.2), '#f4c27a', 0, 0.68, 0.36);
  aj(S(0.1), '#fff2dc', 0, 0.62, 0.53, 1, 0.8, 1);
  aj(S(0.04, 8), '#2a1638', 0, 0.66, 0.62, 1, 1, 1, false);
  for (const s of [-1, 1]) { aj(S(0.035, 8), '#2a1638', s * 0.08, 0.74, 0.52, 1, 1.2, 0.6, false); aj(S(0.09, 8), '#a8743f', s * 0.16, 0.74, 0.3, 0.5, 1.4, 0.8); }
  aj(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 12), '#ff4fb4', 0, 0.58, 0.28, 1, 1, 1, false);
  const pattes = [];
  for (const [x, z] of [[-0.12, 0.22], [0.12, 0.22], [-0.12, -0.22], [0.12, -0.22]]) { const pg = new THREE.Group(); pg.position.set(x, 0.32, z); corps.add(pg); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.32, 8).translate(0, -0.16, 0), M.toon); const cg = m.geometry.toNonIndexed(); coul.set('#e9ab62'); const a = new Float32Array(cg.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = coul.r; a[i + 1] = coul.g; a[i + 2] = coul.b; } cg.setAttribute('color', new THREE.BufferAttribute(a, 3)); m.geometry = cg; pg.add(m); pattes.push(pg); }
  const queue = new THREE.Group(); queue.position.set(0, 0.5, -0.36); corps.add(queue);
  { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.3, 6).translate(0, 0.15, 0).toNonIndexed(), M.toon); coul.set('#f4c27a'); const a = new Float32Array(m.geometry.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = coul.r; a[i + 1] = coul.g; a[i + 2] = coul.b; } m.geometry.setAttribute('color', new THREE.BufferAttribute(a, 3)); m.rotation.x = -0.7; queue.add(m); }
  corps.add(new THREE.Mesh(mergeGeometriesSimple(THREE, geos), M.toon)); corps.add(new THREE.Mesh(mergeGeometriesSimple(THREE, hulls), M.contour));
  for (const m of corps.children) m.castShadow = true;
  let ph = 0;
  return { g, anim(dt, t, v){ ph += dt * (2 + v * 6); const k = Math.min(1, v / 1.5); pattes.forEach((p, i) => { p.rotation.x = Math.sin(ph + (i % 2 ? PI : 0) + (i > 1 ? PI / 2 : 0)) * 0.6 * k; }); queue.rotation.z = Math.sin(t * (v > 0.1 ? 14 : 6)) * 0.5; corps.position.y = Math.abs(Math.sin(ph)) * 0.04 * k; } };
}
function mergeGeometriesSimple(THREE, l){ return mergeGeometries(l); }
