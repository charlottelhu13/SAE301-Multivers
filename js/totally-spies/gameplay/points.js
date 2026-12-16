/* Points d'anecdote : panneau du boulevard, poudrier sur un banc, terminal de l'Agence, affiche, boîte aux lettres des voyageurs.
   Seuls les points dont l'anecdote est retenue (RG09/RG10) reçoivent un repère et deviennent interactifs. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { parcours, saveParcours } from '../core/store.js';
import { Api } from '../core/api.js';
import { M } from '../world/materials.js';
import { T, canvasTex, rrect } from '../world/textures.js';
import { groundAt } from '../world/terrain.js';
import { addBox, addCyl, removeCol } from '../world/colliders.js';

export const points = [];
const props = new THREE.Group();
let anecs = [];

function m(geo, mat, x, y, z, parent){ const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; }

/* ---------- modèles ---------- */
function makeSign(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  for (const s of [-0.55, 0.55]) m(new THREE.CylinderGeometry(0.07, 0.08, 1.5, 8), M.wood, s, 0.75, 0, g);
  const face = canvasTex(256, (x, S, H) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, S, H); x.fillStyle = '#e22384'; x.fillRect(0, 0, S, 14); x.fillRect(0, H - 14, S, 14);
    x.font = '700 120px "Libre Baskerville", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = '#7a1048'; x.strokeText('?', S / 2, H / 2 + 6); x.fillStyle = '#fe98c1'; x.fillText('?', S / 2, H / 2 + 6);
  }, { H: 160 });
  const mats = [M.wood, M.wood, M.wood, M.wood, new THREE.MeshStandardMaterial({ map: face, roughness: 0.8 }), M.wood];
  m(new THREE.BoxGeometry(1.5, 0.95, 0.12), mats, 0, 1.45, 0, g);
  const c = addBox(p.x - 0.8, y, p.z - 0.3, p.x + 0.8, y + 1.95, p.z + 0.3, { kind: 'point' });
  return { g, at: new THREE.Vector3(p.x, y + 1, p.z), top: y + 2.6, cols: [c] };
}
function makePoudrier(p){
  // le poudrier est posé sur un banc du boulevard (le banc est construit par ville.js)
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y + 0.56, p.z); g.rotation.y = p.face || 0;
  const pink = new THREE.MeshStandardMaterial({ color: '#fe98c1', roughness: 0.3, metalness: 0.3 }), gold = new THREE.MeshStandardMaterial({ color: '#e8c35a', metalness: 0.8, roughness: 0.25 });
  m(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 28), pink, 0, 0.03, 0, g);
  m(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 28), pink, 0, 0.09, 0, g);
  m(new THREE.TorusGeometry(0.2, 0.012, 6, 28), gold, 0, 0.06, 0, g).rotation.x = Math.PI / 2;
  m(new THREE.CircleGeometry(0.08, 18), gold, 0, 0.12, 0, g).rotation.x = -Math.PI / 2;
  return { g, at: new THREE.Vector3(p.x, y + 0.6, p.z), top: y + 1.7, cols: [] };
}
function makeTerminal(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  const body = new THREE.MeshStandardMaterial({ color: '#3a3550', roughness: 0.4, metalness: 0.4 }), pink = new THREE.MeshStandardMaterial({ color: '#e22384', roughness: 0.4 });
  m(new THREE.BoxGeometry(0.9, 1.1, 0.6), body, 0, 0.55, 0, g);
  m(new THREE.BoxGeometry(0.94, 0.08, 0.64), pink, 0, 1.1, 0, g);
  const scr = canvasTex(256, (x, S, H) => {
    x.fillStyle = '#0c1424'; x.fillRect(0, 0, S, H); x.fillStyle = '#3fb6e8'; x.font = '700 22px monospace';
    ['> AGENCE OS', '> diagnostic ?', '> programme : G...', '> [ E ] lancer'].forEach((t, i) => x.fillText(t, 14, 40 + i * 34));
    x.strokeStyle = '#e22384'; x.lineWidth = 6; x.strokeRect(3, 3, S - 6, H - 6);
  }, { H: 180 });
  const screen = m(new THREE.BoxGeometry(0.9, 0.62, 0.08), [body, body, body, body, new THREE.MeshStandardMaterial({ map: scr, emissive: '#ffffff', emissiveMap: scr, emissiveIntensity: 0.6 }), body], 0, 1.55, -0.05, g);
  screen.rotation.x = -0.25;
  const c = addBox(p.x - 0.55, y, p.z - 0.45, p.x + 0.55, y + 1.9, p.z + 0.45, { kind: 'point' });
  return { g, at: new THREE.Vector3(p.x, y + 1.2, p.z), top: y + 2.7, cols: [c] };
}
function makeAffiche(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  for (const s of [-1.1, 1.1]) m(new THREE.CylinderGeometry(0.09, 0.1, 2.6, 8), M.wood, s, 1.3, 0, g);
  const poster = canvasTex(512, (x, S, H) => {
    x.fillStyle = '#fffaf0'; x.fillRect(0, 0, S, H);
    // à gauche : palmiers et soleil (2001) ; à droite : tours et grande roue (2024) — dessins simples et originaux
    x.fillStyle = '#ffb36b'; rrect(x, 16, 16, S / 2 - 32, H - 32, 18); x.fill();
    x.fillStyle = '#f7e528'; x.beginPath(); x.arc(S / 4 + 40, 70, 26, 0, 6.283); x.fill();
    x.fillStyle = '#55873a'; for (const px of [70, 150]) { x.fillRect(px, 120, 8, 90); for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(px + 4 + Math.cos(k * 1.26) * 22, 120 + Math.sin(k * 1.26) * 10, 24, 8, k * 1.26, 0, 6.283); x.fill(); } }
    x.fillStyle = '#5b7bd5'; rrect(x, S / 2 + 16, 16, S / 2 - 32, H - 32, 18); x.fill();
    x.fillStyle = '#2c3150'; for (const [tx, th] of [[300, 120], [340, 160], [380, 100]]) x.fillRect(tx, 230 - th, 30, th);
    x.strokeStyle = '#fe98c1'; x.lineWidth = 6; x.beginPath(); x.arc(450, 140, 40, 0, 6.283); x.stroke();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 50px "Libre Baskerville", Georgia, serif'; x.fillText('2001', S / 4, 238); x.fillText('2024', S * 3 / 4, 238);
    x.fillStyle = '#e22384'; x.font = '700 70px Georgia, serif'; x.fillText('→', S / 2, 140);
  }, { H: 256 });
  m(new THREE.BoxGeometry(2.6, 1.3, 0.12), [M.wood, M.wood, M.wood, M.wood, new THREE.MeshStandardMaterial({ map: poster, roughness: 0.7 }), M.wood], 0, 2.2, 0, g);
  const cols = [-1.1, 1.1].map(s => { const wx = p.x + Math.cos(p.face || 0) * s, wz = p.z - Math.sin(p.face || 0) * s; return addCyl(wx, wz, 0.15, y, y + 2.9, { kind: 'point' }); });
  return { g, at: new THREE.Vector3(p.x, y + 1.2, p.z), top: y + 3.3, cols };
}
function makeBoite(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  m(new THREE.CylinderGeometry(0.07, 0.08, 1.1, 8), M.ink, 0, 0.55, 0, g);
  const yellow = new THREE.MeshStandardMaterial({ color: '#e22384', roughness: 0.4 });
  m(new THREE.BoxGeometry(0.7, 0.5, 0.9), yellow, 0, 1.3, 0, g);
  const top = m(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 16, 1, false, 0, Math.PI), yellow, 0, 1.55, 0, g); top.rotation.set(0, 0, Math.PI / 2); top.rotation.x = Math.PI / 2;
  m(new THREE.BoxGeometry(0.4, 0.05, 0.02), M.ink, 0, 1.45, 0.46, g);
  const flag = m(new THREE.BoxGeometry(0.05, 0.4, 0.2), new THREE.MeshStandardMaterial({ color: '#f7e528' }), 0.38, 1.6, 0.2, g); flag.rotation.z = -0.2;
  const c = addCyl(p.x, p.z, 0.5, y, y + 1.9, { kind: 'point' });
  return { g, at: new THREE.Vector3(p.x, y + 1.1, p.z), top: y + 2.6, cols: [c] };
}

/* ---------- construction ---------- */
export async function buildPoints(){
  const sc = await Api.scene();
  anecs = sc.anecdotes;
  const actifs = new Set(anecs.map(a => a.point));
  for (const p of sc.points) {
    if (p.type !== 'anecdote' || !actifs.has(p.id)) continue;
    let mdl;
    if (p.modele === 'panneau') mdl = makeSign(p);
    else if (p.modele === 'poudrier') mdl = makePoudrier(p);
    else if (p.modele === 'terminal') mdl = makeTerminal(p);
    else if (p.modele === 'affiche') mdl = makeAffiche(p);
    else if (p.modele === 'boite') mdl = makeBoite(p);
    if (!mdl) continue;
    props.add(mdl.g);
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.markTodo, transparent: true, depthWrite: false }));
    marker.scale.setScalar(0.8); marker.position.set(mdl.at.x, mdl.top, mdl.at.z); marker.userData.y = mdl.top; game.scene.add(marker);
    const pt = { ...p, ...mdl, marker, anec: anecs.find(a => a.point === p.id), done: false, model: mdl.g };
    pt.done = parcours.decouvertes.includes(pt.anec.id); if (pt.done) marker.material.map = T.markDone;
    points.push(pt);
  }
  game.scene.add(props);
  emit('points', points);
}

/** densité changée dans les réglages : on reconstruit les points */
export async function rebuildPoints(){
  for (const p of points) { game.scene.remove(p.marker); p.cols.forEach(removeCol); }
  props.clear(); points.length = 0;
  await buildPoints();
}

/** quand une anecdote est lue (quiz répondu, son écouté…) */
export function markDone(pt){
  if (pt.done) return;
  pt.done = true; pt.marker.material.map = T.markDone;
  if (!parcours.decouvertes.includes(pt.anec.id)) { parcours.decouvertes.push(pt.anec.id); saveParcours(); }
  emit('points', points);
  if (points.every(p => p.done)) emit('anecdotes:all');
}
export const allDone = () => points.length > 0 && points.every(p => p.done);

/* ---------- proximité, clic et animation ---------- */
const ray = new THREE.Raycaster();
export function nearestPoint(P){
  let best = null, bd = 2.9;
  for (const p of points) { if (p.block) continue; const d = Math.hypot(p.at.x - P.pos.x, p.at.z - P.pos.z); if (d < bd && Math.abs(p.at.y - (P.pos.y + 1)) < 2.4) { bd = d; best = p; } }
  return best;
}
export function pickPoint(ndc, P){
  ray.setFromCamera(ndc, game.camera);
  for (const p of points) {
    const objs = [p.marker, p.model, p.block?.mesh].filter(Boolean);
    if (ray.intersectObjects(objs, true).length && p.at.distanceTo(P.pos) < 16) return p;
  }
  return null;
}

export function updatePoints(t, still){
  for (const p of points) p.marker.position.y = p.marker.userData.y + (still ? 0 : Math.sin(t * 2.5 + p.at.x) * 0.12);
}
