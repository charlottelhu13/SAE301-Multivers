/* Pouvoirs du Voyageur : quatre orbes à trouver sur l'île (Ressort, Pilonnage, Turbo, Plume) */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { DATA } from '../data.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { progress, saveProgress } from '../core/store.js';
import { groundAt } from '../world/terrain.js';
import { addCyl } from '../world/colliders.js';
import { M } from '../world/materials.js';
import { T, powerIcon } from '../world/textures.js';
import { burst } from './effects.js';

export const powers = [];
export const hasPower = id => progress.pouvoirs.includes(id);

export function buildPowers(){
  for (const d of DATA.pouvoirs) {
    const y = groundAt(d.x, d.z), g = new THREE.Group(); g.position.set(d.x, y, d.z); game.scene.add(g);
    // socle de pierre cerclé de la couleur du pouvoir
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 0.7, 24), M.stone); base.position.y = 0.35; base.castShadow = base.receiveShadow = true; g.add(base);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.06, 8, 32), new THREE.MeshStandardMaterial({ color: d.couleur, emissive: d.couleur, emissiveIntensity: 0.8 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.7; g.add(ring);
    addCyl(d.x, d.z, 0.85, y, y + 0.7);
    // orbe translucide avec l'icône du pouvoir
    const orb = new THREE.Group(); orb.position.y = 1.75; g.add(orb);
    orb.add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 20), new THREE.MeshPhysicalMaterial({ color: d.couleur, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.45, emissive: d.couleur, emissiveIntensity: 0.35, depthWrite: false })));
    const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: powerIcon(d.id, d.couleur), transparent: true, depthWrite: false })); icon.scale.setScalar(0.62); orb.add(icon);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: d.couleur, transparent: true, opacity: 0.5, depthWrite: false })); glow.scale.setScalar(2.4); orb.add(glow);
    const p = { ...d, g, orb, got: hasPower(d.id), t: Math.random() * 6, at: new THREE.Vector3(d.x, y + 1.75, d.z) };
    orb.visible = !p.got;
    powers.push(p);
  }
  emit('powers');
}

export function updatePowers(dt, P, PH){
  for (const p of powers) {
    if (p.got) continue;
    p.t += dt; p.orb.position.y = 1.75 + Math.sin(p.t * 2) * 0.15; p.orb.rotation.y += dt;
    const dx = p.at.x - P.pos.x, dz = p.at.z - P.pos.z, y = p.g.position.y + p.orb.position.y;
    if (dx * dx + dz * dz < 2.0 && y > P.pos.y - 0.4 && y < P.pos.y + PH + 0.7) {
      p.got = true; p.orb.visible = false;
      if (!progress.pouvoirs.includes(p.id)) { progress.pouvoirs.push(p.id); saveProgress(); }
      burst(p.at, p.couleur, 40, 6, 2); sfx('power');
      emit('power:get', p); emit('powers');
    }
  }
}
