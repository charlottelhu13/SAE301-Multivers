/* Petits outils de construction partagés par level.js, castle.js et beach.js */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { addBox } from './colliders.js';

export function mesh(geo, mat, x = 0, y = 0, z = 0, { cast = true, recv = true, parent = game.scene } = {}){
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = recv; parent.add(m); return m;
}
/** boîte dont la texture garde la même échelle quelle que soit sa taille (s = mètres par répétition) */
export function scaledBox(w, h, d, s = 2){
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / s, uv.getY(i) * dims[f][1] / s); }
  return g;
}
/** boîte visible + boîte de collision identique */
export function box(x0, y0, z0, x1, y1, z1, mat, extra = {}, s = 2){
  mesh(scaledBox(x1 - x0, y1 - y0, z1 - z0, s), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return addBox(x0, y0, z0, x1, y1, z1, extra);
}
