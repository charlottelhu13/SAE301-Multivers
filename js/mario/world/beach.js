/* L'île-plage, façon station balnéaire : pont de bois, palmiers, parasols, transats, château de sable,
   ponton sur le lagon et phare à escalier en spirale (la lune du phare est tout en haut). */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { mulberry32 } from '../core/utils.js';
import { M } from './materials.js';
import { canvasTex } from './textures.js';
import { addBox, addCyl } from './colliders.js';
import { groundAt } from './terrain.js';

export const LIGHTHOUSE = { x: 58.5, z: 11, r: 1.6, h: 8.5 };
const buoys = [];
const r = mulberry32(1990), rr = (a, b) => a + r() * (b - a);
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = game.scene, cast = true){ const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; }
const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.7 }, o));
const stripes = (a, b, n = 8, vertical = false) => canvasTex(128, (x, S) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; vertical ? x.fillRect(i * S / n, 0, S / n + 1, S) : x.fillRect(0, i * S / n, S, S / n + 1); } });

/* palmier : tronc courbé en anneaux, palmes retombantes, noix de coco */
const frondGeo = (() => {
  const s = new THREE.Shape(), L = 2.6; s.moveTo(0, 0);
  for (let i = 0; i <= 10; i++) { const t = i / 10; s.lineTo(t * L, Math.sin(t * Math.PI) * 0.42 + (i % 2 ? 0.12 : 0)); }
  for (let i = 10; i >= 0; i--) { const t = i / 10; s.lineTo(t * L, -Math.sin(t * Math.PI) * 0.42 - (i % 2 ? 0.12 : 0)); }
  const g = new THREE.ShapeGeometry(s, 3), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x, -0.12 * x * x, y); }   // retombe vers le bout
  g.computeVertexNormals(); return g;
})();
function palm(x, z, s = 1, lean = 0.4){
  const y = groundAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rr(0, 6.28); game.scene.add(g);
  const trunk = std({ color: '#b88a58', roughness: 0.9 }), ring = std({ color: '#9a6e42', roughness: 0.9 });
  let px = 0, py = 0; const n = 9, seg = 0.62 * s;
  for (let i = 0; i < n; i++) {
    const k = i / n, ang = lean * k * k, rad = (0.26 - k * 0.08) * s;
    const m = mesh(new THREE.CylinderGeometry(rad * 0.92, rad, seg, 10), i % 2 ? ring : trunk, px, py + seg / 2, 0, g);
    m.rotation.z = -ang; px += Math.sin(ang) * seg; py += Math.cos(ang) * seg;
  }
  const leaf = std({ color: '#3fbf4f', roughness: 0.6, side: THREE.DoubleSide }), leaf2 = std({ color: '#5fd65a', roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 8; i++) { const f = mesh(frondGeo, i % 2 ? leaf : leaf2, px, py, 0, g); f.rotation.set(0, i / 8 * 6.283, 0.25); f.scale.setScalar(s); }
  const coco = std({ color: '#6b4a2a', roughness: 0.8 });
  for (let i = 0; i < 3; i++) mesh(new THREE.SphereGeometry(0.16 * s, 10, 8), coco, px + Math.cos(i * 2.1) * 0.22, py - 0.2, Math.sin(i * 2.1) * 0.22, g);
  addCyl(x, z, 0.3 * s, y, y + 2.2 * s);
}
function umbrella(x, z, a, b){
  const y = groundAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); game.scene.add(g);
  mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 8), M.white, 0, 1.25, 0, g);
  const can = mesh(new THREE.ConeGeometry(1.7, 0.7, 12, 1, true), std({ map: stripes(a, b, 12, true), side: THREE.DoubleSide, roughness: 0.6 }), 0, 2.45, 0, g); can.rotation.z = 0.12;
  addCyl(x, z, 1.55, y + 2.05, y + 2.4);   // on peut atterrir sur le parasol
  g.rotation.y = rr(0, 6.28);
}
function towel(x, z, a, b, rot){ const m = mesh(new THREE.PlaneGeometry(1.1, 2).rotateX(-Math.PI / 2), std({ map: stripes(a, b, 6), roughness: 0.9 }), x, groundAt(x, z) + 0.03, z, game.scene, false); m.rotation.y = rot; }
function deckchair(x, z, rot, color){
  const g = new THREE.Group(), y = groundAt(x, z); g.position.set(x, y, z); g.rotation.y = rot; game.scene.add(g);
  const fab = std({ map: stripes(color, '#ffffff', 6, true), side: THREE.DoubleSide });
  const seat = mesh(new THREE.BoxGeometry(0.7, 0.06, 1.0), fab, 0, 0.35, 0.2, g); seat.rotation.x = -0.1;
  const back = mesh(new THREE.BoxGeometry(0.7, 0.06, 0.9), fab, 0, 0.7, -0.55, g); back.rotation.x = 0.9;
  for (const sx of [-0.33, 0.33]) for (const sz of [-0.6, 0.6]) mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), M.wood, sx, 0.25, sz, g);
}
function sandcastle(x, z){
  const y = groundAt(x, z), sand = std({ color: '#e9cf95', roughness: 1 }), g = new THREE.Group(); g.position.set(x, y, z); game.scene.add(g);
  mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.5, 16), sand, 0, 0.25, 0, g);
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + 0.4; mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.7, 10), sand, Math.cos(a) * 0.7, 0.6, Math.sin(a) * 0.7, g); mesh(new THREE.ConeGeometry(0.26, 0.3, 10), sand, Math.cos(a) * 0.7, 1.1, Math.sin(a) * 0.7, g); }
  mesh(new THREE.CylinderGeometry(0.35, 0.4, 1.0, 12), sand, 0, 0.9, 0, g); mesh(new THREE.ConeGeometry(0.4, 0.5, 12), sand, 0, 1.65, 0, g);
  const flag = mesh(new THREE.PlaneGeometry(0.3, 0.2), std({ color: '#ff5a7a', side: THREE.DoubleSide }), 0.17, 2.15, 0, g); mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 4), M.ink, 0, 2.05, 0, g); flag.castShadow = false;
  addCyl(x, z, 1.0, y, y + 0.5);
}
function shell(x, z, star){
  const y = groundAt(x, z);
  if (star) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, d = i % 2 ? 0.08 : 0.22; i ? s.lineTo(Math.cos(a) * d, Math.sin(a) * d) : s.moveTo(Math.cos(a) * d, Math.sin(a) * d); } const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }).rotateX(-Math.PI / 2), std({ color: '#ff8a5a' }), x, y + 0.02, z, game.scene, false); m.rotation.y = rr(0, 6); }
  else { const m = mesh(new THREE.SphereGeometry(0.14, 10, 6, 0, 6.283, 0, Math.PI / 2), std({ color: '#ffe0e8', roughness: 0.4 }), x, y, z, game.scene, false); m.scale.set(1, 0.6, 1.2); }
}

export function buildBeach(){
  const S = game.scene;
  // pont de bois entre l'île principale et la plage
  const plank = std({ color: '#b07a48', roughness: 0.85 });
  for (let i = 0; i < 12; i++) { const x = 31.6 + i * 0.5; mesh(new THREE.BoxGeometry(0.44, 0.12, 2.4), plank, x, 0.06 + Math.sin(i / 11 * Math.PI) * 0.12, 18); }
  for (const z of [16.8, 19.2]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 5.8, 6).rotateZ(Math.PI / 2), std({ color: '#e8d6b0' }), 34.35, 0.9, z); for (const x of [31.6, 34.35, 37.1]) mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.2, 8), M.wood, x, 0.4, z); }
  addBox(31.4, -1, 16.8, 37.3, 0.12, 19.2);
  // ponton sur le lagon
  for (let i = 0; i < 10; i++) mesh(new THREE.BoxGeometry(0.46, 0.1, 1.6), plank, 42.6 + i * 0.5, 0.3, 23);
  for (const x of [42.8, 44.8, 46.8]) for (const z of [22.3, 23.7]) mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 8), M.wood, x, -0.85, z);
  addBox(42.35, -0.4, 22.2, 47.35, 0.35, 23.8);
  // bouées sur l'eau
  for (const [x, z] of [[47, 19], [55, 27], [49, 28]]) buoys.push(mesh(new THREE.TorusGeometry(0.4, 0.14, 10, 20).rotateX(Math.PI / 2), std({ map: stripes('#ff4a4a', '#ffffff', 8, true) }), x, -0.3, z));

  // phare : tour rayée, galerie, lanterne, escalier extérieur en spirale
  const L = LIGHTHOUSE, ly = groundAt(L.x, L.z), g = new THREE.Group(); g.position.set(L.x, ly, L.z); S.add(g);
  const stripeTex = canvasTex(128, (x, s) => { for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#e8383f'; x.fillRect(0, i * s / 6, s, s / 6 + 1); } });
  mesh(new THREE.CylinderGeometry(L.r * 0.86, L.r * 1.06, L.h, 28), std({ map: stripeTex, roughness: 0.5 }), 0, L.h / 2, 0, g);
  mesh(new THREE.CylinderGeometry(L.r + 0.15, L.r + 0.15, 0.2, 28), M.white, 0, L.h - 0.1, 0, g);
  mesh(new THREE.TorusGeometry(L.r + 0.1, 0.04, 6, 28).rotateX(Math.PI / 2), M.ink, 0, L.h + 0.45, 0, g);
  const glass = mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.1, 16), std({ color: '#fff3a0', emissive: '#ffd84a', emissiveIntensity: 1.4, transparent: true, opacity: 0.85 }), 0, L.h + 0.55, 0, g);
  glass.castShadow = false;
  mesh(new THREE.ConeGeometry(1.0, 0.6, 16), M.red, 0, L.h + 1.4, 0, g);
  mesh(new THREE.SphereGeometry(0.12, 10, 8), M.gold, 0, L.h + 1.75, 0, g);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.6, 14, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#fff6c8', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }));
  beam.rotation.z = Math.PI / 2; beam.position.set(7, 0, 0); const beamPivot = new THREE.Group(); beamPivot.position.y = L.h + 0.55; beamPivot.add(beam); g.add(beamPivot); g.userData.beam = beamPivot;
  addCyl(L.x, L.z, L.r, ly, ly + L.h);
  addCyl(L.x, L.z, 0.85, ly + L.h, ly + L.h + 1.5);       // lanterne : on peut sauter sur son toit
  for (let i = 0; i < 12; i++) {
    const a = i * 0.56 + 1.9, top = ly + 0.68 * (i + 1), cx = L.x + Math.cos(a) * 2.35, cz = L.z + Math.sin(a) * 2.35;
    const st = mesh(new THREE.BoxGeometry(1.3, 0.3, 1.0), M.wood, cx, top - 0.15, cz); st.rotation.y = -a;
    mesh(new THREE.BoxGeometry(0.12, 0.12, 0.8), M.ink, L.x + Math.cos(a) * 1.75, top - 0.35, L.z + Math.sin(a) * 1.75).rotation.y = -a;
    addCyl(cx, cz, 0.62, top - 0.3, top);
  }
  game.scene.userData.lighthouse = g;

  // décor de plage
  for (const [x, z, s, l] of [[40, 12, 1, 0.5], [41, 31, 1.1, 0.4], [46, 34, 0.9, 0.6], [57, 32, 1.05, 0.45], [61.5, 22, 1, 0.35], [44, 8, 1.15, 0.55], [55, 6.5, 0.95, 0.4], [38.5, 26, 0.9, 0.5]]) palm(x, z, s, l);
  umbrella(45, 13, '#ff5a7a', '#ffffff'); umbrella(50, 11, '#3fa9ff', '#ffffff'); umbrella(60, 28, '#ffd23a', '#ff8a3a');
  towel(45.8, 14.6, '#3fa9ff', '#ffffff', 0.3); towel(50.8, 12.8, '#ff5a7a', '#ffd23a', -0.2); towel(59.2, 26.4, '#7df09a', '#ffffff', 0.5);
  deckchair(43.5, 14, 0.2, '#ff8a3a'); deckchair(52, 12.2, -0.3, '#3fa9ff'); deckchair(61, 29.5, 2.4, '#ff5a7a');
  sandcastle(40.5, 20.5);
  // ballon de plage
  const ball = mesh(new THREE.SphereGeometry(0.45, 24, 16), std({ map: stripes('#ff5a5a', '#ffffff', 6, true), roughness: 0.3 }), 48, groundAt(48, 16) + 0.45, 16);
  addCyl(48, 16, 0.42, groundAt(48, 16), groundAt(48, 16) + 0.9, { bounce: 11 });
  // coquillages et étoiles de mer
  for (let i = 0; i < 26; i++) { const a = rr(0, 6.283), d = rr(8.6, 11.5), x = 51 + Math.cos(a) * d, z = 23 + Math.sin(a) * d; if (groundAt(x, z) > -100) shell(x, z, i % 3 === 0); }
  // rochers au bord
  const rock = std({ color: '#a39a8f', roughness: 0.95 });
  for (const [x, z, s] of [[63, 15, 1.2], [62.5, 26, 0.9], [37.5, 33, 1], [47, 4.8, 1.1], [57, 36.5, 0.8]]) { if (groundAt(x, z) < -100) continue; const m = mesh(new THREE.DodecahedronGeometry(s, 1), rock, x, groundAt(x, z) + s * 0.4, z); m.scale.y = 0.7; addCyl(x, z, s * 0.85, groundAt(x, z), groundAt(x, z) + s * 1.1); }
}

export function updateBeach(dt, t, still){
  const lh = game.scene.userData.lighthouse;
  if (lh && !still) lh.userData.beam.rotation.y = t * 0.7;
  if (!still) buoys.forEach((b, i) => { b.position.y = -0.32 + Math.sin(t * 1.8 + i * 2) * 0.06; b.rotation.z = Math.sin(t * 1.3 + i) * 0.08; });
}
