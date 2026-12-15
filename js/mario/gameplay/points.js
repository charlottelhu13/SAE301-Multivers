/* Points d'anecdote : panneau, bloc doré, borne d'arcade, panneau d'affichage, tuyau des voyageurs.
   Seuls les points dont l'anecdote est retenue (RG09/RG10) reçoivent un repère et deviennent interactifs. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit, on } from '../core/events.js';
import { parcours, saveParcours } from '../core/store.js';
import { Api } from '../core/api.js';
import { M } from '../world/materials.js';
import { T, canvasTex, rrect } from '../world/textures.js';
import { groundAt } from '../world/terrain.js';
import { addBox, addCyl, removeCol } from '../world/colliders.js';
import { refs } from '../world/level.js';
import { blocks } from './blocks.js';

export const points = [];
const props = new THREE.Group();
let anecs = [];

function m(geo, mat, x, y, z, parent){ const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; }

/* ---------- modèles ---------- */
function makeSign(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  for (const s of [-0.55, 0.55]) m(new THREE.CylinderGeometry(0.07, 0.08, 1.5, 8), M.wood, s, 0.75, 0, g);
  const face = canvasTex(256, (x, S, H) => {
    x.fillStyle = '#c98d52'; x.fillRect(0, 0, S, H); x.fillStyle = '#a86d38'; for (let i = 1; i < 3; i++) x.fillRect(0, i * H / 3, S, 4);
    x.font = '700 120px Fredoka, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = '#5a3420'; x.strokeText('?', S / 2, H / 2 + 6); x.fillStyle = '#fff3c4'; x.fillText('?', S / 2, H / 2 + 6);
  }, { H: 160 });
  const mats = [M.wood, M.wood, M.wood, M.wood, new THREE.MeshStandardMaterial({ map: face, roughness: 0.8 }), M.wood];
  m(new THREE.BoxGeometry(1.5, 0.95, 0.12), mats, 0, 1.45, 0, g);
  const c = addBox(p.x - 0.8, y, p.z - 0.3, p.x + 0.8, y + 1.95, p.z + 0.3, { kind: 'point' });
  return { g, at: new THREE.Vector3(p.x, y + 1, p.z), top: y + 2.6, cols: [c] };
}
function makeArcade(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  const body = new THREE.MeshStandardMaterial({ color: '#3a4ad8', roughness: 0.4 }), side = new THREE.MeshStandardMaterial({ color: '#2a2f9a', roughness: 0.5 });
  m(new THREE.BoxGeometry(1.1, 1.0, 0.9), body, 0, 0.5, 0, g);
  m(new THREE.BoxGeometry(1.1, 0.2, 0.6), side, 0, 1.08, 0.2, g);               // pupitre
  const scr = canvasTex(128, (x, S) => { x.fillStyle = '#0d1030'; x.fillRect(0, 0, S, S); const r = [3, 7, 11]; for (let i = 0; i < 40; i++) { x.fillStyle = ['#ff5a7a', '#ffd23a', '#5ad0ff', '#7df09a'][i % 4]; x.fillRect((i * 37) % 120 + 4, (i * 23) % 100 + 8, 6, 6); } x.fillStyle = '#ffffff'; x.font = '700 18px Fredoka, sans-serif'; x.fillText('1985', 40, 120); }, { nearest: true });
  const screen = m(new THREE.BoxGeometry(0.95, 0.75, 0.1), [side, side, side, side, new THREE.MeshStandardMaterial({ map: scr, emissive: '#ffffff', emissiveMap: scr, emissiveIntensity: 0.8 }), side], 0, 1.55, -0.05, g);
  screen.rotation.x = -0.18;
  m(new THREE.BoxGeometry(1.1, 0.95, 0.5), side, 0, 1.5, -0.22, g);
  const mq = canvasTex(256, (x, S, H) => { const gr = x.createLinearGradient(0, 0, S, 0); gr.addColorStop(0, '#ff5a7a'); gr.addColorStop(1, '#ffd23a'); x.fillStyle = gr; x.fillRect(0, 0, S, H); x.fillStyle = '#fff'; x.font = '700 40px Fredoka, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ARCADE', S / 2, H / 2 + 2); }, { H: 64 });
  m(new THREE.BoxGeometry(1.15, 0.28, 0.3), [side, side, side, side, new THREE.MeshStandardMaterial({ map: mq, emissive: '#ffffff', emissiveMap: mq, emissiveIntensity: 0.6 }), side], 0, 2.1, -0.1, g);
  const c = addBox(p.x - 0.65, y, p.z - 0.65, p.x + 0.65, y + 2.25, p.z + 0.65, { kind: 'point' });
  return { g, at: new THREE.Vector3(p.x, y + 1.2, p.z), top: y + 2.9, cols: [c] };
}
function makeAffiche(p){
  const g = new THREE.Group(), y = groundAt(p.x, p.z); g.position.set(p.x, y, p.z); g.rotation.y = p.face || 0;
  for (const s of [-1.1, 1.1]) m(new THREE.CylinderGeometry(0.09, 0.1, 2.6, 8), M.wood, s, 1.3, 0, g);
  const poster = canvasTex(512, (x, S, H) => {
    x.fillStyle = '#fff4dc'; x.fillRect(0, 0, S, H);
    x.fillStyle = '#e83a3a'; rrect(x, 16, 16, S / 2 - 32, H - 32, 18); x.fill();
    x.fillStyle = '#3f7cff'; rrect(x, S / 2 + 16, 16, S / 2 - 32, H - 32, 18); x.fill();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '700 64px Fredoka, sans-serif'; x.fillText('1981', S / 4, 110); x.fillText('1983', S * 3 / 4, 110);
    x.font = '600 30px Fredoka, sans-serif'; x.fillText('charpentier', S / 4, 180); x.fillText('plombier', S * 3 / 4, 180);
    x.font = '700 70px Fredoka, sans-serif'; x.fillText('→', S / 2, 160);
  }, { H: 256 });
  m(new THREE.BoxGeometry(2.6, 1.3, 0.12), [M.wood, M.wood, M.wood, M.wood, new THREE.MeshStandardMaterial({ map: poster, roughness: 0.7 }), M.wood], 0, 2.2, 0, g);
  const cols = [-1.1, 1.1].map(s => { const wx = p.x + Math.cos(p.face || 0) * s, wz = p.z - Math.sin(p.face || 0) * s; return addCyl(wx, wz, 0.15, y, y + 2.9, { kind: 'point' }); });
  return { g, at: new THREE.Vector3(p.x, y + 1.2, p.z), top: y + 3.3, cols };
}
function makeTuyau(p){
  const pi = refs.pipes.voyageurs, g = new THREE.Group(); g.position.set(pi.x + 1.25, groundAt(pi.x + 1.25, pi.z), pi.z);
  m(new THREE.CylinderGeometry(0.06, 0.07, 1.2, 8), M.wood, 0, 0.6, 0, g);
  const t = canvasTex(128, (x, S, H) => { x.fillStyle = '#c98d52'; x.fillRect(0, 0, S, H); x.fillStyle = '#5a3420'; x.font = '700 22px Fredoka, sans-serif'; x.textAlign = 'center'; x.fillText('VOYAGEURS', S / 2, 40); x.font = '700 30px Fredoka, sans-serif'; x.fillText('↓', S / 2, 72); }, { H: 96 });
  const b = m(new THREE.BoxGeometry(0.9, 0.6, 0.08), [M.wood, M.wood, M.wood, M.wood, new THREE.MeshStandardMaterial({ map: t }), M.wood], 0, 1.35, 0, g);
  b.rotation.y = -0.4;
  return { g, at: new THREE.Vector3(pi.x, pi.top, pi.z), top: pi.top + 1.3, cols: [] };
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
    else if (p.modele === 'arcade') mdl = makeArcade(p);
    else if (p.modele === 'affiche') mdl = makeAffiche(p);
    else if (p.modele === 'tuyau') mdl = makeTuyau(p);
    else if (p.modele === 'bloc') { const b = blocks.find(x => x.point === p.id); mdl = { g: new THREE.Group(), at: b.mesh.position.clone(), top: b.base + 1.6, cols: [], block: b }; }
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
on('block:point', b => { const p = points.find(x => x.block === b); if (p) emit('anecdote:open', p); });

export function updatePoints(t, still){
  for (const p of points) p.marker.position.y = p.marker.userData.y + (still ? 0 : Math.sin(t * 2.5 + p.at.x) * 0.12);
}
