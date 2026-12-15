/* Textures dessinées par le code (canvas 2D) : aucune image externe, aucun visuel officiel repris */
import * as THREE from 'three';
import { maxAniso } from '../core/renderer.js';
import { mulberry32 } from '../core/utils.js';
import { TQ } from '../core/store.js';

export const T = {};

export function canvasTex(W, draw, { H = W, srgb = true, repeat = false, nearest = false } = {}){
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'); draw(x, W, H);
  let src = cv; // mode Performance : grandes textures divisées par 2 (mêmes dessins)
  if (TQ < 1 && W >= 128 && !nearest) { src = document.createElement('canvas'); src.width = Math.round(W * TQ); src.height = Math.round(H * TQ); src.getContext('2d').drawImage(cv, 0, 0, src.width, src.height); }
  const t = new THREE.CanvasTexture(src);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = maxAniso;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (nearest) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; }
  return t;
}
export function rrect(x, X, Y, W, H, r){ x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }
export function star(x, cx, cy, R, r, n = 5, rot = -Math.PI / 2){ x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, d = i % 2 ? r : R; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); }

function speckle(x, S, n, cols, size, seed){ const r = mulberry32(seed); for (let i = 0; i < n; i++) { x.fillStyle = cols[(r() * cols.length) | 0]; const s = size * (0.5 + r()); x.fillRect(r() * S, r() * S, s, s); } }

export function buildTextures(){
  // pelouse : bruit doux et petites touffes (répétée en monde)
  T.grass = canvasTex(256, (x, S) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, S, S);
    const r = mulberry32(7);
    for (let i = 0; i < 2600; i++) { const v = 200 + r() * 55 | 0; x.fillStyle = `rgb(${v},${v},${v})`; const px = r() * S, py = r() * S; x.fillRect(px, py, 1.5, 3 + r() * 4); }
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.arc(r() * S, r() * S, 6 + r() * 14, 0, 6.283); x.fill(); }
  }, { repeat: true });
  // grain de sable (blanc, multiplié par les couleurs de la plage)
  T.sand = canvasTex(256, (x, S) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, S, S); speckle(x, S, 2600, ['rgba(160,120,60,.12)', 'rgba(255,255,255,.9)', 'rgba(120,90,40,.08)'], 2, 31); }, { repeat: true });
  // reflets du lagon (lignes ondulées claires sur fond noir : utilisées en émission)
  T.caustic = canvasTex(256, (x, S) => {
    x.fillStyle = '#000'; x.fillRect(0, 0, S, S); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 3;
    const r = mulberry32(77); for (let i = 0; i < 26; i++) { x.beginPath(); let px = r() * S, py = r() * S; x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (r() - 0.5) * 70; py += (r() - 0.5) * 70; x.quadraticCurveTo(px + (r() - 0.5) * 30, py + (r() - 0.5) * 30, px, py); } x.stroke(); }
  }, { repeat: true, srgb: false });
  // bandes d'eau qui défilent (cascade, geyser)
  T.stream = canvasTex(64, (x, S, H) => { const r = mulberry32(5); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, 0, S, H); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.5})`; x.fillRect(r() * S, r() * H, 1 + r() * 3, 8 + r() * 30); } }, { H: 256, repeat: true });
  // chemin de sable clair
  T.path = canvasTex(256, (x, S) => {
    x.fillStyle = '#f2dfb0'; x.fillRect(0, 0, S, S);
    speckle(x, S, 900, ['#e6cf98', '#f8ead0', '#d9bf86'], 3, 11);
    const r = mulberry32(5); for (let i = 0; i < 26; i++) { x.fillStyle = ['#d6c3a0', '#c8b48e', '#efe2c6'][i % 3]; x.beginPath(); x.ellipse(r() * S, r() * S, 4 + r() * 7, 3 + r() * 5, r() * 3, 0, 6.283); x.fill(); }
  }, { repeat: true });
  // briques orangées, joints clairs, petit reflet
  T.brick = canvasTex(128, (x, S) => {
    x.fillStyle = '#efc79a'; x.fillRect(0, 0, S, S);
    const h = S / 4;
    for (let row = 0; row < 4; row++) for (let c = -1; c < 2; c++) {
      const X = c * S / 2 + (row % 2) * S / 4 + 3, Y = row * h + 3, W = S / 2 - 6, H = h - 6;
      const g = x.createLinearGradient(0, Y, 0, Y + H); g.addColorStop(0, '#d9773a'); g.addColorStop(1, '#a9471f');
      x.fillStyle = g; rrect(x, X, Y, W, H, 5); x.fill();
      x.fillStyle = 'rgba(255,230,190,.45)'; x.fillRect(X + 4, Y + 3, W - 8, 3);
    }
  });
  // bloc mystère : or, point d'interrogation blanc cerné, quatre rivets
  const qFace = (used) => canvasTex(128, (x, S) => {
    const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, used ? '#b88a5a' : '#ffe27a'); g.addColorStop(1, used ? '#8a5f3a' : '#f0a51e');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = used ? '#6b4526' : '#b86a0c'; x.lineWidth = 8; x.strokeRect(4, 4, S - 8, S - 8);
    x.fillStyle = used ? '#6b4526' : '#b86a0c'; for (const [a, b] of [[16, 16], [S - 16, 16], [16, S - 16], [S - 16, S - 16]]) { x.beginPath(); x.arc(a, b, 6, 0, 6.283); x.fill(); }
    if (!used) {
      x.font = '700 92px Fredoka, "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.lineWidth = 10; x.strokeStyle = '#a2520a'; x.strokeText('?', S / 2 + 3, S / 2 + 8); x.fillStyle = '#fffdf2'; x.fillText('?', S / 2, S / 2 + 4);
    }
  });
  T.q = qFace(false); T.qUsed = qFace(true);
  // pierre claire en dalles
  T.stone = canvasTex(128, (x, S) => {
    x.fillStyle = '#b9b2a6'; x.fillRect(0, 0, S, S);
    const r = mulberry32(3);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = 205 + r() * 30 | 0; x.fillStyle = `rgb(${v},${v - 6},${v - 16})`; rrect(x, i * 64 + 3, j * 64 + 3, 58, 58, 8); x.fill(); }
    speckle(x, S, 300, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.12)'], 3, 9);
  }, { repeat: true });
  // murs du château : pierre crème en assises
  T.castle = canvasTex(256, (x, S) => {
    x.fillStyle = '#d9cfc0'; x.fillRect(0, 0, S, S);
    const r = mulberry32(21), rows = 8, h = S / rows;
    for (let row = 0; row < rows; row++) for (let c = -1; c < 4; c++) { const v = 236 + r() * 16 | 0; x.fillStyle = `rgb(${v},${v - 8},${v - 22})`; rrect(x, c * 72 + (row % 2) * 36 + 2, row * h + 2, 68, h - 4, 5); x.fill(); }
  }, { repeat: true });
  // tuiles de toit rouges en écailles
  T.roof = canvasTex(128, (x, S) => {
    x.fillStyle = '#b8323a'; x.fillRect(0, 0, S, S);
    for (let row = 0; row < 8; row++) for (let c = -1; c < 9; c++) { const cx = c * 16 + (row % 2) * 8, cy = row * 16; const g = x.createRadialGradient(cx, cy, 2, cx, cy, 13); g.addColorStop(0, '#f2606a'); g.addColorStop(1, '#c23a44'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 10, 0, Math.PI); x.fill(); }
  }, { repeat: true });
  // planches de bois
  T.wood = canvasTex(128, (x, S) => {
    for (let i = 0; i < 4; i++) { const g = x.createLinearGradient(0, i * 32, 0, i * 32 + 32); g.addColorStop(0, '#c98d52'); g.addColorStop(1, '#a86d38'); x.fillStyle = g; x.fillRect(0, i * 32, S, 31); x.fillStyle = '#7d4d26'; x.fillRect(0, i * 32 + 30, S, 2); }
    speckle(x, S, 120, ['rgba(90,50,20,.25)'], 2, 4);
  });
  // dalle étoile (pour le Pilonnage)
  T.starPad = canvasTex(256, (x, S) => {
    const g = x.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2); g.addColorStop(0, '#5b7cff'); g.addColorStop(1, '#2c3c9c'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = '#ffe680'; x.lineWidth = 10; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 14, 0, 6.283); x.stroke();
    star(x, S / 2, S / 2, 88, 38); x.fillStyle = '#ffd23a'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#fff4c0'; x.stroke();
  });
  // nuages, sol des îlots
  T.cloud = canvasTex(128, (x, S) => { const g = x.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e8f2ff'); x.fillStyle = g; x.fillRect(0, 0, S, S); });
  // halo doux (lunes, orbes)
  T.glow = canvasTex(128, (x, S) => { const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S); });
  T.spark = canvasTex(64, (x, S) => { x.fillStyle = '#fff'; star(x, S / 2, S / 2, 30, 6, 4, 0); x.fill(); const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, 14); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S); });
  // repères d'anecdote : bulle dorée « ! », verte « ✓ » une fois lue
  T.markTodo = marker(false); T.markDone = marker(true);
}

function marker(done){
  return canvasTex(128, (x, S) => {
    x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.arc(S / 2 + 3, S / 2 + 5, S / 2 - 10, 0, 6.283); x.fill();
    const g = x.createRadialGradient(S / 2 - 12, S / 2 - 14, 6, S / 2, S / 2, S / 2); g.addColorStop(0, done ? '#7ef08e' : '#fff3a8'); g.addColorStop(1, done ? '#22a03a' : '#f5a51c');
    x.fillStyle = g; x.strokeStyle = '#2a2233'; x.lineWidth = 7; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 12, 0, 6.283); x.fill(); x.stroke();
    x.fillStyle = '#fff'; x.strokeStyle = '#2a2233'; x.lineWidth = 6; x.font = '700 64px Fredoka, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.strokeText(done ? '✓' : '!', S / 2, S / 2 + 4); x.fillText(done ? '✓' : '!', S / 2, S / 2 + 4);
  });
}

/** icône d'un pouvoir, dessinée dans l'orbe et dans la barre des pouvoirs */
export function powerIcon(id, color, S = 128){
  return canvasTex(S, (x) => {
    x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#ffffff'; x.fillStyle = '#ffffff'; x.lineWidth = S * 0.08;
    const c = S / 2;
    if (id === 'ressort') { x.beginPath(); for (let i = 0; i <= 48; i++) { const t = i / 48, a = t * Math.PI * 8; x.lineTo(c + Math.cos(a) * S * 0.22, S * 0.78 - t * S * 0.56 + Math.sin(a) * S * 0.05); } x.stroke(); }
    else if (id === 'plume') { x.beginPath(); x.moveTo(S * 0.2, S * 0.82); x.bezierCurveTo(S * 0.2, S * 0.3, S * 0.6, S * 0.12, S * 0.84, S * 0.16); x.bezierCurveTo(S * 0.8, S * 0.5, S * 0.5, S * 0.8, S * 0.2, S * 0.82); x.fill(); x.strokeStyle = color; x.lineWidth = S * 0.04; x.beginPath(); x.moveTo(S * 0.22, S * 0.8); x.quadraticCurveTo(S * 0.5, S * 0.45, S * 0.8, S * 0.2); x.stroke(); }
    else if (id === 'turbo') { for (const k of [0, 0.22]) { x.beginPath(); x.moveTo(S * (0.22 + k), S * 0.25); x.lineTo(S * (0.5 + k), c); x.lineTo(S * (0.22 + k), S * 0.75); x.stroke(); } }
    else if (id === 'pilonnage') { star(x, c, S * 0.36, S * 0.2, S * 0.09); x.fill(); x.beginPath(); x.moveTo(S * 0.2, S * 0.8); x.lineTo(S * 0.8, S * 0.8); x.stroke(); x.beginPath(); x.moveTo(c, S * 0.6); x.lineTo(c, S * 0.72); x.stroke(); }
  });
}
