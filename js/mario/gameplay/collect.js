/* Objet à collectionner caché dans Mario : une gaufre surgelée tombée de Stranger Things.
   Chaque univers cache l'objet perdu d'un autre (liste dans js/commun/inventaire.js). */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { PERF } from '../core/store.js';
import { waterAt } from '../world/water.js';
import { LIGHTHOUSE } from '../world/beach.js';
import { supportBelow, freeAt } from '../world/colliders.js';
import { possede } from '../../commun/inventaire.js';

export const COLLECT = { id: 'gaufre' };
export const collect = { g: null, item: null, light: null, pts: null, at: null, y: 0, pris: false };
const ray = new THREE.Raycaster();

function gaufreTex(){
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#d99a3f'; x.fillRect(0, 0, 64, 64);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.fillStyle = '#b8792a'; x.fillRect(4 + i * 15, 4 + j * 15, 11, 11); x.fillStyle = 'rgba(255,240,200,.35)'; x.fillRect(4 + i * 15, 4 + j * 15, 11, 2); }
  x.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 0; k < 40; k++) x.fillRect(Math.random() * 64, Math.random() * 64, 1.5, 1.5); // givre
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildCollect(){
  // derrière le phare de la plage, du côté du large : invisible depuis l'île
  let pos = null;
  for (const [dx, dz] of [[2.8, 2.2], [3.2, 0], [2.6, -2.4], [0.6, 3.2], [-2.8, 2.6]]) {
    const x = LIGHTHOUSE.x + dx, z = LIGHTHOUSE.z + dz, s = supportBelow(x, z, 0.4, 50);
    if (s.h > -100 && waterAt(x, z) === null && freeAt(x, s.h, z, 0.4, 1.7)) { pos = { x, y: s.h, z }; break; }
  }
  if (!pos) pos = { x: 0, y: supportBelow(0, -20, 0.4, 50).h, z: -20 };
  const g = new THREE.Group(); g.position.set(pos.x, pos.y, pos.z);
  const glace = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.5, 0.95), new THREE.MeshStandardMaterial({ color: '#bfefff', roughness: 0.1, metalness: 0, transparent: true, opacity: 0.5, depthWrite: false }));
  glace.position.y = 0.25; glace.renderOrder = 3; g.add(glace);
  const item = new THREE.Group(); item.position.y = 0.95; g.add(item);
  const tex = gaufreTex(), cote = new THREE.MeshStandardMaterial({ color: '#c88a36', roughness: 0.8 });
  const dessus = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 });
  const gaufre = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.7), [cote, cote, dessus, dessus, cote, cote]); gaufre.castShadow = true; item.add(gaufre);
  const givre = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.03, 0.72), new THREE.MeshStandardMaterial({ color: '#eaffff', transparent: true, opacity: 0.35 })); givre.position.y = 0.075; item.add(givre);
  const n = 26, sp = new Float32Array(n * 3); for (let i = 0; i < n; i++) sp.set([(Math.random() - 0.5) * 1.6, Math.random() * 2, (Math.random() - 0.5) * 1.6], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#dff8ff', size: 0.08, transparent: true, opacity: 0.9, depthWrite: false })); g.add(pts);
  const light = new THREE.PointLight('#9fe8ff', 3, 6, 1.6); light.position.y = 1.5; light.visible = !PERF; g.add(light);
  game.scene.add(g);
  Object.assign(collect, { g, item, light, pts, y: pos.y, at: new THREE.Vector3(pos.x, pos.y + 0.9, pos.z), pris: possede(COLLECT.id) });
  if (collect.pris) cacher();
}
function cacher(){ collect.item.visible = false; collect.pts.visible = false; collect.light.visible = false; }

export const nearCollect = P => collect.g && !collect.pris && Math.hypot(collect.at.x - P.pos.x, collect.at.z - P.pos.z) < 2.2 && Math.abs(collect.at.y - (P.pos.y + 1)) < 2;
export function pickCollect(ndc){
  if (!collect.g || collect.pris) return false;
  ray.setFromCamera(ndc, game.camera); return ray.intersectObject(collect.item, true).length > 0;
}
export function updateCollect(dt, t, still){
  if (!collect.g || collect.pris) return;
  collect.item.position.y = 0.95 + (still ? 0 : Math.sin(t * 2.1) * 0.08);
  if (!still) { collect.item.rotation.y = t * 0.8; collect.pts.rotation.y = t * 0.2; }
}
export function ramasserCollect(){ if (collect.pris) return false; collect.pris = true; cacher(); return true; }
