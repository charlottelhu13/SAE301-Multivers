/* Multivers Escape · Rick & Morty — textures dessinées par le code (aucune image, aucun logo ni personnage de la série)
   - motifs : 16 matières peintes (béton taché, bois des montants, OSB, carton, métal brossé, tôle usée, roche ocre
     en strates, écorce violette, tissu de siège, asphalte fissuré, bardage, bardeaux, mousse de 35-C, terre…)
   - atlas : une seule grande image pour le tableau blanc, les écrans, les étiquettes, les cadrans du tableau de bord
   - badges des repères (anecdote, anecdote lue, objet-portail, action), ciel étoilé du vide, nuages, œil de rocher */

const MAIN = 'Kalam, "Ink Free", "Comic Sans MS", cursive';
const MONO = '"Space Mono", "Courier New", monospace';
const RONDE = 'Fredoka, "Trebuchet MS", sans-serif';

export function creerTexturesRM(THREE, { aniso = 1, S = 512 } = {}){
  const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = aniso; return t; };
  let graine = 31; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;

  /* ---------- petits outils de dessin ---------- */
  const rr = (x, X, Y, W, H, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); };
  const texte = (x, t, X, Y, taille, couleur, { poids = 700, police = MAIN, align = 'center', maxW = 0, rot = 0 } = {}) => {
    x.save(); x.translate(X, Y); x.rotate(rot);
    x.font = `${poids} ${taille}px ${police}`; x.textAlign = align; x.textBaseline = 'middle';
    if (maxW) { let s = taille; while (x.measureText(t).width > maxW && s > 8) { s -= 2; x.font = `${poids} ${s}px ${police}`; } }
    x.fillStyle = couleur; x.fillText(t, 0, 0); x.restore();
  };
  // trait de feutre un peu tremblé (tableau blanc)
  const feutre = (x, pts, c, l = 5) => { x.strokeStyle = c; x.lineWidth = l; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
    pts.forEach(([a, b], i) => { const j = () => (alea() - 0.5) * 1.6; if (i === 0) x.moveTo(a + j(), b + j()); else x.lineTo(a + j(), b + j()); }); x.stroke(); };
  const fleche = (x, a, b, c, d, col, l = 5) => { feutre(x, [[a, b], [c, d]], col, l); const an = Math.atan2(d - b, c - a); feutre(x, [[c - Math.cos(an - 0.45) * 18, d - Math.sin(an - 0.45) * 18], [c, d], [c - Math.cos(an + 0.45) * 18, d - Math.sin(an + 0.45) * 18]], col, l); };
  const carton = (x, W, H) => { x.fillStyle = '#c79a5e'; x.fillRect(0, 0, W, H); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${alea() < 0.5 ? '90,60,30' : '240,210,160'},${0.05 + alea() * 0.08})`; x.fillRect(alea() * W, alea() * H, 2 + alea() * 8, 1 + alea() * 3); } };
  const ruban = (x, W, H) => { x.fillStyle = 'rgba(214,190,140,.75)'; x.fillRect(W * 0.4, 0, W * 0.2, H); x.strokeStyle = 'rgba(120,90,50,.35)'; x.lineWidth = 2; x.strokeRect(W * 0.4, -2, W * 0.2, H + 4); };
  const etiquette = mot => (x, W, H) => { carton(x, W, H); ruban(x, W, H); x.fillStyle = 'rgba(255,255,255,.0)'; texte(x, mot, W / 2, H / 2 + 4, H * 0.46, '#1d1d24', { poids: 700, maxW: W * 0.86, rot: -0.04 }); };

  /* ---------- atlas : toutes les images fixes ---------- */
  const E = {
    // tableau blanc : schéma original de lignes temporelles qui se dédoublent (aucune image de la série)
    tableau: [1024, 576, (x, W, H) => {
      const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fbfbf7'); g.addColorStop(1, '#eceee6'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.globalAlpha = 0.09; for (let i = 0; i < 14; i++) feutre(x, [[alea() * W, alea() * H], [alea() * W, alea() * H]], '#4a5a7a', 10 + alea() * 16); x.globalAlpha = 1;   // traces mal effacées
      texte(x, 'LIGNES TEMPORELLES', 250, 52, 44, '#1d2a4a', { rot: -0.02 });
      feutre(x, [[70, 80], [430, 78]], '#1d2a4a', 4);
      // tronc commun puis dédoublements successifs
      const R = '#d1342f', B = '#2753c9', V = '#2f8f46', N = '#1d2a4a';
      feutre(x, [[60, 300], [250, 300]], N, 7); texte(x, 't₀', 60, 330, 30, N);
      const br = (x0, y0, x1, y1, c) => feutre(x, [[x0, y0], [x0 + 40, y0], [x0 + 80, (y0 + y1) / 2], [x1 - 40, y1], [x1, y1]], c, 7);
      br(250, 300, 480, 210, R); br(250, 300, 480, 390, B);
      br(480, 210, 700, 150, R); br(480, 210, 700, 260, V); br(480, 390, 700, 360, B); br(480, 390, 700, 450, V);
      for (const [y, c] of [[150, R], [260, V], [360, B], [450, V]]) { feutre(x, [[700, y], [760, y]], c, 7); x.fillStyle = c; x.beginPath(); x.arc(764, y, 9, 0, 7); x.fill(); }
      texte(x, 'A', 790, 150, 34, R); texte(x, 'B', 790, 260, 34, V); texte(x, 'C', 790, 360, 34, B); texte(x, 'D', 790, 450, 34, V);
      x.strokeStyle = N; x.lineWidth = 4; x.beginPath(); x.ellipse(250, 300, 22, 22, 0, 0, 7); x.stroke(); texte(x, 'incertitude ?', 250, 250, 26, N, { rot: -0.08 });
      // la boîte et le chat (petit dessin inventé), « vivant ET pas vivant »
      feutre(x, [[840, 70], [990, 70], [990, 170], [840, 170], [840, 70]], N, 4); feutre(x, [[840, 70], [870, 44], [1010, 44], [990, 70]], N, 4); feutre(x, [[1010, 44], [1010, 140], [990, 170]], N, 4);
      feutre(x, [[880, 150], [878, 118], [890, 100], [902, 112], [918, 112], [930, 100], [940, 118], [940, 150]], '#555', 4);
      texte(x, '?', 910, 130, 30, R); texte(x, 'observer = choisir', 915, 205, 24, N);
      // équations et notes en vrac
      texte(x, 'Δt ≠ 0 ⇒ séparation', 300, 520, 30, B, { rot: -0.03 });
      texte(x, 'synchroniser AVANT !!', 720, 528, 30, R, { rot: 0.02 });
      texte(x, 'ψ = a|A⟩ + b|B⟩', 900, 300, 28, N, { rot: -0.05 });
      fleche(x, 880, 330, 820, 420, N, 4); texte(x, 'collier ?', 910, 400, 26, V);
      x.fillStyle = 'rgba(255,230,120,.9)'; x.save(); x.translate(560, 500); x.rotate(0.05); x.fillRect(-60, -40, 120, 80); x.restore(); texte(x, 'pas toucher', 560, 500, 22, '#3a3a2a', { rot: 0.05 });
    }],
    // écrans cathodiques de l'établi
    crt1: [256, 192, (x, W, H) => { x.fillStyle = '#062016'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(120,255,160,.18)'; x.lineWidth = 1; for (let i = 0; i < W; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 16) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
      x.strokeStyle = '#7dff9a'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= W; i += 4) x.lineTo(i, H / 2 + Math.sin(i / 14) * 30 * Math.sin(i / 70) + Math.sin(i / 3) * 4); x.stroke();
      texte(x, 'FREQ. 35-C', 10, 16, 15, '#7dff9a', { police: MONO, align: 'left', poids: 400 }); }],
    crt2: [256, 192, (x, W, H) => { x.fillStyle = '#081a24'; x.fillRect(0, 0, W, H);
      ['> SCAN DIM.  OK', '> FLUX  0.73', '> PORTAIL  ...', '> CHATS  ???', '> BATT.  12%'].forEach((t, i) => texte(x, t, 10, 22 + i * 30, 16, i === 4 ? '#ff7a6a' : '#84D7EA', { police: MONO, align: 'left', poids: 400 }));
      x.fillStyle = '#84D7EA'; x.fillRect(150, 160, 90, 10); }],
    crt3: [256, 192, (x, W, H) => { const d = x.createImageData(W, H); for (let i = 0; i < d.data.length; i += 4) { const v = 40 + alea() * 160; d.data[i] = v * 0.8; d.data[i + 1] = v; d.data[i + 2] = v * 0.85; d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
      x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(40, 76, 176, 40); texte(x, 'PAS DE SIGNAL', W / 2, 96, 18, '#B4F53B', { police: MONO, poids: 700 }); }],
    // étiquettes de cartons, au feutre
    'et-noel': [256, 128, etiquette('DÉCO NOËL')],
    'et-bric': [256, 128, etiquette('BRIC-À-BRAC')],
    'et-pieces': [256, 128, etiquette('PIÈCES ??')],
    'et-fragile': [256, 128, (x, W, H) => { carton(x, W, H); x.strokeStyle = '#c0392b'; x.lineWidth = 6; x.strokeRect(30, 22, W - 60, H - 44); texte(x, 'FRAGILE', W / 2, H / 2 + 2, 40, '#c0392b', { police: RONDE, poids: 700 }); }],
    'et-cables': [256, 128, etiquette('CÂBLES')],
    // pot de peinture
    peinture: [256, 128, (x, W, H) => { x.fillStyle = '#d9d4c8'; x.fillRect(0, 0, W, H); x.fillStyle = '#3f7f8f'; x.fillRect(0, 40, W, 50); texte(x, 'PEINTURE', W / 2, 65, 26, '#fff', { police: RONDE }); x.fillStyle = 'rgba(80,60,40,.5)'; x.beginPath(); x.ellipse(60, 20, 30, 10, 0, 0, 7); x.fill(); }],
    // plan dessiné à la main, épinglé au mur (machine inventée)
    plan: [512, 384, (x, W, H) => { x.fillStyle = '#1f4f86'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 1; for (let i = 0; i < W; i += 24) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 24) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
      x.strokeStyle = '#e8f4ff'; x.lineWidth = 3; x.strokeRect(120, 120, 220, 120); x.beginPath(); x.arc(230, 180, 44, 0, 7); x.stroke(); x.beginPath(); x.arc(230, 180, 20, 0, 7); x.stroke();
      x.beginPath(); x.moveTo(340, 160); x.lineTo(430, 150); x.lineTo(430, 210); x.lineTo(340, 200); x.stroke(); x.beginPath(); x.moveTo(160, 240); x.lineTo(150, 300); x.moveTo(300, 240); x.lineTo(310, 300); x.stroke();
      texte(x, 'CONDENSATEUR À FLUX ?', W / 2, 50, 30, '#e8f4ff', { rot: -0.02 }); texte(x, 'v.4 (la v.3 a explosé)', W / 2, 345, 22, '#9fd0ff'); fleche(x, 90, 90, 140, 130, '#e8f4ff', 3); texte(x, 'bobine', 70, 80, 20, '#e8f4ff'); }],
    // calendrier de garage (illustration inventée)
    calendrier: [256, 384, (x, W, H) => { x.fillStyle = '#f4efe2'; x.fillRect(0, 0, W, H); x.fillStyle = '#5c8f4a'; x.fillRect(12, 12, W - 24, 160); x.fillStyle = '#f2d36b'; x.beginPath(); x.arc(70, 70, 26, 0, 7); x.fill(); x.fillStyle = '#3d6a33'; x.beginPath(); x.moveTo(12, 172); x.lineTo(110, 90); x.lineTo(200, 172); x.fill();
      texte(x, 'MARS', W / 2, 196, 26, '#333', { police: RONDE }); x.strokeStyle = '#999'; x.lineWidth = 1; for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) x.strokeRect(14 + j * 32.6, 214 + i * 32, 32.6, 32); x.strokeStyle = '#d1342f'; x.lineWidth = 3; x.beginPath(); x.moveTo(114, 250); x.lineTo(144, 278); x.moveTo(144, 250); x.lineTo(114, 278); x.stroke(); }],
    // panneau à outils
    peg: [512, 256, (x, W, H) => { x.fillStyle = '#b48a55'; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(60,40,20,.75)'; for (let i = 8; i < W; i += 16) for (let j = 8; j < H; j += 16) { x.beginPath(); x.arc(i, j, 2.6, 0, 7); x.fill(); } }],
    // cadran analogique (deux jauges du tableau de bord)
    cadran: [256, 256, (x, W, H) => { x.fillStyle = '#1b2224'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = '#efe6c8'; x.beginPath(); x.arc(128, 128, 110, 0, 7); x.fill();
      x.strokeStyle = '#c0392b'; x.lineWidth = 12; x.beginPath(); x.arc(128, 128, 92, -0.3, 0.75); x.stroke();
      x.strokeStyle = '#1b2224'; for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i / 10 * Math.PI * 1.5; x.lineWidth = i % 5 ? 3 : 5; x.beginPath(); x.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); x.lineTo(128 + Math.cos(a) * (i % 5 ? 86 : 78), 128 + Math.sin(a) * (i % 5 ? 86 : 78)); x.stroke(); if (i % 2 === 0) texte(x, String(i * 10), 128 + Math.cos(a) * 62, 128 + Math.sin(a) * 62, 18, '#1b2224', { police: MONO, poids: 700 }); }
      texte(x, 'FLUX', 128, 182, 18, '#555', { police: MONO }); }],
    // façade de la batterie (le panneau qu'on inspecte)
    batterie: [512, 256, (x, W, H) => { x.fillStyle = '#2b3437'; rr(x, 4, 4, W - 8, H - 8, 20); x.fill(); x.strokeStyle = '#B4F53B'; x.lineWidth = 4; x.stroke();
      texte(x, 'BATTERIE', 30, 34, 26, '#B4F53B', { police: MONO, align: 'left' }); texte(x, 'micro-alim.', W - 30, 34, 20, '#84D7EA', { police: MONO, align: 'right', poids: 400 });
      x.strokeStyle = '#84D7EA'; x.lineWidth = 3; rr(x, 30, 70, W - 60, 60, 8); x.stroke(); x.fillStyle = '#efe6c8'; x.fillRect(W - 36, 88, 10, 24);
      ['ALIM.', 'RELAIS', 'INSTR.'].forEach((t, i) => { texte(x, t, 100 + i * 156, 214, 20, '#efe6c8', { police: MONO }); }); }],
    // rangée de voyants
    voyants: [512, 128, (x, W, H) => { x.fillStyle = '#2b3437'; rr(x, 2, 2, W - 4, H - 4, 14); x.fill(); texte(x, 'VOYANTS', 20, 22, 18, '#efe6c8', { police: MONO, align: 'left' });
      ['MOT', 'GRAV', 'PORT', 'BATT', 'BOUCL'].forEach((t, i) => texte(x, t, 60 + i * 98, 104, 16, '#efe6c8', { police: MONO })); }]
  };
  // plaque rivetée du vaisseau (bricolée, texte neutre)
  E.plaque = [256, 96, (x, W, H) => { x.fillStyle = '#c9c4b2'; rr(x, 2, 2, W - 4, H - 4, 10); x.fill(); x.fillStyle = '#555'; for (const [a, b] of [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14]]) { x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); } texte(x, 'PROTO 4', W / 2, H / 2 + 2, 40, '#2b3437', { police: MONO }); }];
  const AW = 2048; let ax = 0, ay = 0, ligne = 0; const regions = {};
  for (const [id, [w, h]] of Object.entries(E)) { if (ax + w > AW) { ax = 0; ay += ligne + 4; ligne = 0; } regions[id] = { x: ax, y: ay, w, h }; ax += w + 4; ligne = Math.max(ligne, h); }
  const AH = Math.pow(2, Math.ceil(Math.log2(ay + ligne + 4)));
  const ca = cnv(AW, AH), xa = ca.getContext('2d');
  for (const [id, [, , dessin]] of Object.entries(E)) { const r = regions[id]; xa.save(); xa.translate(r.x, r.y); xa.beginPath(); xa.rect(0, 0, r.w, r.h); xa.clip(); dessin(xa, r.w, r.h); xa.restore(); }
  const atlas = tex(ca); atlas.generateMipmaps = true;
  const uv = id => { const r = regions[id]; return [r.x / AW, 1 - (r.y + r.h) / AH, (r.x + r.w) / AW, 1 - r.y / AH]; };

  /* ---------- badges des repères : disque sombre, anneau citron vert ---------- */
  const badge = type => { const c = cnv(256, 256), x = c.getContext('2d');
    const C = { anecdote: '#F9D85A', fait: '#B4F53B', portail: '#97CE4C', action: '#9165B5' }[type] || '#B4F53B';
    x.fillStyle = '#B4F53B'; x.beginPath(); x.arc(128, 116, 104, 0, 7); x.fill(); x.beginPath(); x.moveTo(98, 200); x.lineTo(128, 250); x.lineTo(158, 200); x.fill();
    x.fillStyle = '#16242C'; x.beginPath(); x.arc(128, 116, 92, 0, 7); x.fill();
    x.fillStyle = C; x.strokeStyle = C; x.lineCap = 'round'; x.lineJoin = 'round';
    if (type === 'anecdote') { x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 26 : 60; x.lineTo(128 + Math.cos(a) * r, 120 + Math.sin(a) * r); } x.closePath(); x.fill(); }
    else if (type === 'fait') { x.lineWidth = 22; x.beginPath(); x.moveTo(84, 118); x.lineTo(116, 150); x.lineTo(172, 88); x.stroke(); }
    else if (type === 'portail') { x.lineWidth = 12; x.beginPath(); for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 5, r = 6 + i * 0.62; x.lineTo(128 + Math.cos(a) * r, 116 + Math.sin(a) * r); } x.stroke(); }
    else { x.lineWidth = 16; x.beginPath(); x.moveTo(128, 70); x.lineTo(128, 150); x.moveTo(92, 120); x.lineTo(128, 158); x.lineTo(164, 120); x.stroke(); }
    return tex(c); };

  /* ---------- ciel étoilé du vide (panorama) ---------- */
  const etoiles = (() => { const W = 2048, H = 1024, c = cnv(W, H), x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05090c'); g.addColorStop(0.5, '#0d1c22'); g.addColorStop(1, '#05090c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // nébuleuses très douces (bleu-vert et violet)
    for (let i = 0; i < 16; i++) { const X = alea() * W, Y = H * (0.2 + alea() * 0.6), r = 120 + alea() * 260, gr = x.createRadialGradient(X, Y, 0, X, Y, r); const col = i % 3 === 0 ? '145,101,181' : i % 3 === 1 ? '64,150,150' : '151,206,76'; gr.addColorStop(0, `rgba(${col},${0.08 + alea() * 0.06})`); gr.addColorStop(1, `rgba(${col},0)`); x.fillStyle = gr; x.fillRect(X - r, Y - r, r * 2, r * 2); }
    for (let i = 0; i < 2600; i++) { const X = alea() * W, Y = alea() * H, r = alea() < 0.96 ? 0.6 + alea() * 0.9 : 1.6 + alea() * 1.4; x.fillStyle = `rgba(${alea() < 0.2 ? '200,240,255' : alea() < 0.2 ? '255,240,200' : '255,255,255'},${0.35 + alea() * 0.65})`; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }
    const t = tex(c); t.mapping = THREE.EquirectangularReflectionMapping; return t; })();

  /* ---------- nuage doux (nuages verts de 35-C, vapeur) ---------- */
  const nuage = (() => { const c = cnv(128, 128), x = c.getContext('2d'); const gr = x.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return tex(c); })();

  /* ---------- œil de rocher (formations de 35-C) : blanc veiné, iris jaune-vert, pupille ---------- */
  // panorama 2:1 (la sphère s'y enroule) : le centre de l'image est l'avant de l'œil
  const oeil = (() => { const W = 512, H = 256, c = cnv(W, H), x = c.getContext('2d'); x.fillStyle = '#f3ecd8'; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(200,70,60,.45)'; x.lineWidth = 1.6; for (let i = 0; i < 16; i++) { const a = alea() * 7; x.beginPath(); x.moveTo(256 + Math.cos(a) * 120, 128 + Math.sin(a) * 90); x.quadraticCurveTo(256 + Math.cos(a + 0.3) * 80, 128 + Math.sin(a + 0.3) * 60, 256 + Math.cos(a) * 44, 128 + Math.sin(a) * 44); x.stroke(); }
    const g = x.createRadialGradient(256, 128, 4, 256, 128, 42); g.addColorStop(0, '#c8d83a'); g.addColorStop(0.7, '#e7c42f'); g.addColorStop(1, '#8a6a1a'); x.fillStyle = g; x.beginPath(); x.arc(256, 128, 40, 0, 7); x.fill();
    x.fillStyle = '#141414'; x.beginPath(); x.ellipse(256, 128, 9, 24, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(244, 112, 7, 0, 7); x.fill();
    return tex(c); })();

  /* ---------- spirale de portail vert (shader dans monde.js : cette image sert au repli Performance) ---------- */
  const spirale = (() => { const c = cnv(256, 256), x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, '#f6ffd8'); g.addColorStop(0.35, '#B4F53B'); g.addColorStop(0.8, '#3d8f2a'); g.addColorStop(1, 'rgba(40,120,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(20,80,20,.5)'; x.lineWidth = 6; x.beginPath(); for (let i = 0; i < 160; i++) { const a = i / 160 * Math.PI * 7, r = i * 0.75; x.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } x.stroke(); return tex(c); })();

  return { atlas, uv, badge, etoiles, nuage, oeil, spirale, motifs: creerMotifs(THREE, S, aniso), ECHELLE: ECHELLE_MOTIFS };
}

/* ---------- motifs peints des matières ----------
   Chaque case est une petite peinture qui se répète sans couture. Trois canaux :
   rouge = clair / sombre (0,5 ne change rien), vert = salissure ou ombre peinte, bleu = reflet clair.
   S = taille d'une case : 512 en Qualité, 256 en Équilibré, 128 en Performance. */
export const MOTIF = { enduit: 0, beton: 1, bois: 2, osb: 3, carton: 4, brosse: 5, tole: 6, plastique: 7, roche: 8, ecorce: 9, tissu: 10, asphalte: 11, bardage: 12, bardeaux: 13, mousse: 14, terre: 15 };
export const ECHELLE_MOTIFS = [2.5, 3.2, 1.2, 1.6, 0.8, 1.0, 2.2, 1.0, 6.0, 2.4, 0.8, 4.0, 2.4, 2.0, 3.0, 3.0];   // mètres couverts par une case
function creerMotifs(THREE, S, aniso){
  const c = document.createElement('canvas'); c.width = S * 4; c.height = S * 4; const x = c.getContext('2d');
  let graine = 11; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const grille = p => { const a = new Float32Array(p * p); for (let i = 0; i < a.length; i++) a[i] = alea(); return a; };
  const G = [4, 8, 16, 32, 64].map(p => ({ p, a: grille(p) }));
  const val = (g, u, v) => { const X = u * g.p, Y = v * g.p, xi = Math.floor(X), yi = Math.floor(Y), tx = X - xi, ty = Y - yi, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), k = (i, j) => g.a[((j % g.p) + g.p) % g.p * g.p + ((i % g.p) + g.p) % g.p];
    const a = k(xi, yi), b = k(xi + 1, yi), cc = k(xi, yi + 1), d = k(xi + 1, yi + 1); return a + (b - a) * sx + (cc - a) * sy + (a - b - cc + d) * sx * sy; };
  const fbm = (u, v, o0 = 0, n = 4) => { let s = 0, w = 0.5, t = 0; for (let o = o0; o < Math.min(5, o0 + n); o++) { s += w * val(G[o], ((u % 1) + 1) % 1, ((v % 1) + 1) % 1); t += w; w *= 0.5; } return s / t; };
  const doux = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const cl = v => Math.max(0, Math.min(255, v * 255));
  const pix = (n, f) => { const col = n % 4, row = Math.floor(n / 4), img = x.createImageData(S, S), d = img.data;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const r = f(i / S, j / S), k = (j * S + i) * 4; if (typeof r === 'number') { d[k] = cl(r); d[k + 1] = 0; d[k + 2] = 0; } else { d[k] = cl(r[0]); d[k + 1] = cl(r[1]); d[k + 2] = cl(r[2]); } d[k + 3] = 255; }
    x.putImageData(img, col * S, row * S); };
  const enBoucle = (n, dessin) => { const col = n % 4, row = Math.floor(n / 4); x.save(); x.beginPath(); x.rect(col * S, row * S, S, S); x.clip(); for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { x.save(); x.translate(col * S + dx, row * S + dy); dessin(); x.restore(); } x.restore(); };
  const hasard = (n, f) => { for (let i = 0; i < n; i++) f(alea(), alea(), alea()); };
  const SALE = a => `rgba(60,150,0,${a})`, CLAIR = a => `rgba(170,0,160,${a})`;
  const pts = []; for (let i = 0; i < 22; i++) pts.push([alea(), alea()]);
  const voro = (u, v) => { let d1 = 9, d2 = 9; for (const [px, py] of pts) for (const ox of [-1, 0, 1]) for (const oy of [-1, 0, 1]) { const dd = Math.hypot(u - px - ox, v - py - oy); if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd; } return [d1, d2]; };
  // fissure périodique : ligne brisée qui serpente (asphalte, béton)
  const fissure = (n, nb, larg) => enBoucle(n, () => { x.lineCap = 'round'; x.lineJoin = 'round'; for (let k = 0; k < nb; k++) { let X = alea() * S, Y = alea() * S, a = alea() * 7; x.strokeStyle = 'rgba(40,140,0,.85)'; x.lineWidth = larg * S / 512 * (1 + alea());
    x.beginPath(); x.moveTo(X, Y); for (let i = 0; i < 18; i++) { a += (alea() - 0.5) * 1.1; X += Math.cos(a) * S * 0.03; Y += Math.sin(a) * S * 0.03; x.lineTo(X, Y); if (alea() < 0.15) { x.stroke(); x.lineWidth *= 0.6; x.beginPath(); x.moveTo(X, Y); } } x.stroke(); } });

  // 0 enduit : plâtre peint, à peine nuancé
  pix(0, (u, v) => { const n = fbm(u, v, 1, 3); return [0.5 + (n - 0.5) * 0.08, doux(0.62, 0.76, n) * 0.12, doux(0.36, 0.28, n) * 0.1]; });
  // 1 béton du garage : grain, taches d'huile, joints de dilatation, petites fissures
  pix(1, (u, v) => { const n = fbm(u, v, 0, 4), t = fbm(u + 0.4, v + 0.1, 1, 2), jt = Math.min(Math.abs(u - 0.5), Math.abs(v - 0.5));
    return [0.5 + (n - 0.5) * 0.12 + (alea() - 0.5) * 0.06 - (jt < 0.004 ? 0.16 : 0), doux(0.6, 0.72, t) * 0.35 + (jt < 0.004 ? 0.4 : 0), alea() < 0.02 ? 0.25 : 0]; });
  fissure(1, 3, 2.2);
  // 2 bois des montants : fil du bois, nœuds
  pix(2, (u, v) => { const w = fbm(u * 0.2, v, 1, 3), fil = Math.sin((v * 10 + w * 3 + Math.sin(u * 6.28) * 0.3) * Math.PI * 2);
    let k = 0; for (const [a, b] of [[0.3, 0.25], [0.75, 0.7]]) { const d = Math.hypot((u - a) * 2.4, v - b); k = Math.max(k, doux(0.08, 0.02, d)); }
    return [0.5 + fil * 0.05 - k * 0.2 + (w - 0.5) * 0.08, k * 0.5 + doux(0.6, 0.95, fil) * 0.12, doux(0.7, 1, -fil) * 0.12]; });
  // 3 OSB : copeaux orientés au hasard
  pix(3, (u, v) => [0.5 + (fbm(u, v, 2, 2) - 0.5) * 0.08, 0, 0]);
  enBoucle(3, () => { hasard(Math.round(S * 1.3), (a, b, k) => { x.save(); x.translate(a * S, b * S); x.rotate(alea() * 7); x.fillStyle = k < 0.4 ? SALE(0.35) : k < 0.75 ? CLAIR(0.35) : 'rgba(100,0,0,.3)'; x.fillRect(-S * 0.04, -S * 0.012, S * 0.08 * (0.6 + alea()), S * 0.024 * (0.6 + alea())); x.restore(); }); });
  // 4 carton : cannelures, scotch
  pix(4, (u, v) => { const can = Math.sin(v * Math.PI * 2 * 16) * 0.5 + 0.5, n = fbm(u, v, 1, 2); return [0.5 + (can - 0.5) * 0.05 + (n - 0.5) * 0.08, doux(0.6, 0.75, n) * 0.25, 0]; });
  // 5 métal brossé : stries horizontales, rayures
  pix(5, (u, v) => { const n = fbm(u * 0.1, v * 6, 1, 3); return [0.5 + (n - 0.5) * 0.12, 0, doux(0.6, 0.8, n) * 0.25]; });
  enBoucle(5, () => { x.lineWidth = Math.max(1, S / 300); hasard(30, (a, b, k) => { x.strokeStyle = k < 0.5 ? CLAIR(0.4) : SALE(0.3); x.beginPath(); x.moveTo(a * S, b * S); x.lineTo(a * S + (alea() - 0.5) * S * 0.3, b * S + (alea() - 0.5) * S * 0.06); x.stroke(); }); });
  // 6 tôle usée (coque de la soucoupe) : peinture écaillée, rouille en coulures, rivets
  pix(6, (u, v) => { const n = fbm(u, v, 0, 4), e = fbm(u + 0.7, v + 0.2, 1, 3), cou = fbm(u * 3, v * 0.5, 1, 2);
    const ecaille = doux(0.66, 0.7, e), rouille = doux(0.62, 0.72, cou) * doux(0.3, 0.7, v);
    return [0.5 + (n - 0.5) * 0.1 - ecaille * 0.12, ecaille * 0.45 + rouille * 0.35, doux(0.4, 0.3, n) * 0.2 + (doux(0.64, 0.66, e) - ecaille) * 0.5]; });
  enBoucle(6, () => { for (let i = 0; i < 8; i++) { x.fillStyle = CLAIR(0.6); x.beginPath(); x.arc(S * (i + 0.5) / 8, S * 0.04, S * 0.008, 0, 7); x.fill(); x.fillStyle = SALE(0.6); x.beginPath(); x.arc(S * (i + 0.5) / 8 + 1, S * 0.04 + 1.5, S * 0.008, 0, 7); x.fill(); } });
  // 7 plastique / caoutchouc : très léger
  pix(7, (u, v) => { const n = fbm(u, v, 2, 3); return [0.5 + (n - 0.5) * 0.05, 0, doux(0.62, 0.7, n) * 0.1]; });
  // 8 roche ocre en strates : bancs horizontaux de teintes différentes, liseré sombre et corniche claire, fissures verticales décalées
  const hb = b => { const q = Math.sin(((b % 5) + 5) % 5 * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
  pix(8, (u, v) => { const o = fbm(u, v, 1, 2), vv = v * 5 + (o - 0.5) * 0.45, b = Math.floor(vv), f = vv - b, h = hb(b), n = fbm(u, v, 2, 3), g = fbm(u * 2, v * 2, 3, 2);
    const ligne = doux(0.07, 0.03, f), corniche = doux(0.07, 0.1, f) * doux(0.2, 0.12, f), bas = doux(0.75, 1, f);
    const c = Math.abs((((u * 3 + (fbm(u * 0.5, v * 2, 1, 2) - 0.5) * 0.5 + h * 0.37) % 1) + 1) % 1 - 0.5), fis = doux(0.018, 0.006, c) * (h > 0.35 ? 1 : 0);
    return [0.5 + (h - 0.5) * 0.18 + (n - 0.5) * 0.12 - ligne * 0.18 + corniche * 0.06 - bas * 0.05 - fis * 0.2 + (g > 0.62 ? 0.04 : 0), ligne * 0.55 + fis * 0.6 + bas * 0.15 + doux(0.58, 0.7, n) * 0.15, corniche * 0.35 + doux(0.66, 0.74, g) * 0.12]; });
  // 9 écorce violette : fibres verticales torsadées
  pix(9, (u, v) => { const t = fbm(u, v * 0.3, 1, 2), f = Math.sin((u * 12 + v * 2.5 + t * 2.4) * Math.PI * 2), n = fbm(u, v, 3, 2);
    return [0.5 + f * 0.1 + (n - 0.5) * 0.08, doux(0.3, 1, -f) * 0.45, doux(0.75, 1, f) * 0.3]; });
  // 10 tissu de siège : trame, usure claire, pièces de scotch
  pix(10, (u, v) => { const k = 48, a = u * k, b = v * k, ia = Math.floor(a), ib = Math.floor(b), h = (ia + ib) % 2 ? Math.sin((b - ib) * Math.PI) : Math.sin((a - ia) * Math.PI), us = fbm(u, v, 0, 3);
    return [0.47 + h * 0.07 + doux(0.62, 0.75, us) * 0.12, doux(0.35, 0.25, us) * 0.3, doux(0.66, 0.8, us) * 0.15]; });
  // 11 asphalte fissuré : gravillons, rapiéçages, fissures
  pix(11, (u, v) => { const n = fbm(u, v, 1, 3), p = fbm(u + 0.3, v + 0.6, 0, 2); return [0.5 + (n - 0.5) * 0.1 + (alea() < 0.05 ? 0.1 : alea() < 0.05 ? -0.08 : 0) - doux(0.64, 0.66, p) * 0.08, doux(0.64, 0.66, p) * 0.25, 0]; });
  fissure(11, 5, 2.6);
  // 12 bardage : planches horizontales avec ombre sous chaque lame
  pix(12, (u, v) => { const n = 8, f = v * n - Math.floor(v * n), g2 = fbm(u * 0.3, v, 2, 2); return [0.52 - (f > 0.88 ? 0.2 : 0) + (f < 0.12 ? 0.04 : 0) + (g2 - 0.5) * 0.05, f > 0.88 ? 0.5 : 0, f < 0.1 ? 0.25 : 0]; });
  // 13 bardeaux : rangs décalés, bords irréguliers
  pix(13, (u, v) => { const n = 6, r = Math.floor(v * n), fr = v * n - r, cu = u * 5 + (r % 2) * 0.5, fc = cu - Math.floor(cu), nn = fbm(u, v, 2, 3);
    const bas = fr > 0.85, joint = fc < 0.03; return [0.5 + (nn - 0.5) * 0.14 - (bas ? 0.16 : 0) - (joint ? 0.12 : 0) + ((Math.floor(cu) * 7 + r * 3) % 5 - 2) * 0.02, (bas || joint) ? 0.45 : 0, fr < 0.1 ? 0.2 : 0]; });
  // 14 mousse de 35-C : touffes claires et sombres
  pix(14, (u, v) => { const n = fbm(u, v, 0, 3); return [0.48 + (n - 0.5) * 0.12, doux(0.55, 0.68, n) * 0.35, doux(0.42, 0.32, n) * 0.18]; });
  enBoucle(14, () => { hasard(Math.round(S / 2.5), (a, b, k) => { const X = a * S, Y = b * S, r = S * (0.01 + k * 0.016); x.fillStyle = k < 0.5 ? SALE(0.5) : CLAIR(0.5); x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }); });
  // 15 terre et cailloux (dessous du fragment, chemins)
  pix(15, (u, v) => { const [d1, d2] = voro(u * 1.0, v * 1.0), e = d2 - d1, n = fbm(u, v, 1, 3); const caillou = doux(0.05, 0.12, e) * doux(0.18, 0.1, d1);
    return [0.48 + (n - 0.5) * 0.14 + caillou * 0.12, doux(0.6, 0.72, n) * 0.3 + doux(0.04, 0.01, e) * 0.3, caillou * 0.25]; });
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = aniso; t.minFilter = THREE.LinearMipmapLinearFilter;
  return { tex: t, S };
}
