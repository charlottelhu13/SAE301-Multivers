/* Balises de voyage : des mâts à fanion à réveiller en les touchant.
   Une balise réveillée devient une destination de voyage rapide (bouton « Voyage » ou touche T). */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { prefs, progress, saveProgress } from '../core/store.js';
import { supportBelow, addCyl } from '../world/colliders.js';
import { M } from '../world/materials.js';
import { T, canvasTex, star } from '../world/textures.js';
import { burst, dust } from './effects.js';

/** destinations : position du mât et direction de regard à l'arrivée */
export const FLAGS = [
  { id: 'arrivee', nom: 'L’arche du boulevard', x: 2.4, z: 35.6, face: Math.PI, couleur: '#f7e528', ax: 0, az: 37 },
  { id: 'rondpoint', nom: 'Le rond-point', x: 6.4, z: 7.4, face: Math.PI, couleur: '#fe98c1' },
  { id: 'agence', nom: 'Devant l’Agence', x: 9.6, z: -25.5, face: Math.PI, couleur: '#e22384' },
  { id: 'toit', nom: 'Sur le toit de l’Agence', x: -6.4, z: -31.6, face: Math.PI, couleur: '#c96bff', ax: -4.5, az: -32.5 },
  { id: 'port', nom: 'Le port', x: 3.4, z: 39.4, face: 0, couleur: '#55873a', ax: 0, az: 40.5 }
];
progress.balises ||= [];
export const isOn = f => progress.balises.includes(f.id);

const pennantTex = color => canvasTex(128, (x, S) => {
  x.clearRect(0, 0, S, S);
  x.beginPath(); x.moveTo(0, 8); x.lineTo(S - 4, S / 2); x.lineTo(0, S - 8); x.closePath();
  x.fillStyle = color; x.fill(); x.lineWidth = 6; x.strokeStyle = 'rgba(42,34,51,0.85)'; x.stroke();
  star(x, S * 0.3, S / 2, 22, 10); x.fillStyle = '#ffffff'; x.fill();
});
let greyTex = null;

export function buildFlags(){
  greyTex = pennantTex('#b8b2bf');
  for (const f of FLAGS) {
    const y = supportBelow(f.x, f.z, 0.2, 50).h, g = new THREE.Group(); g.position.set(f.x, y, f.z); g.rotation.y = f.face; game.scene.add(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.25, 16), M.stone); base.position.y = 0.12; base.castShadow = base.receiveShadow = true; g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.6, 10), new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.3, metalness: 0.2 })); pole.position.y = 1.4; pole.castShadow = true; g.add(pole);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), new THREE.MeshStandardMaterial({ color: f.couleur, emissive: f.couleur, emissiveIntensity: 0.4 })); knob.position.y = 2.75; g.add(knob);
    const onTex = pennantTex(f.couleur);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.65, 8, 1), new THREE.MeshStandardMaterial({ map: greyTex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 }));
    flag.geometry.translate(0.475, 0, 0); flag.castShadow = true; g.add(flag);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: f.couleur, transparent: true, opacity: 0, depthWrite: false })); glow.position.y = 2.75; glow.scale.setScalar(1.6); g.add(glow);
    addCyl(f.x, f.z, 0.36, y, y + 0.25);
    Object.assign(f, { y, g, flag, glow, onTex, h: isOn(f) ? 2.35 : 0.75, t: Math.random() * 6, base: flag.geometry.attributes.position.array.slice() });
    if (isOn(f)) { flag.material.map = onTex; glow.material.opacity = 0.5; }
    flag.position.y = f.h;
  }
}

function wake(f){
  progress.balises.push(f.id); saveProgress();
  f.flag.material.map = f.onTex; f.flag.material.needsUpdate = true;
  burst(f.g.position.clone().setY(f.y + 2.4), f.couleur, 30, 4, 3); dust(f.g.position, 8);
  sfx('flag'); emit('flag:on', f);
}

export function updateFlags(dt, t, P){
  for (const f of FLAGS) {
    f.t += dt;
    // le fanion monte en haut du mât une fois la balise réveillée, et ondule au vent
    const top = isOn(f) ? 2.35 : 0.75; f.h += (top - f.h) * Math.min(1, dt * 3); f.flag.position.y = f.h;
    if (!prefs.reduce) f.g.rotation.y = f.face + Math.sin(f.t * 0.7) * 0.35;   // le vent tourne un peu
    f.glow.material.opacity += ((isOn(f) ? 0.45 + Math.sin(f.t * 3) * 0.12 : 0) - f.glow.material.opacity) * Math.min(1, dt * 4);
    if (!prefs.reduce) {
      const p = f.flag.geometry.attributes.position, a = p.array;
      for (let i = 0; i < p.count; i++) { const x = f.base[i * 3]; a[i * 3 + 2] = Math.sin(x * 5 - f.t * 6) * 0.08 * x; }
      p.needsUpdate = true;
    }
    if (game.mode !== 'play' || isOn(f)) continue;
    const dx = P.pos.x - f.x, dz = P.pos.z - f.z;
    if (dx * dx + dz * dz < 1.0 && P.pos.y > f.y - 0.5 && P.pos.y < f.y + 2.8) wake(f);
  }
}

/** point d'arrivée juste à côté du mât, face à la direction prévue */
export function landing(f){
  const x = f.ax ?? f.x - Math.cos(f.face) * 1.4, z = f.az ?? f.z + Math.sin(f.face) * 1.4;
  return { x, y: supportBelow(x, z, 0.32, f.y + 1).h, z, face: f.face };
}
