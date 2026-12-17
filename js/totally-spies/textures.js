/* Multivers Escape · Totally Spies — textures dessinées par le code (aucune image)
   - degrade : dégradé « dessin animé » en 3 tons pour les matières toon
   - atlas : une seule grande image qui contient toutes les enseignes, affiches et écrans fixes (un seul appel de rendu)
   - marqueurs des anecdotes, bulles de bande dessinée (POW !), écrans animés du QG, dessins des anecdotes avant / après */

const POP = '"Baloo 2", Fredoka, "Trebuchet MS", sans-serif';

export function creerTexturesTS(THREE, { aniso = 1, S = 512 } = {}){
  const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = aniso; return t; };

  // dégradé toon : ombre, demi-teinte, lumière (filtrage au plus proche pour des aplats nets)
  const g = new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]);
  const degrade = new THREE.DataTexture(g, 3, 1, THREE.RGBAFormat); degrade.minFilter = degrade.magFilter = THREE.NearestFilter; degrade.generateMipmaps = false; degrade.needsUpdate = true;

  /* ---------- petits outils de dessin ---------- */
  const rr = (x, X, Y, W, H, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); };
  const texte = (x, t, X, Y, taille, couleur, { poids = 800, contour = null, ep = 0, align = 'center', police = POP, maxW = 0 } = {}) => {
    x.font = `${poids} ${taille}px ${police}`; x.textAlign = align; x.textBaseline = 'middle';
    if (maxW) { let s = taille; while (x.measureText(t).width > maxW && s > 8) { s -= 2; x.font = `${poids} ${s}px ${police}`; } }
    if (contour) { x.lineJoin = 'round'; x.lineWidth = ep; x.strokeStyle = contour; x.strokeText(t, X, Y); }
    x.fillStyle = couleur; x.fillText(t, X, Y);
  };
  const etoile = (x, cx, cy, r, c) => { x.fillStyle = c; x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } x.closePath(); x.fill(); };
  const coeur = (x, cx, cy, s, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy + s * 0.35); x.bezierCurveTo(cx - s, cy - s * 0.3, cx - s * 0.45, cy - s, cx, cy - s * 0.45); x.bezierCurveTo(cx + s * 0.45, cy - s, cx + s, cy - s * 0.3, cx, cy + s * 0.35); x.fill(); };
  const brillance = (x, cx, cy, r, c = '#fff') => { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill(); };
  const enseigneSimple = (fond, encre, mot, { bord = '#2a1638', sous = null } = {}) => (x, W, H) => {
    rr(x, 4, 4, W - 8, H - 8, H * 0.22); x.fillStyle = fond; x.fill(); x.lineWidth = 6; x.strokeStyle = bord; x.stroke();
    texte(x, mot, W / 2, sous ? H * 0.42 : H / 2 + 2, H * 0.52, encre, { contour: bord, ep: 5, maxW: W * 0.86 });
    if (sous) texte(x, sous, W / 2, H * 0.78, H * 0.2, encre, { poids: 600, maxW: W * 0.8 });
  };

  /* ---------- atlas : toutes les images fixes ---------- */
  const E = {
    // enseignes des boutiques et lieux
    'b-paillettes': [512, 128, enseigneSimple('#ff6ec7', '#fff', 'Paillettes', { sous: 'boutique de mode' })],
    'b-azur': [512, 128, enseigneSimple('#7fdcff', '#fff', 'Café Azur')],
    'b-glam': [512, 128, enseigneSimple('#c69bff', '#fff', 'Glam & Co')],
    'b-voyage': [512, 128, enseigneSimple('#ffd24a', '#2a1638', 'Évasion', { sous: 'agence de voyages' })],
    'b-glaces': [512, 128, enseigneSimple('#8ff0c8', '#2a1638', 'Glaces Coco')],
    'b-chaussures': [512, 128, enseigneSimple('#ff9a6e', '#fff', 'Talons Hauts')],
    'b-bijoux': [512, 128, enseigneSimple('#fff0a8', '#2a1638', 'Bijoux Soleil')],
    'b-surf': [512, 128, enseigneSimple('#4fc6ff', '#fff', 'Surf & Sun')],
    'b-fleurs': [512, 128, enseigneSimple('#ffb3d9', '#2a1638', 'Fleuriste')],
    'b-jeux': [512, 128, enseigneSimple('#6f5bff', '#fff', 'Game Zone', { sous: 'jeux vidéo' })],
    'b-beaute': [512, 128, enseigneSimple('#ff4fb4', '#fff', 'Beauté Pop', { sous: 'maquillage' })],
    'b-sport': [512, 128, enseigneSimple('#55c46a', '#fff', 'Sport Chic')],
    'b-musique': [512, 128, enseigneSimple('#2a1638', '#ffe05a', 'Disco Star')],
    'b-photo': [512, 128, enseigneSimple('#ffffff', '#ff4fb4', 'Photo Minute')],
    'cinema': [1024, 200, (x, W, H) => {
      x.fillStyle = '#2a1638'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? '#ffe05a' : '#fff6c8'; x.beginPath(); x.arc(20 + i * 38.5, 14, 7, 0, 7); x.fill(); x.beginPath(); x.arc(20 + i * 38.5, H - 14, 7, 0, 7); x.fill(); }
      texte(x, 'CINÉ PALACE', W / 2, H * 0.44, 86, '#ff6ec7', { contour: '#fff', ep: 8 });
      texte(x, 'ce soir : film d’espionnes', W / 2, H * 0.76, 34, '#fff', { poids: 600 });
    }],
    'affiche-film': [384, 576, (x, W, H) => {
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ff4fb4'); gr.addColorStop(1, '#6f2bd9'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 40; i++) brillance(x, Math.random() * W, Math.random() * H * 0.6, 4 + Math.random() * 9, 'rgba(255,255,255,.8)');
      // un rouge à lèvres géant et un poudrier (pas de personnage)
      x.save(); x.translate(W * 0.36, H * 0.58); x.rotate(-0.25);
      x.fillStyle = '#ffd24a'; x.fillRect(-34, 10, 68, 120); x.fillStyle = '#e8e2f4'; x.fillRect(-30, -40, 60, 52); x.fillStyle = '#ff2f7a'; x.beginPath(); x.moveTo(-26, -40); x.lineTo(26, -40); x.lineTo(26, -100); x.lineTo(-26, -70); x.fill(); x.restore();
      x.fillStyle = '#ffe6f4'; x.beginPath(); x.ellipse(W * 0.68, H * 0.66, 70, 70, 0, 0, 7); x.fill(); x.fillStyle = '#ff6ec7'; x.beginPath(); x.ellipse(W * 0.68, H * 0.66, 56, 56, 0, 0, 7); x.fill(); coeur(x, W * 0.68, H * 0.68, 30, '#fff');
      texte(x, 'MISSION', W / 2, H * 0.12, 64, '#fff', { contour: '#2a1638', ep: 7 });
      texte(x, 'FABULEUSE', W / 2, H * 0.24, 56, '#ffe05a', { contour: '#2a1638', ep: 7 });
      texte(x, 'le film', W / 2, H * 0.93, 34, '#fff', { poids: 600 });
    }],
    'affiche-singapour': [384, 576, (x, W, H) => {
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ff9a6e'); gr.addColorStop(0.55, '#ff6ec7'); gr.addColorStop(1, '#3b2a8f'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(W * 0.5, H * 0.44, 70, 0, 7); x.fill();
      x.fillStyle = '#2a1638'; // ligne d'horizon : tours, grand hôtel à trois tours avec un toit-bateau, grande roue
      [[20, 120], [60, 170], [96, 140], [300, 160], [340, 120]].forEach(([X, Hh]) => x.fillRect(X, H * 0.72 - Hh, 30, Hh));
      for (const X of [150, 190, 230]) { x.fillRect(X, H * 0.72 - 190, 26, 190); }
      x.fillRect(138, H * 0.72 - 204, 132, 16);
      x.lineWidth = 6; x.strokeStyle = '#2a1638'; x.beginPath(); x.arc(330, H * 0.72 - 80, 52, 0, 7); x.stroke();
      x.fillRect(0, H * 0.72, W, H); x.fillStyle = '#4fc6ff'; x.fillRect(0, H * 0.76, W, 40);
      texte(x, 'SINGAPOUR', W / 2, H * 0.1, 58, '#fff', { contour: '#2a1638', ep: 7 });
      texte(x, 'nouvelle destination', W / 2, H * 0.9, 30, '#fff', { poids: 600 });
    }],
    'affiche-jeux': [384, 384, (x, W, H) => {
      x.fillStyle = '#6f5bff'; x.fillRect(0, 0, W, H);
      rr(x, 70, 120, 244, 150, 40); x.fillStyle = '#e8e2f4'; x.fill(); rr(x, 130, 140, 124, 100, 10); x.fillStyle = '#3fe0b0'; x.fill();
      x.fillStyle = '#2a1638'; x.fillRect(90, 185, 30, 10); x.fillRect(100, 175, 10, 30); x.beginPath(); x.arc(275, 180, 9, 0, 7); x.arc(258, 205, 9, 0, 7); x.fill();
      texte(x, 'CONSOLES', W / 2, 60, 52, '#fff', { contour: '#2a1638', ep: 6 }); texte(x, 'rétro & nouveautés', W / 2, 330, 28, '#fff', { poids: 600 });
    }],
    'affiche-poudrier': [384, 384, (x, W, H) => {
      x.fillStyle = '#ffe6f4'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#ff4fb4'; x.beginPath(); x.ellipse(W / 2, 220, 120, 70, 0, 0, 7); x.fill(); x.fillStyle = '#ffd1ec'; x.beginPath(); x.ellipse(W / 2, 200, 104, 56, 0, 0, 7); x.fill();
      x.fillStyle = '#b8f0ff'; x.beginPath(); x.ellipse(W / 2, 120, 100, 60, 0, 0, 7); x.fill(); brillance(x, W / 2 + 40, 100, 20);
      texte(x, 'Le poudrier', W / 2, 40, 44, '#ff4fb4', { contour: '#fff', ep: 5 }); texte(x, 'qui fait tout', W / 2, 340, 36, '#2a1638', { poids: 700 });
    }],
    'magazines': [512, 256, (x, W, H) => {
      const cols = ['#ff6ec7', '#7fdcff', '#ffd24a', '#c69bff', '#8ff0c8', '#ff9a6e'], mots = ['MODE', 'SCOOP', 'POP', 'STARS', 'ÉTÉ', 'GLAM'];
      for (let i = 0; i < 6; i++) { const X = (i % 3) * 170 + 6, Y = Math.floor(i / 3) * 128 + 6; x.fillStyle = cols[i]; x.fillRect(X, Y, 160, 118); texte(x, mots[i], X + 80, Y + 30, 34, '#fff', { contour: '#2a1638', ep: 4 }); x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(X + 18, Y + 60, 124, 8); x.fillRect(X + 18, Y + 78, 90, 8); }
    }],
    'tv-mall': [512, 288, (x, W, H) => {
      const gr = x.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#3b2a8f'); gr.addColorStop(1, '#ff4fb4'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 30; i++) brillance(x, Math.random() * W, Math.random() * H, 3 + Math.random() * 7, 'rgba(255,255,255,.7)');
      texte(x, 'SOLDES', W / 2, H * 0.4, 96, '#ffe05a', { contour: '#2a1638', ep: 8 }); texte(x, 'jusqu’à -50 %', W / 2, H * 0.74, 44, '#fff', { poids: 700 });
    }],
    'arcade': [256, 192, (x, W, H) => {
      x.fillStyle = '#120a2a'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) { x.fillStyle = ['#3fe0b0', '#ff6ec7', '#ffe05a'][i % 3]; x.fillRect(20 + i * 38, 110 + (i % 2) * 18, 26, 26); }
      texte(x, 'BRIQUES', W / 2, 50, 44, '#3fe0b0', { contour: '#fff', ep: 3 }); texte(x, 'INSÉRER UNE PIÈCE', W / 2, 172, 18, '#fff', { poids: 600 });
    }],
    'centre': [1024, 160, enseigneSimple('#ffffff', '#ff4fb4', 'CENTRE COMMERCIAL', { sous: 'les Galeries du Soleil' })],
    'campus': [1024, 220, (x, W, H) => {
      rr(x, 6, 6, W - 12, H - 12, 40); x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 10; x.strokeStyle = '#2a1638'; x.stroke();
      texte(x, 'MALI-U', W / 2, H * 0.48, 150, '#7a54ff', { contour: '#2a1638', ep: 10 });
    }],
    'onair': [256, 96, (x, W, H) => { rr(x, 4, 4, W - 8, H - 8, 20); x.fillStyle = '#ff2f5a'; x.fill(); texte(x, 'ON AIR', W / 2, H / 2 + 2, 56, '#fff'); }],
    'radio': [512, 112, enseigneSimple('#3fe0b0', '#2a1638', 'Radio du campus')],
    'securite': [1024, 140, (x, W, H) => {
      rr(x, 4, 4, W - 8, H - 8, 24); const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5fc8ff'); gr.addColorStop(1, '#2a7fd6'); x.fillStyle = gr; x.fill(); x.lineWidth = 8; x.strokeStyle = '#0e2a55'; x.stroke();
      texte(x, 'HAUTE SÉCURITÉ', W / 2, H / 2 + 4, 88, '#ffffff', { contour: '#0e2a55', ep: 6 });
    }],
    'labo': [768, 140, enseigneSimple('#3fe0b0', '#0e2a55', 'LABO DES GADGETS', { bord: '#0e2a55' })],
    'preuves': [768, 140, enseigneSimple('#ffd24a', '#0e2a55', 'PIÈCES À CONVICTION', { bord: '#0e2a55' })],
    'qg': [512, 512, (x, W, H) => { // emblème original du QG : globe, anneau et cœur (pas le logo de la série)
      x.clearRect(0, 0, W, H); x.fillStyle = '#e8f6ff'; x.beginPath(); x.arc(W / 2, H / 2, 240, 0, 7); x.fill();
      x.fillStyle = '#2a7fd6'; x.beginPath(); x.arc(W / 2, H / 2, 200, 0, 7); x.fill();
      x.strokeStyle = '#7fdcff'; x.lineWidth = 10; for (const r of [70, 140]) { x.beginPath(); x.ellipse(W / 2, H / 2, r, 200, 0, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(W / 2 - 200, H / 2); x.lineTo(W / 2 + 200, H / 2); x.stroke();
      x.strokeStyle = '#ff6ec7'; x.lineWidth = 22; x.beginPath(); x.ellipse(W / 2, H / 2, 250, 80, -0.4, 0, 7); x.stroke();
      coeur(x, W / 2, H / 2 + 20, 70, '#ff4fb4');
    }],
    'prive': [512, 160, enseigneSimple('#2a1638', '#ff6ec7', 'PROPRIÉTÉ PRIVÉE', { sous: 'Tour Paillettes : défense d’entrer', bord: '#ff6ec7' })],
    'tour': [512, 160, enseigneSimple('#2a1638', '#ffe05a', 'TOUR PAILLETTES', { bord: '#ffe05a' })],
    'camion': [512, 128, enseigneSimple('#ffffff', '#2a7fd6', 'TÉLÉ SOLEIL', { sous: 'en direct' })],
    'tableau1': [256, 192, (x, W, H) => { x.fillStyle = '#7fdcff'; x.fillRect(0, 0, W, H); x.fillStyle = '#ffe05a'; x.beginPath(); x.arc(70, 60, 34, 0, 7); x.fill(); x.fillStyle = '#ff6ec7'; x.beginPath(); x.moveTo(0, H); x.lineTo(120, 80); x.lineTo(220, H); x.fill(); x.lineWidth = 12; x.strokeStyle = '#ffd24a'; x.strokeRect(6, 6, W - 12, H - 12); }],
    'tableau2': [256, 192, (x, W, H) => { x.fillStyle = '#ffe6f4'; x.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { x.fillStyle = ['#ff4fb4', '#3fe0b0', '#6f5bff', '#ffd24a', '#ff9a6e'][i]; x.beginPath(); x.arc(40 + i * 44, 96 + Math.sin(i) * 40, 30, 0, 7); x.fill(); } x.lineWidth = 12; x.strokeStyle = '#ffd24a'; x.strokeRect(6, 6, W - 12, H - 12); }],
    'tableau3': [256, 192, (x, W, H) => { x.fillStyle = '#c69bff'; x.fillRect(0, 0, W, H); x.fillStyle = '#2a1638'; x.beginPath(); x.moveTo(30, 160); x.lineTo(130, 30); x.lineTo(230, 160); x.closePath(); x.fill(); x.fillStyle = '#fff'; x.fillRect(60, 120, 140, 10); x.lineWidth = 12; x.strokeStyle = '#ffd24a'; x.strokeRect(6, 6, W - 12, H - 12); }],
    'tableau-liege': [384, 256, (x, W, H) => { x.fillStyle = '#d9a86b'; x.fillRect(0, 0, W, H); const c = ['#fff', '#ffe05a', '#7fdcff', '#ff9ad5']; for (let i = 0; i < 9; i++) { x.save(); x.translate(30 + (i % 3) * 115 + Math.random() * 20, 24 + Math.floor(i / 3) * 76); x.rotate((Math.random() - 0.5) * 0.3); x.fillStyle = c[i % 4]; x.fillRect(0, 0, 90, 60); x.fillStyle = '#ff2f5a'; x.beginPath(); x.arc(45, 6, 5, 0, 7); x.fill(); x.fillStyle = 'rgba(42,22,56,.5)'; x.fillRect(10, 22, 70, 5); x.fillRect(10, 34, 50, 5); x.restore(); } }],
    'menu': [384, 512, (x, W, H) => { x.fillStyle = '#5a3a2a'; x.fillRect(0, 0, W, H); x.fillStyle = '#2f4a3a'; x.fillRect(16, 16, W - 32, H - 32);
      texte(x, 'Café Azur', W / 2, 60, 52, '#ffe05a', { poids: 800 }); ['Smoothie fraise', 'Latte glacé', 'Cookie géant', 'Bubble tea', 'Muffin myrtille'].forEach((t, i) => { texte(x, t, 40, 130 + i * 62, 30, '#ffffff', { poids: 600, align: 'left' }); texte(x, (3 + i * 0.5).toFixed(2).replace('.', ',') + ' €', W - 40, 130 + i * 62, 28, '#8ff0c8', { poids: 700, align: 'right' }); });
      coeur(x, W - 60, H - 60, 30, '#ff6ec7'); }],
    'vinyles': [512, 256, (x, W, H) => { const c = ['#ff4fb4', '#7fdcff', '#ffe05a', '#8ff0c8', '#c69bff', '#ff9a6e', '#ffffff', '#3fae4a'];
      for (let i = 0; i < 8; i++) { const X = (i % 4) * 128, Y = Math.floor(i / 4) * 128; x.fillStyle = c[i]; x.fillRect(X + 4, Y + 4, 120, 120); x.fillStyle = '#2a1638'; x.beginPath(); x.arc(X + 64, Y + 64, 40 - (i % 3) * 6, 0, 7); x.fill(); x.fillStyle = c[(i + 3) % 8]; x.beginPath(); x.arc(X + 64, Y + 64, 12, 0, 7); x.fill(); } }],
    'affiche-mode': [384, 576, (x, W, H) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ffe6f4'); gr.addColorStop(1, '#ff9ad5'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#ff2f7a'; x.beginPath(); x.moveTo(W / 2 - 30, 170); x.lineTo(W / 2 + 30, 170); x.lineTo(W / 2 + 110, 470); x.lineTo(W / 2 - 110, 470); x.closePath(); x.fill(); x.fillStyle = '#ffd24a'; x.fillRect(W / 2 - 50, 250, 100, 16);
      x.strokeStyle = '#2a1638'; x.lineWidth = 6; x.beginPath(); x.moveTo(W / 2 - 30, 170); x.lineTo(W / 2 - 10, 120); x.moveTo(W / 2 + 30, 170); x.lineTo(W / 2 + 10, 120); x.stroke();
      texte(x, 'NOUVELLE', W / 2, 50, 54, '#7a54ff', { contour: '#fff', ep: 6 }); texte(x, 'COLLECTION', W / 2, 100, 46, '#7a54ff', { contour: '#fff', ep: 6 }); texte(x, 'été pop', W / 2, 530, 36, '#2a1638', { poids: 700 }); }],
    'popcorn': [512, 160, enseigneSimple('#ff2f5a', '#ffe05a', 'POP-CORN', { sous: 'boissons · glaces · bonbons', bord: '#ffe05a' })],
    'seances': [384, 256, (x, W, H) => { x.fillStyle = '#2a1638'; x.fillRect(0, 0, W, H); texte(x, 'SÉANCES', W / 2, 34, 34, '#ffe05a');
      [['Mission fabuleuse', '14 h 30'], ['Opération lagon', '16 h 45'], ['Le grand relooking', '19 h 00'], ['Espionnes en orbite', '21 h 15']].forEach(([t, h], i) => { texte(x, t, 20, 90 + i * 42, 22, '#ffffff', { poids: 600, align: 'left' }); texte(x, h, W - 20, 90 + i * 42, 22, '#ff9ad5', { poids: 700, align: 'right' }); }); }],
    'plan-centre': [384, 512, (x, W, H) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H); texte(x, 'PLAN', W / 2, 40, 40, '#ff4fb4', { contour: '#2a1638', ep: 4 });
      const cs = ['#ff6ec7', '#ff9a6e', '#fff0a8', '#6f5bff', '#ff4fb4', '#8ff0c8', '#ffd24a', '#ffffff', '#2a1638']; const noms = ['Mode', 'Chaussures', 'Bijoux', 'Jeux', 'Beauté', 'Glaces', 'Voyages', 'Photo', 'Disques'];
      for (let i = 0; i < 9; i++) { x.fillStyle = cs[i]; x.strokeStyle = '#2a1638'; x.lineWidth = 3; x.fillRect(30, 80 + i * 46, 40, 34); x.strokeRect(30, 80 + i * 46, 40, 34); texte(x, noms[i], 90, 97 + i * 46, 26, '#2a1638', { poids: 600, align: 'left' }); }
      x.fillStyle = '#ff2f5a'; x.beginPath(); x.arc(W - 60, H - 50, 14, 0, 7); x.fill(); texte(x, 'vous êtes ici', W - 60, H - 20, 18, '#2a1638', { poids: 600 }); }],
    'tableau-noir': [512, 256, (x, W, H) => { x.fillStyle = '#2f5a4a'; x.fillRect(0, 0, W, H); x.strokeStyle = '#c69b6b'; x.lineWidth = 10; x.strokeRect(5, 5, W - 10, H - 10);
      texte(x, 'Chimie : les paillettes', W / 2, 46, 30, '#ffffff', { poids: 600 }); texte(x, 'paillette = mica + couleur', W / 2, 110, 34, '#ffe05a', { poids: 600 }); texte(x, 'Contrôle vendredi !', W / 2, 190, 28, '#ff9ad5', { poids: 600 }); }],
    'casiers': [1024, 128, (x, W, H) => { for (let i = 0; i < 12; i++) { const X = i * W / 12; x.fillStyle = i % 2 ? '#7fdcff' : '#ff9ad5'; x.fillRect(X + 3, 3, W / 12 - 6, H - 6);
      x.fillStyle = 'rgba(42,22,56,.55)'; for (let k = 0; k < 3; k++) x.fillRect(X + 18, 16 + k * 10, W / 12 - 36, 4);
      texte(x, String(i + 1), X + W / 24, 84, 34, '#ffffff', { contour: '#2a1638', ep: 4 }); if (i === 6) coeur(x, X + W / 24, 112, 12, '#ff2f5a'); } }],
    'affiche-plage': [384, 576, (x, W, H) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#4fc6ff'); gr.addColorStop(0.6, '#bfefff'); gr.addColorStop(0.6, '#ffe3a3'); gr.addColorStop(1, '#ffd08a'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#ffe05a'; x.beginPath(); x.arc(290, 110, 50, 0, 7); x.fill(); x.fillStyle = '#3fae4a'; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(110, 220, 70, 16, -0.4 + i * 0.6, 0, 7); x.fill(); } x.fillStyle = '#a8743f'; x.fillRect(104, 220, 14, 130);
      texte(x, 'TAHITI', W / 2, 460, 64, '#ff4fb4', { contour: '#fff', ep: 7 }); texte(x, 'soleil garanti', W / 2, 520, 30, '#2a1638', { poids: 700 }); }],
    'tableau-coeur': [256, 256, (x, W, H) => { x.fillStyle = '#ffe05a'; x.fillRect(0, 0, W, H); coeur(x, W / 2, H / 2 + 10, 90, '#ff2f5a'); coeur(x, W / 2, H / 2 + 10, 50, '#ff9ad5'); }],
    'tableau-vague': [256, 192, (x, W, H) => { x.fillStyle = '#ffe6f4'; x.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { x.strokeStyle = ['#7fdcff', '#3fae4a', '#ff9a6e', '#7a54ff'][i]; x.lineWidth = 14; x.beginPath(); for (let X = 0; X <= W; X += 8) x.lineTo(X, 40 + i * 40 + Math.sin(X / 30 + i) * 14); x.stroke(); } }],
    'console-qg': [512, 256, (x, W, H) => { x.fillStyle = '#0b2a55'; x.fillRect(0, 0, W, H); x.strokeStyle = '#5fe0ff'; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.strokeRect(14 + i * 62, 20, 50, 40); } for (let i = 0; i < 18; i++) { x.fillStyle = ['#3fe0b0', '#ff6ec7', '#ffe05a'][i % 3]; x.beginPath(); x.arc(30 + i * 26, 110, 8, 0, 7); x.fill(); } x.fillStyle = '#1b4a8a'; x.fillRect(14, 150, W - 28, 80); texte(x, 'TERMINAL DE MISSION', W / 2, 190, 34, '#5fe0ff', { poids: 700 }); }],
  };
  // rangement en étagères dans une image de 2048 de côté
  const AW = 2048; let ax = 0, ay = 0, ligne = 0; const regions = {};
  for (const [id, [w, h]] of Object.entries(E)) { if (ax + w > AW) { ax = 0; ay += ligne + 4; ligne = 0; } regions[id] = { x: ax, y: ay, w, h }; ax += w + 4; ligne = Math.max(ligne, h); }
  const AH = Math.pow(2, Math.ceil(Math.log2(ay + ligne + 4)));
  const ca = cnv(AW, AH), xa = ca.getContext('2d');
  for (const [id, [, , dessin]] of Object.entries(E)) { const r = regions[id]; xa.save(); xa.translate(r.x, r.y); xa.beginPath(); xa.rect(0, 0, r.w, r.h); xa.clip(); dessin(xa, r.w, r.h); xa.restore(); }
  const atlas = tex(ca); atlas.generateMipmaps = true;
  const uv = id => { const r = regions[id]; return [r.x / AW, 1 - (r.y + r.h) / AH, (r.x + r.w) / AW, 1 - r.y / AH]; };

  /* ---------- badges des repères : anecdote (étoile jaune), anecdote lue (coche), entrée du QG (flèche rose), objet-portail ---------- */
  const badge = type => { const c = cnv(256, 256), x = c.getContext('2d'), C = { anecdote: ['#ffe05a', '#ff4fb4'], fait: ['#8ff0c8', '#2f9e7a'], qg: ['#ff4fb4', '#ffffff'], portail: ['#7dff4a', '#2a7f2a'] }[type];
    x.fillStyle = '#3a2257'; x.beginPath(); x.arc(128, 116, 104, 0, 7); x.fill(); x.beginPath(); x.moveTo(98, 200); x.lineTo(128, 250); x.lineTo(158, 200); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(128, 116, 94, 0, 7); x.fill(); x.beginPath(); x.moveTo(106, 196); x.lineTo(128, 236); x.lineTo(150, 196); x.fill();
    x.fillStyle = C[0]; x.beginPath(); x.arc(128, 116, 80, 0, 7); x.fill();
    x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(98, 80, 34, 18, -0.6, 0, 7); x.fill();
    if (type === 'anecdote') { etoile(x, 128, 120, 56, C[1]); etoile(x, 128, 120, 30, '#ffffff'); }
    else if (type === 'fait') { x.strokeStyle = '#ffffff'; x.lineWidth = 22; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(88, 120); x.lineTo(118, 150); x.lineTo(170, 90); x.stroke(); }
    else if (type === 'qg') { texte(x, 'QG', 128, 82, 52, '#ffffff', { contour: '#3a2257', ep: 6 }); x.fillStyle = '#ffffff'; x.strokeStyle = '#3a2257'; x.lineWidth = 6; x.beginPath(); x.moveTo(104, 108); x.lineTo(152, 108); x.lineTo(152, 136); x.lineTo(172, 136); x.lineTo(128, 180); x.lineTo(84, 136); x.lineTo(104, 136); x.closePath(); x.stroke(); x.fill(); }
    else { x.strokeStyle = '#ffffff'; x.lineWidth = 14; x.beginPath(); x.ellipse(128, 116, 46, 30, 0.5, 0, 7); x.stroke(); x.beginPath(); x.ellipse(128, 116, 46, 30, -0.5, 0, 7); x.stroke(); }
    return tex(c); };
  const repere = fait => badge(fait ? 'fait' : 'anecdote');

  /* ---------- bulles de bande dessinée ---------- */
  const bulles = {};
  for (const [mot, fond] of [['POW !', '#ffe05a'], ['BAM !', '#ff6ec7'], ['PAF !', '#7fdcff'], ['WHAM !', '#3fe0b0'], ['K.O. !', '#ff9a6e'], ['ZAP !', '#c69bff']]) {
    const c = cnv(256, 160), x = c.getContext('2d'); x.fillStyle = fond; x.strokeStyle = '#2a1638'; x.lineWidth = 7; x.beginPath();
    for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, r = k % 2 ? 58 : 78; x.lineTo(128 + Math.cos(a) * r * 1.5, 80 + Math.sin(a) * r * 0.95); }
    x.closePath(); x.fill(); x.stroke(); texte(x, mot, 128, 82, 52, '#fff', { contour: '#2a1638', ep: 7 }); bulles[mot] = tex(c);
  }
  const paillette = (() => { const c = cnv(64, 64), x = c.getContext('2d'); brillance(x, 32, 32, 30); return tex(c); })();
  const nuage = (() => { const c = cnv(128, 128), x = c.getContext('2d'); const gr = x.createRadialGradient(64, 64, 8, 64, 64, 62); gr.addColorStop(0, 'rgba(255,170,230,.95)'); gr.addColorStop(1, 'rgba(255,170,230,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); return tex(c); })();
  const etoiles = (() => { const c = cnv(128, 64), x = c.getContext('2d'); for (let i = 0; i < 3; i++) etoile(x, 22 + i * 42, 32, 18, '#ffe05a'); return tex(c); })();

  /* ---------- reflets de l'océan ---------- */
  const reflets = (() => { const c = cnv(256, 256), x = c.getContext('2d'); x.fillStyle = '#ffffff00'; x.clearRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineCap = 'round'; for (let i = 0; i < 70; i++) { const X = Math.random() * 256, Y = Math.random() * 256, L = 6 + Math.random() * 22; x.lineWidth = 2 + Math.random() * 3; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L, Y); x.stroke(); }
    const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();

  /* ---------- écrans animés du QG ---------- */
  function ecran(W, H, dessin){ const c = cnv(W, H), x = c.getContext('2d'), t = tex(c); return { tex: t, maj(tm, etat){ dessin(x, W, H, tm, etat); t.needsUpdate = true; } }; }
  const continents = [[0.2, 0.35, 0.13, 0.12], [0.27, 0.62, 0.06, 0.14], [0.5, 0.33, 0.07, 0.1], [0.53, 0.58, 0.07, 0.13], [0.7, 0.38, 0.15, 0.13], [0.83, 0.7, 0.06, 0.05]];
  const fondEcran = (x, W, H) => { const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0b3a7a'); gr.addColorStop(1, '#06204a'); x.fillStyle = gr; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(95,224,255,.18)'; x.lineWidth = 1; for (let i = 0; i < W; i += 24) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); } for (let j = 0; j < H; j += 24) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); } };
  const ecrans = {
    carte: ecran(512, 288, (x, W, H, tm, etat) => {
      fondEcran(x, W, H); x.fillStyle = 'rgba(95,224,255,.55)';
      for (const [cx, cy, rx, ry] of continents) { x.beginPath(); x.ellipse(cx * W, cy * H, rx * W, ry * H, 0.3, 0, 7); x.fill(); }
      const pts = [[0.18, 0.4], [0.55, 0.36], [0.74, 0.45], [0.82, 0.66], [0.3, 0.68]];
      pts.forEach(([px, py], i) => { const a = 0.5 + 0.5 * Math.sin(tm * 3 + i); x.fillStyle = etat === 'mission' && i === 0 ? '#ff2f5a' : `rgba(255,110,199,${a})`; x.beginPath(); x.arc(px * W, py * H, 5 + a * 4, 0, 7); x.fill(); });
      texte(x, etat === 'mission' ? 'ALERTE : TOUR PAILLETTES' : 'SURVEILLANCE MONDIALE', W / 2, 22, 20, etat === 'mission' ? '#ff6ec7' : '#5fe0ff', { poids: 700 });
    }),
    mission: ecran(512, 288, (x, W, H, tm, etat) => {
      fondEcran(x, W, H);
      texte(x, etat === 'mission' ? 'MISSION EN COURS' : etat === 'finie' ? 'MISSION ACCOMPLIE' : 'NOUVELLE MISSION', W / 2, 30, 30, etat === 'mission' ? '#ff6ec7' : '#ffe05a', { poids: 800 });
      // la tour sur son île, en schéma
      x.strokeStyle = '#5fe0ff'; x.lineWidth = 3; x.strokeRect(W / 2 - 24, 80, 48, 150); x.beginPath(); x.ellipse(W / 2, 80, 70, 14, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(W / 2, 236, 120, 16, 0, 0, 7); x.stroke();
      const k = (Math.sin(tm * 4) + 1) / 2; x.strokeStyle = `rgba(255,110,199,${0.4 + k * 0.6})`; x.lineWidth = 6; x.beginPath(); x.moveTo(W / 2, 66); x.lineTo(W / 2, 40 - k * 8); x.stroke();
      texte(x, 'Docteure Paillettes', 90, 120, 18, '#fff', { poids: 700 }); texte(x, 'veut « relooker »', 90, 146, 16, '#9fdcff', { poids: 600 }); texte(x, 'toute la ville', 90, 168, 16, '#9fdcff', { poids: 600 });
      texte(x, 'Sbires : 8', W - 90, 130, 18, '#fff', { poids: 700 }); texte(x, 'Machine : 3 cristaux', W - 90, 158, 16, '#9fdcff', { poids: 600 });
    }),
    radar: ecran(256, 256, (x, W, H, tm) => {
      x.fillStyle = '#06204a'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(63,224,176,.6)'; x.lineWidth = 2;
      for (const r of [40, 80, 118]) { x.beginPath(); x.arc(W / 2, H / 2, r, 0, 7); x.stroke(); }
      const a = tm * 1.6; x.fillStyle = 'rgba(63,224,176,.35)'; x.beginPath(); x.moveTo(W / 2, H / 2); x.arc(W / 2, H / 2, 118, a, a + 0.6); x.fill();
      for (let i = 0; i < 5; i++) { const b = i * 1.3 + 0.4, r = 30 + i * 18, v = Math.max(0, Math.cos(a - b) * 2 - 1); x.fillStyle = `rgba(255,110,199,${0.25 + v})`; x.beginPath(); x.arc(W / 2 + Math.cos(b) * r, H / 2 + Math.sin(b) * r, 5, 0, 7); x.fill(); }
    })
  };

  /* ---------- dessins de l'anecdote avant / après (personnage inventé) ---------- */
  function dessinFabulise(cv, { apres = false } = {}){
    const x = cv.getContext('2d'), W = cv.width, H = cv.height;
    const gr = x.createLinearGradient(0, 0, 0, H); if (apres) { gr.addColorStop(0, '#ff6ec7'); gr.addColorStop(1, '#7a54ff'); } else { gr.addColorStop(0, '#cfd3dc'); gr.addColorStop(1, '#9aa1b0'); }
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    if (apres) for (let i = 0; i < 40; i++) brillance(x, Math.random() * W, Math.random() * H, 4 + Math.random() * 10, 'rgba(255,255,255,.85)');
    const cx = W / 2, sol = H * 0.95;
    // corps
    x.fillStyle = apres ? '#ff2f7a' : '#7d8496'; x.beginPath(); x.moveTo(cx - 60, sol); x.lineTo(cx - 44, H * 0.52); x.lineTo(cx + 44, H * 0.52); x.lineTo(cx + 60, sol); x.fill();
    if (apres) { x.fillStyle = '#ffe05a'; x.fillRect(cx - 44, H * 0.66, 88, 12); for (let i = 0; i < 6; i++) brillance(x, cx - 40 + i * 16, H * 0.8, 6, '#fff'); }
    // tête et cheveux
    x.fillStyle = '#f1c7a8'; x.beginPath(); x.arc(cx, H * 0.4, 46, 0, 7); x.fill();
    x.fillStyle = apres ? '#ffd24a' : '#6b5b4b';
    if (apres) { x.beginPath(); x.ellipse(cx, H * 0.29, 92, 62, 0, Math.PI, 0); x.fill(); x.beginPath(); x.arc(cx - 70, H * 0.36, 30, 0, 7); x.arc(cx + 70, H * 0.36, 30, 0, 7); x.fill(); }
    else { x.beginPath(); x.ellipse(cx, H * 0.33, 50, 26, 0, Math.PI, 0); x.fill(); }
    // visage
    x.fillStyle = '#2a1638'; x.beginPath(); x.arc(cx - 16, H * 0.4, 5, 0, 7); x.arc(cx + 16, H * 0.4, 5, 0, 7); x.fill();
    if (apres) { x.fillStyle = '#7a54ff'; x.beginPath(); x.ellipse(cx - 16, H * 0.39, 11, 7, 0, Math.PI, 0); x.ellipse(cx + 16, H * 0.39, 11, 7, 0, Math.PI, 0); x.fill(); x.fillStyle = '#ff2f5a'; x.beginPath(); x.ellipse(cx, H * 0.46, 13, 6, 0, 0, 7); x.fill(); }
    else { x.strokeStyle = '#2a1638'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 10, H * 0.46); x.lineTo(cx + 10, H * 0.46); x.stroke(); }
    texte(x, apres ? 'APRÈS' : 'AVANT', 70, 34, 34, '#fff', { contour: '#2a1638', ep: 5 });
  }

  return { degrade, atlas, uv, repere, badge, bulles, paillette, nuage, etoiles, reflets, ecrans, dessinFabulise, POP, motifs: creerMotifs(THREE, S, aniso), ECHELLE: ECHELLE_MOTIFS };
}

/* ---------- motifs peints des matières ----------
   Chaque case est une petite peinture qui se répète sans couture. Trois canaux :
   rouge = clair / sombre (0,5 ne change rien), vert = ombre froide peinte, bleu = reflet clair.
   0 mur · 1 herbe · 2 sable · 3 asphalte · 4 dallage · 5 tuiles · 6 bois · 7 tissu
   8 feuillage · 9 écorce · 10 marbre · 11 moquette · 12 mosaïque · 13 parquet · 14 pierre · 15 métal
   S = taille d'une case : 512 en Qualité, 256 en Équilibré, 128 en Performance. */
export const MOTIF = { crepi: 0, mur: 0, herbe: 1, sable: 2, asphalte: 3, carrelage: 4, dallage: 4, tuiles: 5, bois: 6, tissu: 7, feuillage: 8, ecorce: 9, marbre: 10, moquette: 11, mosaique: 12, parquet: 13, pierre: 14, metal: 15 };
export const ECHELLE_MOTIFS = [3, 5, 4, 5, 2.4, 2.0, 2.2, 1.0, 1.5, 1.1, 3, 2, 1.2, 2, 2.6, 1.6];   // mètres couverts par une case
function creerMotifs(THREE, S, aniso){
  const c = document.createElement('canvas'); c.width = S * 4; c.height = S * 4; const x = c.getContext('2d');
  let graine = 7; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const grille = p => { const a = new Float32Array(p * p); for (let i = 0; i < a.length; i++) a[i] = alea(); return a; };
  const G = [4, 8, 16, 32, 64].map(p => ({ p, a: grille(p) }));
  const val = (g, u, v) => { const X = u * g.p, Y = v * g.p, xi = Math.floor(X), yi = Math.floor(Y), tx = X - xi, ty = Y - yi, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), k = (i, j) => g.a[((j % g.p) + g.p) % g.p * g.p + ((i % g.p) + g.p) % g.p];
    const a = k(xi, yi), b = k(xi + 1, yi), cc = k(xi, yi + 1), d = k(xi + 1, yi + 1); return a + (b - a) * sx + (cc - a) * sy + (a - b - cc + d) * sx * sy; };
  const fbm = (u, v, o0 = 0, n = 4) => { let s = 0, w = 0.5, t = 0; for (let o = o0; o < Math.min(5, o0 + n); o++) { s += w * val(G[o], ((u % 1) + 1) % 1, ((v % 1) + 1) % 1); t += w; w *= 0.5; } return s / t; };
  const doux = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const cl = v => Math.max(0, Math.min(255, v * 255));
  // f(u, v) renvoie [clair, ombre froide, reflet] (ou un nombre = clair seul)
  const pix = (n, f) => { const col = n % 4, row = Math.floor(n / 4), img = x.createImageData(S, S), d = img.data;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const r = f(i / S, j / S), k = (j * S + i) * 4; if (typeof r === 'number') { d[k] = cl(r); d[k + 1] = 0; d[k + 2] = 0; } else { d[k] = cl(r[0]); d[k + 1] = cl(r[1]); d[k + 2] = cl(r[2]); } d[k + 3] = 255; }
    x.putImageData(img, col * S, row * S); };
  const enBoucle = (n, dessin) => { const col = n % 4, row = Math.floor(n / 4); x.save(); x.beginPath(); x.rect(col * S, row * S, S, S); x.clip(); for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { x.save(); x.translate(col * S + dx, row * S + dy); dessin(); x.restore(); } x.restore(); };
  const hasard = (n, f) => { for (let i = 0; i < n; i++) f(alea(), alea(), alea()); };
  const SOMBRE = a => `rgba(70,150,0,${a})`, CLAIR = a => `rgba(165,0,170,${a})`;
  // voronoï périodique (pierres)
  const pts = []; for (let i = 0; i < 18; i++) pts.push([alea(), alea()]);
  const voro = (u, v) => { let d1 = 9, d2 = 9; for (const [px, py] of pts) for (const ox of [-1, 0, 1]) for (const oy of [-1, 0, 1]) { const dd = Math.hypot(u - px - ox, v - py - oy); if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd; } return [d1, d2]; };

  // 0 mur : enduit peint, à peine nuancé, quelques coulures verticales très douces
  pix(0, (u, v) => { const n = fbm(u, v, 1, 3), st = fbm(u * 1, v * 0.25, 2, 2); return [0.5 + (n - 0.5) * 0.09 + (st - 0.5) * 0.05, doux(0.6, 0.75, n) * 0.12, doux(0.38, 0.3, n) * 0.1]; });
  // 1 herbe : grandes taches d'ombre froide et de lumière, brins en V clairs et sombres
  pix(1, (u, v) => { const n = fbm(u, v, 0, 3), m = fbm(u + 0.3, v + 0.7, 2, 2); return [0.5 - 0.07 * doux(0.55, 0.62, n) + 0.05 * doux(0.4, 0.33, n) + (m - 0.5) * 0.06, 0.4 * doux(0.55, 0.62, n), 0.18 * doux(0.4, 0.33, n)]; });
  enBoucle(1, () => { x.lineCap = 'round'; x.lineWidth = Math.max(1.5, S / 110); hasard(Math.round(S / 4), (a, b, k) => { const X = a * S, Y = b * S, L = S * (0.02 + k * 0.025); x.strokeStyle = k < 0.55 ? SOMBRE(0.55) : CLAIR(0.55); x.beginPath(); x.moveTo(X - L * 0.5, Y - L); x.quadraticCurveTo(X - L * 0.1, Y - L * 0.3, X, Y); x.quadraticCurveTo(X + L * 0.1, Y - L * 0.4, X + L * 0.55, Y - L * 1.05); x.stroke(); }); });
  // 2 sable : ondulations claires, grains
  pix(2, (u, v) => { const n = fbm(u, v, 1, 2), r = Math.sin((v * 6 + fbm(u, v, 0, 2) * 2.2) * Math.PI * 2); return [0.5 + (n - 0.5) * 0.08 + r * 0.025 + (alea() < 0.012 ? 0.08 : 0), 0.08 * doux(0.2, -0.6, r), 0.12 * doux(0.6, 1, r)]; });
  // 3 asphalte : mouchetis, taches plus foncées
  pix(3, (u, v) => { const n = fbm(u, v, 1, 3); return [0.5 + (n - 0.5) * 0.14 + (alea() < 0.03 ? 0.08 : alea() < 0.03 ? -0.08 : 0), 0.1 * doux(0.55, 0.7, n), 0]; });
  // 4 dallage : grandes dalles biseautées (clair en haut à gauche, ombre en bas à droite), joints
  pix(4, (u, v) => { const n = 2, i = Math.floor(u * n), j = Math.floor(v * n), fu = u * n - i, fv = v * n - j, jt = Math.min(fu, fv, 1 - fu, 1 - fv), t = ((i * 7 + j * 13) % 3 - 1) * 0.02, nn = fbm(u, v, 2, 2);
    if (jt < 0.02) return [0.4, 0.35, 0];
    return [0.5 + t + (nn - 0.5) * 0.05 + (fu < 0.07 || fv < 0.07 ? 0.04 : 0) - (fu > 0.93 || fv > 0.93 ? 0.06 : 0), (fu > 0.93 || fv > 0.93) ? 0.3 : 0, (fu < 0.05 || fv < 0.05) ? 0.25 : 0.06 * doux(0.35, 0.2, nn)]; });
  // 5 tuiles canal : bandes arrondies, reflet sur la crête, ombre dans les creux, rangs qui se recouvrent
  pix(5, (u, v) => { const n = 5, a = u * n, fa = a - Math.floor(a), r = v * 3, fr = r - Math.floor(r), cr = Math.cos((fa - 0.5) * Math.PI * 2);
    const bord = fr < 0.07, sous = fr < 0.16 && !bord;
    return [0.5 + cr * 0.12 - (bord ? 0.14 : 0) - (sous ? 0.05 : 0) + (fbm(u, v, 2, 2) - 0.5) * 0.06, (cr < -0.6 ? 0.35 : 0) + (bord ? 0.45 : sous ? 0.2 : 0), (cr > 0.85 && !bord ? 0.45 : 0) + (fr > 0.94 ? 0.25 : 0)]; });
  // 6 bois : lames, veines, joints sombres
  pix(6, (u, v) => { const n = 4, i = Math.floor(v * n), fv = v * n - i, ve = Math.sin((u * 2 + i * 0.37) * Math.PI * 6 + fbm(u, v, 1, 2) * 4) * 0.035;
    return fv < 0.05 ? [0.32, 0.4, 0] : [0.5 + ve + ((i * 3) % 4 - 1.5) * 0.02 + (fv < 0.12 ? 0.03 : 0), 0, fv < 0.12 ? 0.15 : 0]; });
  // 7 tissu : tissage et plis doux
  pix(7, (u, v) => { const k = 40, a = u * k, b = v * k, ia = Math.floor(a), ib = Math.floor(b), h = (ia + ib) % 2 ? Math.sin((b - ib) * Math.PI) : Math.sin((a - ia) * Math.PI), pl = fbm(u, v, 0, 2);
    return [0.46 + h * 0.06 + (pl - 0.5) * 0.12, doux(0.55, 0.7, pl) * 0.25, doux(0.4, 0.3, pl) * 0.2]; });
  // 8 feuillage : grappes de feuilles (sombres froides, claires au soleil)
  pix(8, (u, v) => { const n = fbm(u, v, 1, 2); return [0.47 + (n - 0.5) * 0.1, 0.3 * doux(0.5, 0.65, n), 0]; });
  enBoucle(8, () => { hasard(Math.round(S / 2.2), (a, b, k) => { const X = a * S, Y = b * S, r = S * (0.018 + k * 0.02), an = alea() * Math.PI; x.fillStyle = k < 0.5 ? SOMBRE(0.75) : k < 0.8 ? 'rgba(128,40,0,.6)' : CLAIR(0.7); x.beginPath(); x.ellipse(X, Y, r * 1.7, r * 0.75, an, 0, 7); x.fill(); }); });
  // 9 écorce : anneaux de stipe de palmier et rainures
  pix(9, (u, v) => { const r = v * 4, fr = r - Math.floor(r), ra = Math.sin((u * 7 + fbm(u, v, 1, 2) * 2) * Math.PI * 2);
    return [0.5 + ra * 0.04 - (fr < 0.12 ? 0.16 : 0) + (fr > 0.12 && fr < 0.25 ? 0.06 : 0), fr < 0.12 ? 0.45 : 0, fr > 0.12 && fr < 0.22 ? 0.25 : 0]; });
  // 10 marbre : veines claires et grises
  pix(10, (u, v) => { const n = fbm(u, v, 0, 4), ve = Math.abs(Math.sin((u + v * 0.6 + n * 1.6) * Math.PI * 3)); return [0.52 - (ve < 0.06 ? 0.12 : 0) + (n - 0.5) * 0.05, ve < 0.06 ? 0.4 : 0, ve > 0.95 ? 0.2 : 0]; });
  // 11 moquette : losanges très discrets
  pix(11, (u, v) => { const a = Math.abs(((u * 4 + v * 4) % 1) - 0.5) + Math.abs(((u * 4 - v * 4 + 8) % 1) - 0.5), n = fbm(u, v, 3, 2); return [0.48 + (a < 0.1 ? 0.06 : 0) + (n - 0.5) * 0.08, 0.1 * doux(0.5, 0.7, n), 0]; });
  // 12 mosaïque : petits carreaux, joints clairs
  pix(12, (u, v) => { const n = 8, i = Math.floor(u * n), j = Math.floor(v * n), fu = u * n - i, fv = v * n - j, jt = Math.min(fu, fv, 1 - fu, 1 - fv), t = ((i * 5 + j * 11) % 4 - 1.5) * 0.03;
    return jt < 0.06 ? [0.62, 0, 0.3] : [0.5 + t, (i + j) % 3 === 0 ? 0.2 : 0, fu < 0.2 && fv < 0.2 ? 0.3 : 0]; });
  // 13 parquet en chevrons
  pix(13, (u, v) => { const n = 4, a = u * n, b = v * n, ia = Math.floor(a), sens = ia % 2, w = (b + (sens ? a - ia : 1 - (a - ia))) * 2, iw = Math.floor(w), fw = w - iw;
    return fw < 0.06 || (a - ia) < 0.03 ? [0.36, 0.35, 0] : [0.5 + ((iw * 7 + ia * 3) % 5 - 2) * 0.02 + Math.sin(fw * 20 + ia) * 0.012, 0, fw > 0.9 ? 0.12 : 0]; });
  // 14 pierre : pierres arrondies, joints creux
  pix(14, (u, v) => { const [d1, d2] = voro(u, v), e = d2 - d1, n = fbm(u, v, 2, 2); return e < 0.012 ? [0.34, 0.5, 0] : [0.5 + (n - 0.5) * 0.12 - doux(0.08, 0.012, e) * 0.08, doux(0.06, 0.012, e) * 0.3, doux(0.2, 0.4, e) * 0.15]; });
  // 15 métal : reflets verticaux
  pix(15, (u, v) => { const r = Math.sin(u * Math.PI * 2) * 0.5 + 0.5, n = fbm(u * 0.25, v * 4, 1, 2); return [0.5 + (r - 0.5) * 0.12, (1 - r) * 0.25, r > 0.85 ? 0.45 * (r - 0.85) / 0.15 : 0 + (n - 0.5) * 0.05]; });
  // flipY = false : la ligne n de l'image est bien la ligne n de l'atlas (sinon les motifs étaient mélangés : herbe en chevrons, murs en carrelage)
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = aniso; t.minFilter = THREE.LinearMipmapLinearFilter;
  return { tex: t, S };
}
