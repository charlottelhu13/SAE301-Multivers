/* Lunes : dix objets à collecter, chacun avec un fait rare et sourcé.
   Le dessin (un croissant et une petite étoile) est original. Certaines lunes n'apparaissent qu'après une action. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { DATA } from '../data.js';
import { on, emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { progress, saveProgress } from '../core/store.js';
import { T } from '../world/textures.js';
import { burst } from './effects.js';

export const moons = [];
progress.apparues ||= [];

/* géométrie du croissant : deux cercles qui se coupent, plus une étoile à quatre branches */
function crescentGeo(){
  const R = 0.5, d = 0.28, r = 0.45, ix = (d * d + R * R - r * r) / (2 * d), iy = Math.sqrt(R * R - ix * ix);
  const a1 = Math.atan2(iy, ix), b1 = Math.atan2(iy, ix - d);
  const s = new THREE.Shape(); s.absarc(0, 0, R, a1, Math.PI * 2 - a1, false); s.absarc(d, 0, r, -b1, b1, true);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 4, curveSegments: 40 });
  g.translate(0, 0, -0.08); g.rotateZ(-0.35); return g;
}
function starGeo(){
  const s = new THREE.Shape(), n = 4, R = 0.2, r = 0.07;
  for (let i = 0; i < n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n, d = i % 2 ? r : R; i ? s.lineTo(Math.cos(a) * d, Math.sin(a) * d) : s.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2 });
  g.translate(0.36, 0.12, -0.04); return g;
}
const CG = crescentGeo(), SG = starGeo();

function moonMesh(color, ghost){
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.22, emissive: color, emissiveIntensity: ghost ? 0.1 : 0.55, transparent: ghost, opacity: ghost ? 0.28 : 1, depthWrite: !ghost });
  const c = new THREE.Mesh(CG, mat), s = new THREE.Mesh(SG, mat); c.castShadow = s.castShadow = !ghost;
  const inner = new THREE.Group(); inner.add(c, s); inner.scale.setScalar(1.3); g.add(inner);
  if (!ghost) { const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color, transparent: true, opacity: 0.55, depthWrite: false })); glow.scale.setScalar(2.6); g.add(glow); g.userData.glow = glow; }
  g.userData.inner = inner;
  return g;
}

export function buildMoons(){
  for (const d of DATA.lunes) {
    const got = progress.lunes.includes(d.id), shown = d.condition === 'toujours' || progress.apparues.includes(d.id);
    const m = { ...d, got, state: got ? 'got' : shown ? 'shown' : 'wait', rest: new THREE.Vector3(d.x, d.y, d.z), t: Math.random() * 6 };
    m.obj = moonMesh(d.couleur, got); m.obj.position.copy(m.rest); m.obj.visible = m.state !== 'wait' || got;
    if (got && !shown) m.obj.visible = progress.apparues.includes(d.id);
    game.scene.add(m.obj); moons.push(m);
  }
  // conditions d'apparition
  on('coins', n => { const m = find('pieces:30'); if (m && n >= 30) reveal(m); });
  on('block:hidden', () => reveal(find('bloc-cache')));
  on('pound:star', () => reveal(find('pilon')));
  on('brick:break', b => { if (b.special) reveal(find('briques')); });
  on('anecdotes:all', () => reveal(find('anecdotes')));
  on('tableaux:all', () => reveal(find('tableaux')));
  on('enemy:stomp', n => { if (n >= 5) reveal(find('bouboules:5')); });
  emit('moons', count());
}
const find = cond => moons.find(m => m.condition === cond);
export const count = () => ({ got: moons.filter(m => m.got).length, total: moons.length });

/** fait apparaître une lune (animation depuis son point de départ) */
export function reveal(m, instant = false){
  if (!m || m.state !== 'wait') return;
  m.state = 'shown'; m.obj.visible = true;
  if (!progress.apparues.includes(m.id)) { progress.apparues.push(m.id); saveProgress(); }
  if (!instant && m.depart) { m.anim = { from: new THREE.Vector3(...m.depart), t: 0 }; m.obj.position.copy(m.anim.from); }
  sfx('appear'); burst(m.obj.position, m.couleur, 24, 4, 2);
  emit('moon:appear', m);
}

export function updateMoons(dt, t, P, PH){
  for (const m of moons) {
    if (!m.obj.visible) continue;
    m.t += dt;
    const inner = m.obj.userData.inner;
    if (m.fly) { // la lune s'envole vers le haut après la collecte
      m.fly += dt; m.obj.position.y += dt * 4; inner.rotation.y += dt * 14; m.obj.scale.setScalar(Math.max(0.01, 1 - m.fly / 0.9));
      if (m.fly > 0.9) { m.obj.visible = false; m.fly = 0; }
      continue;
    }
    if (m.anim) { m.anim.t += dt; const k = Math.min(1, m.anim.t / 1.3), e = 1 - Math.pow(1 - k, 3); m.obj.position.lerpVectors(m.anim.from, m.rest, e); if (k >= 1) m.anim = null; }
    else m.obj.position.y = m.rest.y + Math.sin(m.t * 2) * 0.12;
    inner.rotation.y += dt * (m.state === 'got' ? 0.6 : 1.8);
    if (m.obj.userData.glow) m.obj.userData.glow.material.opacity = 0.45 + Math.sin(m.t * 3) * 0.12;
    if (m.state !== 'shown' || m.anim) continue;
    const dx = m.obj.position.x - P.pos.x, dz = m.obj.position.z - P.pos.z, y = m.obj.position.y;
    if (dx * dx + dz * dz < 1.1 && y > P.pos.y - 0.6 && y < P.pos.y + PH + 0.6) collect(m);
  }
}

function collect(m){
  m.state = 'got'; m.got = true; m.fly = 0.0001;
  if (!progress.lunes.includes(m.id)) { progress.lunes.push(m.id); saveProgress(); }
  burst(m.obj.position, m.couleur, 40, 6, 3); burst(m.obj.position, '#ffffff', 20, 4, 2);
  sfx('moon');
  emit('moon:get', m); emit('moons', count());
}

/** au chargement : les conditions déjà remplies font apparaître leur lune sans animation */
export function checkMoonConditions(anecdotesAllDone){
  if (game.coins >= 30) reveal(find('pieces:30'), true);
  if (anecdotesAllDone) reveal(find('anecdotes'), true);
  if ((progress.bouboules || 0) >= 5) reveal(find('bouboules:5'), true);
}
