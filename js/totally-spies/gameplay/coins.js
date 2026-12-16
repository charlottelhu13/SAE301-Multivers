/* Diamants : posés dans la ville, à ramasser en passant. Ils servent à payer aux kiosques du centre commercial.
   (Le module garde le nom « coins » de l'architecture commune des univers.) */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { progress, saveProgress } from '../core/store.js';
import { M } from '../world/materials.js';
import { H } from '../world/terrain.js';
import { ESCALIER, TOITS, PLACES } from '../world/ville.js';
import { burst } from './effects.js';

/* positions des diamants (x, y du centre, z) : au sol (g), sur l'escalier et le toit de l'Agence, les toits des boutiques,
   l'antenne, le ponton, les caisses du phare, la cour du labo et le couloir à lasers */
const g = (x, z, dy = 1) => [x, Math.max(H(x, z), 0) + dy, z];
const PLACED = [
  ...[33, 29, 25, 21, 17, 13].map(z => g(0, z)),
  ...Array.from({ length: 8 }, (_, i) => g(Math.cos(i / 8 * 6.283) * 5.6, Math.sin(i / 8 * 6.283) * 5.6)),
  g(-9, -1.5), g(-9, 2.5), g(8, 9), g(10, 12),
  ...[-6, -10, -14, -18, -22].map(z => g(0, z)),
  ...ESCALIER.map(b => [b.x, b.top + 0.8, b.z]),
  [4, 7.4, -33], [0, 7.4, -40], [-5, 7.4, -38],
  ...TOITS.map(b => [b.x + 1.5, b.top + 0.8, b.z]),
  ...[1, 4, 7, 10].map(i => { const a = i * 0.56 + 1.9; return [24 + Math.cos(a) * 2.35, H(24, -8) + 0.68 * (i + 1) + 0.8, -8 + Math.sin(a) * 2.35]; }),
  [0, 1.3, 46], [0, 1.3, 50], [0, 1.3, 54], [0, 1.3, 60], [6, 1.3, 50], [9, 1.3, 50],
  [17.2, 2.5, 49.8], [17.2, 3.7, 51.2],
  g(15, -18.5), g(26, -20), g(19.5, -22.5),
  [-17, 1.0, -28.5], [-15, 1.0, -34.8], [-19, 1.0, -36.8],
  g(20, 22.5, 0.9), g(-13, 26), g(-13, 32), g(28, -2), g(-28, -12), g(-24, 11), g(11, -30)
];
const coins = [], pops = [];
/* diamant taillé : une pointe en bas, une table plate en haut (dessin original) */
const geo = (() => {
  const pts = [[0, -0.42], [0.34, 0.05], [0.24, 0.2], [0, 0.2]].map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, 8); g.computeVertexNormals(); return g;
})();
const gemMat = new THREE.MeshStandardMaterial({ color: '#ff7ab8', metalness: 0.3, roughness: 0.08, emissive: '#e22384', emissiveIntensity: 0.35, flatShading: true });
function coinMesh(){ const m = new THREE.Mesh(geo, gemMat); m.castShadow = true; return m; }

export function buildCoins(){
  PLACED.forEach(([x, y, z], i) => {
    if (progress.ramassees.includes(i)) return;
    const m = coinMesh(); m.position.set(x, y, z); game.scene.add(m);
    coins.push({ i, m, got: false });
  });
  game.coins = progress.pieces;
  emit('coins', game.coins);
}
export const totalPlaced = PLACED.length;

function add(n = 1){ game.coins += n; progress.pieces = game.coins; saveProgress(); sfx('coin'); emit('coins', game.coins); }

/** pièce qui jaillit d'un bloc */
export function popCoin(x, y, z){
  const m = coinMesh(); m.position.set(x, y, z); game.scene.add(m);
  pops.push({ m, t: 0, y0: y }); add();
}

export function updateCoins(dt, t, P, PH){
  const cy = P.pos.y + PH * 0.5;
  for (const c of coins) {
    if (c.got) continue;
    c.m.rotation.y = t * 3 + c.i;
    const dx = c.m.position.x - P.pos.x, dz = c.m.position.z - P.pos.z, dy = c.m.position.y - cy;
    if (dx * dx + dz * dz < 0.85 && Math.abs(dy) < PH * 0.5 + 0.35) {
      c.got = true; c.m.visible = false; progress.ramassees.push(c.i); burst(c.m.position, '#ffe680', 10, 3, 1.5); add();
    }
  }
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i]; p.t += dt; p.m.rotation.y += dt * 18;
    p.m.position.y = p.y0 + Math.sin(Math.min(1, p.t / 0.5) * Math.PI * 0.5) * 1.6;
    if (p.t > 0.55) { burst(p.m.position, '#ffe680', 10, 3, 1); game.scene.remove(p.m); pops.splice(i, 1); }
  }
}
