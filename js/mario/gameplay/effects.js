/* Effets visuels : étincelles, poussière, onde de choc, éclats de brique */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { prefs } from '../core/store.js';
import { T } from '../world/textures.js';
import { M } from '../world/materials.js';
import { rr } from '../core/utils.js';

class Particles {
  constructor(n, map, additive){
    this.n = n; this.i = 0;
    this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 3); this.vel = new Float32Array(n * 3);
    this.life = new Float32Array(n); this.max = new Float32Array(n); this.grav = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.mat = new THREE.PointsMaterial({ map, size: 0.5, vertexColors: true, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, opacity: additive ? 1 : 0.85 });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; this.geo = g;
    for (let k = 0; k < n; k++) this.pos[k * 3 + 1] = -9999;
    game.scene.add(this.pts);
  }
  emit(p, v, color, life, grav){
    const k = this.i = (this.i + 1) % this.n, c = new THREE.Color(color);
    this.pos.set([p.x, p.y, p.z], k * 3); this.vel.set([v.x, v.y, v.z], k * 3); this.col.set([c.r, c.g, c.b], k * 3);
    this.life[k] = life; this.max[k] = life; this.grav[k] = grav;
  }
  update(dt){
    for (let k = 0; k < this.n; k++) {
      if (this.life[k] <= 0) continue;
      this.life[k] -= dt;
      if (this.life[k] <= 0) { this.pos[k * 3 + 1] = -9999; continue; }
      this.vel[k * 3 + 1] -= this.grav[k] * dt;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      const f = Math.min(1, this.life[k] / this.max[k] * 2.5); for (let a = 0; a < 3; a++) this.col[k * 3 + a] *= 0.985 + 0.015 * f;
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.color.needsUpdate = true;
  }
}

let sparks, puffs, stars;
const rings = [], debris = [];
const ringGeo = new THREE.RingGeometry(0.8, 1.0, 40); ringGeo.rotateX(-Math.PI / 2);
const debrisGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
const V = new THREE.Vector3();

export function initEffects(){ sparks = new Particles(500, T.spark, true); puffs = new Particles(260, T.glow, false); stars = new Particles(1200, T.spark, true); stars.mat.size = 1.7; }

const lite = () => prefs.reduce || prefs.quality !== 'qualite';

/** gerbe d'étincelles colorées */
export function burst(p, color = '#ffe680', n = 18, speed = 4, up = 2){
  for (let i = 0; i < (lite() ? n >> 1 : n); i++) { V.set(rr(-1, 1), rr(-0.2, 1), rr(-1, 1)).normalize().multiplyScalar(speed * rr(0.4, 1)); V.y += up; sparks.emit(p, V, color, rr(0.4, 0.9), 6); }
}
/** feu d'artifice : sphère d'étincelles qui retombent lentement */
export function firework(p, color, n = 90, speed = 8){
  const c2 = new THREE.Color(color).offsetHSL(0.08, 0, 0.15);
  for (let i = 0; i < (lite() ? n >> 1 : n); i++) { V.set(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize().multiplyScalar(speed * rr(0.75, 1)); stars.emit(p, V, i % 3 ? color : c2, rr(1.1, 1.8), 3.2); }
}
/** traînée d'une fusée qui monte */
export function trail(p, color){ V.set(rr(-0.3, 0.3), rr(-1.5, -0.5), rr(-0.3, 0.3)); stars.emit(p, V, color, 0.45, 1); }
/** petit nuage de poussière au sol */
export function dust(p, n = 8, color = '#ffffff'){
  for (let i = 0; i < n; i++) { const a = rr(0, 6.283); V.set(Math.cos(a) * rr(1, 2.5), rr(0.3, 1.2), Math.sin(a) * rr(1, 2.5)); puffs.emit(p, V, color, rr(0.35, 0.6), 1.5); }
}
/** onde de choc au sol (pilonnage) */
export function shockwave(p, color = '#ffffff'){
  const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
  m.position.copy(p); m.position.y += 0.06; game.scene.add(m); rings.push({ m, t: 0 });
}
/** éclats d'une brique cassée */
export function shatter(p){
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(debrisGeo, M.brick); m.position.copy(p).add(V.set(rr(-0.4, 0.4), rr(-0.2, 0.4), rr(-0.4, 0.4)));
    m.castShadow = true; game.scene.add(m);
    debris.push({ m, v: new THREE.Vector3(rr(-4, 4), rr(4, 9), rr(-4, 4)), r: new THREE.Vector3(rr(-9, 9), rr(-9, 9), rr(-9, 9)), t: 0 });
  }
  dust(p, 10, '#f3c79a');
}

export function updateEffects(dt){
  sparks.update(dt); puffs.update(dt); stars.update(dt);
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i]; r.t += dt; const k = r.t / 0.45;
    r.m.scale.setScalar(1 + k * 4.5); r.m.material.opacity = 0.85 * (1 - k);
    if (k >= 1) { game.scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1); }
  }
  for (let i = debris.length - 1; i >= 0; i--) {
    const d = debris[i]; d.t += dt; d.v.y -= 28 * dt; d.m.position.addScaledVector(d.v, dt);
    d.m.rotation.x += d.r.x * dt; d.m.rotation.y += d.r.y * dt; d.m.scale.setScalar(Math.max(0.01, 1 - d.t / 1.2));
    if (d.t > 1.2) { game.scene.remove(d.m); debris.splice(i, 1); }
  }
}
