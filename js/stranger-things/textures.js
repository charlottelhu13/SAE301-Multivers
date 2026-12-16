/* Multivers Escape · Stranger Things — textures dessinées par le code (aucune image externe)
   Toutes se répètent sans couture. Chaque recette renvoie { map } et parfois { bump } (relief). */
import * as THREE from 'three';
import { mulberry32, clamp } from './outils.js';

// bruit de valeur périodique (pour que les textures se répètent sans couture)
function vbruit(seed){
  const r = mulberry32(seed), N = 256, tb = new Float32Array(N * N); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py;
    const g = (i, j) => tb[wx(i) * N + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
const VN = vbruit(1983), VN2 = vbruit(1107);
const fbm = (u, v, f, o = 4, n = VN) => { let s = 0, a = 0.5, t = 0, fx = f, fy = f; for (let i = 0; i < o; i++) { s += a * n(u * fx, v * fy, fx, fy); t += a; a *= 0.5; fx *= 2; fy *= 2; } return s / t; };

export function creerTextures({ taille = 512, aniso = 8 }){
  const S = taille, T = {};
  const toile = (w = S, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const tex = (c, srgb = true, rep = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t; };
  // remplit un canevas pixel par pixel : f(u, v, x, y) -> [r, g, b] entre 0 et 1
  function pixels(c, f){
    const x = c.getContext('2d'), W = c.width, H = c.height, im = x.createImageData(W, H), d = im.data;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = (j * W + i) * 4, col = f(i / W, j / H, i, j); d[k] = clamp(col[0], 0, 1) * 255; d[k + 1] = clamp(col[1], 0, 1) * 255; d[k + 2] = clamp(col[2], 0, 1) * 255; d[k + 3] = 255; }
    x.putImageData(im, 0, 0); return c;
  }
  // grain par-dessus un dessin vectoriel
  function grain(c, amp, sat = 0){
    const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data, r = mulberry32(c.width + amp * 1000);
    for (let k = 0; k < d.length; k += 4) { const n = (r() - 0.5) * amp; d[k] += n + (r() - 0.5) * sat; d[k + 1] += n + (r() - 0.5) * sat; d[k + 2] += n; }
    x.putImageData(im, 0, 0); return c;
  }
  const h2 = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); };

  /* sol : base grise chaude (la couleur vient du relief) avec feuilles mortes et brindilles */
  {
    const c = pixels(toile(), (u, v) => { const n = fbm(u, v, 8, 5), m = fbm(u + 3.1, v, 32, 3, VN2); const k = 0.62 + n * 0.32 + (m - 0.5) * 0.22; return [k * 1.02, k, k * 0.95]; });
    const x = c.getContext('2d'), r = mulberry32(7);
    for (let i = 0; i < S * 0.9; i++) { // feuilles
      const px = r() * S, py = r() * S, s = (2 + r() * 5) * S / 512, a = r() * 6.28, l = 0.55 + r() * 0.5;
      x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = `rgba(${(l * 255) | 0},${(l * 220) | 0},${(l * 170) | 0},${0.35 + r() * 0.4})`;
      x.beginPath(); x.ellipse(0, 0, s, s * 0.45, 0, 0, 6.283); x.fill(); x.restore();
    }
    x.strokeStyle = 'rgba(40,30,20,.35)'; x.lineWidth = Math.max(1, S / 512);
    for (let i = 0; i < 70; i++) { const px = r() * S, py = r() * S, a = r() * 6.28, l = (6 + r() * 16) * S / 512; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
    T.sol = tex(grain(c, 18));
  }

  /* route : asphalte, gravillons, fissures, double ligne jaune au centre et lignes blanches de rive (u = travers de la voie) */
  {
    const c = pixels(toile(), (u, v, i, j) => { const n = fbm(u, v, 6, 4), g = h2(i, j); const k = 0.2 + n * 0.09 + (g > 0.93 ? 0.12 : g < 0.06 ? -0.05 : 0); return [k, k, k * 1.04]; });
    const x = c.getContext('2d'), r = mulberry32(11), L = S / 512;
    x.strokeStyle = 'rgba(10,10,12,.55)'; // fissures
    for (let i = 0; i < 9; i++) { let px = r() * S, py = r() * S; x.lineWidth = (0.8 + r() * 1.5) * L; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 14; k++) { px += (r() - 0.5) * 26 * L; py += (r() - 0.3) * 22 * L; x.lineTo(px, py); } x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(r() * S, r() * S, (20 + r() * 50) * L, (10 + r() * 25) * L, r() * 3, 0, 6.283); x.fill(); } // rapiéçages
    const ligne = (cx, w, col) => { for (let y = 0; y < S; y += 2) { const usure = fbm(cx, y / S, 12, 2, VN2); x.fillStyle = col.replace('A', (0.55 + usure * 0.45).toFixed(2)); x.fillRect(cx * S - w / 2, y, w, 2); } };
    ligne(0.488, 6 * L, 'rgba(224,176,40,A)'); ligne(0.512, 6 * L, 'rgba(224,176,40,A)');
    ligne(0.06, 7 * L, 'rgba(225,225,215,A)'); ligne(0.94, 7 * L, 'rgba(225,225,215,A)');
    T.route = tex(grain(c, 14));
    // asphalte uni (parkings, carrefours)
    const c2 = pixels(toile(), (u, v, i, j) => { const n = fbm(u, v, 5, 4), g = h2(i + 3, j); const k = 0.21 + n * 0.09 + (g > 0.94 ? 0.1 : 0); return [k, k, k * 1.04]; });
    const x2 = c2.getContext('2d'); x2.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 6; i++) { x2.beginPath(); x2.ellipse(r() * S, r() * S, (8 + r() * 30) * L, (5 + r() * 18) * L, r() * 3, 0, 6.283); x2.fill(); }
    T.asphalte = tex(grain(c2, 14));
  }

  /* béton de trottoir : dalles de 1,5 m avec joints, taches (la texture couvre 3 × 3 m) */
  {
    const c = pixels(toile(), (u, v) => { const n = fbm(u, v, 4, 4), m = fbm(u, v, 24, 2, VN2); const k = 0.66 + n * 0.12 + (m - 0.5) * 0.08; return [k, k * 0.99, k * 0.96]; });
    const x = c.getContext('2d'); x.fillStyle = 'rgba(40,40,40,.5)'; const w = Math.max(2, S / 170);
    for (const p of [0, 0.5]) { x.fillRect(p * S - w / 2, 0, w, S); x.fillRect(0, p * S - w / 2, S, w); }
    x.fillRect(S - w / 2, 0, w, S); x.fillRect(0, S - w / 2, S, w);
    T.beton = tex(grain(c, 16));
    const b = pixels(toile(S / 2), (u, v) => { const j = Math.min(Math.abs(u - 0.5), Math.abs(v - 0.5), u, v, 1 - u, 1 - v); const k = j < 0.006 ? 0.2 : 0.75 + fbm(u, v, 8, 3) * 0.2; return [k, k, k]; });
    T.betonB = tex(b, false);
  }

  /* bardage en planches à clin : 10 lames sur 2 m (la couleur vient du matériau) */
  {
    const c = pixels(toile(), (u, v, i, j) => { const lame = v * 10, f = lame - Math.floor(lame), id = Math.floor(lame), n = fbm(u * 4, v, 16, 3, VN2), e = fbm(u, v, 3, 3);
      let k = 0.86 + (n - 0.5) * 0.08 - (1 - f) * 0.06; if (f > 0.9) k -= 0.28 * (f - 0.9) * 10; if (f < 0.05) k += 0.06; k -= smoothE(e) * 0.22 + h2(id, 3) * 0.04; return [k, k, k * 0.98]; });
    T.bardage = tex(grain(c, 10));
    const b = pixels(toile(S / 2), (u, v) => { const f = (v * 10) % 1; const k = 0.3 + f * 0.6; return [k, k, k]; });
    T.bardageB = tex(b, false);
  }
  function smoothE(e){ return clamp((e - 0.62) * 4, 0, 1); }

  /* briques : 20 × 6,5 cm, joints de mortier, couleur propre à chaque brique (1,6 × 1,6 m) */
  {
    const bw = 1 / 8, bh = 1 / 24;
    const brique = (u, v) => { const row = Math.floor(v / bh), off = row % 2 ? bw / 2 : 0, col = Math.floor((u + off) / bw), fu = ((u + off) / bw) % 1, fv = (v / bh) % 1; return { row, col, m: fu < 0.06 || fv < 0.16 }; };
    const c = pixels(toile(), (u, v) => { const b = brique(u, v), n = fbm(u, v, 24, 3, VN2);
      if (b.m) { const k = 0.62 + n * 0.12; return [k, k * 0.97, k * 0.92]; }
      const t = h2(b.row, b.col), base = [0.55 + t * 0.16, 0.24 + t * 0.08, 0.17 + t * 0.05], s = 0.85 + n * 0.3; return [base[0] * s, base[1] * s, base[2] * s]; });
    T.brique = tex(grain(c, 14));
    const b = pixels(toile(S / 2), (u, v) => { const k = brique(u, v).m ? 0.15 : 0.8 + fbm(u, v, 20, 2) * 0.2; return [k, k, k]; });
    T.briqueB = tex(b, false);
  }

  /* bardeaux de toit : rangées de 25 cm, chaque bardeau un peu différent (2 × 2 m) */
  {
    const rows = 8;
    const c = pixels(toile(), (u, v) => { const row = Math.floor(v * rows), fv = (v * rows) % 1, off = row % 2 ? 0.5 : 0, col = Math.floor(u * 6 + off), fu = (u * 6 + off) % 1, t = h2(row, col), n = fbm(u, v, 30, 2, VN2);
      let k = 0.3 + t * 0.12 + (n - 0.5) * 0.1; if (fv > 0.86) k *= 0.45; if (fu < 0.03) k *= 0.6; return [k, k * 0.98, k * 0.96]; });
    T.bardeaux = tex(grain(c, 18));
    const b = pixels(toile(S / 2), (u, v) => { const fv = (v * rows) % 1; const k = 0.3 + fv * 0.6; return [k, k, k]; });
    T.bardeauxB = tex(b, false);
  }

  /* planches (porches, planchers) : 14 cm de large, veines et clous (2 × 2 m) */
  {
    const c = pixels(toile(), (u, v) => { const p = u * 14, id = Math.floor(p), f = p % 1, t = h2(id, 7), g = fbm(u * 0.5 + t, v * 6, 8, 4, VN2), joint = f < 0.04 || f > 0.96;
      let k = 0.56 + t * 0.14 + (g - 0.5) * 0.28; if (joint) k *= 0.45; return [k, k * 0.78, k * 0.55]; });
    T.planches = tex(grain(c, 12));
    const b = pixels(toile(S / 2), (u) => { const f = (u * 14) % 1; const k = f < 0.05 || f > 0.95 ? 0.1 : 0.8; return [k, k, k]; });
    T.planchesB = tex(b, false);
  }

  /* rondins (cabane) : troncs empilés de 28 cm, arrondis par l'ombrage (2 × 2 m) */
  {
    const n = 7;
    const c = pixels(toile(), (u, v) => { const f = (v * n) % 1, id = Math.floor(v * n), r = Math.sin(f * Math.PI), g = fbm(u * 3, v + id * 0.2, 10, 4, VN2);
      let k = (0.32 + r * 0.36) * (0.8 + g * 0.4); if (f < 0.06 || f > 0.94) k = 0.12; return [k * 1.1, k * 0.82, k * 0.6]; });
    T.rondins = tex(grain(c, 10));
    const b = pixels(toile(S / 2), (u, v) => { const f = (v * n) % 1, k = Math.sin(f * Math.PI) * 0.9; return [k, k, k]; });
    T.rondinsB = tex(b, false);
  }

  /* écorce : fibres verticales et crevasses (1 × 2 m) */
  {
    const c = pixels(toile(), (u, v) => { const f = fbm(u * 6, v * 0.8, 6, 5), cr = Math.abs(fbm(u * 3, v * 0.5, 8, 3, VN2) - 0.5); let k = 0.25 + f * 0.25; if (cr < 0.06) k *= 0.45; return [k * 1.05, k * 0.92, k * 0.82]; });
    T.ecorce = tex(grain(c, 14));
  }

  /* roche (falaises et dessous de l'île) */
  {
    const c = pixels(toile(), (u, v) => { const n = fbm(u, v, 3, 6), m = fbm(u, v, 12, 3, VN2), cr = Math.abs(fbm(u * 2, v, 5, 3) - 0.5); let k = 0.3 + n * 0.3 + (m - 0.5) * 0.1; if (cr < 0.025) k *= 0.5; return [k * 1.02, k * 0.97, k * 0.9]; });
    T.roche = tex(grain(c, 16));
  }

  /* métal galvanisé, peinture usée */
  {
    const c = pixels(toile(S / 2), (u, v) => { const n = fbm(u, v * 0.2, 10, 3), s = fbm(u, v, 4, 3, VN2); const k = 0.62 + (n - 0.5) * 0.15 + (s > 0.7 ? -0.2 : 0); return [k, k * 1.01, k * 1.03]; });
    T.metal = tex(grain(c, 8));
    const ondule = pixels(toile(S / 2), (u) => { const k = 0.5 + Math.sin(u * 6.283 * 12) * 0.4; return [k, k, k]; });
    T.onduleB = tex(ondule, false);
  }

  /* intérieurs : damier du diner, moquette de l'arcade, parquet, papier peint, labo */
  {
    const c = pixels(toile(), (u, v) => { const ch = (Math.floor(u * 4) + Math.floor(v * 4)) % 2, n = fbm(u, v, 6, 3); const k = ch ? 0.88 - n * 0.12 : 0.1 + n * 0.06; return [k, k, k * 0.98]; });
    T.damier = tex(grain(c, 10));
    const m = toile(), x = m.getContext('2d'), r = mulberry32(83); x.fillStyle = '#141433'; x.fillRect(0, 0, S, S);
    const NEON = ['#ff3fa4', '#2ee6ff', '#ffe23a', '#7cff4f', '#a46bff', '#ff8a2a'];
    for (let i = 0; i < 110; i++) { const px = r() * S, py = r() * S, s = (6 + r() * 18) * S / 512; x.save(); x.translate(px, py); x.rotate(r() * 6.28); x.strokeStyle = NEON[(r() * NEON.length) | 0]; x.fillStyle = x.strokeStyle; x.lineWidth = 2.5 * S / 512;
      const t = r(); if (t < 0.3) { x.beginPath(); x.moveTo(0, -s); x.lineTo(s, s); x.lineTo(-s, s); x.closePath(); x.stroke(); } else if (t < 0.55) { x.beginPath(); x.arc(0, 0, s * 0.6, 0, 6.283); x.stroke(); } else if (t < 0.8) { x.beginPath(); x.moveTo(-s, 0); for (let k = -s; k <= s; k += s / 3) x.lineTo(k, Math.sin(k) * s * 0.4); x.stroke(); } else { x.fillRect(-s * 0.2, -s * 0.2, s * 0.4, s * 0.4); }
      x.restore(); }
    T.moquette = tex(grain(m, 18));
    T.parquet = T.planches;
    const pp = pixels(toile(), (u, v) => { const bande = (u * 8) % 1, k = bande < 0.5 ? 0.78 : 0.7, n = fbm(u, v, 8, 2); return [k * 0.95 + n * 0.05, k * 0.82, k * 0.6]; });
    const xp = pp.getContext('2d'); xp.fillStyle = 'rgba(150,80,40,.45)';
    for (let iy = 0; iy < 8; iy++) for (let ix = 0; ix < 8; ix++) { const px = (ix + 0.25 + (iy % 2) * 0.5) / 8 * S, py = (iy + 0.5) / 8 * S; for (let p = 0; p < 5; p++) { const a = p / 5 * 6.283; xp.beginPath(); xp.ellipse(px + Math.cos(a) * 5 * S / 512, py + Math.sin(a) * 5 * S / 512, 4 * S / 512, 2.2 * S / 512, a, 0, 6.283); xp.fill(); } }
    T.papier = tex(grain(pp, 8));
    const lab = pixels(toile(), (u, v) => { const j = (u * 6) % 1 < 0.02 || (v * 6) % 1 < 0.02, n = fbm(u, v, 5, 3); const k = j ? 0.55 : 0.84 + (n - 0.5) * 0.08; return [k, k, k * 1.02]; });
    T.carrelage = tex(grain(lab, 8));
    const parpaing = pixels(toile(), (u, v) => { const row = Math.floor(v * 8), off = row % 2 ? 0.125 : 0, fu = ((u + off) * 4) % 1, fv = (v * 8) % 1, n = fbm(u, v, 20, 3, VN2); const j = fu < 0.03 || fv < 0.05; const k = j ? 0.62 : 0.8 + (n - 0.5) * 0.12; return [k, k, k * 0.97]; });
    T.parpaing = tex(grain(parpaing, 12));
  }

  /* fenêtres : 4 variantes dans une texture (2 × 2), couleur + lumière de l'intérieur la nuit */
  {
    const W = S, c = toile(W), e = toile(W), x = c.getContext('2d'), y = e.getContext('2d'), r = mulberry32(21), q = W / 2;
    y.fillStyle = '#000'; y.fillRect(0, 0, W, W);
    for (let k = 0; k < 4; k++) {
      const ox = (k % 2) * q, oy = Math.floor(k / 2) * q, m = q * 0.07;
      x.fillStyle = '#e9e4d8'; x.fillRect(ox, oy, q, q);
      const g = x.createLinearGradient(ox, oy, ox + q, oy + q); g.addColorStop(0, '#2c3a48'); g.addColorStop(0.45, '#1a222c'); g.addColorStop(0.5, '#3d4d5c'); g.addColorStop(1, '#141a22');
      x.fillStyle = g; x.fillRect(ox + m, oy + m, q - 2 * m, q - 2 * m);
      // rideaux / store
      if (k === 1) { x.fillStyle = 'rgba(200,170,120,.85)'; x.fillRect(ox + m, oy + m, q * 0.22, q - 2 * m); x.fillRect(ox + q - m - q * 0.22, oy + m, q * 0.22, q - 2 * m); }
      if (k === 3) { x.fillStyle = 'rgba(225,220,205,.9)'; for (let s = 0; s < 14; s++) x.fillRect(ox + m, oy + m + s * (q - 2 * m) / 14, q - 2 * m, (q - 2 * m) / 22); }
      x.fillStyle = '#e9e4d8'; x.fillRect(ox + q / 2 - m / 3, oy + m, m * 0.66, q - 2 * m); x.fillRect(ox + m, oy + q / 2 - m / 3, q - 2 * m, m * 0.66);
      x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.moveTo(ox + m, oy + q * 0.62); x.lineTo(ox + q * 0.58, oy + m); x.lineTo(ox + q * 0.72, oy + m); x.lineTo(ox + m, oy + q * 0.78); x.fill();
      // lumière intérieure
      const lum = [0.95, 0.75, 0.35, 0.6][k], gl = y.createRadialGradient(ox + q * 0.5, oy + q * 0.75, q * 0.05, ox + q * 0.5, oy + q * 0.6, q * 0.7);
      gl.addColorStop(0, `rgba(255,214,150,${lum})`); gl.addColorStop(1, `rgba(255,170,90,${lum * 0.55})`); y.fillStyle = gl; y.fillRect(ox + m, oy + m, q - 2 * m, q - 2 * m);
      if (k === 1) { y.fillStyle = 'rgba(120,80,40,.6)'; y.fillRect(ox + m, oy + m, q * 0.22, q - 2 * m); y.fillRect(ox + q - m - q * 0.22, oy + m, q * 0.22, q - 2 * m); }
      if (k === 3) { y.fillStyle = 'rgba(0,0,0,.45)'; for (let s = 0; s < 14; s++) y.fillRect(ox + m, oy + m + s * (q - 2 * m) / 14, q - 2 * m, (q - 2 * m) / 22); }
      y.fillStyle = '#000'; y.fillRect(ox + q / 2 - m / 3, oy, m * 0.66, q); y.fillRect(ox, oy + q / 2 - m / 3, q, m * 0.66);
      y.fillRect(ox, oy, q, m); y.fillRect(ox, oy + q - m, q, m); y.fillRect(ox, oy, m, q); y.fillRect(ox + q - m, oy, m, q);
    }
    T.fenetre = tex(grain(c, 6), true, false); T.fenetreL = tex(e, true, false);
  }

  /* porte à panneaux (la couleur vient du matériau) */
  {
    const c = toile(S / 2, S), x = c.getContext('2d'), W = S / 2, H = S;
    x.fillStyle = '#d8d2c6'; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = W * 0.02;
    for (const [px, py, pw, ph] of [[0.12, 0.06, 0.32, 0.38], [0.56, 0.06, 0.32, 0.38], [0.12, 0.52, 0.32, 0.42], [0.56, 0.52, 0.32, 0.42]]) { x.strokeRect(px * W, py * H, pw * W, ph * H); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(px * W + 3, py * H + 3, pw * W - 6, 4); }
    x.fillStyle = '#b8962e'; x.beginPath(); x.arc(W * 0.85, H * 0.52, W * 0.035, 0, 6.283); x.fill();
    T.porte = tex(grain(c, 10), true, false);
  }

  /* gaufre : quadrillage doré, cases plus sombres (relief inclus) */
  {
    const c = pixels(toile(256), (u, v) => { const fu = (u * 6) % 1, fv = (v * 6) % 1, mur = fu < 0.22 || fv < 0.22, n = fbm(u, v, 8, 3); const k = mur ? 0.95 + n * 0.1 : 0.62 + n * 0.12; return [k, k * 0.68, k * 0.28]; });
    T.gaufre = tex(c); T.gaufre.wrapS = T.gaufre.wrapT = THREE.ClampToEdgeWrapping;
    const b = pixels(toile(128), (u, v) => { const fu = (u * 6) % 1, fv = (v * 6) % 1; const k = fu < 0.22 || fv < 0.22 ? 0.95 : 0.15; return [k, k, k]; });
    T.gaufreB = tex(b, false); T.gaufreB.wrapS = T.gaufreB.wrapT = THREE.ClampToEdgeWrapping;
  }

  /* feuillage : touffes de feuilles en niveaux de gris (la couleur vient de chaque arbre) */
  {
    const c = toile(S / 2), x = c.getContext('2d'), W = S / 2, r = mulberry32(5);
    x.fillStyle = '#7a7a7a'; x.fillRect(0, 0, W, W);
    for (let i = 0; i < 2600; i++) { const px = r() * W, py = r() * W, s = (2 + r() * 4) * W / 256, l = (70 + r() * 185) | 0; x.save(); x.translate(px, py); x.rotate(r() * 6.28); x.fillStyle = `rgb(${l},${l},${l})`; x.beginPath(); x.ellipse(0, 0, s, s * 0.5, 0, 0, 6.283); x.fill(); x.restore(); }
    T.feuilles = tex(c);
  }
  return T;
}

/* ---------- enseignes et écriteaux (texte dessiné, néon possible) ---------- */
export function enseigne(texte, { w = 1024, h = 256, police = '700 150px Oswald, Impact, sans-serif', fond = null, couleur = '#ffffff', neon = null, bord = null, aniso = 8, lignes = null } = {}){
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (fond) { x.fillStyle = fond; x.fillRect(0, 0, w, h); }
  if (bord) { x.strokeStyle = bord; x.lineWidth = h * 0.05; x.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = police;
  const L = lignes || [texte];
  L.forEach((t, i) => {
    const y = h * (i + 0.5) / L.length;
    let size = parseFloat(police.match(/(\d+)px/)[1]); while (x.measureText(t).width > w * 0.9 && size > 10) { size -= 4; x.font = police.replace(/\d+px/, size + 'px'); }
    if (neon) { x.shadowColor = neon; x.shadowBlur = h * 0.12; x.fillStyle = neon; x.fillText(t, w / 2, y); x.shadowBlur = h * 0.05; }
    x.fillStyle = couleur; x.fillText(t, w / 2, y); x.shadowBlur = 0; x.font = police;
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
}
