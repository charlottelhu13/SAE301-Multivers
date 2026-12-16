/* Collisions simples : boîtes alignées (AABB) et cylindres verticaux.
   Le joueur est un cylindre de rayon r ; le sol de l'île vient de terrain.js. */
import { groundAt } from './terrain.js';

export const COL = [];
export const addBox = (x0, y0, z0, x1, y1, z1, extra = {}) => { const c = { type: 'box', x0, y0, z0, x1, y1, z1, ...extra }; COL.push(c); return c; };
export const addCyl = (x, z, r, y0, y1, extra = {}) => { const c = { type: 'cyl', x, z, r, y0, y1, ...extra }; COL.push(c); return c; };
export const removeCol = c => { const i = COL.indexOf(c); if (i >= 0) COL.splice(i, 1); };

/** le cercle (x, z, r) touche-t-il l'empreinte au sol du collisionneur ? */
export function overlapXZ(c, x, z, r){
  if (c.type === 'cyl') return Math.hypot(x - c.x, z - c.z) < c.r + r;
  const cx = Math.max(c.x0, Math.min(x, c.x1)), cz = Math.max(c.z0, Math.min(z, c.z1));
  return (x - cx) ** 2 + (z - cz) ** 2 < r * r;
}
const solid = c => !c.off && !c.hidden;

/** repousse horizontalement la position hors des collisionneurs qui coupent la tranche [y0, y1] */
export function pushOut(pos, r, y0, y1, stepTop){
  for (const c of COL) {
    if (!solid(c) || c.y1 <= y0 || c.y0 >= y1) continue;
    if (stepTop !== null && c.y1 <= stepTop) continue;           // marche franchissable : gérée par le support
    if (c.type === 'cyl') {
      const dx = pos.x - c.x, dz = pos.z - c.z, d = Math.hypot(dx, dz), m = c.r + r;
      if (d < m) {
        if (d > 1e-4) { pos.x = c.x + dx / d * m; pos.z = c.z + dz / d * m; }
        else pos.x = c.x + m;
      }
    } else {
      const cx = Math.max(c.x0, Math.min(pos.x, c.x1)), cz = Math.max(c.z0, Math.min(pos.z, c.z1));
      const dx = pos.x - cx, dz = pos.z - cz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; pos.x += dx * k; pos.z += dz * k; }
      else { // centre à l'intérieur : sortie par le côté le plus proche
        const o = [[pos.x - c.x0 + r, -1, 0], [c.x1 - pos.x + r, 1, 0], [pos.z - c.z0 + r, 0, -1], [c.z1 - pos.z + r, 0, 1]].sort((a, b) => a[0] - b[0])[0];
        pos.x += o[1] * o[0]; pos.z += o[2] * o[0];
      }
    }
  }
}

/** plus haut appui sous (x, z) dont le dessus est sous yMax : sol de l'île ou dessus d'un objet */
export function supportBelow(x, z, r, yMax){
  let h = groundAt(x, z), ref = null;
  for (const c of COL) if (solid(c) && c.y1 <= yMax && c.y1 > h && overlapXZ(c, x, z, r)) { h = c.y1; ref = c; }
  return { h, ref };
}

/** plafond touché par la tête en montant de yHead à yHeadNew (renvoie le collisionneur le plus bas) */
export function ceilingAbove(x, z, r, yHead, yHeadNew){
  let best = null;
  for (const c of COL) {
    if (c.off || c.y0 < yHead - 0.05 || c.y0 > yHeadNew || !overlapXZ(c, x, z, r)) continue;
    if (!best || c.y0 < best.y0) best = c;
  }
  return best;
}

/** y a-t-il de la place pour se tenir debout ici ? (pour les téléportations) */
export function freeAt(x, y, z, r, h){
  return !COL.some(c => solid(c) && c.y0 < y + h && c.y1 > y + 0.05 && overlapXZ(c, x, z, r));
}

/** distance du premier mur (collisionneurs marqués cam: true) sur le rayon o + t·d, ou maxT si rien.
    Sert à la caméra : elle se rapproche au lieu de passer à travers les murs de l'immeuble. */
export function rayCam(o, d, maxT){
  let best = maxT;
  for (const c of COL) {
    if (!c.cam || c.off) continue;
    let tmin = 0, tmax = best, hit = true;
    for (const [oa, da, a0, a1] of [[o.x, d.x, c.x0, c.x1], [o.y, d.y, c.y0, c.y1], [o.z, d.z, c.z0, c.z1]]) {
      if (Math.abs(da) < 1e-8) { if (oa < a0 || oa > a1) { hit = false; break; } continue; }
      let t1 = (a0 - oa) / da, t2 = (a1 - oa) / da; if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) { hit = false; break; }
    }
    if (hit && tmin > 0 && tmin < best) best = tmin;
  }
  return best;
}
