/* L'eau de l'île-plage : lagon turquoise où l'on nage, écume du rivage, geyser qui propulse, cascade dans les nuages */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { T } from './textures.js';
import { LAGOON, HB, groundAt } from './terrain.js';

export const GEYSER = { x: LAGOON.x, z: LAGOON.z, r: 1.3, v: 22 };
const SHORE = 7.9;                                   // rayon où le sable sort de l'eau
let surface, foam, column, spray, fall, mist;

/** niveau de l'eau sous (x, z), ou null hors du lagon */
export function waterAt(x, z){
  return Math.hypot(x - LAGOON.x, z - LAGOON.z) < SHORE + 0.3 && groundAt(x, z) < LAGOON.y ? LAGOON.y : null;
}

export function buildWater(){
  const S = game.scene;
  // surface : turquoise brillant avec des reflets qui dérivent (en émission, donc ils brillent un peu)
  const cau = T.caustic.clone(); cau.repeat.set(3, 3); cau.needsUpdate = true;
  surface = new THREE.Mesh(new THREE.CircleGeometry(SHORE + 1.4, 64).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({
    color: '#3fd4e0', roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.72, emissive: '#d8fbff', emissiveMap: cau, emissiveIntensity: 0.45, depthWrite: false
  }));
  surface.position.set(LAGOON.x, LAGOON.y, LAGOON.z); surface.renderOrder = 2; S.add(surface);
  // écume au bord
  foam = new THREE.Mesh(new THREE.RingGeometry(SHORE - 0.35, SHORE + 0.15, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, depthWrite: false }));
  foam.position.set(LAGOON.x, LAGOON.y + 0.02, LAGOON.z); foam.renderOrder = 3; S.add(foam);
  // geyser : colonne d'eau qui défile + gerbe au sommet + socle de rochers
  const st = T.stream.clone(); st.repeat.set(2, 1); st.needsUpdate = true;
  column = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.95, 3, 24, 1, true), new THREE.MeshBasicMaterial({ map: st, color: '#ffffff', transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
  column.position.set(GEYSER.x, LAGOON.y + 1.5, GEYSER.z); S.add(column);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 3, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#8ff0ff', transparent: true, opacity: 0.55, depthWrite: false }));
  column.add(core);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.7, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7, depthWrite: false }));
  ring.position.set(GEYSER.x, LAGOON.y + 0.03, GEYSER.z); ring.renderOrder = 3; S.add(ring); column.userData.ring = ring;
  const rock = new THREE.MeshStandardMaterial({ color: '#8a8f9a', roughness: 0.9 });
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + (i % 3) * 0.12, 0), rock); r.position.set(GEYSER.x + Math.cos(a) * 1.5, LAGOON.y - 0.15, GEYSER.z + Math.sin(a) * 1.5); r.rotation.set(i, i * 2, 0); S.add(r); }
  const n = 140, sp = new Float32Array(n * 3), sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  spray = new THREE.Points(sg, new THREE.PointsMaterial({ map: T.glow, color: '#ffffff', size: 0.7, transparent: true, depthWrite: false }));
  spray.position.set(GEYSER.x, LAGOON.y, GEYSER.z); spray.userData.seed = Array.from({ length: n }, (_, i) => [i / n * 6.283 * 7, 0.6 + (i * 37 % 10) / 20, (i * 13 % n) / n]); S.add(spray);
  // cascade qui tombe de la pointe est de l'île-plage dans la mer de nuages
  const fs = T.stream.clone(); fs.repeat.set(3, 4); fs.needsUpdate = true;
  fall = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 26, 1, 1), new THREE.MeshBasicMaterial({ map: fs, color: '#d6fbff', transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
  fall.position.set(64.3, -12.6, 22); fall.rotation.y = Math.PI / 2; S.add(fall);
  const spring = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32).rotateX(-Math.PI / 2), surface.material);
  spring.position.set(62.4, HB(62.4, 22) + 0.05, 22); S.add(spring);
  mist = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: '#ffffff', transparent: true, opacity: 0.6, depthWrite: false }));
  mist.scale.set(9, 5, 1); mist.position.set(64.5, -24, 22); S.add(mist);
}

export function updateWater(dt, t, still){
  if (!surface) return;
  const m = surface.material.emissiveMap; m.offset.x = t * 0.02; m.offset.y = Math.sin(t * 0.3) * 0.05;
  foam.material.opacity = 0.45 + Math.sin(t * 1.6) * 0.15; foam.scale.setScalar(1 + Math.sin(t * 1.6) * 0.008);
  column.material.map.offset.y = -t * 1.6; fall.material.map.offset.y = t * 1.2;
  const pulse = 1 + (still ? 0 : Math.sin(t * 2.4) * 0.15); column.scale.set(1, pulse, 1); column.position.y = LAGOON.y + 1.5 * pulse;
  column.userData.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.08);
  const p = spray.geometry.attributes.position, seed = spray.userData.seed;
  for (let i = 0; i < seed.length; i++) { const [a, s, ph] = seed[i], k = (t * 0.8 + ph) % 1; p.setXYZ(i, Math.cos(a) * k * 1.6 * s, 3 * pulse + 2.2 * k * s - 4 * k * k, Math.sin(a) * k * 1.6 * s); }
  p.needsUpdate = true;
}
