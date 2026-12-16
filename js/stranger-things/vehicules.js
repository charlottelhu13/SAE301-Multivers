/* Multivers Escape · Stranger Things — véhicules des années 80 et vélos
   Voitures (berline, break à panneaux bois, voiture de police, pick-up, fourgon, car scolaire) dessinées par profil extrudé.
   En Hawkins normal, trois voitures font le tour du quartier et s'arrêtent devant le joueur ; dans le Monde à l'envers, tout est à l'arrêt.
   Vélos : garés (on monte dessus avec E / ✕) ou montés par les enfants de la ville. */
import * as THREE from 'three';
import { mulberry32, clamp, matrice, boite, Lot, std, envers, angleProche } from './outils.js';
import { enseigne } from './textures.js';

const PI = Math.PI, H = PI / 2;
// bas : profil de la caisse jusqu'à la ceinture de caisse · cabine : volume vitré (au-dessus) · montants : x des montants verticaux
const TYPES = {
  berline: { L: 4.9, W: 1.82, roues: 1.55, bas: [[-2.45, 0.32], [-2.45, 0.84], [-2.25, 0.95], [-1.6, 0.98], [1.15, 0.98], [2.35, 0.86], [2.45, 0.62], [2.45, 0.32]], cabine: [[-1.6, 0.98], [-1.05, 1.38], [0.5, 1.4], [1.15, 0.98]], montants: [-0.28], couleurs: ['#7a2a24', '#2c3e5a', '#c9bfa6', '#3a4a3a', '#8a7a64'] },
  break: { L: 5.2, W: 1.86, roues: 1.6, bas: [[-2.6, 0.32], [-2.6, 0.98], [1.1, 0.98], [2.45, 0.88], [2.55, 0.62], [2.55, 0.32]], cabine: [[-2.58, 0.98], [-2.5, 1.42], [0.45, 1.44], [1.1, 0.98]], montants: [-0.35, -1.45], couleurs: ['#6a4a32', '#4a5a6a', '#8a6a3a'], bois: true },
  police: { L: 4.9, W: 1.82, roues: 1.55, bas: [[-2.45, 0.32], [-2.45, 0.84], [-2.25, 0.95], [-1.6, 0.98], [1.15, 0.98], [2.35, 0.86], [2.45, 0.62], [2.45, 0.32]], cabine: [[-1.6, 0.98], [-1.05, 1.38], [0.5, 1.4], [1.15, 0.98]], montants: [-0.28], couleurs: ['#e8e6e0'] },
  pickup: { L: 5.3, W: 1.9, roues: 1.75, bas: [[-2.65, 0.4], [-2.65, 1.02], [1.2, 1.04], [2.55, 0.96], [2.65, 0.66], [2.65, 0.4]], cabine: [[-0.55, 1.03], [-0.5, 1.64], [0.65, 1.64], [1.2, 1.04]], montants: [], couleurs: ['#3a5a7a', '#8a3a2a', '#5a6a4a'] },
  fourgon: { L: 5, W: 1.95, roues: 1.7, bas: [[-2.5, 0.38], [-2.5, 2.0], [1.3, 2.02], [1.32, 1.15], [2.1, 1.15], [2.5, 1.02], [2.5, 0.38]], cabine: [[1.3, 1.15], [1.3, 1.96], [2.08, 1.17]], montants: [], couleurs: ['#d8d4c8', '#5a5a5a'] },
  bus: { L: 10.6, W: 2.45, roues: 3.9, bas: [[-5.3, 0.55], [-5.3, 2.95], [3.7, 2.95], [3.95, 2.0], [5.3, 1.7], [5.3, 0.55]], cabine: null, montants: [], couleurs: ['#f2b21c'] }
};

export function creerVehicules(ctx){
  const { scene, M, col, sol, elec, qualite } = ctx, PERF = qualite === 'performance', rnd = mulberry32(84);
  const peinture = new Map();
  const paint = hex => { if (!peinture.has(hex)) peinture.set(hex, envers(PERF ? new THREE.MeshStandardMaterial({ color: hex, roughness: 0.35, metalness: 0.4 }) : new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.38, metalness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.12 }), { veines: false, force: 0.85 })); return peinture.get(hex); };
  const noir = std({ color: '#141414', roughness: 0.75 }, { veines: false }), pneu = std({ color: '#151515', roughness: 0.92 }, { veines: false });
  const jante = std({ color: '#b8bcc0', metalness: 0.9, roughness: 0.3 }, { veines: false });
  const vitreM = std({ color: '#0f161d', metalness: 0.5, roughness: 0.05 }, { veines: false, force: 0.5 });
  const bois = std({ color: '#8a5a34', map: ctx.T.planches.map, roughness: 0.7 }, { veines: false });
  const phareM = envers(new THREE.MeshStandardMaterial({ color: '#fffbe8', emissive: '#fff4d0', emissiveIntensity: 0.4, roughness: 0.2 }), { veines: false, force: 0.6 });
  const feuM = envers(new THREE.MeshStandardMaterial({ color: '#5a0a0a', emissive: '#ff2010', emissiveIntensity: 0.6, roughness: 0.3 }), { veines: false, force: 0.6 });
  elec.push({ mat: phareM, type: 'phare', base: 2.4 }, { mat: feuM, type: 'phare', base: 1.6 });
  const gyroR = envers(new THREE.MeshStandardMaterial({ color: '#400', emissive: '#ff1a1a', emissiveIntensity: 0, roughness: 0.3 }), { veines: false, force: 0.4 }), gyroB = envers(new THREE.MeshStandardMaterial({ color: '#004', emissive: '#2a5aff', emissiveIntensity: 0, roughness: 0.3 }), { veines: false, force: 0.4 });
  const policeTex = enseigne('POLICE', { w: 512, h: 128, police: '700 100px Oswald, Impact, sans-serif', couleur: '#1f2a5a' });
  const policeM = std({ map: policeTex, transparent: true, roughness: 0.4 }, { veines: false });
  const roueG = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 20); roueG.rotateX(H);
  const janteG = new THREE.CylinderGeometry(0.22, 0.22, 0.04, 16); janteG.rotateX(H);

  // carrosserie : profil latéral du bas de caisse extrudé sur la largeur ; habitacle vitré plus étroit posé dessus
  const geoCache = new Map();
  function carrosserie(t){
    if (geoCache.has(t)) return geoCache.get(t);
    const T = TYPES[t], ext = (pts, w, bev) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: w, bevelEnabled: !!bev, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 4 }); g.translate(0, 0, -w / 2); return g; };
    const r = { body: ext(T.bas, T.W - 0.1, 0.05), glass: T.cabine ? ext(T.cabine, T.W - 0.3, 0) : null };
    geoCache.set(t, r); return r;
  }
  const tube = (a, b, rad) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), L = va.distanceTo(vb), g = new THREE.BoxGeometry(rad * 2, L, rad * 2); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize())); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return g; };
  const arcG = new THREE.RingGeometry(0.37, 0.45, 18, 1, 0, Math.PI);
  // une voiture complète dans un lot (garée) ou dans un groupe (roulante)
  function voiture(t, couleur, lot, m, groupe){
    const T = TYPES[t], { body, glass } = carrosserie(t), c = couleur || T.couleurs[(rnd() * T.couleurs.length) | 0], peint = paint(c);
    const local = lot ? null : new Lot();
    const add = (mat, g, mm) => { if (lot) lot.ajouter(mat, g, mm, m); else local.ajouter(mat, g, mm); };
    const I = new THREE.Matrix4();
    add(peint, body, I);
    const hl = T.L / 2, hw = T.W / 2;
    if (glass) {
      add(vitreM, glass, I);
      // toit et montants peints, posés sur l'habitacle (jamais dans le même plan que la vitre : pas de scintillement)
      const C = T.cabine, gw = (T.W - 0.3) / 2, top = C.length === 4 ? [C[1], C[2]] : [C[1], C[1]];
      if (C.length === 4) add(peint, boite(top[1][0] - top[0][0] + 0.06, 0.07, T.W - 0.22), matrice((top[0][0] + top[1][0]) / 2, (top[0][1] + top[1][1]) / 2 + 0.03, 0));
      for (const s of [-1, 1]) {
        const z = s * (gw + 0.012);
        add(peint, tube([C[C.length - 1][0], C[C.length - 1][1], z], [C[C.length - 2][0], C[C.length - 2][1], z], 0.045), I); // montant avant
        if (C.length === 4) add(peint, tube([C[0][0], C[0][1], z], [C[1][0], C[1][1], z], 0.06), I); // montant arrière
        for (const x of T.montants) { const yTop = top[0][1] + (top[1][1] - top[0][1]) * (x - top[0][0]) / Math.max(0.01, top[1][0] - top[0][0]); add(peint, boite(0.09, yTop - C[0][1], 0.03), matrice(x, (yTop + C[0][1]) / 2, z)); }
        add(M.chrome, boite(Math.abs(C[C.length - 1][0] - C[0][0]), 0.03, 0.02), matrice((C[0][0] + C[C.length - 1][0]) / 2, C[0][1] + 0.01, s * (gw + 0.025)));
      }
    }
    add(M.chrome, boite(0.14, 0.18, T.W + 0.04), matrice(hl + 0.05, 0.42, 0)); add(M.chrome, boite(0.14, 0.18, T.W + 0.04), matrice(-hl - 0.05, 0.42, 0));
    add(noir, boite(0.04, 0.22, T.W * 0.55), matrice(hl + 0.025, 0.68, 0));
    for (const s of [-1, 1]) {
      add(phareM, boite(0.04, 0.16, 0.34), matrice(hl + 0.035, 0.7, s * (hw - 0.3)));
      add(feuM, boite(0.04, 0.2, 0.3), matrice(-hl - 0.035, 0.72, s * (hw - 0.28)));
      add(M.chrome, boite(T.L * 0.7, 0.04, 0.02), matrice(0, 0.64, s * (hw + 0.012)));
      if (T.bois) add(bois, boite(T.L * 0.78, 0.3, 0.02), matrice(-0.15, 0.8, s * (hw + 0.022)));
      if (t === 'police') add(policeM, new THREE.PlaneGeometry(1.4, 0.35), matrice(-0.2, 0.8, s * (hw + 0.035), s > 0 ? 0 : PI));
      if (t === 'bus') { add(vitreM, boite(T.L * 0.82, 0.62, 0.04), matrice(-0.6, 2.2, s * (hw + 0.02))); for (let k = 0; k < 10; k++) add(peint, boite(0.08, 0.66, 0.05), matrice(-4.75 + k * 0.92, 2.2, s * (hw + 0.025))); add(noir, boite(T.L * 0.94, 0.06, 0.02), matrice(-0.3, 1.25, s * (hw + 0.02))); add(noir, boite(T.L * 0.94, 0.06, 0.02), matrice(-0.3, 1.55, s * (hw + 0.02))); }
      for (const e of [-1, 1]) { const x = e * T.roues; add(noir, arcG, matrice(x, 0.36, s * (hw + 0.004), s > 0 ? 0 : PI)); if (lot) { add(pneu, roueG, matrice(x, 0.36, s * (hw - 0.1))); add(jante, janteG, matrice(x, 0.36, s * (hw + 0.035))); } }
    }
    if (t === 'bus') { add(vitreM, boite(0.05, 0.7, T.W - 0.5), matrice(4.0, 2.3, 0, 0, 0, -0.25)); add(noir, boite(0.05, 0.3, 1.2), matrice(5.33, 0.95, 0)); }
    if (t === 'police') { add(noir, boite(0.3, 0.1, 1.2), matrice(-0.25, 1.48, 0)); add(gyroR, boite(0.26, 0.14, 0.5), matrice(-0.25, 1.57, -0.3)); add(gyroB, boite(0.26, 0.14, 0.5), matrice(-0.25, 1.57, 0.3)); }
    if (t === 'pickup') { for (const s of [-1, 1]) add(peint, boite(2.05, 0.35, 0.08), matrice(-1.6, 1.2, s * (hw - 0.04))); add(peint, boite(0.08, 0.35, T.W - 0.1), matrice(-2.63, 1.2, 0)); add(noir, boite(2, 0.02, T.W - 0.2), matrice(-1.6, 1.05, 0)); }
    if (local) local.construire(groupe, { ombre: !PERF, recoit: false }).forEach(me => { me.matrixAutoUpdate = true; });
    return c;
  }

  /* voitures garées : un seul lot pour toutes */
  const lotG = new Lot(48);
  for (const g of ctx.garees) {
    const y = sol(g.x, g.z), m = matrice(g.x, y, g.z, g.ry - H); // le profil est selon x : on tourne pour que l'avant suive ry
    voiture(g.type, null, lotG, m);
    const T = TYPES[g.type]; col.boite(g.x, g.z, T.L / 2 + 0.1, T.W / 2 + 0.05, g.ry - H, y, y + (g.type === 'bus' ? 3 : g.type === 'fourgon' ? 2.1 : 1.5));
  }
  lotG.construire(scene, { ombre: !PERF });

  /* voitures qui roulent sur la boucle (coins arrondis) */
  const chemin = (() => {
    const P = ctx.boucle, pts = [], rC = 6;
    for (let i = 0; i < P.length; i++) {
      const a = P[(i - 1 + P.length) % P.length], b = P[i], c = P[(i + 1) % P.length];
      const d1 = [b[0] - a[0], b[1] - a[1]], d2 = [c[0] - b[0], c[1] - b[1]], l1 = Math.hypot(...d1), l2 = Math.hypot(...d2);
      const p1 = [b[0] - d1[0] / l1 * rC, b[1] - d1[1] / l1 * rC], p2 = [b[0] + d2[0] / l2 * rC, b[1] + d2[1] / l2 * rC];
      for (let k = 0; k <= 6; k++) { const t = k / 6, u = 1 - t; pts.push([u * u * p1[0] + 2 * u * t * b[0] + t * t * p2[0], u * u * p1[1] + 2 * u * t * b[1] + t * t * p2[1]]); }
    }
    const L = [0]; for (let i = 1; i <= pts.length; i++) { const a = pts[i - 1], b = pts[i % pts.length]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const total = L[L.length - 1];
    const at = s => { s = ((s % total) + total) % total; let i = 1; while (L[i] < s) i++; const a = pts[i - 1], b = pts[i % pts.length], t = (s - L[i - 1]) / (L[i] - L[i - 1]); return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, cap: Math.atan2(b[0] - a[0], b[1] - a[1]) }; };
    return { at, total };
  })();
  const roulantes = [];
  const nbR = PERF ? 2 : 3;
  ['break', 'police', 'pickup'].slice(0, nbR).forEach((t, i) => {
    const g = new THREE.Group(), carro = new THREE.Group(); g.add(carro); carro.rotation.y = -H;
    voiture(t, null, null, null, carro);
    const T = TYPES[t], roues = [];
    for (const s of [-1, 1]) for (const e of [-1, 1]) { const w = new THREE.Group(); w.add(new THREE.Mesh(roueG, pneu)); const j = new THREE.Mesh(janteG, jante); j.position.z = s * 0.135; w.add(j); w.position.set(e * T.roues, 0.36, s * (T.W / 2 - 0.1)); carro.add(w); roues.push(w); }
    scene.add(g);
    roulantes.push({ t, g, roues, s: i * chemin.total / nbR + 3, v: 0, T, x: 0, z: 0, cap: 0 });
  });
  const tmp = new THREE.Vector3();
  function majRoulantes(dt, t, envers, joueur){
    for (const c of roulantes) {
      // freine devant le joueur ou une autre voiture, et s'arrête dans le Monde à l'envers
      let cible = envers > 0.5 ? 0 : 8.5;
      const fx = Math.sin(c.cap), fz = Math.cos(c.cap);
      if (joueur) { const dx = joueur.x - c.x, dz = joueur.z - c.z, av = dx * fx + dz * fz, lat = Math.abs(dx * fz - dz * fx); if (av > 0 && av < 11 && lat < 2.6) cible = Math.min(cible, Math.max(0, (av - 4) * 1.4)); }
      for (const o of roulantes) if (o !== c) { let ds = o.s - c.s; ds = ((ds % chemin.total) + chemin.total) % chemin.total; if (ds < 12) cible = Math.min(cible, Math.max(0, (ds - 7) * 1.5)); }
      c.v += clamp(cible - c.v, -9 * dt, 3 * dt); c.s += c.v * dt;
      const p = chemin.at(c.s), p2 = chemin.at(c.s + 2.2);
      c.x = p.x; c.z = p.z; c.cap = angleProche(c.cap || p.cap, Math.atan2(p2.x - p.x, p2.z - p.z), 1 - Math.exp(-6 * dt));
      c.g.position.set(c.x, sol(c.x, c.z, 0.5) + 0.0, c.z); c.g.rotation.y = c.cap;
      for (const w of c.roues) w.rotation.z -= c.v * dt / 0.36;
    }
    // gyrophare : seulement en Hawkins normal
    const on = envers < 0.5, k = Math.sin(t * 9) > 0;
    gyroR.emissiveIntensity = on && k ? 4 : 0.05; gyroB.emissiveIntensity = on && !k ? 4 : 0.05;
  }
  // le joueur est repoussé par les voitures qui roulent (boîte orientée contre cercle)
  function pousser(p, r, y){
    let touche = false;
    for (const c of roulantes) {
      const dx = p.x - c.x, dz = p.z - c.z; if (dx * dx + dz * dz > 40) continue;
      const cs = Math.cos(c.cap), sn = Math.sin(c.cap), lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, hx = c.T.W / 2, hz = c.T.L / 2; // lz : le long de la voiture
      const qx = clamp(lx, -hx, hx), qz = clamp(lz, -hz, hz), ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez);
      if (d >= r || y > 1.6) continue;
      let nx, nz; if (d > 1e-4) { nx = lx + ex / d * (r - d); nz = lz + ez / d * (r - d); } else { nx = Math.sign(lx || 1) * (hx + r); nz = lz; }
      p.x = c.x + nx * cs + nz * sn; p.z = c.z - nx * sn + nz * cs; touche = true;
    }
    return touche;
  }
  // les voitures roulantes, vues depuis la caméra (pour ne pas passer au travers)
  function surToit(x, z){ for (const c of roulantes) { const dx = x - c.x, dz = z - c.z, cs = Math.cos(c.cap), sn = Math.sin(c.cap); if (Math.abs(dx * cs - dz * sn) < c.T.W / 2 && Math.abs(dx * sn + dz * cs) < c.T.L / 2) return true; } return false; }

  /* ---------- vélos ---------- */
  const velosGares = [];
  for (const v of ctx.velos) { const m = creerVelo(THREE, { couleur: ['#c8302a', '#2a5aa8', '#1a1a1a', '#e0b02c', '#3a8a4a'][velosGares.length % 5] }); const y = sol(v.x, v.z); m.g.position.set(v.x, y, v.z); m.g.rotation.y = v.ry; m.g.rotation.z = 0.12; scene.add(m.g); velosGares.push({ ...m, x: v.x, z: v.z, y, ry: v.ry, monte: false, depart: { x: v.x, z: v.z, ry: v.ry } }); }

  return { roulantes, majRoulantes, pousser, surToit, velosGares, chemin };
}

/* vélo des années 80 (cadre, roues à rayons, guidon relevé, selle banane) — partagé avec les enfants de la ville */
export function creerVelo(THREE, { couleur = '#c8302a' } = {}){
  const g = new THREE.Group(), cadre = envers(new THREE.MeshStandardMaterial({ color: couleur, roughness: 0.35, metalness: 0.5 }), { veines: false, force: 0.8 });
  const chromeM = envers(new THREE.MeshStandardMaterial({ color: '#d0d4d8', roughness: 0.25, metalness: 0.95 }), { veines: false, force: 0.6 });
  const noirM = envers(new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.8 }), { veines: false, force: 0.6 });
  // chaque pièce est fusionnée par matériau : un vélo complet = 9 maillages
  const lot = new Lot(), Y = new THREE.Vector3(0, 1, 0);
  const tube = (a, b, r, m, l = lot) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), L = va.distanceTo(vb), q = new THREE.Quaternion().setFromUnitVectors(Y, vb.clone().sub(va).normalize()); l.ajouter(m, new THREE.CylinderGeometry(r, r, L, 8), new THREE.Matrix4().compose(va.clone().add(vb).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))); };
  const R = 0.31, AV = 0.52, AR = -0.5;
  const roue = z => { const w = new THREE.Group(), l = new Lot(); l.ajouter(noirM, new THREE.TorusGeometry(R, 0.028, 8, 28)); l.ajouter(chromeM, new THREE.TorusGeometry(R - 0.03, 0.01, 4, 24));
    for (let k = 0; k < 12; k++) l.ajouter(chromeM, new THREE.CylinderGeometry(0.004, 0.004, R * 2 - 0.05, 3), matrice(0, 0, 0, 0, 0, k / 12 * Math.PI));
    l.ajouter(chromeM, new THREE.CylinderGeometry(0.03, 0.03, 0.08, 8), matrice(0, 0, 0, 0, Math.PI / 2, 0));
    l.construire(w, { recoit: false }); w.position.set(0, R + 0.03, z); w.rotation.y = H; g.add(w); return w; };
  const wAv = roue(AV), wAr = roue(AR);
  const pedal = [0, 0.36, -0.02], selle = [0, 0.86, -0.22], tete = [0, 0.86, 0.34], guidon = [0, 1.05, 0.3];
  tube(pedal, selle, 0.022, cadre); tube(pedal, tete, 0.024, cadre); tube(selle, tete, 0.02, cadre);
  tube(pedal, [0.06, R + 0.03, AR], 0.014, cadre); tube(pedal, [-0.06, R + 0.03, AR], 0.014, cadre); tube(selle, [0.06, R + 0.03, AR], 0.013, cadre); tube(selle, [-0.06, R + 0.03, AR], 0.013, cadre);
  tube(tete, [0.05, R + 0.03, AV], 0.016, chromeM); tube(tete, [-0.05, R + 0.03, AV], 0.016, chromeM); tube(tete, guidon, 0.016, chromeM);
  tube([-0.3, 1.1, 0.24], [0.3, 1.1, 0.24], 0.014, chromeM); tube([-0.3, 1.1, 0.24], [-0.26, 1.02, 0.31], 0.014, chromeM); tube([0.3, 1.1, 0.24], [0.26, 1.02, 0.31], 0.014, chromeM);
  for (const s of [-1, 1]) lot.ajouter(noirM, new THREE.CylinderGeometry(0.022, 0.022, 0.1, 8), matrice(s * 0.33, 1.1, 0.24, 0, 0, H));
  lot.ajouter(noirM, new THREE.CapsuleGeometry(0.06, 0.32, 4, 8), matrice(0, 0.9, -0.26, 0, H, 0, new THREE.Vector3(1.3, 1, 0.7)));
  lot.construire(g, { recoit: false });
  const pedalier = new THREE.Group(), lp = new Lot(); pedalier.position.set(...pedal); g.add(pedalier);
  for (const k of [-1, 1]) { lp.ajouter(chromeM, new THREE.BoxGeometry(0.02, 0.16, 0.025), matrice(k * 0.09, -k * 0.08, 0)); lp.ajouter(noirM, new THREE.BoxGeometry(0.1, 0.02, 0.06), matrice(k * 0.14, -k * 0.16, 0)); }
  lp.ajouter(chromeM, new THREE.TorusGeometry(0.08, 0.008, 4, 16), matrice(0.05, 0, 0, H)); lp.construire(pedalier, { recoit: false });
  return { g, roues: [wAv, wAr], pedalier, R };
}
