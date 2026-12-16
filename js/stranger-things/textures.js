/* Multivers Escape · Stranger Things — textures dessinées par le code (aucune image externe)
   Toutes se répètent sans couture. Chaque recette donne une couleur (map) et souvent une carte de normales (relief),
   calculée à partir d'une carte de hauteurs. Les bruits sont précalculés une fois et partagés (génération rapide). */
import * as THREE from 'three';
import { mulberry32, clamp } from './outils.js';

const h2 = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); };

export function creerTextures({ taille = 512, grand = taille, aniso = 8 }){
  const T = {};
  /* champs de bruit partagés : fbm périodique précalculé, lu par simple indexation */
  const champs = new Map();
  function champ(S, f, oct, seed){
    const k = S + ':' + f + ':' + oct + ':' + seed; if (champs.has(k)) return champs.get(k);
    const out = new Float32Array(S * S), r = mulberry32(seed); let tot = 0, amp = 0.5;
    for (let o = 0; o < oct; o++) { // octaves : grilles aléatoires périodiques interpolées (boucles simples, rapides)
      const F = Math.max(1, Math.round(f * Math.pow(2, o))), G = new Float32Array(F * F); for (let q = 0; q < G.length; q++) G[q] = r();
      const sc = F / S, ux = new Int32Array(S), fx = new Float32Array(S);
      for (let i = 0; i < S; i++) { const x = i * sc, xi = Math.floor(x); ux[i] = xi % F; const t = x - xi; fx[i] = t * t * (3 - 2 * t); }
      for (let j = 0; j < S; j++) { const y0 = ux[j], y1 = (y0 + 1) % F, ty = fx[j], r0 = y0 * F, r1 = y1 * F, row = j * S;
        for (let i = 0; i < S; i++) { const x0 = ux[i], x1 = (x0 + 1) % F, tx = fx[i], a = G[r0 + x0], b = G[r0 + x1], c = G[r1 + x0], d = G[r1 + x1];
          out[row + i] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty); } }
      tot += amp; amp *= 0.5;
    }
    for (let q = 0; q < out.length; q++) out[q] /= tot;
    champs.set(k, out); return out;
  }
  const L = (F, S, i, j) => F[(((j % S) + S) % S) * S + (((i % S) + S) % S)];
  const toile = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const tex = (c, srgb = true, rep = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; };
  // remplit couleur et hauteur pixel par pixel : f(i, j, S) -> [r, g, b, h] (0 à 1)
  function peindre(S, f){
    const c = toile(S), x = c.getContext('2d'), im = x.createImageData(S, S), d = im.data, H = new Float32Array(S * S);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const k = j * S + i, o = f(i, j, S); d[k * 4] = clamp(o[0], 0, 1) * 255; d[k * 4 + 1] = clamp(o[1], 0, 1) * 255; d[k * 4 + 2] = clamp(o[2], 0, 1) * 255; d[k * 4 + 3] = 255; H[k] = o[3] ?? 0.5; }
    x.putImageData(im, 0, 0); return { c, H, S };
  }
  // carte de normales à partir des hauteurs (différences centrées, bords repliés)
  function normales({ H, S }, force = 2){
    const c = toile(S), x = c.getContext('2d'), im = x.createImageData(S, S), d = im.data;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const dx = (L(H, S, i + 1, j) - L(H, S, i - 1, j)) * force * S / 256, dy = (L(H, S, i, j + 1) - L(H, S, i, j - 1)) * force * S / 256;
      const l = Math.hypot(dx, dy, 1), k = (j * S + i) * 4; d[k] = (-dx / l * 0.5 + 0.5) * 255; d[k + 1] = (dy / l * 0.5 + 0.5) * 255; d[k + 2] = (1 / l * 0.5 + 0.5) * 255; d[k + 3] = 255;
    }
    x.putImageData(im, 0, 0); return tex(c, false);
  }
  const fini = (o, nf) => ({ map: tex(o.c), normal: nf ? normales(o, nf) : null });

  /* ---------- sol : trois couches mélangées sur le relief (herbe, feuilles mortes, terre) ---------- */
  {
    const S = grand, F1 = champ(S, 8, 5, 11), F2 = champ(S, 64, 3, 12), F3 = champ(S, 24, 4, 13);
    // herbe d'automne : brins fins, touffes plus claires, terre qui perce
    const herbe = peindre(S, (i, j) => { const n = L(F1, S, i, j), m = L(F2, S, i * 3, j * 3), t = L(F3, S, i, j), brin = h2(i, (j / 3) | 0); const k = 0.48 + n * 0.28 + m * 0.18 + (brin > 0.82 ? 0.1 : 0) - (t < 0.3 ? 0.12 : 0);
      return [k * (0.58 + t * 0.25), k * (0.66 + n * 0.12), k * 0.3, 0.4 + m * 0.4 + (brin > 0.82 ? 0.2 : 0)]; });
    { const x = herbe.c.getContext('2d'), r = mulberry32(4); for (let i = 0; i < S * 2.2; i++) { const px = r() * S, py = r() * S, l = (3 + r() * 9) * S / 512, a = -1.57 + (r() - 0.5) * 0.9, g = 90 + r() * 90; x.strokeStyle = `rgba(${g * 0.9 | 0},${g | 0},${g * 0.35 | 0},.55)`; x.lineWidth = Math.max(1, S / 700); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); } }
    T.herbe = fini(herbe, 1.2);
    // feuilles mortes : des centaines de feuilles en forme, nervure au milieu
    const lit = peindre(S, (i, j) => { const n = L(F1, S, i + 50, j), m = L(F2, S, i, j + 70); const k = 0.28 + n * 0.2 + m * 0.08; return [k * 1.1, k * 0.8, k * 0.55, 0.3 + n * 0.3]; });
    { const x = lit.c.getContext('2d'), r = mulberry32(9), C = ['#b85a1c', '#d8902a', '#8a3a16', '#c87a2a', '#6a4a22', '#a8641e', '#e0b040', '#7a2a12'];
      for (let i = 0; i < S * 2.4; i++) { const px = r() * S, py = r() * S, s = (4 + r() * 9) * S / 512; x.save(); x.translate(px, py); x.rotate(r() * 6.28); x.globalAlpha = 0.65 + r() * 0.35; x.fillStyle = C[(r() * C.length) | 0];
        x.beginPath(); x.moveTo(-s, 0); x.quadraticCurveTo(0, -s * 0.55, s, 0); x.quadraticCurveTo(0, s * 0.55, -s, 0); x.fill(); x.strokeStyle = 'rgba(40,20,8,.45)'; x.lineWidth = Math.max(0.6, S / 900); x.beginPath(); x.moveTo(-s, 0); x.lineTo(s, 0); x.stroke(); x.restore(); }
      x.globalAlpha = 1; x.strokeStyle = 'rgba(30,20,12,.6)'; for (let i = 0; i < 90; i++) { const px = r() * S, py = r() * S, a = r() * 6.28, l = (8 + r() * 24) * S / 512; x.lineWidth = Math.max(1, S / 500); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); } }
    T.litiere = fini(lit, 1.4);
    // terre et gravillons
    const terre = peindre(S, (i, j) => { const n = L(F1, S, i + 9, j + 30), m = L(F2, S, i + 3, j), g = h2(i, j), cail = L(F3, S, i * 2, j * 2) > 0.66 && g > 0.6; const k = 0.34 + n * 0.22 + m * 0.1 + (cail ? 0.16 : 0); return [k * 1.05, k * 0.86, k * 0.66, n * 0.5 + (cail ? 0.4 : 0)]; });
    T.terre = fini(terre, 1.6);
  }

  /* ---------- route : asphalte granuleux, fissures colmatées, double ligne jaune, lignes de rive (u = travers de la voie) ---------- */
  {
    const S = grand, F1 = champ(S, 6, 4, 21), F2 = champ(S, 96, 2, 22), F3 = champ(S, 3, 3, 23);
    const asphalte = (o) => peindre(S, (i, j) => { const n = L(F1, S, i + o, j), g = L(F2, S, i + o, j), t = h2(i + o, j), u = L(F3, S, i, j + o); const k = 0.16 + n * 0.07 + g * 0.06 + (t > 0.95 ? 0.12 : t < 0.04 ? -0.04 : 0) - (u > 0.7 ? 0.035 : 0); return [k, k, k * 1.05, 0.5 + g * 0.3 + (t > 0.95 ? 0.2 : 0) - (u > 0.7 ? 0.1 : 0)]; });
    // fissures fines et ramifiées (joint de goudron discret) + quelques taches légères
    const fissures = (o, x, r) => { const k = S / 512; x.lineCap = x.lineJoin = 'round';
      const trait = (px, py, ang, n, w) => { x.lineWidth = w * k; x.beginPath(); x.moveTo(px, py); for (let i = 0; i < n; i++) { ang += (r() - 0.5) * 0.9; px += Math.cos(ang) * 7 * k; py += Math.sin(ang) * 7 * k; x.lineTo(px, py); if (n > 8 && r() < 0.12) { const sv = [px, py]; x.stroke(); trait(px, py, ang + (r() < 0.5 ? 1 : -1) * (0.6 + r() * 0.6), 4 + (r() * 6 | 0), w * 0.6); x.lineWidth = w * k; x.beginPath(); x.moveTo(...sv); } } x.stroke(); };
      x.strokeStyle = 'rgba(14,14,16,.42)'; for (let i = 0; i < 6; i++) trait(r() * S, r() * S, r() * 6.28, 14 + (r() * 14 | 0), 1 + r() * 0.8);
      x.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(r() * S, r() * S, (14 + r() * 30) * k, (8 + r() * 16) * k, r() * 3, 0, 6.283); x.fill(); } };
    const route = asphalte(0), x = route.c.getContext('2d'), r = mulberry32(11); fissures(0, x, r);
    const F4 = champ(S, 12, 2, 24);
    const ligne = (cx, w, col) => { const L0 = Math.floor(cx * S - w / 2), L1 = Math.ceil(cx * S + w / 2); const im = x.getImageData(L0, 0, L1 - L0, S); for (let jj = 0; jj < S; jj++) for (let ii = 0; ii < L1 - L0; ii++) { const usure = L(F4, S, L0 + ii, jj); if (usure < 0.25 && h2(ii, jj) < 0.6) continue; const k = (jj * (L1 - L0) + ii) * 4, a = 0.55 + usure * 0.4; im.data[k] = im.data[k] * (1 - a) + col[0] * a; im.data[k + 1] = im.data[k + 1] * (1 - a) + col[1] * a; im.data[k + 2] = im.data[k + 2] * (1 - a) + col[2] * a; } x.putImageData(im, L0, 0); };
    ligne(0.488, 6 * S / 512, [214, 168, 40]); ligne(0.512, 6 * S / 512, [214, 168, 40]); ligne(0.06, 7 * S / 512, [220, 220, 210]); ligne(0.94, 7 * S / 512, [220, 220, 210]);
    T.route = fini(route, 0.8);
    const plat = asphalte(97); fissures(97, plat.c.getContext('2d'), mulberry32(12)); T.asphalte = fini(plat, 0.8);
  }

  /* ---------- béton de trottoir : dalles de 1,5 m, joints, taches, fissures (3 × 3 m) ---------- */
  {
    const S = grand, F1 = champ(S, 4, 4, 31), F2 = champ(S, 48, 3, 32);
    const b = peindre(S, (i, j) => { const u = i / S, v = j / S, ju = Math.min(u % 0.5, 0.5 - u % 0.5), jv = Math.min(v % 0.5, 0.5 - v % 0.5), jo = Math.min(ju, jv), n = L(F1, S, i, j), g = L(F2, S, i, j);
      let k = 0.62 + n * 0.14 + (g - 0.5) * 0.1, h = 0.6 + g * 0.15; if (jo < 0.004) { k *= 0.55; h = 0.1; } else if (jo < 0.008) { k *= 0.85; h = 0.4; } if (h2(i, j) > 0.995) k *= 0.6; return [k, k * 0.99, k * 0.95, h]; });
    { const x = b.c.getContext('2d'), r = mulberry32(5); x.fillStyle = 'rgba(30,25,20,.07)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(r() * S, r() * S, (6 + r() * 26) * S / 512, 0, 6.283); x.fill(); } x.fillStyle = 'rgba(40,40,40,.4)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(r() * S, r() * S, (1 + r() * 2) * S / 512, 0, 6.283); x.fill(); } }
    T.beton = fini(b, 1.8);
  }

  /* ---------- bardage à clin : 10 lames sur 2 m, ombre sous chaque lame, peinture usée, coulures ---------- */
  {
    const S = grand, F1 = champ(S, 3, 3, 41), F2 = champ(S, 128, 2, 42), F3 = champ(S, 16, 3, 43);
    const o = peindre(S, (i, j) => { const v = j / S, lame = v * 10, f = lame - Math.floor(lame), id = Math.floor(lame), n = L(F2, S, i * 0.25 | 0, j * 4), e = L(F1, S, i, j), cou = L(F3, S, i, j * 0.15 | 0);
      let k = 0.84 + (n - 0.5) * 0.07 - (1 - f) * 0.05; if (f > 0.9) k -= 0.3 * (f - 0.9) * 10; if (f < 0.05) k += 0.05; const use = clamp((e - 0.6) * 4, 0, 1); k -= use * 0.18 + h2(id, 3) * 0.035 + clamp((cou - 0.62) * 2, 0, 1) * 0.12;
      return [k, k * 0.995, k * 0.975, 0.2 + f * 0.7 - (f > 0.9 ? (f - 0.9) * 6 : 0) + n * 0.05]; });
    T.bardage = fini(o, 3);
  }

  /* ---------- briques : 20 × 6,5 cm, mortier en creux, arêtes usées, coulures de suie (1,6 × 1,6 m) ---------- */
  {
    const S = grand, bw = 1 / 8, bh = 1 / 24, F1 = champ(S, 64, 3, 51), F2 = champ(S, 4, 3, 52), F3 = champ(S, 24, 2, 53);
    const o = peindre(S, (i, j) => { const u = i / S, v = j / S, row = Math.floor(v / bh), off = row % 2 ? bw / 2 : 0, col = Math.floor((u + off) / bw), fu = ((u + off) / bw) % 1, fv = (v / bh) % 1, n = L(F1, S, i, j), g = L(F2, S, i, j * 0.2 | 0);
      const bord = Math.min(fu, 1 - fu) * bw * S, bordV = Math.min(fv, 1 - fv) * bh * S, mortier = fu < 0.055 || fv < 0.15;
      if (mortier) { const k = 0.6 + n * 0.12; return [k, k * 0.96, k * 0.9, 0.08 + n * 0.08]; }
      const t = h2(row, col), t2 = h2(col, row + 7), base = t2 > 0.9 ? [0.4, 0.17, 0.12] : [0.56 + t * 0.15, 0.25 + t * 0.07, 0.17 + t * 0.05], s = 0.82 + n * 0.3 - clamp((g - 0.6) * 1.5, 0, 0.3) - (L(F3, S, i, j) > 0.72 ? 0.12 : 0);
      const arrondi = clamp(Math.min(bord, bordV) / (S / 512 * 3), 0, 1); return [base[0] * s, base[1] * s, base[2] * s, 0.45 + arrondi * 0.4 + n * 0.12]; });
    T.brique = fini(o, 3.5);
  }

  /* ---------- bardeaux de toit : rangées de 25 cm, granulés, mousse par endroits (2 × 2 m) ---------- */
  {
    const S = taille, rows = 8, F1 = champ(S, 96, 2, 61), F2 = champ(S, 5, 3, 62);
    const o = peindre(S, (i, j) => { const u = i / S, v = j / S, row = Math.floor(v * rows), fv = (v * rows) % 1, off = row % 2 ? 0.5 : 0, col = Math.floor(u * 6 + off), fu = (u * 6 + off) % 1, t = h2(row, col), g = L(F1, S, i, j), m = L(F2, S, i, j);
      let k = 0.3 + t * 0.12 + (g - 0.5) * 0.16; if (fv > 0.86) k *= 0.45; if (fu < 0.03) k *= 0.6; const mousse = clamp((m - 0.62) * 3, 0, 0.7) * (g > 0.4 ? 1 : 0.5);
      return [k * (1 - mousse * 0.4), k * (1 + mousse * 0.25), k * (0.96 - mousse * 0.3), 0.2 + fv * 0.6 + g * 0.15 - (fu < 0.03 ? 0.2 : 0)]; });
    T.bardeaux = fini(o, 2.5);
  }

  /* ---------- planches (porches, planchers) : veinage, nœuds, joints (2 × 2 m) ---------- */
  {
    const S = taille, F1 = champ(S, 8, 4, 71);
    const o = peindre(S, (i, j) => { const u = i / S, p = u * 14, id = Math.floor(p), f = p % 1, t = h2(id, 7), g = L(F1, S, (i * 0.15 + t * 400) | 0, j * 3), veine = Math.sin((g * 30 + f * 3) * 3.14) * 0.5 + 0.5, noeud = Math.hypot(f - 0.5, ((j / S * 3 + t) % 1) - 0.5) < 0.08 && t > 0.6, joint = f < 0.04 || f > 0.96;
      let k = 0.52 + t * 0.14 + (veine - 0.5) * 0.16 + (g - 0.5) * 0.1; if (noeud) k *= 0.55; if (joint) k *= 0.4; return [k, k * 0.76, k * 0.52, joint ? 0.05 : 0.6 + veine * 0.15]; });
    T.planches = fini(o, 2);
  }

  /* ---------- rondins (cabane), écorce, roche ---------- */
  {
    const S = taille, n = 7, F1 = champ(S, 10, 4, 81);
    const o = peindre(S, (i, j) => { const v = j / S, f = (v * n) % 1, id = Math.floor(v * n), r = Math.sin(f * Math.PI), g = L(F1, S, i * 3, j + id * 40); let k = (0.3 + r * 0.36) * (0.8 + g * 0.4); if (f < 0.06 || f > 0.94) k = 0.1; return [k * 1.1, k * 0.82, k * 0.6, r * 0.8 + g * 0.2]; });
    T.rondins = fini(o, 4);
    const F2 = champ(S, 6, 5, 82), F3 = champ(S, 8, 3, 83);
    const e = peindre(S, (i, j) => { const f = L(F2, S, i * 6, j * 0.8 | 0), cr = Math.abs(L(F3, S, i * 3, j * 0.5 | 0) - 0.5); let k = 0.22 + f * 0.26, h = 0.5 + f * 0.3; if (cr < 0.06) { k *= 0.4; h = 0.05; } return [k * 1.05, k * 0.92, k * 0.82, h]; });
    T.ecorce = fini(e, 4);
    const F4 = champ(S, 3, 6, 84), F5 = champ(S, 12, 3, 85);
    const ro = peindre(S, (i, j) => { const nn = L(F4, S, i, j), m = L(F5, S, i, j), cr = Math.abs(L(F4, S, i * 2, j) - 0.5); let k = 0.3 + nn * 0.3 + (m - 0.5) * 0.1, h = nn; if (cr < 0.02) { k *= 0.5; h -= 0.2; } return [k * 1.02, k * 0.97, k * 0.9, h]; });
    T.roche = fini(ro, 3);
  }

  /* ---------- métal galvanisé, tôle ondulée ---------- */
  {
    const S = taille / 2, F1 = champ(S, 10, 3, 91);
    const o = peindre(S, (i, j) => { const nn = L(F1, S, i, j * 0.2 | 0); const k = 0.62 + (nn - 0.5) * 0.15; return [k, k * 1.01, k * 1.03, Math.sin(i / S * 6.283 * 12) * 0.5 + 0.5]; });
    T.metal = { map: tex(o.c), normal: null }; T.tole = { map: T.metal.map, normal: normales(o, 3) };
  }

  /* ---------- intérieurs : damier, moquette, papier peint, carrelage, parpaings ---------- */
  {
    const S = taille, F1 = champ(S, 6, 3, 101);
    const dam = peindre(S, (i, j) => { const u = i / S, v = j / S, ch = (Math.floor(u * 4) + Math.floor(v * 4)) % 2, jo = Math.min((u * 4) % 1, (v * 4) % 1) < 0.012, nn = L(F1, S, i, j); const k = jo ? 0.4 : ch ? 0.86 - nn * 0.1 : 0.09 + nn * 0.05; return [k, k, k * 0.98, jo ? 0.2 : 0.6]; });
    T.damier = fini(dam, 1);
    const m = toile(S), x = m.getContext('2d'), r = mulberry32(83); x.fillStyle = '#141433'; x.fillRect(0, 0, S, S);
    const NEON = ['#ff3fa4', '#2ee6ff', '#ffe23a', '#7cff4f', '#a46bff', '#ff8a2a'];
    for (let i = 0; i < 110; i++) { const px = r() * S, py = r() * S, s = (6 + r() * 18) * S / 512; x.save(); x.translate(px, py); x.rotate(r() * 6.28); x.strokeStyle = NEON[(r() * NEON.length) | 0]; x.fillStyle = x.strokeStyle; x.lineWidth = 2.5 * S / 512;
      const t = r(); if (t < 0.3) { x.beginPath(); x.moveTo(0, -s); x.lineTo(s, s); x.lineTo(-s, s); x.closePath(); x.stroke(); } else if (t < 0.55) { x.beginPath(); x.arc(0, 0, s * 0.6, 0, 6.283); x.stroke(); } else if (t < 0.8) { x.beginPath(); x.moveTo(-s, 0); for (let k = -s; k <= s; k += s / 3) x.lineTo(k, Math.sin(k) * s * 0.4); x.stroke(); } else { x.fillRect(-s * 0.2, -s * 0.2, s * 0.4, s * 0.4); }
      x.restore(); }
    T.moquette = { map: tex(m), normal: null };
    const pp = peindre(S, (i, j) => { const u = i / S, b = (u * 8) % 1, k = b < 0.5 ? 0.78 : 0.7, nn = L(F1, S, i, j); return [k * 0.95 + nn * 0.05, k * 0.82, k * 0.6, 0.5]; });
    { const xp = pp.c.getContext('2d'); xp.fillStyle = 'rgba(150,80,40,.45)'; for (let iy = 0; iy < 8; iy++) for (let ix = 0; ix < 8; ix++) { const px = (ix + 0.25 + (iy % 2) * 0.5) / 8 * S, py = (iy + 0.5) / 8 * S; for (let p = 0; p < 5; p++) { const a = p / 5 * 6.283; xp.beginPath(); xp.ellipse(px + Math.cos(a) * 5 * S / 512, py + Math.sin(a) * 5 * S / 512, 4 * S / 512, 2.2 * S / 512, a, 0, 6.283); xp.fill(); } } }
    T.papier = { map: tex(pp.c), normal: null };
    const lab = peindre(S, (i, j) => { const u = i / S, v = j / S, jo = (u * 6) % 1 < 0.02 || (v * 6) % 1 < 0.02, nn = L(F1, S, i + 7, j); const k = jo ? 0.55 : 0.84 + (nn - 0.5) * 0.08; return [k, k, k * 1.02, jo ? 0.1 : 0.6]; });
    T.carrelage = fini(lab, 1.5);
    const F2 = champ(S, 20, 3, 102);
    const par = peindre(S, (i, j) => { const u = i / S, v = j / S, row = Math.floor(v * 8), off = row % 2 ? 0.125 : 0, fu = ((u + off) * 4) % 1, fv = (v * 8) % 1, nn = L(F2, S, i, j); const jo = fu < 0.03 || fv < 0.05; const k = jo ? 0.62 : 0.8 + (nn - 0.5) * 0.12; return [k, k, k * 0.97, jo ? 0.1 : 0.55 + nn * 0.2]; });
    T.parpaing = fini(par, 2);
  }

  /* ---------- fenêtres : 4 variantes (2 × 2), couleur + lumière de l'intérieur la nuit ---------- */
  {
    const W = taille, c = toile(W), e = toile(W), x = c.getContext('2d'), y = e.getContext('2d'), q = W / 2;
    y.fillStyle = '#000'; y.fillRect(0, 0, W, W);
    for (let k = 0; k < 4; k++) {
      const ox = (k % 2) * q, oy = Math.floor(k / 2) * q, m = q * 0.07;
      x.fillStyle = '#e9e4d8'; x.fillRect(ox, oy, q, q);
      const g = x.createLinearGradient(ox, oy, ox + q, oy + q); g.addColorStop(0, '#3a4a5a'); g.addColorStop(0.42, '#1a222c'); g.addColorStop(0.5, '#4a5a6a'); g.addColorStop(0.58, '#1c242e'); g.addColorStop(1, '#10151c');
      x.fillStyle = g; x.fillRect(ox + m, oy + m, q - 2 * m, q - 2 * m);
      if (k === 1) { x.fillStyle = 'rgba(200,170,120,.85)'; x.fillRect(ox + m, oy + m, q * 0.22, q - 2 * m); x.fillRect(ox + q - m - q * 0.22, oy + m, q * 0.22, q - 2 * m); }
      if (k === 3) { x.fillStyle = 'rgba(225,220,205,.9)'; for (let s = 0; s < 14; s++) x.fillRect(ox + m, oy + m + s * (q - 2 * m) / 14, q - 2 * m, (q - 2 * m) / 22); }
      x.fillStyle = '#e9e4d8'; x.fillRect(ox + q / 2 - m / 3, oy + m, m * 0.66, q - 2 * m); x.fillRect(ox + m, oy + q / 2 - m / 3, q - 2 * m, m * 0.66);
      x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = q / 128; x.strokeRect(ox + m, oy + m, q - 2 * m, q - 2 * m);
      const lum = [0.95, 0.75, 0.35, 0.6][k], gl = y.createRadialGradient(ox + q * 0.5, oy + q * 0.75, q * 0.05, ox + q * 0.5, oy + q * 0.6, q * 0.7);
      gl.addColorStop(0, `rgba(255,214,150,${lum})`); gl.addColorStop(1, `rgba(255,170,90,${lum * 0.55})`); y.fillStyle = gl; y.fillRect(ox + m, oy + m, q - 2 * m, q - 2 * m);
      if (k === 1) { y.fillStyle = 'rgba(120,80,40,.6)'; y.fillRect(ox + m, oy + m, q * 0.22, q - 2 * m); y.fillRect(ox + q - m - q * 0.22, oy + m, q * 0.22, q - 2 * m); }
      if (k === 3) { y.fillStyle = 'rgba(0,0,0,.45)'; for (let s = 0; s < 14; s++) y.fillRect(ox + m, oy + m + s * (q - 2 * m) / 14, q - 2 * m, (q - 2 * m) / 22); }
      y.fillStyle = '#000'; y.fillRect(ox + q / 2 - m / 3, oy, m * 0.66, q); y.fillRect(ox, oy + q / 2 - m / 3, q, m * 0.66);
      y.fillRect(ox, oy, q, m); y.fillRect(ox, oy + q - m, q, m); y.fillRect(ox, oy, m, q); y.fillRect(ox + q - m, oy, m, q);
    }
    T.fenetre = tex(c, true, false); T.fenetreL = tex(e, true, false);
  }

  /* ---------- porte à panneaux, gaufre ---------- */
  {
    const c = toile(taille / 2, taille), x = c.getContext('2d'), W = taille / 2, H = taille;
    x.fillStyle = '#d8d2c6'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = W * 0.02;
    for (const [px, py, pw, ph] of [[0.12, 0.06, 0.32, 0.38], [0.56, 0.06, 0.32, 0.38], [0.12, 0.52, 0.32, 0.42], [0.56, 0.52, 0.32, 0.42]]) { x.strokeRect(px * W, py * H, pw * W, ph * H); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(px * W + 3, py * H + 3, pw * W - 6, 4); }
    x.fillStyle = '#b8962e'; x.beginPath(); x.arc(W * 0.85, H * 0.52, W * 0.035, 0, 6.283); x.fill();
    T.porte = tex(c, true, false);
    const g = peindre(256, (i, j) => { const fu = (i / 256 * 6) % 1, fv = (j / 256 * 6) % 1, mur = fu < 0.22 || fv < 0.22, nn = h2(i >> 2, j >> 2); const k = mur ? 0.95 + nn * 0.06 : 0.62 + nn * 0.1; return [k, k * 0.68, k * 0.28, mur ? 0.9 : 0.15]; });
    T.gaufre = tex(g.c, true, false); T.gaufreN = normales(g, 4); T.gaufreN.wrapS = T.gaufreN.wrapT = THREE.ClampToEdgeWrapping;
  }

  /* ---------- feuillage : feuilles en forme (nervure, dégradé) en niveaux de gris, la couleur vient de chaque arbre ---------- */
  {
    const S = taille / 2, c = toile(S), x = c.getContext('2d'), r = mulberry32(5), Hc = toile(S), hx = Hc.getContext('2d');
    x.fillStyle = '#5e5e5e'; x.fillRect(0, 0, S, S); hx.fillStyle = '#000'; hx.fillRect(0, 0, S, S);
    for (let i = 0; i < S * 9; i++) { const px = r() * S, py = r() * S, s = (3 + r() * 5) * S / 256, l = (80 + r() * 175) | 0, a = r() * 6.28;
      for (const [cx, ctx] of [[x, 0], [hx, 1]]) { cx.save(); cx.translate(px, py); cx.rotate(a); const g = cx.createLinearGradient(-s, 0, s, 0); const v = ctx ? (120 + r() * 135) | 0 : l; g.addColorStop(0, `rgb(${v * 0.75 | 0},${v * 0.75 | 0},${v * 0.75 | 0})`); g.addColorStop(1, `rgb(${v},${v},${v})`); cx.fillStyle = g;
        cx.beginPath(); cx.moveTo(-s, 0); cx.quadraticCurveTo(0, -s * 0.5, s, 0); cx.quadraticCurveTo(0, s * 0.5, -s, 0); cx.fill(); cx.restore(); } }
    const H = new Float32Array(S * S), d = hx.getImageData(0, 0, S, S).data; for (let k = 0; k < S * S; k++) H[k] = d[k * 4] / 255;
    T.feuilles = { map: tex(c), normal: normales({ c: Hc, H, S }, 2.5) };
  }
  return T;
}

/* ---------- enseignes et écriteaux (texte dessiné, néon possible) ---------- */
export function enseigne(texte, { w = 1024, h = 256, police = '700 150px Oswald, Impact, sans-serif', fond = null, couleur = '#ffffff', neon = null, bord = null, aniso = 8, lignes = null, use = true } = {}){
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  if (fond) { x.fillStyle = fond; x.fillRect(0, 0, w, h); }
  if (bord) { x.strokeStyle = bord; x.lineWidth = h * 0.05; x.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = police;
  const LG = lignes || [texte];
  LG.forEach((t, i) => {
    const y = h * (i + 0.5) / LG.length;
    let size = parseFloat(police.match(/(\d+)px/)[1]); while (x.measureText(t).width > w * 0.9 && size > 10) { size -= 4; x.font = police.replace(/\d+px/, size + 'px'); }
    if (neon) { x.shadowColor = neon; x.shadowBlur = h * 0.12; x.fillStyle = neon; x.fillText(t, w / 2, y); x.shadowBlur = h * 0.05; }
    x.fillStyle = couleur; x.fillText(t, w / 2, y); x.shadowBlur = 0; x.font = police;
  });
  // panneaux peints : un peu de patine (taches, rayures) pour ne pas faire « neuf »
  if (fond && use) { const r = mulberry32(w + h + texte.length); x.globalCompositeOperation = 'multiply'; for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${150 + r() * 60 | 0},${140 + r() * 60 | 0},${120 + r() * 50 | 0},${0.15 + r() * 0.2})`; x.beginPath(); x.arc(r() * w, r() * h, (4 + r() * 30) * h / 256, 0, 6.283); x.fill(); } x.globalCompositeOperation = 'source-over'; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
}
