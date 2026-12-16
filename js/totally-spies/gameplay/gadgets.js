/* Gadgets : douze gadgets d'espionne à collecter, chacun avec un fait rare et sourcé sur la série.
   Six sont la récompense d'une mission réussie, quatre sont cachés en hauteur dans la ville,
   deux apparaissent après 30 diamants et après toutes les anecdotes.
   Les formes (rouge à lèvres, lunettes, poudrier…) sont dessinées par l'équipe : aucun visuel de la série n'est repris. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { DATA } from '../data.js';
import { on, emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { progress, saveProgress } from '../core/store.js';
import { T } from '../world/textures.js';
import { burst } from './effects.js';

export const gadgets = [];
progress.gadgets ||= []; progress.apparues ||= [];

/* ---------- formes des gadgets ---------- */
const mat = (c, ghost, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, metalness: 0.35, roughness: 0.25, emissive: c, emissiveIntensity: ghost ? 0.08 : 0.25, transparent: ghost, opacity: ghost ? 0.3 : 1, depthWrite: !ghost }, o));
const add = (g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.rotation.set(rx, ry, rz); k.castShadow = true; g.add(k); return k; };
const SHAPES = {
  rouge(g, c, gh){ const gold = mat('#e8c35a', gh, { metalness: 0.8 }); add(g, new THREE.CylinderGeometry(0.16, 0.16, 0.45, 20), gold, 0, -0.15, 0); add(g, new THREE.CylinderGeometry(0.12, 0.12, 0.3, 20), mat(c, gh), 0, 0.2, 0); add(g, new THREE.SphereGeometry(0.12, 16, 10, 0, 6.283, 0, 1.2), mat(c, gh), 0, 0.37, 0, 0.5); },
  lunettes(g, c, gh){ const f = mat(c, gh), lens = mat('#2a2233', gh, { metalness: 0.9, roughness: 0.05 }); for (const s of [-1, 1]) { add(g, new THREE.TorusGeometry(0.2, 0.04, 8, 24), f, s * 0.26, 0, 0); add(g, new THREE.CircleGeometry(0.19, 24), lens, s * 0.26, 0, 0.005); add(g, new THREE.BoxGeometry(0.04, 0.04, 0.5), f, s * 0.47, 0.02, -0.25); } add(g, new THREE.TorusGeometry(0.08, 0.03, 6, 12, Math.PI), f, 0, 0.05, 0); },
  sechoir(g, c, gh){ const m = mat(c, gh); add(g, new THREE.CylinderGeometry(0.2, 0.17, 0.55, 20), m, 0, 0.12, 0, 0, 0, Math.PI / 2); add(g, new THREE.CylinderGeometry(0.08, 0.1, 0.45, 12), m, 0.12, -0.22, 0); add(g, new THREE.TorusGeometry(0.15, 0.03, 8, 20), mat('#2a2233', gh), -0.3, 0.12, 0, 0, Math.PI / 2, 0); },
  poudrier(g, c, gh){ const m = mat(c, gh); add(g, new THREE.CylinderGeometry(0.32, 0.32, 0.1, 32), m, 0, -0.05, 0, Math.PI / 2); const lid = add(g, new THREE.CylinderGeometry(0.32, 0.32, 0.06, 32), m, 0, 0.27, -0.12, Math.PI / 2 - 0.9); add(g, new THREE.CircleGeometry(0.26, 32), mat('#cfe8ff', gh, { metalness: 1, roughness: 0 }), 0, 0.27, -0.08, -0.9 + Math.PI / 2 - Math.PI / 2); add(g, new THREE.TorusGeometry(0.33, 0.02, 6, 32), mat('#e8c35a', gh, { metalness: 0.8 }), 0, -0.05, 0.05); },
  parfum(g, c, gh){ add(g, new THREE.BoxGeometry(0.38, 0.42, 0.22), mat(c, gh, { transparent: true, opacity: gh ? 0.3 : 0.75 }), 0, -0.05, 0); add(g, new THREE.CylinderGeometry(0.05, 0.05, 0.1, 10), mat('#e8c35a', gh, { metalness: 0.8 }), 0, 0.2, 0); add(g, new THREE.SphereGeometry(0.1, 14, 10), mat('#ff9cc8', gh), 0, 0.31, 0); },
  montre(g, c, gh){ add(g, new THREE.TorusGeometry(0.25, 0.06, 10, 28), mat(c, gh), 0, 0, 0); add(g, new THREE.CylinderGeometry(0.17, 0.17, 0.08, 24), mat('#e8c35a', gh, { metalness: 0.8 }), 0, 0.27, 0, Math.PI / 2); add(g, new THREE.CircleGeometry(0.13, 24), mat('#1d2a40', gh, { emissive: '#3fb6e8', emissiveIntensity: 0.6 }), 0, 0.27, 0.045); },
  talon(g, c, gh){ const m = mat(c, gh), s = new THREE.Shape(); s.moveTo(-0.35, 0); s.lineTo(0.3, 0); s.quadraticCurveTo(0.38, 0.05, 0.36, 0.12); s.lineTo(-0.05, 0.18); s.quadraticCurveTo(-0.3, 0.5, -0.36, 0.42); s.lineTo(-0.35, 0); add(g, new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), m, 0, -0.15, -0.09); add(g, new THREE.CylinderGeometry(0.025, 0.035, 0.32, 8), m, -0.32, -0.3, 0); add(g, new THREE.TorusGeometry(0.07, 0.025, 8, 14), mat('#7ae0ff', gh), -0.33, -0.5, 0, Math.PI / 2); },
  boucles(g, c, gh){ for (const s of [-1, 1]) { add(g, new THREE.TorusGeometry(0.13, 0.025, 8, 20), mat('#e8c35a', gh, { metalness: 0.8 }), s * 0.18, 0.12, 0); add(g, new THREE.OctahedronGeometry(0.12), mat(c, gh, { metalness: 0.2, roughness: 0.05 }), s * 0.18, -0.12, 0); } },
  sac(g, c, gh){ const m = mat(c, gh); add(g, new THREE.BoxGeometry(0.55, 0.38, 0.22), m, 0, -0.08, 0); add(g, new THREE.TorusGeometry(0.17, 0.03, 8, 20, Math.PI), mat('#e8c35a', gh, { metalness: 0.8 }), 0, 0.11, 0); add(g, new THREE.BoxGeometry(0.12, 0.08, 0.04), mat('#e8c35a', gh, { metalness: 0.8 }), 0, 0.02, 0.12); },
  bracelet(g, c, gh){ add(g, new THREE.TorusGeometry(0.26, 0.06, 10, 28), mat('#e8c35a', gh, { metalness: 0.85 }), 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; add(g, new THREE.OctahedronGeometry(0.06), mat(c, gh), Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0.06); } },
  brosse(g, c, gh){ const m = mat(c, gh); add(g, new THREE.CylinderGeometry(0.2, 0.2, 0.08, 24), m, 0, 0.15, 0, Math.PI / 2); add(g, new THREE.CylinderGeometry(0.05, 0.06, 0.45, 10), m, 0, -0.2, 0); for (let i = 0; i < 9; i++) add(g, new THREE.CylinderGeometry(0.015, 0.015, 0.08, 4), mat('#ffffff', gh), (i % 3 - 1) * 0.1, 0.15 + (Math.floor(i / 3) - 1) * 0.1, 0.07, Math.PI / 2); }
};
function gadgetMesh(d, ghost){
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  (SHAPES[d.modele] || SHAPES.poudrier)(inner, d.couleur, ghost);
  inner.scale.setScalar(1.25);
  if (!ghost) {
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: d.couleur, transparent: true, opacity: 0.55, depthWrite: false })); glow.scale.setScalar(2.4); g.add(glow); g.userData.glow = glow;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.025, 6, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 })); ring.rotation.x = Math.PI / 2; ring.position.y = -0.55; g.add(ring); g.userData.ring = ring;
  }
  g.userData.inner = inner;
  return g;
}

/** position d'un gadget de mission : au-dessus du contact quand la mission est réussie (fournie par contacts.js) */
let anchorOf = () => null;
export const setAnchor = fn => { anchorOf = fn; };

export function buildGadgets(){
  for (const d of DATA.gadgets) {
    const got = progress.gadgets.includes(d.id), shown = d.condition === 'toujours' || progress.apparues.includes(d.id);
    const m = { ...d, got, state: got ? 'got' : shown ? 'shown' : 'wait', rest: new THREE.Vector3(d.x, d.y, d.z), t: Math.random() * 6 };
    m.obj = gadgetMesh(d, got); m.obj.position.copy(m.rest);
    m.obj.visible = m.state === 'shown' || (got && shown);
    game.scene.add(m.obj); gadgets.push(m);
  }
  on('coins', n => { if (n >= 30) reveal(find('pieces:30')); });
  on('anecdotes:all', () => reveal(find('anecdotes')));
  on('contact:ok', h => reveal(find('contact:' + h.id)));
  emit('gadgets', count());
}
const find = cond => gadgets.find(m => m.condition === cond);
export const count = () => ({ got: gadgets.filter(m => m.got).length, total: gadgets.length });

/** fait apparaître un gadget (il monte depuis son point de départ) */
export function reveal(m, instant = false){
  if (!m || m.state !== 'wait') return;
  const a = m.condition.startsWith('contact:') ? anchorOf(m.condition.slice(8)) : null;
  if (a) { m.rest.copy(a).y += 2.4; m.depart = [a.x, a.y + 1.2, a.z]; }
  m.state = 'shown'; m.obj.visible = true; m.obj.position.copy(m.rest);
  if (!progress.apparues.includes(m.id)) { progress.apparues.push(m.id); saveProgress(); }
  if (!instant && m.depart) { m.anim = { from: new THREE.Vector3(...m.depart), t: 0 }; m.obj.position.copy(m.anim.from); }
  sfx('appear'); burst(m.obj.position, m.couleur, 24, 4, 2);
  emit('gadget:appear', m);
}

export function updateGadgets(dt, t, P, PH){
  for (const m of gadgets) {
    if (!m.obj.visible) continue;
    m.t += dt;
    const inner = m.obj.userData.inner;
    if (m.fly) { // le gadget s'envole après la collecte
      m.fly += dt; m.obj.position.y += dt * 4; inner.rotation.y += dt * 14; m.obj.scale.setScalar(Math.max(0.01, 1 - m.fly / 0.9));
      if (m.fly > 0.9) { m.obj.visible = false; m.fly = 0; }
      continue;
    }
    if (m.anim) { m.anim.t += dt; const k = Math.min(1, m.anim.t / 1.3), e = 1 - Math.pow(1 - k, 3); m.obj.position.lerpVectors(m.anim.from, m.rest, e); if (k >= 1) m.anim = null; }
    else m.obj.position.y = m.rest.y + Math.sin(m.t * 2) * 0.12;
    inner.rotation.y += dt * (m.state === 'got' ? 0.6 : 1.8);
    if (m.obj.userData.ring) m.obj.userData.ring.scale.setScalar(1 + Math.sin(m.t * 3) * 0.08);
    if (m.obj.userData.glow) m.obj.userData.glow.material.opacity = 0.45 + Math.sin(m.t * 3) * 0.12;
    if (m.state !== 'shown' || m.anim) continue;
    const dx = m.obj.position.x - P.pos.x, dz = m.obj.position.z - P.pos.z, y = m.obj.position.y;
    if (dx * dx + dz * dz < 1.2 && y > P.pos.y - 0.6 && y < P.pos.y + PH + 0.9) collect(m);
  }
}

function collect(m){
  m.state = 'got'; m.got = true; m.fly = 0.0001;
  if (!progress.gadgets.includes(m.id)) { progress.gadgets.push(m.id); saveProgress(); }
  burst(m.obj.position, m.couleur, 40, 6, 3); burst(m.obj.position, '#ffffff', 20, 4, 2);
  sfx('moon');
  emit('gadget:get', m); emit('gadgets', count());
}

/** au chargement : les conditions déjà remplies font apparaître leur gadget sans animation */
export function checkGadgetConditions(anecdotesAllDone){
  if (game.coins >= 30) reveal(find('pieces:30'), true);
  if (anecdotesAllDone) reveal(find('anecdotes'), true);
  for (const id of progress.resolus) reveal(find('contact:' + id), true);
  // gadgets de mission déjà pris : leur fantôme flotte au-dessus du contact
  for (const m of gadgets) if (m.got && m.condition.startsWith('contact:')) {
    const a = anchorOf(m.condition.slice(8));
    if (a) { m.rest.copy(a).y += 2.4; m.obj.position.copy(m.rest); m.obj.visible = true; } else m.obj.visible = false;
  }
}
