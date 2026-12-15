/* Les Bouboules : petites boules de laine qui se promènent et foncent sur le Voyageur.
   Saute dessus (ou pilonne-les) pour les éclater et gagner des pièces ; de côté, elles te repoussent. Créatures originales. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { prefs, progress, saveProgress } from '../core/store.js';
import { mulberry32, angleDiff } from '../core/utils.js';
import { supportBelow, COL, overlapXZ } from '../world/colliders.js';
import { waterAt } from '../world/water.js';
import { popCoin } from './coins.js';
import { burst, dust } from './effects.js';

const HOMES = [[-8, 30], [9, 21], [-18, 12], [21, 9], [-12, -16], [12, -27], [42, 22], [46, 32], [-26, 22], [24, -16]];
const COLORS = ['#b98bff', '#ff8fc4', '#7fd0ff', '#ffb36b'];
const R = 0.5;
export const enemies = [];
const rnd = mulberry32(64);
/** un mur, un tuyau ou une marche trop haute bloque le passage */
const blocked = (x, z, y) => COL.some(c => !c.off && c.y0 < y + 0.9 && c.y1 > y + 0.3 && overlapXZ(c, x, z, 0.45));
let hinted = false;

function model(color){
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color, roughness: 1 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 18), fur); body.position.y = R; body.castShadow = true; g.add(body);
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), fur); t.position.set((i - 1) * 0.12, R * 2 - 0.02, -0.05); g.add(t); }
  const white = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 }), black = new THREE.MeshStandardMaterial({ color: '#1d1a2a', roughness: 0.2 });
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), white); e.position.set(0.17 * s, R + 0.12, R * 0.82); e.scale.z = 0.6; g.add(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), black); p.position.set(0.17 * s, R + 0.1, R * 0.92); g.add(p);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshStandardMaterial({ color: '#4a3a5a', roughness: 0.8 })); f.scale.set(1, 0.5, 1.3); f.position.set(0.22 * s, 0.06, 0.08); g.add(f); g.userData['foot' + s] = f;
  }
  g.userData.body = body;
  return g;
}

export function buildEnemies(){
  HOMES.forEach(([x, z], i) => {
    const y = supportBelow(x, z, 0.4, 50).h; if (y < -100) return;
    const m = model(COLORS[i % COLORS.length]); m.position.set(x, y, z); game.scene.add(m);
    enemies.push({ home: new THREE.Vector3(x, y, z), pos: new THREE.Vector3(x, y, z), vy: 0, ground: true, dir: rnd() * 6.28, target: new THREE.Vector3(x, y, z), t: rnd() * 3, cool: 0, alive: true, back: 0, m, squash: 0 });
  });
}

export function updateEnemies(dt, t, P, PH){
  for (const e of enemies) {
    if (!e.alive) {
      e.back -= dt; e.m.scale.y = Math.max(0.01, e.m.scale.y - dt * 6);
      if (e.back <= 0 && e.pos.distanceTo(P.pos) > 10) { e.alive = true; e.pos.copy(e.home); e.m.visible = true; e.m.scale.setScalar(1); burst(e.pos, '#ffffff', 10, 2, 1); }
      if (e.m.scale.y < 0.05) e.m.visible = false;
      continue;
    }
    // comportement : se promener autour de chez soi, foncer quand le Voyageur approche
    const toP = new THREE.Vector3(P.pos.x - e.pos.x, 0, P.pos.z - e.pos.z), dP = toP.length();
    e.cool = Math.max(0, e.cool - dt);
    const chase = game.mode === 'play' && e.cool <= 0 && dP < 6 && Math.abs(P.pos.y - e.pos.y) < 2 && !P.swim;
    e.t -= dt;
    if (!chase && e.t <= 0) { e.t = 1.5 + rnd() * 2; const a = rnd() * 6.28, r = rnd() * 4; e.target.set(e.home.x + Math.cos(a) * r, 0, e.home.z + Math.sin(a) * r); }
    const goal = chase ? toP : new THREE.Vector3(e.target.x - e.pos.x, 0, e.target.z - e.pos.z);
    const dist = goal.length(), speed = chase ? 2.4 : 1.2;
    if (dist > 0.2) {
      e.dir += angleDiff(e.dir, Math.atan2(goal.x, goal.z)) * Math.min(1, dt * 6);
      const nx = e.pos.x + Math.sin(e.dir) * speed * dt, nz = e.pos.z + Math.cos(e.dir) * speed * dt;
      const s = supportBelow(nx, nz, 0.4, e.pos.y + 0.5);
      if (s.h > -100 && Math.abs(s.h - e.pos.y) < 0.6 && waterAt(nx, nz) === null && !blocked(nx, nz, e.pos.y) && Math.hypot(nx - e.home.x, nz - e.home.z) < 9) { e.pos.x = nx; e.pos.z = nz; }
      else e.t = 0;
    }
    // petits bonds
    const g = supportBelow(e.pos.x, e.pos.z, 0.4, e.pos.y + 0.5).h;
    if (e.ground && (chase ? rnd() < dt * 1.5 : rnd() < dt * 0.4)) { e.vy = 4.5; e.ground = false; }
    e.vy -= 22 * dt; e.pos.y += e.vy * dt;
    if (e.pos.y <= g) { if (!e.ground) e.squash = 0.5; e.pos.y = g; e.vy = 0; e.ground = true; }
    // animation
    e.squash = Math.max(0, e.squash - dt * 3);
    const wob = prefs.reduce ? 0 : Math.sin(t * 10 + e.home.x) * 0.06;
    e.m.position.copy(e.pos); e.m.rotation.y = e.dir;
    e.m.userData.body.scale.set(1 + e.squash * 0.3 + wob, 1 - e.squash * 0.35 - wob, 1 + e.squash * 0.3 + wob);
    e.m.userData['foot-1'].position.z = 0.08 + Math.sin(t * 12) * 0.08; e.m.userData['foot1'].position.z = 0.08 - Math.sin(t * 12) * 0.08;

    // contact avec le Voyageur
    if (game.mode !== 'play') continue;
    const dx = P.pos.x - e.pos.x, dz = P.pos.z - e.pos.z, dh = Math.hypot(dx, dz), dy = P.pos.y - e.pos.y;
    if (dh > 0.85 || dy > R * 2 + 0.1 || dy < -PH) continue;
    if ((P.vy < 0 && dy > R * 0.9) || P.pound === 2) {          // écrasée par au-dessus
      e.alive = false; e.back = 25;
      P.vy = P.pound === 2 ? 6 : 11; P.pound = 0; P.onGround = false; P.jumps = 1; P.cut = false;
      burst(e.pos.clone().setY(e.pos.y + R), '#ffffff', 22, 4, 2); dust(e.pos, 8); sfx('stomp');
      popCoin(e.pos.x, e.pos.y + 1.2, e.pos.z); setTimeout(() => popCoin(e.pos.x, e.pos.y + 1.2, e.pos.z), 180);
      progress.bouboules = (progress.bouboules || 0) + 1; saveProgress();
      emit('enemy:stomp', progress.bouboules);
    } else if (P.hurtT <= 0) {                                    // de côté : le Voyageur est repoussé
      const k = 1 / Math.max(0.1, dh);
      P.vel.set(dx * k * 9, 0, dz * k * 9); P.vy = 6; P.onGround = false; P.lock = 0.3; P.hurtT = 1.2;
      sfx('hurt'); emit('shake', 0.4);
      e.cool = 1.6; e.t = 1.6; e.target.set(e.pos.x - dx * k * 3, 0, e.pos.z - dz * k * 3); e.vy = 4; e.ground = false;   // la Bouboule recule aussi
      if (!hinted) { hinted = true; emit('hint', 'bouboule'); }
    }
  }
}
