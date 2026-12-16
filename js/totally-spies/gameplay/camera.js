/* Caméra à la troisième personne : tourne avec la souris, le doigt ou le stick droit, et ne passe jamais sous le sol */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { prefs } from '../core/store.js';
import { input } from '../core/input.js';
import { on } from '../core/events.js';
import { clamp, damp, angleDiff } from '../core/utils.js';
import { groundAt } from '../world/terrain.js';
import { rayCam } from '../world/colliders.js';
import { insideCastle } from '../world/ville.js';

export const cam = { yaw: 0, pitch: 0.34, dist: 8.5, target: new THREE.Vector3(), idle: 0, shake: 0 };
const off = new THREE.Vector3(), dir = new THREE.Vector3();
let inside = 0;
on('shake', k => { if (!prefs.reduce) cam.shake = Math.max(cam.shake, k); });

export function snapCamera(P){ cam.yaw = P.facing + Math.PI; cam.target.copy(P.pos).y += 1.5; updateCamera(0, P, true); }

export function updateCamera(dt, P, snap = false){
  const looked = input.lookX || input.lookY;
  cam.yaw -= input.lookX * 0.0055;
  cam.pitch = clamp(cam.pitch + input.lookY * 0.0042 * (prefs.invert ? -1 : 1), -0.2, 1.25);
  cam.dist = clamp(cam.dist + input.zoom * 0.9, 3.5, 15);
  // recentrage doux derrière le Voyageur quand il avance et qu'on ne touche pas à la caméra
  cam.idle = looked ? 0 : cam.idle + dt;
  const speed = Math.hypot(P.vel.x, P.vel.z);
  if (cam.idle > 1.6 && speed > 3 && input.z > 0.3) cam.yaw += angleDiff(cam.yaw, P.facing + Math.PI) * (1 - Math.exp(-0.8 * dt));
  // cible : suit vite à l'horizontale, plus doucement en hauteur (moins de secousses dans les sauts)
  const tx = P.pos.x, ty = P.pos.y + 1.5, tz = P.pos.z;
  if (snap) cam.target.set(tx, ty, tz);
  else { cam.target.x = damp(cam.target.x, tx, 14, dt); cam.target.z = damp(cam.target.z, tz, 14, dt); cam.target.y = damp(cam.target.y, ty, P.onGround ? 10 : 4, dt); if (Math.abs(cam.target.y - ty) > 3) cam.target.y = ty - Math.sign(ty - cam.target.y) * 3; }
  // en intérieur : caméra plus proche et plus basse (aucun sur cette île)
  inside = damp(inside, insideCastle(P.pos.x, P.pos.y, P.pos.z) ? 1 : 0, 4, snap ? 1e3 : dt);
  const pitch = cam.pitch - inside * Math.max(0, cam.pitch - 0.22), dist = cam.dist - inside * Math.max(0, cam.dist - 5);
  const cp = Math.cos(pitch);
  dir.set(Math.sin(cam.yaw) * cp, Math.sin(pitch), Math.cos(cam.yaw) * cp);
  const hit = rayCam(cam.target, dir, dist);                     // les murs rapprochent la caméra
  const c = game.camera;
  c.position.copy(cam.target).addScaledVector(dir, Math.max(0.6, hit - 0.35));
  const g = groundAt(c.position.x, c.position.z);
  if (g > -100 && c.position.y < g + 0.6) c.position.y = g + 0.6;
  if (cam.shake > 0) { cam.shake = Math.max(0, cam.shake - dt * 3); c.position.x += (Math.random() - 0.5) * cam.shake * 0.5; c.position.y += (Math.random() - 0.5) * cam.shake * 0.5; }
  c.lookAt(cam.target);
}
