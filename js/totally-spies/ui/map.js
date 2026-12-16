/* Carte vue de dessus : la ville, l'Agence, le labo, le centre commercial, les points d'anecdote, les balises, les contacts, les caméras, les gadgets visibles et le Voyageur */
import { $ } from '../core/utils.js';
import { edgeRadius, sandAmount, paveAmount, rho } from '../world/terrain.js';
import { PLACES, TOITS } from '../world/ville.js';
import { points } from '../gameplay/points.js';
import { gadgets } from '../gameplay/gadgets.js';
import { contacts } from '../gameplay/contacts.js';
import { cameras } from '../gameplay/securite.js';
import { portal } from '../gameplay/portal.js';
import { FLAGS, isOn } from '../gameplay/flags.js';

const S = 128, K = S / 140, CX = 0, CZ = 8, toM = (x, z) => [S / 2 + (x - CX) * K, S / 2 + (z - CZ) * K];
let base = null, ctx = null;

function gem(c, a, b, r, col){ c.fillStyle = col; c.strokeStyle = '#ffffff'; c.lineWidth = 1; c.beginPath(); c.moveTo(a, b - r); c.lineTo(a + r, b); c.lineTo(a, b + r); c.lineTo(a - r, b); c.closePath(); c.fill(); c.stroke(); }
function heart(c, a, b, r, col){ c.fillStyle = col; c.beginPath(); c.moveTo(a, b + r); c.bezierCurveTo(a - r * 1.6, b, a - r * 0.8, b - r * 1.3, a, b - r * 0.4); c.bezierCurveTo(a + r * 0.8, b - r * 1.3, a + r * 1.6, b, a, b + r); c.fill(); }

export function buildMap(){
  const cv = $('#map'); ctx = cv.getContext('2d');
  base = document.createElement('canvas'); base.width = base.height = S; const x = base.getContext('2d');
  x.fillStyle = '#3fc6d6'; x.fillRect(0, 0, S, S);
  x.beginPath(); for (let i = 0; i <= 120; i++) { const th = i / 120 * Math.PI * 2, r = edgeRadius(th), [a, b] = toM(Math.cos(th) * r, Math.sin(th) * r); i ? x.lineTo(a, b) : x.moveTo(a, b); }
  x.fillStyle = '#62c851'; x.fill(); x.strokeStyle = '#2a2233'; x.lineWidth = 1.5; x.stroke();
  for (let i = 0; i < S; i += 2) for (let j = 0; j < S; j += 2) {
    const wx = (i - S / 2) / K + CX, wz = (j - S / 2) / K + CZ;
    if (rho(wx, wz) < 0.93 && sandAmount(wx, wz) > 0.5) { x.fillStyle = paveAmount(wx, wz) > 0.5 ? '#f2e4e8' : '#f3dca8'; x.fillRect(i, j, 2, 2); }
  }
  const rect = (R, c) => { const [a, b] = toM(R.x0, R.z0); x.fillStyle = c; x.fillRect(a, b, (R.x1 - R.x0) * K, (R.z1 - R.z0) * K); x.strokeRect(a, b, (R.x1 - R.x0) * K, (R.z1 - R.z0) * K); };
  x.strokeStyle = '#2a2233'; x.lineWidth = 1;
  rect(PLACES.agence, '#e22384'); rect(PLACES.lasers, '#3a3550'); rect(PLACES.labo, '#55873a'); rect(PLACES.mall, '#fe98c1'); rect(PLACES.villa, '#ffffff');
  rect({ x0: 15, x1: 24, z0: 20, z1: 26 }, '#5fe0ff');
  for (const T of TOITS) rect(T, '#f7e528');
  { const [a, b] = toM(0, 0); x.fillStyle = '#ff9cc8'; x.beginPath(); x.arc(a, b, 3.4 * K, 0, 6.283); x.fill(); }
  { const [a, b] = toM(-1.8, 38); x.fillStyle = '#b07a48'; x.fillRect(a, b, 3.6 * K, 28 * K); }
  for (const [px, pz, c] of [[PLACES.van.x, PLACES.van.z, '#ffffff'], [PLACES.antenne.x, PLACES.antenne.z, '#3a3550'], [PLACES.lighthouse.x, PLACES.lighthouse.z, '#e22384']]) { const [a, b] = toM(px, pz); x.fillStyle = c; x.beginPath(); x.arc(a, b, 2.4, 0, 6.283); x.fill(); x.stroke(); }
}

export function drawMap(P, facing){
  ctx.drawImage(base, 0, 0);
  for (const p of points) { const [a, b] = toM(p.at.x, p.at.z); ctx.fillStyle = p.done ? '#2f9e3f' : '#ffc83a'; ctx.strokeStyle = '#2a2233'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(a, b, 3, 0, 6.283); ctx.fill(); ctx.stroke(); }
  for (const c of cameras) { if (c.off) continue; const [a, b] = toM(c.x, c.z); ctx.fillStyle = '#ff2a55'; ctx.beginPath(); ctx.arc(a, b, 1.8, 0, 6.283); ctx.fill(); }
  for (const h of contacts) { const [a, b] = toM(h.pos.x, h.pos.z); ctx.fillStyle = h.couleur; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(a, b, 2.2, 0, 6.283); ctx.fill(); ctx.stroke(); }
  for (const m of gadgets) { if (m.state !== 'shown') continue; const [a, b] = toM(m.rest.x, m.rest.z); gem(ctx, a, b, 2.8, m.couleur); }
  for (const f of FLAGS) {
    const [a, b] = toM(f.x, f.z), on = isOn(f);
    ctx.strokeStyle = '#2a2233'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a, b + 3); ctx.lineTo(a, b - 5); ctx.stroke();
    ctx.fillStyle = on ? f.couleur : '#cfc9d4'; ctx.beginPath(); ctx.moveTo(a, b - 5); ctx.lineTo(a + 5, b - 3); ctx.lineTo(a, b - 1); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (portal.pt) { const [a, b] = toM(portal.pt.x, portal.pt.z); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#ff7bac'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(a, b, 3.2, 0, 6.283); ctx.fill(); ctx.stroke(); }
  const [px, pz] = toM(P.pos.x, P.pos.z);
  ctx.save(); ctx.translate(px, pz); ctx.rotate(-facing + Math.PI);
  ctx.fillStyle = '#22b5ff'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4.5, 4.5); ctx.lineTo(0, 2.5); ctx.lineTo(-4.5, 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
