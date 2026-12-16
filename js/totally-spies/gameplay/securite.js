/* Sécurité : le couloir à lasers et les caméras du laboratoire.
   - Lasers : toucher un rayon déclenche l'alarme et ramène à l'entrée du couloir. Certains rayons bougent ou clignotent.
   - Caméras : chacune balaie la cour avec un cône de vision. Rester dans le cône un court instant = repéré,
     retour à l'entrée de la cour. Arriver par derrière (hors du cône) permet de couper la caméra avec E.
   Tout le dessin est original (rayons, caméras, cônes). */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { prefs, progress, saveProgress } from '../core/store.js';
import { addCyl } from '../world/colliders.js';
import { PLACES } from '../world/ville.js';
import { T } from '../world/textures.js';
import { burst } from './effects.js';
import { teleport, P, PH } from './player.js';
import { snapCamera } from './camera.js';

progress.cameras ||= [];
const C = PLACES.lasers, X0 = C.x0, X1 = C.x1;
const RED = '#ff2a55';

/* ---------- lasers ---------- */
/* types : fixe (hauteur y), vertical (balaye en x), clignotant (allumé/éteint), monte-descend */
const LASERS = [
  { kind: 'fixe', z: -29.5, y: 0.45 },
  { kind: 'fixe', z: -31.8, y: 3.6 }, { kind: 'fixe', z: -31.8, y: 0.35 },     // un rayon bas à sauter, un rayon haut : pas de double saut !
  { kind: 'vertical', z: -34.0, speed: 0.55 },
  { kind: 'clignotant', z: -36.2, y: 1.0, period: 2.4 },
  { kind: 'monte', z: -38.4, speed: 0.6 }
];
export const lasers = [];
const beamMat = () => new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.9, depthWrite: false });
function makeBeam(len, horiz){
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 8), beamMat());
  const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, len, 10), new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.25, depthWrite: false }));
  if (horiz) { core.rotation.z = halo.rotation.z = Math.PI / 2; }
  g.add(core, halo); g.userData = { core, halo };
  return g;
}
function emitter(x, y, z){
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), new THREE.MeshStandardMaterial({ color: '#2c3150', metalness: 0.6, roughness: 0.3, emissive: RED, emissiveIntensity: 0.3 }));
  m.position.set(x, y, z); game.scene.add(m); return m;
}
function buildLasers(){
  const W = X1 - X0, cx = (X0 + X1) / 2;
  for (const d of LASERS) {
    const L = { ...d, on: true, t: Math.random() * 3 };
    if (d.kind === 'vertical') { L.g = makeBeam(4.4, false); L.g.position.set(cx, 2.2, d.z); L.x = cx; L.rails = [emitter(cx, 4.5, d.z), emitter(cx, 0.1, d.z)]; }
    else { L.g = makeBeam(W, true); L.g.position.set(cx, d.y ?? 1, d.z); L.y = d.y ?? 1; L.rails = [emitter(X0 + 0.1, L.y, d.z), emitter(X1 - 0.1, L.y, d.z)]; }
    game.scene.add(L.g); lasers.push(L);
  }
}

/* ---------- caméras ---------- */
/* chaque caméra : position du mât, direction moyenne (angle), amplitude et vitesse du balayage */
const CAMS = [
  { id: 'cam-1', x: 13.2, z: -16.2, base: 2.36, sweep: 0.55, speed: 0.55 },
  { id: 'cam-2', x: 28.2, z: -16.4, base: -2.36, sweep: 0.6, speed: 0.48 },
  { id: 'cam-3', x: 21, z: -26.6, base: 0, sweep: 0.85, speed: 0.4 }
];
const RANGE = 10, FOV = 0.36, H_CAM = 3.4;
export const cameras = [];
function buildCameras(){
  for (const d of CAMS) {
    const g = new THREE.Group(); g.position.set(d.x, 0, d.z); game.scene.add(g);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, H_CAM, 10), new THREE.MeshStandardMaterial({ color: '#4a4566', metalness: 0.5, roughness: 0.4 }));
    pole.position.y = H_CAM / 2; pole.castShadow = true; g.add(pole); addCyl(d.x, d.z, 0.18, 0, H_CAM);
    const head = new THREE.Group(); head.position.y = H_CAM; g.add(head);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.62), new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.4 })); body.position.z = 0.2; body.castShadow = true; head.add(body);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.12, 16), new THREE.MeshStandardMaterial({ color: '#1d1a2b', metalness: 0.6, roughness: 0.2 })); lens.rotation.x = Math.PI / 2; lens.position.z = 0.55; head.add(lens);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshStandardMaterial({ color: RED, emissive: RED, emissiveIntensity: 1.2 })); led.position.set(0.12, 0.17, 0.35); head.add(led);
    // cône de vision (dessiné au sol + volume léger)
    const len = RANGE, rad = Math.tan(FOV) * len;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(rad, len, 24, 1, true), new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }));
    cone.rotation.x = -Math.PI / 2; cone.position.z = 0.55 + len / 2; head.add(cone);
    const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(-rad, len); tri.absarc(0, len, rad, Math.PI, 0, true); tri.lineTo(0, 0);
    const floor = new THREE.Mesh(new THREE.ShapeGeometry(tri, 16), new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.22, depthWrite: false }));
    floor.rotation.x = Math.PI / 2; floor.position.y = 0.05; g.add(floor);
    head.rotation.order = 'YXZ'; head.rotation.x = 0.28;                  // la caméra regarde un peu vers le sol
    const cam = { ...d, g, head, led, cone, floor, off: progress.cameras.includes(d.id), a: d.base, t: Math.random() * 6 };
    cameras.push(cam); setOff(cam, cam.off, true);
  }
}
function setOff(c, off, quiet){
  c.off = off; c.cone.visible = c.floor.visible = !off;
  const col = off ? '#4ade80' : RED; c.led.material.color.set(col); c.led.material.emissive.set(col);
  if (off && !quiet) { if (!progress.cameras.includes(c.id)) progress.cameras.push(c.id); saveProgress(); sfx('power'); burst(c.head.getWorldPosition(new THREE.Vector3()), '#4ade80', 20, 3, 2); emit('camera:off', countOff()); }
}
export const countOff = () => cameras.filter(c => c.off).length;
/** caméra assez proche pour être coupée, et dont on n'est pas dans le champ */
export function nearCamera(P){
  for (const c of cameras) {
    if (c.off) continue;
    if (Math.hypot(P.pos.x - c.x, P.pos.z - c.z) < 1.7 && P.pos.y < 1.5) return c;
  }
  return null;
}
export function cutCamera(c){ setOff(c, true); }

/* ---------- alarme ---------- */
let alarmT = 0, seen = 0;
function alarm(where, msg){
  alarmT = 1.2; sfx('hurt');
  const p = where === 'lasers' ? C.entree : PLACES.labo.entree;
  burst(P.pos.clone().setY(P.pos.y + 1), RED, 30, 5, 3);
  teleport(p.x, 0.02, p.z, where === 'lasers' ? Math.PI : -1.9); snapCamera(P);
  emit('alarme', msg);
}

export function buildSecurite(){ buildLasers(); buildCameras(); }

export function updateSecurite(dt, t){
  const still = prefs.reduce;
  // lasers
  for (const L of lasers) {
    L.t += dt;
    if (L.kind === 'vertical') { L.x = (X0 + X1) / 2 + Math.sin(L.t * L.speed * 2) * ((X1 - X0) / 2 - 0.3); L.g.position.x = L.x; L.rails.forEach(r => r.position.x = L.x); }
    if (L.kind === 'monte') { L.y = 1.45 + Math.sin(L.t * L.speed * 2) * 1.15; L.g.position.y = L.y; L.rails.forEach(r => r.position.y = L.y); }
    if (L.kind === 'clignotant') { L.on = (L.t % L.period) < L.period * 0.55; L.g.visible = L.on; }
    const pulse = still ? 0.25 : 0.2 + Math.sin(t * 20 + L.z) * 0.06; L.g.userData.halo.material.opacity = pulse;
    if (!L.on || game.mode !== 'play') continue;
    // collision avec le corps du Voyageur (cylindre vertical)
    if (P.pos.x < X0 || P.pos.x > X1 || P.pos.z < C.z0 - 0.5 || P.pos.z > C.z1 + 0.5) continue;
    let hit = false;
    if (L.kind === 'vertical') hit = Math.hypot(P.pos.x - L.x, P.pos.z - L.z) < 0.3;
    else hit = Math.abs(P.pos.z - L.z) < 0.28 && L.y > P.pos.y + 0.05 && L.y < P.pos.y + PH - 0.05;
    if (hit) { alarm('lasers', 'Alarme ! Un laser t’a touché : retour à l’entrée du couloir.'); break; }
  }
  // caméras
  let watched = false;
  for (const c of cameras) {
    if (c.off) continue;
    c.t += dt; c.a = c.base + Math.sin(c.t * c.speed) * c.sweep;
    c.head.rotation.y = c.a; c.floor.rotation.set(Math.PI / 2, 0, -c.a);
    c.led.material.emissiveIntensity = 0.8 + Math.sin(t * 8) * 0.4;
    if (game.mode !== 'play') continue;
    const dx = P.pos.x - c.x, dz = P.pos.z - c.z, d = Math.hypot(dx, dz);
    if (d > RANGE || d < 0.8) continue;
    let da = Math.atan2(dx, dz) - c.a; da = Math.atan2(Math.sin(da), Math.cos(da));
    if (Math.abs(da) < FOV && !hidden(c, P)) watched = true;
  }
  seen = watched ? seen + dt : Math.max(0, seen - dt * 2);
  emit('vu', Math.min(1, seen / 0.55));
  if (seen > 0.55) { seen = 0; alarm('labo', 'Repéré par une caméra ! Retour à l’entrée de la cour.'); }
  if (alarmT > 0) alarmT -= dt;
}
/** derrière une caisse de la cour ? (la caisse coupe la ligne de vue si elle est entre la caméra et le joueur) */
const CRATES = [[17, -21, 1.3], [21.5, -18.5, 1.1], [24, -22.5, 1.4], [18.5, -24.5, 1.0]];
function hidden(c, P){
  for (const [x, z, s] of CRATES) {
    const vx = P.pos.x - c.x, vz = P.pos.z - c.z, L = Math.hypot(vx, vz), ux = vx / L, uz = vz / L;
    const px = x - c.x, pz = z - c.z, along = px * ux + pz * uz;
    if (along < 0 || along > L - 0.3) continue;
    const perp = Math.abs(px * uz - pz * ux);
    if (perp < s / 2 + 0.15 && P.pos.y + 1.2 < s + 0.6) return true;
  }
  return false;
}
