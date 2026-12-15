/* Le niveau : tuyaux, champignons rebondissants, fontaine, château, socle de briques, dalle étoile, îlots flottants, décor.
   Les positions des lunes et des pouvoirs sont dans data/mario.json ; elles correspondent aux éléments construits ici. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { mulberry32 } from '../core/utils.js';
import { M } from './materials.js';
import { addCyl } from './colliders.js';
import { groundAt, H, insideIsland, sandAmount } from './terrain.js';
import { addBlock } from '../gameplay/blocks.js';
import { mesh, box } from './build.js';
import { buildCastle } from './castle.js';

export const refs = { pipes: {}, animated: [] };
const r = mulberry32(2017);
const rr = (a, b) => a + r() * (b - a);

/* ---------- éléments ---------- */
const puffGeo = new THREE.IcosahedronGeometry(1, 2);
const rockMat = new THREE.MeshStandardMaterial({ color: '#c08452', roughness: 1 });
function pipe(id, x, z, h, rad = 0.95){
  const y = groundAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); game.scene.add(g);
  mesh(new THREE.CylinderGeometry(rad, rad, h - 0.55, 32), M.pipe, 0, (h - 0.55) / 2, 0, { parent: g });
  mesh(new THREE.CylinderGeometry(rad + 0.16, rad + 0.16, 0.6, 32), M.pipe, 0, h - 0.3, 0, { parent: g });
  mesh(new THREE.CircleGeometry(rad - 0.05, 32).rotateX(-Math.PI / 2), M.pipeIn, 0, h + 0.005, 0, { parent: g, cast: false });
  refs.pipes[id] = { x, z, top: y + h, r: rad, g };
  return addCyl(x, z, rad + 0.16, y - 1, y + h);
}
function mushroom(x, z, h, R, cap, bounce){
  const y = groundAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); game.scene.add(g);
  const sr = Math.max(0.45, R * 0.26);
  mesh(new THREE.CylinderGeometry(sr * 0.85, sr * 1.1, h, 20), M.stem, 0, h / 2, 0, { parent: g });
  const capM = mesh(new THREE.SphereGeometry(R, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), cap, 0, h - 0.05, 0, { parent: g });
  capM.scale.y = 0.55;
  mesh(new THREE.CircleGeometry(R, 40).rotateX(Math.PI / 2), M.stem, 0, h - 0.04, 0, { parent: g });
  for (let i = 0; i < 7; i++) { // pois blancs sur le chapeau
    const a = i / 7 * 6.283 + 0.3, el = i === 0 ? 1.45 : rr(0.55, 0.95), s = R * (i === 0 ? 0.28 : 0.2);
    const sp = mesh(new THREE.SphereGeometry(s, 16, 10), M.spot, 0, 0, 0, { parent: capM, cast: false });
    const px = Math.cos(a) * Math.cos(el) * R, py = Math.sin(el) * R, pz = Math.sin(a) * Math.cos(el) * R;
    sp.position.set(i === 0 ? 0 : px, i === 0 ? R : py, i === 0 ? 0 : pz); sp.lookAt(0, 0, 0); sp.scale.set(1, 1, 0.3);
  }
  addCyl(x, z, sr, y, y + h);
  const top = addCyl(x, z, R * 0.92, y + h - 0.3, y + h + R * 0.55 * 0.8, { bounce, mushroom: capM });
  refs.animated.push({ type: 'mush', m: capM, base: 0.55, t: 9 });
  return top;
}
function cloudPlatform(x, top, z, rad, { grass = true, rock = true } = {}){
  const g = new THREE.Group(); g.position.set(x, top, z); game.scene.add(g);
  if (!grass) { const top = mesh(new THREE.SphereGeometry(rad, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.cloud, 0, -0.35, 0, { parent: g }); top.scale.y = 0.18; }
  else {
    mesh(new THREE.CylinderGeometry(rad, rad * 0.94, 0.6, 32), M.leaf2, 0, -0.3, 0, { parent: g });
    if (rock) { const c = mesh(new THREE.ConeGeometry(rad * 0.92, rad * 1.6, 16), rockMat, 0, -0.6 - rad * 0.8, 0, { parent: g }); c.rotation.x = Math.PI; }
  }
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, p = mesh(puffGeo, M.cloud, Math.cos(a) * rad * 0.95, -0.5 + rr(-0.2, 0.2), Math.sin(a) * rad * 0.95, { parent: g, cast: false }); p.scale.set(rr(0.8, 1.2), rr(0.5, 0.7), rr(0.8, 1.2)).multiplyScalar(rad * 0.4); }
  refs.animated.push({ type: 'float', g, base: top, t: rr(0, 6) });
  return addCyl(x, z, rad, top - 1, top);
}
function tree(x, z, s = 1){
  const y = groundAt(x, z); if (y < -100) return;
  mesh(new THREE.CylinderGeometry(0.22 * s, 0.32 * s, 2.2 * s, 10), M.trunk, x, y + 1.1 * s, z);
  const c = mesh(new THREE.SphereGeometry(1.5 * s, 24, 16), r() < 0.5 ? M.leaf : M.leaf2, x, y + 3.1 * s, z); c.scale.y = 0.9;
  mesh(new THREE.SphereGeometry(0.9 * s, 18, 12), M.leaf2, x + 0.7 * s, y + 3.7 * s, z + 0.4 * s);
  addCyl(x, z, 0.32 * s, y, y + 2.2 * s);
  addCyl(x, z, 1.25 * s, y + 2.4 * s, y + 4.25 * s);
}
function bush(x, z, s = 1){
  const y = groundAt(x, z); if (y < -100) return;
  for (const [a, b, c] of [[-0.7, 0.35, 0.65], [0, 0.5, 0.85], [0.7, 0.35, 0.65]]) { const m = mesh(puffGeo, M.leaf, x + a * s, y + b * s, z, { cast: false }); m.scale.setScalar(c * s); }
}

/* ---------- construction ---------- */
export function buildLevel(){
  const S = game.scene;

  // rangée de briques au-dessus du chemin (bloc doré à anecdote au centre)
  for (let i = -3; i <= 3; i++) {
    const kind = i === 0 ? 'q' : i === -2 || i === 2 ? 'q' : i === 3 ? 'multi' : 'brick';
    addBlock({ id: 'row' + i, kind, x: i, y: 3, z: 24, point: i === 0 ? 'p-bloc' : null });
  }
  // bloc invisible (lune « Le bloc qu'on ne voit pas »)
  addBlock({ id: 'cache', kind: 'hidden', x: -6, y: 3, z: 12 });
  // quelques blocs isolés
  addBlock({ id: 'q-a', kind: 'q', x: 12, y: 3.2, z: 20 });
  addBlock({ id: 'q-b', kind: 'q', x: -24, y: 6.4, z: -18 });
  addBlock({ id: 'm-a', kind: 'multi', x: 20, y: 3, z: -20 });

  // tuyaux en escalier (lune au sommet du grand) et tuyau des voyageurs (anecdote conditionnelle)
  pipe('t1', 7.5, 13, 1.4); pipe('t2', 10.5, 14, 2.6); pipe('t3', 14, 15, 4.6, 1.0);
  pipe('voyageurs', 16, 6, 1.6);
  pipe('deco1', -28, 2, 1.2); pipe('deco2', 27, -14, 2.0);

  // champignons rebondissants
  mushroom(-14, 18, 2.0, 2.8, M.capPink, 17);
  mushroom(-21, 6, 1.4, 1.8, M.capTeal, 14);
  mushroom(12, -21, 1.2, 1.6, M.capOrange, 13);
  mushroom(25, 18, 1.0, 1.5, M.capTeal, 13);

  // fontaine sur la place
  const fy = 0;
  const basin = new THREE.LatheGeometry([[2.9, 0], [3.35, 0], [3.45, 0.55], [3.2, 0.62], [2.95, 0.5]].map(([a, b]) => new THREE.Vector2(a, b)), 48);
  mesh(basin, M.stone, 0, fy, 4);
  mesh(new THREE.CircleGeometry(3.0, 48).rotateX(-Math.PI / 2), M.water, 0, fy + 0.42, 4, { cast: false });
  addCyl(0, 4, 3.4, fy, fy + 0.5);
  mesh(new THREE.CylinderGeometry(0.42, 0.55, 1.7, 20), M.stone, 0, fy + 0.85, 4);
  mesh(new THREE.CylinderGeometry(1.05, 0.7, 0.32, 28), M.stone, 0, fy + 1.86, 4);
  mesh(new THREE.CircleGeometry(0.9, 28).rotateX(-Math.PI / 2), M.water, 0, fy + 2.03, 4, { cast: false });
  addCyl(0, 4, 0.55, fy, fy + 1.7); addCyl(0, 4, 1.05, fy + 1.7, fy + 2.02);
  // jets d'eau (particules)
  const N = 120, wp = new Float32Array(N * 3), wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(wp, 3));
  const water = new THREE.Points(wg, new THREE.PointsMaterial({ color: '#d8f4ff', size: 0.16, transparent: true, opacity: 0.85, depthWrite: false }));
  water.position.set(0, fy + 2.05, 4); S.add(water); refs.animated.push({ type: 'water', pts: water, n: N, seed: Array.from({ length: N }, () => [r() * 6.283, rr(0.6, 1), r()]) });

  // château : donjon creux avec salle intérieure (castle.js), escalier extérieur à l'est, tour centrale, tourelles
  const cz0 = -40, cz1 = -30, cx = 6, top = 6;
  buildCastle(refs.animated);
  for (let i = 0; i < 6; i++) box(6, 0, -28 - (i + 1) * 1.5, 8.6, i + 1, -28 - i * 1.5, M.stone, {}, 2);
  // créneaux (nord, ouest, sud)
  for (let x = -5.65; x <= 5.7; x += 1.4) { box(x - 0.35, top, cz0, x + 0.35, top + 0.7, cz0 + 0.7, M.castle, {}, 3); if (x > -4 && x < 4) continue; box(x - 0.35, top, cz1 - 0.7, x + 0.35, top + 0.7, cz1, M.castle, {}, 3); }
  for (let z = cz0 + 1.4; z <= cz1 - 1; z += 1.4) box(-cx, top, z - 0.35, -cx + 0.7, top + 0.7, z + 0.35, M.castle, {}, 3);
  // tour centrale (la lune du donjon est au-dessus)
  mesh(new THREE.CylinderGeometry(1.8, 1.9, 2.8, 32), M.castle, 0, top + 1.4, -35); addCyl(0, -35, 1.85, top, top + 2.8);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; mesh(new THREE.BoxGeometry(0.45, 0.5, 0.3), M.castle, Math.cos(a) * 1.7, top + 3.05, -35 + Math.sin(a) * 1.7).lookAt(0, top + 3.05, -35); }
  // tourelles au toit pointu
  const turret = (x, z, rad, h, roofH) => {
    mesh(new THREE.CylinderGeometry(rad, rad * 1.05, h, 28), M.castle, x, h / 2, z);
    mesh(new THREE.ConeGeometry(rad * 1.25, roofH, 28), M.roof, x, h + roofH / 2, z);
    const pole = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.3, 6), M.ink, x, h + roofH + 0.55, z);
    const flag = mesh(new THREE.PlaneGeometry(0.8, 0.45), new THREE.MeshStandardMaterial({ color: '#e83a3a', side: THREE.DoubleSide }), x + 0.42, h + roofH + 0.95, z, { cast: false });
    refs.animated.push({ type: 'flag', m: flag, t: r() * 6 });
    addCyl(x, z, rad, 0, h + roofH);
    return pole;
  };
  turret(-cx, cz0, 1.4, 9, 3.2); turret(cx, cz0, 1.4, 9, 3.2);
  turret(-3.6, cz1, 1.1, 7.5, 2.6); turret(3.6, cz1, 1.1, 7.5, 2.6);

  // socle de pierre et briques (la brique fêlée au centre cache une lune)
  box(-19.5, 0, -7.5, -16.5, 1, -4.5, M.stone);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) addBlock({ id: `br${i}${j}`, kind: 'brick', x: -19 + i, y: 1, z: -7 + j, special: i === 1 && j === 1 });
  mesh(new THREE.CylinderGeometry(0.7, 0.8, 1.0, 16), M.stone, -18, 0.5, -3.6); addCyl(-18, -3.6, 0.7, 0, 1.0);

  // dalle étoile (Pilonnage)
  mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.3, 40), M.stone, 16, 0.15, -12);
  mesh(new THREE.CircleGeometry(1.55, 40).rotateX(-Math.PI / 2), M.starPad, 16, 0.31, -12, { cast: false });
  addCyl(16, -12, 1.7, 0, 0.3, { starPad: true });

  // nuage de l'objet-portail et sa pierre-marche
  cloudPlatform(6, 2.6, -18, 2.2, { grass: false });
  mesh(new THREE.CylinderGeometry(0.8, 0.9, 1.2, 16), M.stone, 3, 0.6, -15); addCyl(3, -15, 0.8, 0, 1.2);

  // îlots flottants : ouest (Turbo) et nord-ouest (Plume)
  cloudPlatform(-49, 2.0, -2, 3.2);
  cloudPlatform(-27, 7.5, -43, 2.6);
  // îlots d'agrément au-dessus de l'île
  cloudPlatform(-10, 6.5, 30, 1.6, { rock: false });
  cloudPlatform(20, 7.0, 4, 1.8, { rock: false });

  // arbres, buissons, fleurs
  for (const [x, z, s] of [[-12, 36, 1], [12, 38, 1.1], [-27, 12, 1.2], [27, 10, 1], [-29, -6, 1], [29, 4, 1.1], [20, -37, 1], [-14, -36, 1.2], [14, -38, 1], [-30, 22, 0.9], [30, 24, 1], [10, -30, 0.9], [-8, -12, 1], [22, -30, 1.2], [-20, 30, 0.9], [-2, -22, 0.8]]) tree(x, z, s);
  for (const [x, z, s] of [[5, 36, 1], [-6, 38, 0.9], [8, 20, 1], [-10, 20, 1.2], [18, 12, 1], [-26, -26, 1], [24, -8, 0.9], [-4, -16, 1], [-16, -40, 1.1], [16, -26, 1], [26, 34, 1], [-24, 38, 1]]) bush(x, z, s);
  flowers();
}

function flowers(){
  const head = new THREE.SphereGeometry(0.12, 8, 6), stem = new THREE.CylinderGeometry(0.02, 0.02, 0.3, 4);
  const per = 70, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  const stems = new THREE.InstancedMesh(stem, M.leaf, per * M.flowers.length); let si = 0;
  M.flowers.forEach(mat => {
    const im = new THREE.InstancedMesh(head, mat, per); let k = 0;
    while (k < per) {
      const x = rr(-32, 32), z = rr(-44, 44);
      if (!insideIsland(x, z, 0.85) || sandAmount(x, z) > 0.1 || (Math.abs(x) < 10 && z < -25)) continue;
      const y = H(x, z);
      v.set(x, y + 0.32, z); m4.compose(v, q, s); im.setMatrixAt(k, m4);
      v.set(x, y + 0.15, z); m4.compose(v, q, s); stems.setMatrixAt(si++, m4); k++;
    }
    game.scene.add(im);
  });
  stems.count = si; game.scene.add(stems);
}

/** animations du décor (champignons qui rebondissent, drapeaux, îlots qui flottent, jets d'eau) */
export function updateLevel(dt, t, still){
  for (const a of refs.animated) {
    if (a.type === 'mush') { a.t += dt; const k = Math.exp(-a.t * 6) * Math.sin(a.t * 22); a.m.scale.y = a.base * (1 - k * 0.35); a.m.scale.x = a.m.scale.z = 1 + k * 0.12; }
    else if (a.type === 'flag' && !still) a.m.rotation.y = Math.sin(t * 3 + a.t) * 0.25;
    else if (a.type === 'float' && !still) a.g.position.y = a.base + Math.sin(t * 0.8 + a.t) * 0.05;
    else if (a.type === 'water') {
      const p = a.pts.geometry.attributes.position;
      for (let i = 0; i < a.n; i++) { const [ang, sp, ph] = a.seed[i], k = ((t * 0.9 + ph) % 1); p.setXYZ(i, Math.cos(ang) * k * 1.0 * sp, 1.2 * k * sp * 2 - 2.6 * k * k, Math.sin(ang) * k * 1.0 * sp); }
      p.needsUpdate = true;
    }
  }
}
/** déclenche le rebond visuel du chapeau d'un champignon */
export function squashMushroom(capMesh){ const a = refs.animated.find(x => x.m === capMesh); if (a) a.t = 0; }
