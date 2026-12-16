/* Les contacts : six personnages originaux (dessinés par l'équipe) qui confient chacun une mission.
   Une bulle au-dessus de leur tête montre la mission : objet volé, déguisement, caméras, escorte, code d'accès.
   Réussir une mission fait apparaître un gadget. Les objets se trouvent dans la ville ou s'achètent aux kiosques.
   Style : silhouettes fines, grands yeux, aplats de couleur (ombrage en 3 tons). Aucun personnage de la série n'est reproduit. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { DATA } from '../data.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { duck } from '../core/music.js';
import { prefs, progress, saveProgress } from '../core/store.js';
import { angleDiff, mulberry32 } from '../core/utils.js';
import { supportBelow, COL, overlapXZ } from '../world/colliders.js';
import { T, canvasTex, rrect } from '../world/textures.js';
import { PLACES } from '../world/ville.js';
import { setAnchor } from './gadgets.js';
import { burst } from './effects.js';

export const contacts = [];
export const items = [];                      // objets posés dans la ville (puce, sac)
progress.sac ||= []; progress.trouves ||= []; progress.etapes ||= {}; progress.resolus ||= [];
const rnd = mulberry32(2001);
const itemOf = id => DATA.objets_ville.find(o => o.id === id);

/* ---------- bulles de mission ---------- */
const ICON = {
  objet: (x, S) => { x.fillStyle = '#e22384'; x.font = '700 64px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', S / 2, S / 2 + 4); },
  tenue: (x, S) => { x.fillStyle = '#2a2233'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(S / 2 + s * 20, S / 2 + 2, 17, 12, 0, 0, 6.283); x.fill(); } x.fillRect(S / 2 - 6, S / 2 - 4, 12, 5); },
  cameras: (x, S) => { x.fillStyle = '#4a4566'; rrect(x, S / 2 - 30, S / 2 - 14, 46, 28, 6); x.fill(); x.beginPath(); x.moveTo(S / 2 + 14, S / 2 - 6); x.lineTo(S / 2 + 32, S / 2 - 16); x.lineTo(S / 2 + 32, S / 2 + 16); x.lineTo(S / 2 + 14, S / 2 + 6); x.fill(); x.fillStyle = '#ff2a55'; x.beginPath(); x.arc(S / 2 - 18, S / 2 - 3, 5, 0, 6.283); x.fill(); },
  escorte: (x, S) => { x.fillStyle = '#e22384'; x.beginPath(); x.moveTo(S / 2, S / 2 - 30); x.lineTo(S / 2 + 26, S / 2 - 20); x.lineTo(S / 2 + 22, S / 2 + 10); x.quadraticCurveTo(S / 2 + 12, S / 2 + 26, S / 2, S / 2 + 32); x.quadraticCurveTo(S / 2 - 12, S / 2 + 26, S / 2 - 22, S / 2 + 10); x.lineTo(S / 2 - 26, S / 2 - 20); x.closePath(); x.fill(); x.fillStyle = '#fff'; x.fillRect(S / 2 - 4, S / 2 - 16, 8, 30); x.fillRect(S / 2 - 15, S / 2 - 5, 30, 8); },
  code: (x, S) => { x.fillStyle = '#3fb6e8'; rrect(x, S / 2 - 30, S / 2 - 22, 60, 44, 8); x.fill(); x.fillStyle = '#fff'; x.font = '700 22px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('* * *', S / 2, S / 2 + 2); },
  ok: (x, S) => { x.strokeStyle = '#55873a'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(S / 2 - 22, S / 2 + 2); x.lineTo(S / 2 - 4, S / 2 + 20); x.lineTo(S / 2 + 26, S / 2 - 18); x.stroke(); }
};
const bubbleTex = kind => canvasTex(128, (x, S) => {
  x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(226,35,132,.9)'; x.lineWidth = 5;
  x.beginPath(); x.ellipse(S / 2, S / 2 - 8, 54, 44, 0, 0, 6.283); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(S / 2 - 22, S / 2 + 30); x.lineTo(S / 2 - 34, S - 4); x.lineTo(S / 2 - 6, S / 2 + 33); x.fill();
  x.save(); x.translate(0, -8); (ICON[kind] || ICON.objet)(x, S); x.restore();
});
const nameTex = (txt, c) => canvasTex(256, (x, S, h) => { x.fillStyle = c; rrect(x, 6, 6, S - 12, h - 12, 22); x.fill(); x.fillStyle = '#fff'; x.font = '700 36px "Libre Baskerville", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, S / 2, h / 2 + 2); }, { H: 64 });

/* ---------- personnages : silhouette fine, grands yeux brillants ---------- */
const HEAD_Y = 1.62;
const GRAD = (() => { const t = new THREE.DataTexture(new Uint8Array([110, 190, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = c => new THREE.MeshToonMaterial({ color: c, gradientMap: GRAD });
const TORSO = (() => {                                   // buste fin (profil tourné), taille marquée
  const pts = [[0, 0.78], [0.2, 0.8], [0.22, 0.92], [0.17, 1.08], [0.2, 1.26], [0.16, 1.36], [0.07, 1.4], [0, 1.41]].map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(pts, 22);
})();
function hairStyle(head, kind, mat){
  const add = (geo, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; head.add(m); return m; };
  const S = (r, w = 20, h = 14) => new THREE.SphereGeometry(r, w, h);
  const cap = add(new THREE.SphereGeometry(0.31, 26, 16, 0, 6.283, 0, 1.7), 0, 0.03, -0.02, 1.06, 1, 1.02); cap.rotation.x = -0.4;
  if (kind !== 'pique') { const fr = add(S(0.14), 0.05, 0.19, 0.2, 1.9, 0.5, 0.7); fr.rotation.set(0.5, 0, -0.25); }
  if (kind === 'queue') { const q = add(new THREE.ConeGeometry(0.13, 0.75, 12), 0, -0.2, -0.36); q.rotation.x = 2.75; add(new THREE.TorusGeometry(0.06, 0.025, 8, 14), 0, 0.12, -0.32).rotation.x = 1.2; }
  if (kind === 'chignon') { add(S(0.14), 0, 0.33, -0.12); }
  if (kind === 'carre') for (const s of [-1, 1]) add(S(0.14), s * 0.25, -0.1, -0.02, 0.6, 1.5, 1.15);
  if (kind === 'court') for (const s of [-1, 1]) add(S(0.06), s * 0.29, -0.03, 0.04, 0.6, 1.4, 0.8);
  if (kind === 'pique') for (let i = 0; i < 7; i++) { const a = (i / 6 - 0.5) * 2.2; const m = add(new THREE.ConeGeometry(0.08, 0.26, 10), Math.sin(a) * 0.21, 0.29 + Math.cos(a) * 0.03, 0.04 - Math.abs(a) * 0.04); m.rotation.set(0.45, 0, -a * 0.6); }
  if (kind === 'boucles') for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; add(S(0.085, 12, 10), Math.cos(a) * 0.25, 0.18 + Math.sin(i * 1.7) * 0.04, Math.sin(a) * 0.21 - 0.04); }
}
function makeContact(h){
  const g = new THREE.Group(), u = g.userData;
  const top = toon(h.couleur), skin = toon(h.peau), hair = toon(h.cheveux), pants = toon(h.blouse ? '#3a3550' : '#2c3150'), shoe = toon(h.couleur);
  const ink = new THREE.MeshBasicMaterial({ color: '#1d1726' }), white = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const torso = new THREE.Mesh(TORSO, h.blouse ? toon('#f7f8f4') : top); torso.castShadow = true; g.add(torso);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.03, 8, 22), toon(h.blouse ? h.couleur : '#2a2233')); belt.rotation.x = Math.PI / 2; belt.position.y = 0.9; g.add(belt);
  if (h.blouse) { const tee = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.3, 14), top); tee.position.set(0, 1.22, 0.05); g.add(tee); }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 10), skin); neck.position.y = 1.44; g.add(neck);
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(0.1 * s, 0.8, 0); g.add(leg); u['leg' + s] = leg;
    const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.55, 4, 10), pants); l.position.y = -0.36; leg.add(l);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), shoe); f.scale.set(0.85, 0.55, 1.55); f.position.set(0, -0.74, 0.05); f.castShadow = true; leg.add(f);
    const arm = new THREE.Group(); arm.position.set(0.22 * s, 1.32, 0); arm.rotation.z = 0.18 * s; g.add(arm); u['arm' + s] = arm;
    const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.42, 4, 10), h.blouse ? toon('#f7f8f4') : top); a.position.y = -0.25; arm.add(a);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), skin); hand.position.y = -0.52; arm.add(hand);
  }
  // tête
  const head = new THREE.Group(); head.position.y = HEAD_Y; g.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.28, 30, 22), skin); face.scale.set(0.95, 1.08, 0.95); face.castShadow = true; head.add(face);
  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), skin); chin.scale.set(1, 0.8, 0.9); chin.position.set(0, -0.15, 0.07); head.add(chin);
  hairStyle(head, h.coiffure || 'court', hair);
  const eyes = [];
  for (const s of [-1, 1]) {
    const eye = new THREE.Group(); eye.position.set(0.095 * s, 0.0, 0.245); eye.rotation.y = 0.35 * s; head.add(eye); eyes.push(eye);
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), white); w.scale.set(1, 1.35, 0.35); eye.add(w);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(h.couleur).lerp(new THREE.Color('#1d1726'), 0.45) })); iris.scale.set(1, 1.4, 0.4); iris.position.z = 0.012; eye.add(iris);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), ink); pupil.scale.set(1, 1.4, 0.4); pupil.position.z = 0.022; eye.add(pupil);
    const hl = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), white); hl.position.set(-0.012, 0.025, 0.03); eye.add(hl);
    const lash = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.009, 4, 12, Math.PI), ink); lash.scale.set(1, 1.3, 1); lash.position.set(0, 0.01, 0.018); eye.add(lash);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.06, 3, 6), toon(new THREE.Color(h.cheveux).lerp(new THREE.Color('#1d1726'), 0.4))); brow.rotation.z = Math.PI / 2 + 0.15 * s; brow.position.set(0.1 * s, 0.1, 0.25); brow.rotation.y = 0.35 * s; head.add(brow);
  }
  const mouthN = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI), new THREE.MeshBasicMaterial({ color: '#9a2c52' })); mouthN.position.set(0, -0.13, 0.25); mouthN.rotation.z = Math.PI; head.add(mouthN);
  const mouthH = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16, Math.PI, Math.PI), new THREE.MeshBasicMaterial({ color: '#8a2440' })); mouthH.position.set(0, -0.11, 0.252); mouthH.visible = false; head.add(mouthH);
  // lunettes noires d'agent (relevées sur le front quand la mission est réussie)
  let shades = null;
  if (h.lunettes || h.id === 'kai') {
    shades = new THREE.Group(); shades.position.set(0, 0.0, 0.27); head.add(shades);
    const lm = new THREE.MeshStandardMaterial({ color: '#1d1726', metalness: 0.9, roughness: 0.1 });
    for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.07, 18), lm); l.scale.set(1.2, 0.85, 1); l.position.x = 0.095 * s; l.rotation.y = 0.3 * s; shades.add(l); }
    shades.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.015, 0.01), lm));
    shades.visible = h.id !== 'kai';
  }
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.16, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.02; g.add(sh);
  const bubble = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTex(h.mission), transparent: true, depthWrite: false })); bubble.scale.setScalar(0.9); bubble.position.y = 2.65; g.add(bubble);
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: nameTex(h.nom, h.couleur), transparent: true, depthWrite: false })); tag.scale.set(1.0, 0.25, 1); tag.position.y = 2.12; g.add(tag);
  const rig = new THREE.Group(); [...g.children].forEach(c => rig.add(c)); g.add(rig);
  Object.assign(u, { rig, head, bubble, tag, eyes, mouthN, mouthH, shades, okTex: bubbleTex('ok'), blink: 1 + rnd() * 3, hop: 0 });
  return g;
}

/* objets posés : puce-mémoire (sur son socle) et sac à main (sur un toit) */
function makeItem(o){
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: o.couleur, metalness: 0.4, roughness: 0.3, emissive: o.couleur, emissiveIntensity: 0.3 });
  if (o.id === 'puce') {
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.32), new THREE.MeshStandardMaterial({ color: '#1d2a40', metalness: 0.5, roughness: 0.3 })));
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.14), mat); c.position.y = 0.05; g.add(c);
    for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.06), new THREE.MeshStandardMaterial({ color: '#e8c35a', metalness: 0.9 })); p.position.set(-0.16 + i * 0.065, 0, 0.18); g.add(p); }
    g.rotation.x = 0.5;
  } else {
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.36, 0.2), mat));
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20, Math.PI), new THREE.MeshStandardMaterial({ color: '#e8c35a', metalness: 0.8 })); handle.position.y = 0.18; g.add(handle);
  }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: o.couleur, transparent: true, opacity: 0.6, depthWrite: false })); glow.scale.setScalar(1.4); g.add(glow);
  g.position.set(o.x, o.y, o.z); return g;
}

const blocked = (x, z, y) => COL.some(c => !c.off && c.y0 < y + 0.9 && c.y1 > y + 0.3 && overlapXZ(c, x, z, 0.35));

export function buildContacts(){
  for (const d of DATA.contacts) {
    const y = supportBelow(d.x, d.z, 0.3, 1.5).h, m = makeContact(d); m.position.set(d.x, y, d.z); game.scene.add(m);
    const h = { ...d, m, pos: m.position, home: new THREE.Vector3(d.x, y, d.z), target: new THREE.Vector3(d.x, y, d.z), dir: rnd() * 6.28, t: rnd() * 3, walk: 0, mode: 'flane', ok: progress.resolus.includes(d.id) };
    contacts.push(h); refresh(h);
  }
  for (const o of DATA.objets_ville.filter(o => o.x !== undefined)) {
    if (progress.trouves.includes(o.id)) continue;
    const g = makeItem(o); game.scene.add(g); items.push({ o, g, t: rnd() * 6 });
  }
  setAnchor(id => contacts.find(h => h.id === id)?.pos.clone() || null);
}

/** met à jour la bulle, les lunettes et le sourire selon l'état de la mission */
function refresh(h){
  const u = h.m.userData;
  if (h.ok) { u.bubble.material.map = u.okTex; u.bubble.material.needsUpdate = true; u.bubble.scale.setScalar(0.6); }
  if (u.shades) { u.shades.visible = h.id === 'kai' ? h.ok : true; if (h.ok && h.id !== 'kai') { u.shades.position.set(0, 0.2, 0.22); u.shades.rotation.x = -0.5; } }
}

export const byId = id => contacts.find(h => h.id === id);
export function nearestContact(P){
  let best = null, bd = 2.4;
  for (const h of contacts) { const d = Math.hypot(h.pos.x - P.pos.x, h.pos.z - P.pos.z); if (d < bd && Math.abs(h.pos.y - P.pos.y) < 1.6) { best = h; bd = d; } }
  return best;
}
export const nearPlace = (P, pl) => Math.hypot(P.pos.x - pl.x, P.pos.z - pl.z) < pl.r && P.pos.y < 2;

/* ---------- sac et missions ---------- */
export const inBag = id => progress.sac.includes(id);
export function addToBag(id){ if (!inBag(id)) { progress.sac.push(id); saveProgress(); emit('sac', progress.sac); } }
function removeFromBag(id){ progress.sac = progress.sac.filter(x => x !== id); saveProgress(); emit('sac', progress.sac); }
export function buy(o){
  if (game.coins < o.prix || inBag(o.id)) return false;
  game.coins -= o.prix; progress.pieces = game.coins; addToBag(o.id); saveProgress();
  sfx('coin'); emit('coins', game.coins); return true;
}
export function solve(h){
  if (h.ok) return;
  if (h.veut && inBag(h.veut)) removeFromBag(h.veut);
  h.ok = true; progress.resolus.push(h.id); saveProgress();
  refresh(h); h.m.userData.hop = 1; sfx('power'); burst(h.pos.clone().setY(h.pos.y + 1.6), h.couleur, 36, 5, 3);
  emit('contact:ok', h);
}
/** un contact remet un objet à transmettre (ex. : Nova donne son code d'accès pour Max) */
export function remettre(id){ addToBag(id); progress.etapes[id] = true; saveProgress(); }

/* ---------- escorte du témoin jusqu'au van ---------- */
export function suivre(h){ h.mode = 'suit'; }
const nearVan = p => Math.hypot(p.x - PLACES.van.x, p.z - PLACES.van.z) < PLACES.van.r;

/* ---------- mise à jour ---------- */
export function updateContacts(dt, t, P){
  const still = prefs.reduce;
  for (const h of contacts) {
    let goal = null, speed = 1.0;
    const toP = new THREE.Vector3(P.pos.x - h.pos.x, 0, P.pos.z - h.pos.z), dP = toP.length();
    if (h.mode === 'suit') { if (dP > 2.2) { goal = toP; speed = Math.min(6, 2 + dP); } }
    else if (h.mode === 'retour') { goal = new THREE.Vector3(h.home.x - h.pos.x, 0, h.home.z - h.pos.z); speed = 2.5; if (goal.length() < 0.5) h.mode = 'flane'; }
    else if (h.mode === 'van') { /* le témoin reste à l'abri près du van */ }
    else if (dP < 3.2 && game.mode !== 'warp') { h.dir += angleDiff(h.dir, Math.atan2(toP.x, toP.z)) * Math.min(1, dt * 5); }
    else {
      h.t -= dt;
      if (h.t <= 0) { h.t = 2 + rnd() * 3; const a = rnd() * 6.28, rr = rnd() * 2.5; h.target.set(h.home.x + Math.cos(a) * rr, 0, h.home.z + Math.sin(a) * rr); }
      const g = new THREE.Vector3(h.target.x - h.pos.x, 0, h.target.z - h.pos.z); if (g.length() > 0.3) goal = g;
    }
    let moving = false;
    if (goal) {
      h.dir += angleDiff(h.dir, Math.atan2(goal.x, goal.z)) * Math.min(1, dt * 6);
      const nx = h.pos.x + Math.sin(h.dir) * speed * dt, nz = h.pos.z + Math.cos(h.dir) * speed * dt;
      const s = supportBelow(nx, nz, 0.3, h.pos.y + 0.8), follow = h.mode === 'suit' || h.mode === 'retour';
      if (s.h > -0.4 && (follow ? s.h - h.pos.y < 1.2 : Math.abs(s.h - h.pos.y) < 0.4) && (follow || !blocked(nx, nz, h.pos.y))) { h.pos.x = nx; h.pos.z = nz; h.pos.y += (s.h - h.pos.y) * Math.min(1, dt * 12); moving = true; }
      else if (follow && dP > 14) { h.pos.copy(P.pos).add(new THREE.Vector3(-1.5, 0, 1)); h.pos.y = supportBelow(h.pos.x, h.pos.z, 0.3, P.pos.y + 1).h; }
      else h.t = 0;
    }
    h.m.rotation.y = h.dir;
    const u = h.m.userData;
    h.walk += dt * (moving ? 8 : 0);
    const sw = still ? 0 : Math.sin(h.walk) * (moving ? 0.55 : 0);
    u['leg-1'].rotation.x = sw; u.leg1.rotation.x = -sw; u['arm-1'].rotation.x = -sw * 0.8; u.arm1.rotation.x = sw * 0.8;
    u.head.position.y = HEAD_Y + (still ? 0 : Math.abs(Math.sin(h.walk)) * 0.02 + Math.sin(t * 2 + h.home.x) * 0.008);
    u.head.rotation.x = still ? 0 : Math.sin(t * 1.3 + h.home.z) * 0.04;
    u.blink -= dt; const closing = u.blink < 0.12; if (u.blink < 0) u.blink = 2 + rnd() * 3.5;
    for (const e of u.eyes) e.scale.y = closing && !still ? 0.12 : 1;
    const smile = h.ok || dP < 3.2; u.mouthH.visible = smile; u.mouthN.visible = !smile;
    if (u.hop > 0) u.hop = Math.max(0, u.hop - dt * 1.4);
    u.rig.position.y = u.hop > 0 && !still ? Math.abs(Math.sin(u.hop * Math.PI * 3)) * 0.4 * u.hop : 0;
    u.bubble.position.y = 2.65 + (still ? 0 : Math.sin(t * 2.4 + h.home.z) * 0.06);
    if (!h.ok && !still) u.bubble.scale.setScalar(0.9 * (1 + Math.max(0, Math.sin(t * 3 + h.home.x)) * 0.06));
    // escorte réussie : le témoin et le joueur arrivent au van
    if (h.mission === 'escorte' && !h.ok && h.mode === 'suit' && nearVan(P.pos) && nearVan(h.pos)) { h.mode = 'van'; duck(2); sfx('fanfare'); solve(h); emit('escorte', h); }
  }
  // objets posés : ils flottent, on les ramasse en passant
  for (const it of items) {
    if (!it.g.visible) continue;
    it.t += dt; it.g.rotation.y += dt * 1.5; it.g.position.y = it.o.y + Math.sin(it.t * 2) * 0.1;
    if (Math.hypot(it.g.position.x - P.pos.x, it.g.position.z - P.pos.z) < 1.1 && Math.abs(it.g.position.y - (P.pos.y + 0.8)) < 1.4) {
      it.g.visible = false; progress.trouves.push(it.o.id); addToBag(it.o.id); sfx('power'); burst(it.g.position, it.o.couleur, 24, 4, 2); emit('objet:trouve', it.o);
    }
  }
}
