/* Multivers Escape · Backrooms — le clone
   Dès l'arrivée (quelques secondes après), un double du joueur apparaît hors de son champ de vision et marche
   dans les couloirs. Même tenue, même couleur… mais une partie de son corps est étirée (cou ou pied) et il a
   quelque chose en trop (un bras, une jambe ou des yeux). S'il est vu de trop près ou fixé trop longtemps, il disparaît et revient ailleurs peu après. */
import { creerPerso } from '../commun/perso.js';
import { C, N, W, wrapD, proche, mod } from './niveau.js';

export function creerClone({ THREE, D, skin, scene, nv, sons, camera, reduce }){
  const V3 = THREE.Vector3, p = creerPerso(D, skin), g = p.g;
  g.scale.setScalar(0.9);
  const peau = p.body.material, rnd = Math.random;
  const etire = rnd() < 0.5 ? 'cou' : 'pied', enTrop = ['bras', 'jambe', 'yeux'][Math.floor(rnd() * 3)];
  if (etire === 'cou') {
    const dy = 0.62; p.headG.position.y += dy;
    const cou = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, dy + 0.25, 16), peau); cou.position.y = p.headG.position.y - dy / 2 - 0.25; p.model.add(cou);
  } else { p.fl.scale.z *= 3.1; p.fl.position.z += 0.42; p.fl.scale.x *= 0.85; }
  if (enTrop === 'bras') { // un bras long et maigre qui pend jusqu'au sol
    const bras = new THREE.Group(); bras.position.set(0.42, 1.05, 0.04); bras.rotation.z = 0.12;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.95, 10), peau); b.position.y = -0.47; bras.add(b);
    const main = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), peau); main.position.y = -0.96; main.scale.set(1, 1.3, 0.7); bras.add(main);
    for (let k = 0; k < 4; k++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.008, 0.12, 6), peau); d.position.set(-0.03 + k * 0.02, -1.06, 0.01); bras.add(d); }
    p.model.add(bras); p.bras = bras;
  } else if (enTrop === 'jambe') { // un troisième pied, derrière, sur une jambe trop longue
    const j = p.fr.clone(); j.position.set(0.02, 0.12, -0.38); p.model.add(j); p.j3 = j;
    const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.7, 10), peau); tige.position.set(0.02, 0.45, -0.32); tige.rotation.x = 0.22; p.model.add(tige);
  } else { // des yeux en trop sur la tête
    const oeil = p.headG.children.find(c => c.geometry && c.geometry.type === 'SphereGeometry' && c.position.x !== 0 && Math.abs(c.position.x) < 0.2);
    const pos = [[0, 0.26, 0.36, 1.3], [-0.3, 0.2, 0.26, 0.8], [0.27, -0.12, 0.33, 0.7], [0.05, -0.2, 0.4, 0.9], [-0.18, 0.34, 0.18, 0.6]];
    for (const [x, y, z, s] of pos) { const e = (oeil || p.headG.children[1]).clone(); e.position.set(x, y, z); e.scale.multiplyScalar(s); p.headG.add(e); }
  }
  g.visible = false; scene.add(g);

  const etat = { actif: false, x: 0, z: 0, cible: null, cx: 0, cz: 0, dir: [1, 0], pause: 0, absent: 0, vu: 0, pas: 0, marche: 0, cap: 0 };
  const vit = 1.05;
  const centre = (cx, cz) => [cx * C + 1.5, cz * C + 1.5];
  const visible = (x, z, px, pz) => { // dans le champ de la caméra, sans mur pleine hauteur entre les deux ?
    const v = new V3(proche(x, px), 1.0, proche(z, pz)).project(camera);
    if (v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.1) return false;
    const dx = wrapD(x - px), dz = wrapD(z - pz), L = Math.hypot(dx, dz), n = Math.ceil(L / (nv.rb * 0.9));
    for (let s = 1; s < n; s++) { const t = s / n, xx = px + dx * t, zz = pz + dz * t; if (nv.occ[mod(Math.floor(zz / nv.rb), nv.G) * nv.G + mod(Math.floor(xx / nv.rb), nv.G)]) return false; }
    return true;
  };
  // apparaît dans une case à 10–20 m, hors du champ de vision
  function apparaitre(px, pz){
    const cpx = Math.floor(px / C), cpz = Math.floor(pz / C);
    for (let essai = 0; essai < 200; essai++) {
      const cx = mod(cpx + Math.floor((rnd() - 0.5) * 14), N), cz = mod(cpz + Math.floor((rnd() - 0.5) * 14), N);
      const [x, z] = centre(cx, cz), d = Math.hypot(wrapD(x - px), wrapD(z - pz));
      if (d < 10 || d > 21 || visible(x, z, px, pz) || nv.reserve[nv.id(cx, cz)] && rnd() < 0.5) continue;
      Object.assign(etat, { actif: true, x, z, cx, cz, cible: null, pause: 0.5 + rnd(), absent: 0, vu: 0 });
      g.visible = true; return true;
    }
    return false;
  }
  function prochaineCase(px, pz){
    const sorties = nv.sortiesCase(etat.cx, etat.cz);
    if (!sorties.length) return null;
    // préfère continuer tout droit, évite de foncer sur le joueur
    let best = null, bs = -1e9;
    for (const [a, b] of sorties) {
      const [x, z] = centre(a, b), dJ = Math.hypot(wrapD(x - px), wrapD(z - pz));
      const dx = Math.sign(wrapD(x - etat.x)), dz = Math.sign(wrapD(z - etat.z));
      const s = (dx === etat.dir[0] && dz === etat.dir[1] ? 1.2 : 0) + Math.min(dJ, 14) * 0.08 + rnd() * 1.3 - (dJ < 7 ? 3 : 0);
      if (s > bs) { bs = s; best = [a, b, dx, dz]; }
    }
    return best;
  }

  function update(dt, t, px, pz, pFace){
    if (!etat.actif) return;
    if (etat.absent > 0) { etat.absent -= dt; if (etat.absent <= 0) apparaitre(px, pz); return; }
    const dJ = Math.hypot(wrapD(etat.x - px), wrapD(etat.z - pz));
    const vu = visible(etat.x, etat.z, px, pz);
    // vu de près ou fixé trop longtemps : il disparaît, puis revient ailleurs
    etat.vu = vu ? etat.vu + dt : Math.max(0, etat.vu - dt * 0.5);
    if (dJ < 3.2 || (vu && dJ < 8 && etat.vu > 3.5)) { g.visible = false; etat.absent = 4 + rnd() * 5; etat.vu = 0; return; }
    if (etat.pause > 0) { etat.pause -= dt; }
    else {
      if (!etat.cible) { const n = prochaineCase(px, pz); if (!n) { etat.pause = 1; return; } etat.cible = centre(n[0], n[1]); etat.cx = mod(n[0], N); etat.cz = mod(n[1], N); etat.dir = [n[2], n[3]]; }
      const dx = wrapD(etat.cible[0] - etat.x), dz = wrapD(etat.cible[1] - etat.z), L = Math.hypot(dx, dz);
      if (L < 0.05) { etat.x = etat.cible[0]; etat.z = etat.cible[1]; etat.cible = null; if (rnd() < 0.18) etat.pause = 0.8 + rnd() * 2.2; }
      else { const s = Math.min(L, vit * dt); etat.x = mod(etat.x + dx / L * s, W); etat.z = mod(etat.z + dz / L * s, W); etat.cap = Math.atan2(dx, dz); etat.marche += dt * vit * 2.6;
        etat.pas += dt * vit; if (etat.pas > 0.62) { etat.pas = 0; sons.pas(dJ, Math.atan2(wrapD(etat.x - px), wrapD(etat.z - pz)) - pFace, 0.55); } }
    }
    // à l'arrêt, il se tourne vers le joueur
    const cap = etat.pause > 0 ? Math.atan2(wrapD(px - etat.x), wrapD(pz - etat.z)) : etat.cap;
    let d = cap - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, dt * (etat.pause > 0 ? 1.4 : 6));
    g.position.set(proche(etat.x, px), 0, proche(etat.z, pz));
    const m = etat.pause > 0 ? 0 : 1, sw = Math.sin(etat.marche);
    p.fl.position.z = (etire === 'pied' ? 0.46 : 0.04) + sw * 0.2 * m; p.fr.position.z = 0.04 - sw * 0.2 * m;
    p.model.position.y = Math.abs(sw) * 0.06 * m;
    // la tête part de travers par à-coups
    p.headG.rotation.z = reduce() ? 0.12 : 0.12 + (Math.sin(t * 0.7) > 0.93 ? Math.sin(t * 31) * 0.25 : 0);
    if (p.bras) p.bras.rotation.x = Math.sin(etat.marche * 0.5) * 0.25 * m;
  }
  return { g, etat, apparaitre, update, description: { etire, enTrop } };
}
