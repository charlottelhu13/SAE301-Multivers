/* Multivers Escape · Backrooms — textures dessinées par le code (aucune image externe)
   Rendu réaliste : chaque matière a sa couleur, son relief (carte de normales) et sa rugosité.
   - papier peint jauni à rayures et chevrons, lés et raccords visibles (période 0,9 m)
   - moquette bouclée moutarde, marbrée et usée (période 1,5 m)
   - dalles de faux plafond 60 × 60 cm fissurées, ossature en T (période 1,2 m)
   - diffuseur des dalles lumineuses, crasse des murs (coulures, remontées d'humidité)
   - décalcomanies : écritures au feutre, empreintes de chaussures, plan d'évacuation, photo jaunie, étiquettes
   Toutes les textures de matière sont « sans couture » : elles se répètent sans raccord visible. */
import { mulberry32 } from './niveau.js';

export const PERIODE = { mur: 0.9, moquette: 1.5, plafond: 1.2, crasse: 1.8 };   // chaque période divise 126 m : le niveau se répète sans raccord

const sm = (a, b, x) => { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;

/* bruit de valeur périodique (px × py mailles sur le carré), interpolation quintique */
function bruit(S, px, py, r){
  const g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = r();
  const out = new Float32Array(S * S), qx = new Float32Array(S), ix0 = new Int32Array(S), ix1 = new Int32Array(S);
  for (let x = 0; x < S; x++) { const f = x / S * px, i = Math.floor(f), t = f - i; qx[x] = t * t * t * (t * (t * 6 - 15) + 10); ix0[x] = i % px; ix1[x] = (i + 1) % px; }
  for (let y = 0; y < S; y++) {
    const f = y / S * py, j = Math.floor(f), t = f - j, sy = t * t * t * (t * (t * 6 - 15) + 10), r0 = (j % py) * px, r1 = ((j + 1) % py) * px, o = y * S;
    for (let x = 0; x < S; x++) {
      const a = g[r0 + ix0[x]], b = g[r0 + ix1[x]], c = g[r1 + ix0[x]], d = g[r1 + ix1[x]], sx = qx[x];
      out[o + x] = a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    }
  }
  return out;
}
function fbm(S, px, py, oct, r, gain = 0.5){
  const out = new Float32Array(S * S); let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++) { const n = bruit(S, px << o, py << o, r); for (let i = 0; i < n.length; i++) out[i] += n[i] * amp; tot += amp; amp *= gain; }
  for (let i = 0; i < out.length; i++) out[i] /= tot;
  return out;
}
function flou(src, S, rad){
  const a = new Float32Array(S * S), b = new Float32Array(S * S), n = 2 * rad + 1;
  for (let y = 0; y < S; y++) { let s = 0; for (let k = -rad; k <= rad; k++) s += src[y * S + ((k % S) + S) % S]; for (let x = 0; x < S; x++) { a[y * S + x] = s / n; s += src[y * S + (x + rad + 1) % S] - src[y * S + ((x - rad) % S + S) % S]; } }
  for (let x = 0; x < S; x++) { let s = 0; for (let k = -rad; k <= rad; k++) s += a[(((k % S) + S) % S) * S + x]; for (let y = 0; y < S; y++) { b[y * S + x] = s / n; s += a[((y + rad + 1) % S) * S + x] - a[(((y - rad) % S + S) % S) * S + x]; } }
  return b;
}
/* relief → carte de normales (rangée 0 = bas de la texture, comme une DataTexture) */
function normales(h, S, k){
  const d = new Uint8Array(S * S * 4), kk = k * S / 1024;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const l = h[y * S + (x - 1 + S) % S], rr = h[y * S + (x + 1) % S], dn = h[((y - 1 + S) % S) * S + x], up = h[((y + 1) % S) * S + x];
    let nx = -(rr - l) * kk, ny = -(up - dn) * kk, nz = 1; const L = Math.hypot(nx, ny, nz); nx /= L; ny /= L; nz /= L;
    const i = (y * S + x) * 4; d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  return d;
}

export function creerTextures(THREE, { S = 1024, aniso = 8 } = {}){
  const tex = (data, size, srgb) => {
    const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true; t.anisotropy = aniso; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t;
  };
  const canvasTex = (cv, srgb = true) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = aniso; return t; };
  const T = {};

  /* ---------- papier peint ---------- */
  {
    const r = mulberry32(11), N2 = S * S;
    const tache = fbm(S, 3, 3, 4, r), fibre = fbm(S, 160, 40, 2, r), fibre2 = fbm(S, 320, 80, 1, r);
    const col = new Uint8Array(N2 * 4), rug = new Uint8Array(N2 * 4), h = new Float32Array(N2);
    const e = 0.7 / (S / 8);                    // demi-largeur d'un pixel, en largeur de colonne
    const trait = (f, a, b) => sm(a - e, a + e, f) * (1 - sm(b - e, b + e, f));
    for (let y = 0; y < S; y++) {
      const v = y / S;
      for (let x = 0; x < S; x++) {
        const i = y * S + x, u = x / S, su = u * 8, ci = Math.floor(su), fu = su - ci;
        // double filet foncé entre deux colonnes, filet clair au milieu
        const ln = trait(fu, 0.012, 0.032) + trait(fu, 0.054, 0.072), ln2 = trait(fu, 0.495, 0.505) * 0.35;
        // motif : chevron pointé vers le haut et petit point, en quinconce d'une colonne à l'autre
        const sv = v * 8 + (ci & 1) * 0.5, fv = sv - Math.floor(sv);
        const lx = (fu - 0.535) / 0.27, ly = (fv - 0.5) / 0.27;
        let m = 0;
        if (Math.abs(lx) < 1) { const dch = Math.abs(ly - (0.25 - 0.8 * Math.abs(lx))); m = 1 - sm(0.07, 0.15, dch); m *= 1 - sm(0.85, 1, Math.abs(lx)); }
        m += (1 - sm(0.08, 0.15, Math.hypot(lx, ly + 0.55))) * 0.8;
        const impression = 0.75 + 0.25 * tache[i] + (fibre2[i] - 0.5) * 0.3;
        const encre = clamp01(0.55 * ln + ln2 + 0.36 * m * impression);
        // papier : marbrure lente, fibres verticales, grain
        const g = Math.random();
        const pap = 1 + (tache[i] - 0.5) * 0.12 + (fibre[i] - 0.5) * 0.07 + (g - 0.5) * 0.035;
        let cr = 213 * pap, cg = 194 * pap, cb = 108 * pap;
        cr += (172 * pap - cr) * encre; cg += (152 * pap - cg) * encre; cb += (76 * pap - cb) * encre;
        // raccord entre deux lés (une fois par période) : fine ligne foncée et colle jaunie autour
        const dpx = Math.min(x, S - x), joint = 1 - sm(0.6 * S / 1024, 2.4 * S / 1024, dpx), colle = 1 - sm(4 * S / 1024, 22 * S / 1024, dpx);
        cr *= 1 - 0.22 * joint; cg *= 1 - 0.24 * joint; cb *= 1 - 0.3 * joint;
        cr *= 1 + 0.02 * colle; cb *= 1 - 0.07 * colle;
        const o = i * 4; col[o] = cr; col[o + 1] = cg; col[o + 2] = cb; col[o + 3] = 255;
        h[i] = 0.5 * fibre[i] + 0.25 * fibre2[i] + 0.12 * g + 0.3 * m + 0.1 * ln - 0.7 * joint + 0.25 * colle;
        const ro = clamp01(0.86 - 0.13 * encre + (g - 0.5) * 0.05 - 0.06 * colle) * 255; rug[o] = rug[o + 1] = rug[o + 2] = ro; rug[o + 3] = 255;
      }
    }
    T.murCouleur = tex(col, S, true); T.murNormale = tex(normales(h, S, 2.2), S, false); T.murRugo = tex(rug, S, false);
  }

  /* ---------- moquette ---------- */
  {
    const r = mulberry32(23), N2 = S * S;
    const marbre = fbm(S, 5, 5, 4, r), usure = fbm(S, 2, 3, 3, r), sillons = fbm(S, 3, 40, 2, r);
    const brut = new Float32Array(N2); for (let i = 0; i < N2; i++) brut[i] = r();
    const touffe = flou(brut, S, 1), touffe2 = flou(brut, S, 2);
    const col = new Uint8Array(N2 * 4), rug = new Uint8Array(N2 * 4), h = new Float32Array(N2);
    for (let i = 0; i < N2; i++) {
      const p = clamp01((touffe[i] - 0.5) * 3.2 + 0.5) * 0.6 + clamp01((touffe2[i] - 0.5) * 5 + 0.5) * 0.4;
      const tch = r() < 0.004 ? 0.55 : 1;
      const k = (0.78 + 0.42 * p) * (1 + (marbre[i] - 0.5) * 0.2) * (1 + (sillons[i] - 0.5) * 0.07) * (1 - 0.1 * sm(0.55, 0.8, usure[i])) * tch;
      const o = i * 4; col[o] = 162 * k; col[o + 1] = 136 * k; col[o + 2] = 78 * k * (0.96 + 0.08 * marbre[i]); col[o + 3] = 255;
      h[i] = p * 0.85 + marbre[i] * 0.15;
      const ro = (0.93 + 0.05 * (1 - p)) * 255; rug[o] = rug[o + 1] = rug[o + 2] = ro; rug[o + 3] = 255;
    }
    T.moquetteCouleur = tex(col, S, true); T.moquetteNormale = tex(normales(h, S, 3.2), S, false); T.moquetteRugo = tex(rug, S, false);
  }

  /* ---------- faux plafond : 2 × 2 dalles de 60 cm, fissures et ossature en T ---------- */
  {
    const r = mulberry32(31), N2 = S * S;
    const marbre = fbm(S, 6, 6, 3, r);
    const trous = new Float32Array(N2);
    // « vermiculures » des dalles acoustiques : petits traits sinueux enfoncés
    const nb = Math.floor(N2 / 170), pas = S / 1024;
    for (let k = 0; k < nb; k++) {
      let x = r() * S, y = r() * S, a = r() * Math.PI * 2; const L = (2 + r() * 7) * Math.max(1, pas * 1.4), f = 0.55 + r() * 0.45;
      for (let s = 0; s < L; s++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 0.9; y += Math.sin(a) * 0.9; const xi = ((Math.floor(x) % S) + S) % S, yi = ((Math.floor(y) % S) + S) % S; trous[yi * S + xi] = Math.max(trous[yi * S + xi], f); }
    }
    const tr = flou(trous, S, 1);
    const col = new Uint8Array(N2 * 4), rug = new Uint8Array(N2 * 4), h = new Float32Array(N2);
    const var4 = [1.0, 0.975, 0.99, 0.965];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = y * S + x, u = x / S, v = y / S, tu = u * 2 - Math.floor(u * 2), tv = v * 2 - Math.floor(v * 2);
      const tile = Math.floor(u * 2) + 2 * Math.floor(v * 2), e = Math.min(tu, 1 - tu, tv, 1 - tv) * 0.6;   // mètres jusqu'au bord de la dalle
      const t = 1 - sm(0.0105, 0.0125, e), bev = sm(0.0125, 0.03, e), p = clamp01(tr[i] * 1.6);
      let k = var4[tile] * (1 + (marbre[i] - 0.5) * 0.06) * (1 - 0.32 * p) * (0.82 + 0.18 * bev);
      let cr = 232 * k, cg = 225 * k, cb = 202 * k;
      cr += (222 - cr) * t; cg += (217 - cg) * t; cb += (203 - cb) * t;
      const o = i * 4; col[o] = cr; col[o + 1] = cg; col[o + 2] = cb; col[o + 3] = 255;
      h[i] = t * 1.0 + (1 - t) * (0.25 + 0.35 * bev - 0.35 * p);
      const ro = (t ? 0.6 : 0.95) * 255 * (t ? 1 : 1); rug[o] = rug[o + 1] = rug[o + 2] = t > 0.5 ? 150 : 242; rug[o + 3] = 255;
    }
    T.plafondCouleur = tex(col, S, true); T.plafondNormale = tex(normales(h, S, 2.6), S, false); T.plafondRugo = tex(rug, S, false);
  }

  /* ---------- crasse des murs : R = marbrure, G = coulures verticales, B = moisissure ---------- */
  {
    const s = Math.max(128, S >> 1), r = mulberry32(41), N2 = s * s;
    const marbre = fbm(s, 4, 4, 5, r), coul = fbm(s, 48, 3, 3, r), col1 = fbm(s, 24, 1, 2, r), mois = fbm(s, 10, 10, 4, r);
    const d = new Uint8Array(N2 * 4);
    for (let i = 0; i < N2; i++) {
      const c = sm(0.55, 0.75, col1[i]) * sm(0.35, 0.75, coul[i]);
      d[i * 4] = marbre[i] * 255; d[i * 4 + 1] = c * 255; d[i * 4 + 2] = sm(0.62, 0.8, mois[i]) * 255; d[i * 4 + 3] = 255;
    }
    T.crasse = tex(d, s, false);
  }

  /* ---------- diffuseur des dalles lumineuses (120 × 60 cm) ---------- */
  {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d');
    x.fillStyle = '#e9e6dc'; x.fillRect(0, 0, 512, 256);
    const g = x.createLinearGradient(0, 14, 0, 242);
    g.addColorStop(0, '#f6f0d8'); g.addColorStop(0.3, '#fffdf0'); g.addColorStop(0.5, '#fbf6e2'); g.addColorStop(0.7, '#fffdf0'); g.addColorStop(1, '#f6f0d8');
    x.fillStyle = g; x.fillRect(14, 14, 484, 228);
    x.globalAlpha = 0.08; x.fillStyle = '#8a8060';
    for (let yy = 14; yy < 242; yy += 6) x.fillRect(14, yy, 484, 1);
    for (let xx = 14; xx < 498; xx += 6) x.fillRect(xx, 14, 1, 228);
    x.globalAlpha = 1; x.strokeStyle = '#bdb8a6'; x.lineWidth = 3; x.strokeRect(13, 13, 486, 230);
    T.dalle = canvasTex(cv);
  }

  /* ---------- écritures au feutre noir (fond transparent) ---------- */
  T.ecriture = (texte, fleche = '→', graine = 1) => {
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const x = cv.getContext('2d'), r = mulberry32(graine * 97 + 13);
    x.fillStyle = x.strokeStyle = 'rgba(14,11,7,0.92)'; x.lineCap = 'round'; x.lineJoin = 'round';
    // flèche à main levée
    const fl = (x0, y0, x1, y1, w) => {
      x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0);
      const mx = (x0 + x1) / 2 + (r() - 0.5) * 30, my = (y0 + y1) / 2 + (r() - 0.5) * 30; x.quadraticCurveTo(mx, my, x1, y1); x.stroke();
      const a = Math.atan2(y1 - my, x1 - mx), L = w * 3.2;
      for (const s of [-1, 1]) { x.beginPath(); x.moveTo(x1, y1); x.lineTo(x1 - Math.cos(a + s * 0.55) * L, y1 - Math.sin(a + s * 0.55) * L); x.stroke(); }
    };
    let ty = 300, tx = 70;
    if (fleche === '↑') { fl(512, 250, 512 + (r() - 0.5) * 30, 50, 22); ty = 420; tx = 300; }
    if (fleche === '←') { fl(380, 140, 70, 160, 22); }
    if (fleche === '→') { fl(560, 150, 950, 130, 22); }
    if (fleche === '↓') { fl(860, 90, 880, 420, 20); }
    // lettres une à une : taille, angle et ligne de base irréguliers
    const taille = texte.length > 12 ? 92 : 138;
    x.textBaseline = 'alphabetic';
    for (const ch of texte) {
      const sz = taille * (0.9 + r() * 0.2); x.font = `900 ${sz}px Impact, "Arial Black", "Helvetica Neue", sans-serif`;
      const w = x.measureText(ch).width;
      x.save(); x.translate(tx, ty + (r() - 0.5) * 16); x.rotate((r() - 0.5) * 0.16); x.fillText(ch, 0, 0); x.restore();
      tx += w * (0.9 + r() * 0.08) + 2; if (tx > 960) { tx = 70; ty += taille * 1.05; }
    }
    // coulures d'encre sous les lettres
    const img0 = x.getImageData(0, 0, 1024, 512), d0 = img0.data;
    for (let k = 0; k < 18; k++) {
      const px = 40 + Math.floor(r() * 940); let py = 0;
      for (let yy = 500; yy > 0; yy--) if (d0[(yy * 1024 + px) * 4 + 3] > 120) { py = yy; break; }
      if (!py || r() < 0.4) continue;
      const L = 20 + r() * 90; x.lineWidth = 3 + r() * 4; x.beginPath(); x.moveTo(px, py - 4); x.lineTo(px + (r() - 0.5) * 3, py + L); x.stroke();
      x.beginPath(); x.arc(px, py + L, x.lineWidth * 0.8, 0, 7); x.fill();
    }
    // le feutre accroche mal sur le papier : on ronge un peu l'encre
    const img = x.getImageData(0, 0, 1024, 512), d = img.data;
    for (let i = 3; i < d.length; i += 4) if (d[i]) d[i] = d[i] * (0.62 + 0.38 * r());
    x.putImageData(img, 0, 0);
    return canvasTex(cv);
  };

  /* ---------- empreinte de chaussure humide ---------- */
  {
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 320; const x = cv.getContext('2d'), r = mulberry32(5);
    x.save(); x.beginPath();
    x.ellipse(64, 92, 52, 86, 0, 0, Math.PI * 2); x.ellipse(60, 250, 40, 58, 0, 0, Math.PI * 2); x.rect(30, 150, 66, 70); x.clip();
    x.fillStyle = 'rgba(26,18,8,0.62)'; x.fillRect(0, 0, 128, 320);            // semelle mouillée
    x.fillStyle = 'rgba(18,12,5,0.95)';                                          // crampons, plus marqués
    for (let yy = 4; yy < 316; yy += 11) { if (yy > 168 && yy < 196) continue; x.beginPath(); x.moveTo(0, yy); for (let xx = 0; xx <= 128; xx += 16) x.lineTo(xx, yy + ((xx / 16) % 2 ? 4 : 0)); x.lineTo(128, yy + 6); x.lineTo(0, yy + 6); x.fill(); }
    x.restore();
    const img = x.getImageData(0, 0, 128, 320), d = img.data;
    for (let i = 3; i < d.length; i += 4) if (d[i]) d[i] = d[i] * (0.72 + 0.28 * r());
    x.putImageData(img, 0, 0);
    T.empreinte = canvasTex(cv);
  }

  /* ---------- anneau sombre autour des pieds de chaise « fondus » dans la moquette ---------- */
  {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
    const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(30,22,8,0.85)'); g.addColorStop(0.35, 'rgba(45,34,12,0.55)'); g.addColorStop(1, 'rgba(45,34,12,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); T.fonte = canvasTex(cv);
  }

  /* ---------- trou dans le faux plafond (bords déchiquetés) ---------- */
  {
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'), r = mulberry32(9);
    x.fillStyle = 'rgba(8,7,4,1)'; x.beginPath();
    for (let k = 0; k <= 48; k++) { const a = k / 48 * Math.PI * 2, R = 170 + (r() - 0.5) * 70 + (k % 5 === 0 ? 40 : 0); const px = 256 + Math.cos(a) * R * 1.25, py = 256 + Math.sin(a) * R * 0.85; k ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.fill();
    const g = x.createRadialGradient(256, 256, 150, 256, 256, 256); g.addColorStop(0, 'rgba(60,48,26,0)'); g.addColorStop(0.7, 'rgba(60,48,26,0.55)'); g.addColorStop(1, 'rgba(60,48,26,0)');
    x.globalCompositeOperation = 'destination-over'; x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    T.trou = canvasTex(cv);
  }

  /* ---------- plan d'évacuation (aucune sortie, plein de « vous êtes ici ») ---------- */
  {
    const cv = document.createElement('canvas'); cv.width = 768; cv.height = 540; const x = cv.getContext('2d'), r = mulberry32(17);
    x.fillStyle = '#f4efdc'; x.fillRect(0, 0, 768, 540);
    x.fillStyle = '#1e6b3a'; x.fillRect(0, 0, 768, 70); x.fillRect(0, 0, 14, 540); x.fillRect(754, 0, 14, 540); x.fillRect(0, 526, 768, 14);
    x.fillStyle = '#fff'; x.font = '700 34px Arial, Helvetica, sans-serif'; x.fillText('PLAN D’ÉVACUATION', 34, 46); x.font = '600 22px Arial, Helvetica, sans-serif'; x.fillText('NIVEAU 0', 640, 44);
    x.strokeStyle = '#222'; x.lineWidth = 4; x.strokeRect(40, 96, 500, 400);
    const cs = 25;
    for (let gy = 0; gy < 16; gy++) for (let gx = 0; gx < 20; gx++) {
      if (r() < 0.32) { x.beginPath(); x.moveTo(40 + gx * cs, 96 + gy * cs); x.lineTo(40 + (gx + 1) * cs, 96 + gy * cs); x.stroke(); }
      if (r() < 0.32) { x.beginPath(); x.moveTo(40 + gx * cs, 96 + gy * cs); x.lineTo(40 + gx * cs, 96 + (gy + 1) * cs); x.stroke(); }
    }
    for (let k = 0; k < 7; k++) { const px = 60 + r() * 460, py = 116 + r() * 360; x.fillStyle = '#d52b1e'; x.beginPath(); x.arc(px, py, 9, 0, 7); x.fill(); }
    x.fillStyle = '#222'; x.font = '700 20px Arial, sans-serif'; x.fillText('LÉGENDE', 566, 120);
    x.font = '16px Arial, sans-serif';
    x.fillStyle = '#d52b1e'; x.beginPath(); x.arc(578, 150, 8, 0, 7); x.fill(); x.fillStyle = '#222'; x.fillText('Vous êtes ici', 594, 156);
    x.fillStyle = '#1e6b3a'; x.fillRect(570, 176, 16, 16); x.fillStyle = '#222'; x.fillText('Sortie : —', 594, 190);
    x.fillText('Point de', 566, 230); x.fillText('rassemblement : ?', 566, 252);
    x.font = 'italic 15px Arial, sans-serif'; x.fillText('Ne pas utiliser', 566, 300); x.fillText('les ascenseurs.', 566, 320); x.fillText('Il n’y a pas', 566, 350); x.fillText('d’ascenseur.', 566, 370);
    const tch = x.createRadialGradient(620, 440, 10, 620, 440, 140); tch.addColorStop(0, 'rgba(150,110,40,0.35)'); tch.addColorStop(1, 'rgba(150,110,40,0)'); x.fillStyle = tch; x.fillRect(0, 0, 768, 540);
    T.plan = canvasTex(cv);
  }

  /* ---------- photo jaunie (évocation dessinée, pas la vraie photo) ---------- */
  T.dessinPiece = (cv, { apres = false } = {}) => {
    const w = cv.width, hh = cv.height, x = cv.getContext('2d'), r = mulberry32(apres ? 3 : 2);
    const fx = w * 0.5, fy = hh * 0.47, bw = w * 0.3, bh = hh * 0.26;
    const mur = apres ? ['#f2f2ee', '#e4e4df', '#d8d8d2'] : ['#d2bf6a', '#c2ad57', '#b39f4c'];
    // plafond, sol, murs en perspective
    x.fillStyle = apres ? '#f6f6f2' : '#d9d2b0'; x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(fx + bw / 2, fy - bh / 2); x.lineTo(fx - bw / 2, fy - bh / 2); x.fill();
    x.fillStyle = apres ? '#55585c' : '#8b7a40'; x.beginPath(); x.moveTo(0, hh); x.lineTo(w, hh); x.lineTo(fx + bw / 2, fy + bh / 2); x.lineTo(fx - bw / 2, fy + bh / 2); x.fill();
    x.fillStyle = mur[1]; x.beginPath(); x.moveTo(0, 0); x.lineTo(fx - bw / 2, fy - bh / 2); x.lineTo(fx - bw / 2, fy + bh / 2); x.lineTo(0, hh); x.fill();
    x.fillStyle = mur[2]; x.beginPath(); x.moveTo(w, 0); x.lineTo(fx + bw / 2, fy - bh / 2); x.lineTo(fx + bw / 2, fy + bh / 2); x.lineTo(w, hh); x.fill();
    x.fillStyle = mur[0]; x.fillRect(fx - bw / 2, fy - bh / 2, bw, bh);
    // dalles lumineuses au plafond
    x.fillStyle = apres ? '#ffffff' : '#fffbe6';
    for (let k = 0; k < 3; k++) { const t = 0.25 + k * 0.25, yy = (fy - bh / 2) * (1 - t), ww = w * (1 - t) * 0.25 + bw * t * 0.25; x.fillRect(fx - ww / 2, yy - 4 * (1 - t) - 2, ww, 5 + 8 * (1 - t)); }
    if (!apres) { // cloisons qui avancent dans la pièce
      x.fillStyle = mur[0]; x.fillRect(fx - bw * 0.9, fy - bh * 0.62, bw * 0.24, bh * 1.25); x.fillStyle = mur[2]; x.fillRect(fx + bw * 0.6, fy - bh * 0.7, bw * 0.18, bh * 1.4);
    } else { // piste de voitures télécommandées : bordures colorées sur le sol gris
      x.lineWidth = Math.max(3, w / 120);
      for (const [c, k] of [['#e53935', 0.62], ['#ffffff', 0.72], ['#1e88e5', 0.82], ['#ffffff', 0.92]]) { x.strokeStyle = c; x.beginPath(); x.ellipse(fx, hh * k + 10, w * (0.12 + k * 0.32), hh * (0.04 + (k - 0.6) * 0.18), 0, Math.PI, 0); x.stroke(); }
    }
    // grain et vignettage d'une vieille photo
    const img = x.getImageData(0, 0, w, hh), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 26; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    x.putImageData(img, 0, 0);
    const v = x.createRadialGradient(w / 2, hh / 2, Math.min(w, hh) * 0.3, w / 2, hh / 2, Math.max(w, hh) * 0.72);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, apres ? 'rgba(0,0,0,0.25)' : 'rgba(40,25,0,0.5)'); x.fillStyle = v; x.fillRect(0, 0, w, hh);
    return cv;
  };
  {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 420; const x = cv.getContext('2d');
    x.fillStyle = '#efe9d6'; x.fillRect(0, 0, 512, 420);
    const ph = document.createElement('canvas'); ph.width = 460; ph.height = 300; T.dessinPiece(ph); x.drawImage(ph, 26, 24);
    x.fillStyle = 'rgba(20,30,90,0.85)'; x.font = 'italic 34px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive'; x.fillText('2002 ?', 36, 382);
    const tch = x.createRadialGradient(400, 360, 5, 400, 360, 160); tch.addColorStop(0, 'rgba(140,100,30,0.3)'); tch.addColorStop(1, 'rgba(140,100,30,0)'); x.fillStyle = tch; x.fillRect(0, 0, 512, 420);
    T.photo = canvasTex(cv);
  }

  /* ---------- étiquette de cassette VHS ---------- */
  {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const x = cv.getContext('2d');
    x.fillStyle = '#f3f0e4'; x.fillRect(0, 0, 256, 96); x.strokeStyle = '#6b8fd1'; x.lineWidth = 2;
    for (let yy = 34; yy < 96; yy += 18) { x.beginPath(); x.moveTo(8, yy); x.lineTo(248, yy); x.stroke(); }
    x.fillStyle = '#1b1b4a'; x.font = '700 22px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive'; x.fillText('NE PAS EFFACER', 14, 28); x.font = '20px "Segoe Print", "Comic Sans MS", cursive'; x.fillText('niveau 0 — essai 3', 14, 66);
    T.etiquette = canvasTex(cv);
  }

  /* ---------- repères des points interactifs (discrets) ---------- */
  T.repere = (fait) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
    const g = x.createRadialGradient(64, 64, 6, 64, 64, 60); g.addColorStop(0, fait ? 'rgba(170,255,170,0.55)' : 'rgba(255,248,200,0.6)'); g.addColorStop(1, 'rgba(255,248,200,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    x.strokeStyle = fait ? '#c9ffc9' : '#fffbe6'; x.lineWidth = 6; x.beginPath(); x.arc(64, 64, 30, 0, 7); x.stroke();
    x.fillStyle = x.strokeStyle; x.font = '700 40px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(fait ? '✓' : '!', 64, 66);
    return canvasTex(cv);
  };
  return T;
}
