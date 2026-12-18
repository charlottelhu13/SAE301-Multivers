/* Carte vue de dessus : l'île, le château, les points d'anecdote, les balises, les lunes visibles et le Voyageur */
import { $ } from '../core/utils.js';
import { edgeRadius, sandAmount, BEACH, LAGOON, beachEdgeRadius } from '../world/terrain.js';
import { points } from '../gameplay/points.js';
import { moons } from '../gameplay/moons.js';
import { portal } from '../gameplay/portal.js';
import { FLAGS, isOn } from '../gameplay/flags.js';

const S = 128, K = S / 128, CX = 8, CZ = -2, toM = (x, z) => [S / 2 + (x - CX) * K, S / 2 + (z - CZ) * K];   // carte centrée entre l'île et la plage
let base = null, ctx = null;

export function buildMap(){
  const cv = $('#map'); ctx = cv.getContext('2d');
  base = document.createElement('canvas'); base.width = base.height = S; const x = base.getContext('2d');
  x.fillStyle = '#7fc8ff'; x.fillRect(0, 0, S, S);
  x.beginPath(); for (let i = 0; i <= 96; i++) { const th = i / 96 * Math.PI * 2, r = edgeRadius(th), [a, b] = toM(Math.cos(th) * r, Math.sin(th) * r); i ? x.lineTo(a, b) : x.moveTo(a, b); }
  x.fillStyle = '#62c851'; x.fill(); x.strokeStyle = '#2a2233'; x.lineWidth = 2; x.stroke();
  // île-plage, lagon et pont
  x.beginPath(); for (let i = 0; i <= 96; i++) { const th = i / 96 * Math.PI * 2, r = beachEdgeRadius(th), [a, b] = toM(BEACH.x + Math.cos(th) * r, BEACH.z + Math.sin(th) * r); i ? x.lineTo(a, b) : x.moveTo(a, b); }
  x.fillStyle = '#f6e2b0'; x.fill(); x.stroke();
  { const [a, b] = toM(LAGOON.x, LAGOON.z); x.fillStyle = '#3fd4e0'; x.beginPath(); x.arc(a, b, 7.9 * K, 0, 6.283); x.fill(); }
  { const [a, b] = toM(31.5, 18); x.fillStyle = '#b07a48'; x.fillRect(a, b - 1.2 * K, 6 * K, 2.4 * K); }
  { const [a, b] = toM(58.5, 11); x.fillStyle = '#e8383f'; x.beginPath(); x.arc(a, b, 2, 0, 6.283); x.fill(); }
  for (let i = 0; i < S; i += 2) for (let j = 0; j < S; j += 2) { const wx = (i - S / 2) / K + CX, wz = (j - S / 2) / K + CZ; if (sandAmount(wx, wz) > 0.5 && Math.pow(Math.abs(wx) / 34, 4) + Math.pow(Math.abs(wz) / 46, 4) < 1) { x.fillStyle = '#f3dca8'; x.fillRect(i, j, 2, 2); } }
  // château
  const [cx, cz] = toM(-6, -40); x.fillStyle = '#e0d6c6'; x.fillRect(cx, cz, 12 * K, 10 * K); x.strokeRect(cx, cz, 12 * K, 10 * K);
  // îlots
  for (const [ix, iz, r] of [[-49, -2, 3.2], [-27, -43, 2.6], [6, -18, 2.2]]) { const [a, b] = toM(ix, iz); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(a, b, r * K + 1, 0, 6.283); x.fill(); x.stroke(); }
}

export function drawMap(P, facing){
  ctx.drawImage(base, 0, 0);
  for (const p of points) { const [a, b] = toM(p.at.x, p.at.z); ctx.fillStyle = p.done ? '#2f9e3f' : '#ffc83a'; ctx.strokeStyle = '#2a2233'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(a, b, 3.5, 0, 6.283); ctx.fill(); ctx.stroke(); }
  for (const m of moons) {
    if (m.state !== 'shown') continue;
    const [a, b] = toM(m.rest.x, m.rest.z); ctx.fillStyle = m.couleur; ctx.beginPath(); ctx.arc(a, b, 3.2, -1.2, 1.9); ctx.arc(a + 1.6, b - 0.6, 2.4, 1.9, -1.2, true); ctx.fill();
  }
  for (const f of FLAGS) {
    const [a, b] = toM(f.x, f.z), on = isOn(f);
    ctx.strokeStyle = '#2a2233'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a, b + 3); ctx.lineTo(a, b - 5); ctx.stroke();
    ctx.fillStyle = on ? f.couleur : '#cfc9d4'; ctx.beginPath(); ctx.moveTo(a, b - 5); ctx.lineTo(a + 5, b - 3); ctx.lineTo(a, b - 1); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (portal.pt) { const [a, b] = toM(portal.pt.x, portal.pt.z); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#e83a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(a, b, 3.6, 0, 6.283); ctx.fill(); ctx.stroke(); }
  const [px, pz] = toM(P.pos.x, P.pos.z);
  ctx.save(); ctx.translate(px, pz); ctx.rotate(-facing + Math.PI);
  ctx.fillStyle = '#22b5ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4.5, 4.5); ctx.lineTo(0, 2.5); ctx.lineTo(-4.5, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
