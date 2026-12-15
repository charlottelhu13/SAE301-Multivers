/* Pièces : posées sur l'île (à ramasser en passant) ou qui jaillissent des blocs */
import { ajouterStat } from '../../commun/stats.js';
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { progress, saveProgress } from '../core/store.js';
import { M } from '../world/materials.js';
import { burst } from './effects.js';

/* positions des pièces posées (x, y du centre, z) */
const PLACED = [
  [0, 1, 35], [0, 1, 32], [0, 1, 29], [-1.5, 1, 21], [1.5, 1, 21],
  ...Array.from({ length: 6 }, (_, i) => [-14 + Math.cos(i / 6 * 6.283) * 3.4, 6.2, 18 + Math.sin(i / 6 * 6.283) * 3.4]),
  [7.5, 2.1, 13], [10.5, 3.3, 14],
  ...Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * 6.283 + 0.5) * 4.8, 1, 4 + Math.sin(i / 6 * 6.283 + 0.5) * 4.8]),
  ...Array.from({ length: 6 }, (_, i) => [7.3, i + 1.9, -28.75 - i * 1.5]),
  [-4, 6.9, -32], [4, 6.9, -38], [-4, 6.9, -38],
  [-22, 4.1, 30], [-20.6, 3.7, 28.2],
  [-30, 1, -2], [-32.4, 1, -2], [3, 2.1, -15], [14, 1, -9], [18, 1, -9],
  // château : sur le tapis rouge
  [0, 1, -31.8], [-1.6, 1, -34.4], [1.6, 1, -34.4], [0, 1.8, -37],
  // pont et île-plage : anneau autour du lagon, escalier du phare, fond du lagon
  [34.4, 1, 18], [39, 1, 18],
  ...Array.from({ length: 8 }, (_, i) => [51 + Math.cos(i / 8 * 6.283) * 5.5, 0.35, 23 + Math.sin(i / 8 * 6.283) * 5.5]),
  ...Array.from({ length: 4 }, (_, i) => [58.5 + Math.cos(i * 1.68 + 2.46) * 2.35, 2.5 + i * 2.04, 11 + Math.sin(i * 1.68 + 2.46) * 2.35]),
  [49, -1.7, 21], [53.5, -1.7, 24.5], [50, -1.7, 26],
  [-10, 7.4, 30], [20, 7.9, 4]
];
const coins = [], pops = [];
const geo = new THREE.CylinderGeometry(0.38, 0.38, 0.09, 28); geo.rotateX(Math.PI / 2);
const rimGeo = new THREE.TorusGeometry(0.3, 0.035, 8, 28);

function coinMesh(){
  const m = new THREE.Mesh(geo, M.coin); m.castShadow = true;
  for (const s of [1, -1]) { const r = new THREE.Mesh(rimGeo, M.gold); r.position.z = 0.05 * s; m.add(r); }
  return m;
}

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

function add(n = 1){ ajouterStat('pieces', n); game.coins += n; progress.pieces = game.coins; saveProgress(); sfx('coin'); emit('coins', game.coins); }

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
