/* La mer autour de l'île : une grande surface turquoise avec des reflets qui dérivent et une écume
   qui ourle la plage. On peut s'y baigner (nage et plongée). */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { T } from './textures.js';
import { SEA, groundAt, edgeRadius } from './terrain.js';

export const GEYSER = { x: 1e5, z: 1e5, r: 0, v: 0 };      // pas de geyser sur cette île
export const SWIM_LIMIT = 92;                               // au-delà, le courant ramène vers l'île
let surface, foam;

/** niveau de l'eau sous (x, z), ou null sur la terre ferme */
export const waterAt = (x, z) => groundAt(x, z) < SEA - 0.02 ? SEA : null;

export function buildWater(){
  const S = game.scene;
  const cau = T.caustic.clone(); cau.repeat.set(130, 130); cau.needsUpdate = true;
  surface = new THREE.Mesh(new THREE.CircleGeometry(420, 96).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({
    color: '#2fc4d6', roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.74, emissive: '#d8fbff', emissiveMap: cau, emissiveIntensity: 0.2, depthWrite: false
  }));
  surface.position.y = SEA; surface.renderOrder = 2; S.add(surface);
  // écume : un anneau qui suit le contour de l'île au niveau de la mer
  const N = 240, pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const th = i / N * Math.PI * 2, r = edgeRadius(th);
    for (const k of [-0.9, 0.5]) pos.push(Math.cos(th) * (r + k), SEA + 0.03, Math.sin(th) * (r + k));
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setIndex(idx);
  foam = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
  foam.renderOrder = 3; S.add(foam);
}

export function updateWater(dt, t, still){
  if (!surface) return;
  const m = surface.material.emissiveMap; m.offset.x = t * 0.01; m.offset.y = Math.sin(t * 0.2) * 0.03;
  foam.material.opacity = 0.4 + Math.sin(t * 1.4) * 0.18;
  foam.position.y = still ? 0 : Math.sin(t * 1.4) * 0.03;
}
