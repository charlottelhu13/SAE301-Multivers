/* Blocs : mystère (une pièce), à pièces multiples, briques (cassées au Pilonnage) et bloc invisible */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { progress, saveProgress } from '../core/store.js';
import { M } from '../world/materials.js';
import { T } from '../world/textures.js';
import { addBox } from '../world/colliders.js';
import { popCoin } from './coins.js';
import { burst, shatter } from './effects.js';

export const blocks = [];
const geo = new THREE.BoxGeometry(1, 1, 1);
const MULTI = 8;

/** kind : q | multi | brick | hidden ; y = dessous du bloc */
export function addBlock({ id, kind, x, y, z, point = null, special = false }){
  const mat = kind === 'brick' ? M.brick : kind === 'hidden' ? M.hidden : kind === 'multi' ? M.brick : M.q;
  const mesh = new THREE.Mesh(geo, mat); mesh.position.set(x, y + 0.5, z); mesh.castShadow = kind !== 'hidden'; mesh.receiveShadow = true;
  game.scene.add(mesh);
  const b = { id, kind, mesh, base: y + 0.5, bump: 0, used: false, left: kind === 'multi' ? MULTI : 1, point, special, x, y, z };
  b.col = addBox(x - 0.5, y, z - 0.5, x + 0.5, y + 1, z + 0.5, { block: b, hidden: kind === 'hidden' });
  if (special) { // brique fêlée : une fissure dorée la distingue
    const crack = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.98), new THREE.MeshBasicMaterial({ map: crackTex(), transparent: true, depthWrite: false }));
    crack.rotation.x = -Math.PI / 2; crack.position.y = 0.501; mesh.add(crack);
  }
  if (kind === 'hidden') { // petites étincelles qui trahissent sa présence
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.spark, color: '#ffffff', transparent: true, depthWrite: false, opacity: 0 }));
    s.scale.setScalar(0.5); mesh.add(s); b.twinkle = s;
  }
  // état sauvegardé
  if (progress.blocs.includes(id)) { if (kind === 'brick') breakBlock(b, true); else use(b, true); }
  blocks.push(b);
  return b;
}

let crack = null;
function crackTex(){
  if (crack) return crack;
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d');
  x.strokeStyle = '#ffe07a'; x.lineWidth = 3; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(8, 30); x.lineTo(22, 26); x.lineTo(30, 36); x.lineTo(44, 28); x.lineTo(56, 34); x.moveTo(30, 36); x.lineTo(28, 50); x.moveTo(22, 26); x.lineTo(24, 12); x.stroke();
  crack = new THREE.CanvasTexture(cv); crack.colorSpace = THREE.SRGBColorSpace; return crack;
}

function save(b){ if (!progress.blocs.includes(b.id)) { progress.blocs.push(b.id); saveProgress(); } }
function use(b, silent){
  b.used = true; b.mesh.material = M.qUsed;
  if (b.kind === 'hidden') { b.col.hidden = false; b.mesh.castShadow = true; if (b.twinkle) b.twinkle.visible = false; }
  if (!silent) save(b);
}
function breakBlock(b, silent){
  b.used = true; b.col.off = true; b.mesh.visible = false;
  if (!silent) { save(b); shatter(b.mesh.position); sfx('break'); emit('brick:break', b); }
}

/** coup de tête par en dessous */
export function hitBlock(b){
  b.bump = 1;
  if (b.kind === 'brick') { sfx('bonk'); emit('hint', 'brick'); return; }
  if (b.used) { sfx('bonk'); return; }
  const top = b.base + 0.6;
  if (b.kind === 'hidden') { use(b); popCoin(b.x, top, b.z); emit('block:hidden', b); return; }
  popCoin(b.x, top, b.z);
  if (b.kind === 'multi') { b.left--; if (b.left <= 0) use(b); else sfx('bonk'); return; }
  use(b);
  if (b.point) emit('block:point', b);
}

/** pilonnage par au-dessus : casse les briques, vide les blocs */
export function poundBlock(b){
  if (b.kind === 'brick') { breakBlock(b); return true; }
  if (!b.used) hitBlock(b);
  return false;
}

export function updateBlocks(dt, t){
  for (const b of blocks) {
    if (b.bump > 0) { b.bump = Math.max(0, b.bump - dt * 6); b.mesh.position.y = b.base + Math.sin((1 - b.bump) * Math.PI) * 0.28; }
    if (b.twinkle && b.twinkle.visible) { const k = Math.max(0, Math.sin(t * 2.2) - 0.82) / 0.18; b.twinkle.material.opacity = k; b.twinkle.material.rotation = t; if (k > 0.98 && Math.random() < 0.08) burst(b.mesh.position, '#ffffff', 2, 0.8, 0.3); }
  }
}
