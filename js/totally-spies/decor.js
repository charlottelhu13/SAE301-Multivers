/* Multivers Escape · Totally Spies — décors et mobilier
   Pièces réutilisées partout, dessinées par l'équipe dans l'esprit des décors de la série :
   palmiers à vraies palmes, arbres et buissons feuillus, plantes tropicales à grandes feuilles, massifs de fleurs et tulipes,
   fenêtres à croisillons et appuis, fenêtres arrondies à éventail, hublots, portes à panneaux, moulures, colonnes, balustrades,
   canapé rond, canapé droit, table en verre, fauteuil-œuf à pois, bar-aquarium, juke-box, lampe à lave, lit à baldaquin, rideaux,
   tapis, moto, portants de vêtements, étagères, comptoirs, bornes d'arcade, bacs de disques, cabine photo, parasols, transats…
   Convention : (x, z) = centre au sol, y = bas de l'objet, ry = orientation (l'avant regarde vers +z quand ry = 0).
   Les boîtes ont les arêtes arrondies (voir batisseur.js) : rien n'est vraiment « cubique ». */
export function creerDecor({ THREE, B, phys, MO }){
  const { boite, cyl, sphere, tore, panneau } = B;
  const PI = Math.PI;
  // position locale (dx vers la droite, dz vers l'avant) -> monde
  const loc = (x, z, ry, dx, dz) => [x + Math.cos(ry) * dx + Math.sin(ry) * dz, z - Math.sin(ry) * dx + Math.cos(ry) * dz];
  const VERRE = '#7fe3ff', CADRE = '#ffffff';
  const D = {};

  /* ---------- feuilles : formes plates courbées, visibles des deux côtés ---------- */
  const deuxFaces = geo => { geo = geo.toNonIndexed(); const p = geo.attributes.position.array, n = p.length / 9, q = new Float32Array(p.length * 2); q.set(p); for (let t = 0; t < n; t++) for (const [a, b] of [[0, 0], [1, 2], [2, 1]]) for (let k = 0; k < 3; k++) q[p.length + t * 9 + a * 3 + k] = p[t * 9 + b * 3 + k]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(q, 3)); g.computeVertexNormals(); return g; };
  // palme : silhouette dentelée (folioles), qui retombe ; le long de +x, largeur en z, retombée vers -y
  function geoPalme(L, W, chute){
    const sh = new THREE.Shape(), n = 14; sh.moveTo(0, 0);
    for (let i = 1; i <= n; i++) { const t = i / n, w = Math.sin(Math.PI * Math.min(1, t * 1.05)) * W * (i % 2 ? 1 : 0.45); sh.lineTo(t * L, w); }
    for (let i = n; i >= 1; i--) { const t = i / n, w = Math.sin(Math.PI * Math.min(1, t * 1.05)) * W * (i % 2 ? 1 : 0.45); sh.lineTo(t * L, -w); }
    const g = new THREE.ShapeGeometry(sh), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), t = X / L; p.setXYZ(i, X, -t * t * chute - Math.abs(Y) * 0.35, Y); }
    return deuxFaces(g);
  }
  // feuille ovale pointue (plantes tropicales, fleurs), un peu pliée au milieu
  function geoFeuille(L, W, courbe = 0.3){
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(L * 0.25, W * 1.1, L * 0.75, W * 0.9, L, 0); sh.bezierCurveTo(L * 0.75, -W * 0.9, L * 0.25, -W * 1.1, 0, 0);
    const g = new THREE.ShapeGeometry(sh, 6), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), t = X / L; p.setXYZ(i, X, -t * t * courbe * L + Math.abs(Y) * 0.25, Y); }
    return deuxFaces(g);
  }
  const poser = (geo, c, x, y, z, ry, rz, motif = MO.feuillage) => { B.placer(geo, x, y, z, 0, ry, rz); B.forme(geo, c, { motif }); };

  /* ---------- végétation ---------- */
  D.palmier = (x, z, h = 7, pench = 0.25, ang = Math.random() * PI * 2, y0 = 0) => {
    let px = x, py = y0, pz = z; const n = 7, dx = Math.cos(ang), dz = Math.sin(ang);
    for (let i = 0; i < n; i++) {
      const k = i / n, seg = h / n, inc = pench * (k + 0.2), nx = px + dx * Math.sin(inc) * seg, nz = pz + dz * Math.sin(inc) * seg, ny = py + Math.cos(inc) * seg;
      cyl((px + nx) / 2, (py + ny) / 2 - seg / 2, (pz + nz) / 2, 0.2 - k * 0.05, 0.27 - k * 0.05, seg * 1.04, '#b98450', { seg: 10, rx: dz * inc, rz: -dx * inc, motif: MO.ecorce, ep: 0.025 });
      px = nx; py = ny; pz = nz;
    }
    for (let i = 0; i < 4; i++) sphere(px + Math.cos(i * 1.6) * 0.22, py - 0.32, pz + Math.sin(i * 1.6) * 0.22, 0.15, '#7a4a22', { seg: 8, contour: false });
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * PI * 2 + (i % 2) * 0.2, L = 2.6 + (i % 3) * 0.45, c = i % 3 === 0 ? '#2f9e47' : i % 3 === 1 ? '#3fb653' : '#56c860';
      const g = geoPalme(L, 0.42, 1.2 + (i % 2) * 0.6); poser(g, c, px, py, pz, -a, 0.25 - (i % 3) * 0.12);
    }
    phys.cylindre(x, z, 0.3, y0, y0 + h);
  };
  // arbre au feuillage dense (boules de feuilles qui se chevauchent), tronc et deux branches
  D.arbre = (x, z, s = 1, c = '#3f9e3a', y0 = 0) => {
    cyl(x, y0, z, 0.22 * s, 0.34 * s, 2.3 * s, '#8a5a34', { seg: 10, motif: MO.ecorce });
    cyl(x + 0.3 * s, y0 + 1.6 * s, z, 0.06 * s, 0.12 * s, 1.3 * s, '#8a5a34', { seg: 6, rz: -0.6, contour: false }); cyl(x - 0.25 * s, y0 + 1.8 * s, z + 0.1 * s, 0.05 * s, 0.1 * s, 1.1 * s, '#8a5a34', { seg: 6, rz: 0.7, contour: false });
    const cf = new THREE.Color(c), clair = cf.clone().offsetHSL(0.01, 0.02, 0.08).getStyle(), fonce = cf.clone().offsetHSL(0, 0, -0.06).getStyle();
    [[0, 3.4, 0, 1.9, c], [1.3, 3, 0.4, 1.35, fonce], [-1.2, 3.1, -0.4, 1.45, c], [0.4, 4.3, -0.5, 1.4, clair], [-0.5, 2.7, 1.1, 1.2, fonce], [0.2, 2.8, -1.2, 1.15, c], [-0.8, 4, 0.6, 1.1, clair]]
      .forEach(([a, b, d, r, col]) => sphere(x + a * s, y0 + b * s, z + d * s, r * s, col, { seg: 14, sy: 0.85, motif: MO.feuillage }));
    phys.cylindre(x, z, 0.36 * s, y0, y0 + 2.3 * s);
  };
  D.arbreFleuri = (x, z, s = 1) => {
    cyl(x, 0, z, 0.2 * s, 0.3 * s, 2.3 * s, '#8a5a34', { seg: 10, motif: MO.ecorce });
    [[0, 3, 0, 1.5, '#ff6ec7'], [1.1, 2.7, 0.4, 1.05, '#ff8fd0'], [-1, 2.8, -0.3, 1.15, '#ff6ec7'], [0.3, 3.8, -0.6, 1.05, '#ffa6dc'], [-0.5, 3.6, 0.7, 0.9, '#ff8fd0']].forEach(([a, b, c, r, col]) => sphere(x + a * s, b * s, z + c * s, r * s, col, { seg: 14, motif: MO.feuillage }));
    for (let i = 0; i < 10; i++) { const a = i * 0.63; sphere(x + Math.cos(a) * 1.5 * s, (2.3 + (i % 4) * 0.5) * s, z + Math.sin(a) * 1.5 * s, 0.16 * s, '#ffffff', { seg: 6, contour: false }); }
    phys.cylindre(x, z, 0.32 * s, 0, 2.3 * s);
  };
  D.buisson = (x, z, r = 0.9, c = '#3fae4a', y0 = 0, fleurs = null) => {
    const cf = new THREE.Color(c), clair = cf.clone().offsetHSL(0.01, 0, 0.07).getStyle();
    sphere(x, y0 + r * 0.6, z, r, c, { sy: 0.8, seg: 14, motif: MO.feuillage }); sphere(x + r * 0.75, y0 + r * 0.45, z + r * 0.25, r * 0.72, clair, { sy: 0.8, seg: 12, motif: MO.feuillage }); sphere(x - r * 0.6, y0 + r * 0.42, z - r * 0.3, r * 0.68, c, { sy: 0.8, seg: 12, motif: MO.feuillage });
    if (fleurs) for (let i = 0; i < 8; i++) { const a = i * 0.8, rr = r * (0.6 + (i % 3) * 0.15); sphere(x + Math.cos(a) * rr, y0 + r * (0.9 + (i % 2) * 0.25), z + Math.sin(a) * rr, 0.09 + r * 0.04, fleurs, { seg: 6, contour: false }); }
    phys.cylindre(x, z, r * 0.95, y0, y0 + r * 1.2);
  };
  // haie taillée aux bords arrondis
  D.haie = (x0, x1, z0, z1, h = 1.1, c = '#3f9e3a') => { boite((x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, h, z1 - z0, c, { solide: true, motif: MO.feuillage, arr: 0.35 }); };
  // massif : bordure blanche, terre, feuillage, fleurs variées et tulipes
  D.fleurs = (x0, x1, z0, z1, y0 = 0) => {
    boite((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, 0.45, z1 - z0, '#ffffff', { solide: true, arr: 0.12 });
    boite((x0 + x1) / 2, y0 + 0.4, (z0 + z1) / 2, x1 - x0 - 0.25, 0.1, z1 - z0 - 0.25, '#7a4a2a', { contour: false, arr: 0 });
    const n = Math.max(3, Math.round((x1 - x0) * (z1 - z0) / 0.7)), cols = ['#ff4fb4', '#ffe05a', '#ff9a4a', '#c69bff', '#ff2f5a', '#ffffff'];
    for (let i = 0; i < n; i++) { const fx = x0 + 0.35 + ((i * 0.618) % 1) * (x1 - x0 - 0.7), fz = z0 + 0.35 + ((i * 0.377 + 0.2) % 1) * (z1 - z0 - 0.7), col = cols[i % cols.length];
      sphere(fx, y0 + 0.62, fz, 0.24, i % 2 ? '#3fae4a' : '#2f9e47', { seg: 10, contour: false, motif: MO.feuillage, sy: 0.7 });
      if (i % 3 === 0) { cyl(fx, y0 + 0.5, fz, 0.015, 0.015, 0.5, '#2f9e47', { seg: 4, contour: false }); cyl(fx, y0 + 0.95, fz, 0.1, 0.05, 0.2, col, { seg: 6, contour: false }); }
      else { for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; sphere(fx + Math.cos(a) * 0.08, y0 + 0.85, fz + Math.sin(a) * 0.08, 0.07, col, { seg: 6, contour: false }); } sphere(fx, y0 + 0.87, fz, 0.05, '#ffe05a', { seg: 6, contour: false }); } }
  };
  // plante tropicale en pot (grandes feuilles)
  D.plante = (x, y, z, s = 1, pot = '#ff9a4a') => {
    cyl(x, y, z, 0.34 * s, 0.25 * s, 0.6 * s, pot, { seg: 14, solide: true }); tore(x, y + 0.6 * s, z, 0.32 * s, 0.05 * s, pot, { rx: PI / 2, seg: 16 }); cyl(x, y + 0.55 * s, z, 0.3 * s, 0.3 * s, 0.04, '#7a4a2a', { seg: 12, contour: false });
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + (i % 2) * 0.3, L = (0.9 + (i % 3) * 0.25) * s; poser(geoFeuille(L, 0.22 * s, 0.35), i % 2 ? '#2f9e47' : '#47c25a', x, y + 0.6 * s + (i % 3) * 0.12 * s, z, -a, 0.5 + (i % 3) * 0.25); }
  };
  // grande plante au sol (jardins) : feuilles en éventail
  D.planteJardin = (x, z, s = 1, c = '#2f9e47') => { for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, L = (1.3 + (i % 4) * 0.25) * s; poser(geoFeuille(L, 0.3 * s, 0.45), i % 2 ? c : '#56c860', x, 0.05, z, -a, 0.7 + (i % 3) * 0.2); } };
  D.vaseTulipes = (x, y, z, c = '#ff2f5a') => { cyl(x, y, z, 0.12, 0.16, 0.35, '#7fdcff', { seg: 12 }); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2, px = x + Math.cos(a) * 0.06, pz = z + Math.sin(a) * 0.06; cyl(px, y + 0.3, pz, 0.012, 0.012, 0.45, '#2f9e47', { seg: 4, contour: false, rz: Math.cos(a) * 0.15, rx: Math.sin(a) * 0.15 }); sphere(px + Math.cos(a) * 0.06, y + 0.8, pz + Math.sin(a) * 0.06, 0.07, c, { sy: 1.4, seg: 8 }); } };

  /* ---------- mobilier urbain ---------- */
  D.lampadaire = (x, z, c = '#ff4fb4', y0 = 0) => {
    cyl(x, y0, z, 0.2, 0.26, 0.4, '#f3ecff', { seg: 12 }); cyl(x, y0, z, 0.07, 0.1, 4.4, '#f3ecff', { seg: 10, solide: true });
    tore(x + 0.4, y0 + 4.4, z, 0.4, 0.055, '#f3ecff', { arc: PI, seg: 12 });
    sphere(x + 0.8, y0 + 4.2, z, 0.26, '#fff6c8', { kind: 'lum', seg: 12 });
    cyl(x + 0.8, y0 + 4.32, z, 0.05, 0.36, 0.22, c, { seg: 14 });
  };
  D.banc = (x, z, ry = 0, c = '#ff9ad5', y0 = 0) => {
    for (let k = 0; k < 3; k++) { const [a, b] = loc(x, z, ry, 0, 0.18 - k * 0.18); boite(a, y0 + 0.42, b, 2, 0.08, 0.16, c, { ry, motif: MO.bois, ep: 0.02 }); }
    for (let k = 0; k < 2; k++) { const [a, b] = loc(x, z, ry, 0, -0.34); boite(a, y0 + 0.6 + k * 0.22, b, 2, 0.14, 0.06, c, { ry, rx: -0.12, motif: MO.bois, ep: 0.02 }); }
    for (const s of [-0.85, 0.85]) { const [px, pz] = loc(x, z, ry, s, 0); boite(px, y0, pz, 0.1, 0.42, 0.5, '#f3ecff', { ry }); const [qx, qz] = loc(x, z, ry, s, -0.32); boite(qx, y0 + 0.42, qz, 0.08, 0.5, 0.08, '#f3ecff', { ry }); }
    const [cx, cz] = loc(x, z, ry, 0, 0); phys.boite(cx - 1, cx + 1, y0, y0 + 0.5, cz - 1, cz + 1);
  };
  D.parasol = (x, z, c1, c2, y0 = 0) => { cyl(x, y0, z, 0.04, 0.04, 2.4, '#ffffff', { seg: 8 }); for (let i = 0; i < 8; i++) cyl(x, y0 + 2.15, z, 0.02, 1.7, 0.55, i % 2 ? c1 : c2, { seg: 6, debut: i * PI / 4, ang: PI / 4, contour: i === 0 }); sphere(x, y0 + 2.72, z, 0.07, '#ffffff', { seg: 8 }); };
  D.transat = (x, z, ry, c = '#ff6ec7', y0 = 0) => {
    const [ax, az] = loc(x, z, ry, 0, 0.25); boite(ax, y0 + 0.28, az, 0.68, 0.1, 1.3, c, { ry, motif: MO.tissu, arr: 0.04 });
    const [bx, bz] = loc(x, z, ry, 0, -0.68); boite(bx, y0 + 0.32, bz, 0.68, 0.1, 0.75, c, { ry, rx: -0.85, motif: MO.tissu, arr: 0.04 });
    for (const [a, b] of [[-0.3, 0.8], [0.3, 0.8], [-0.3, -0.5], [0.3, -0.5]]) { const [px, pz] = loc(x, z, ry, a, b); cyl(px, y0, pz, 0.025, 0.025, 0.3, '#ffffff', { seg: 6, contour: false }); }
  };
  D.serviette = (x, z, ry, c1, c2, y0 = 0.02) => { boite(x, y0, z, 1, 0.025, 2, c1, { ry, contour: false, motif: MO.tissu, arr: 0 }); for (const k of [-0.6, 0.6]) { const [a, b] = loc(x, z, ry, 0, k); boite(a, y0 + 0.005, b, 1.005, 0.025, 0.25, c2, { ry, contour: false, arr: 0 }); } };

  /* ---------- façades ---------- */
  // chaque vitre posée est notée : à la nuit, le monde l'allume exactement à sa place
  D.vitres = [];
  // fenêtre : encadrement en relief, vitre turquoise, croisillons, appui, linteau ; volets facultatifs
  D.fenetre = (x, y, z, w, h, ry, cadre = CADRE, { croisillons = true, volets = null } = {}) => {
    const bas = y - h / 2, e = 0.12, P = (dx, dz) => loc(x, z, ry, dx, dz);
    D.vitres.push({ forme: 'rect', x, z, ry, y0: bas, w, h });
    for (const s of [-1, 1]) { const [a, b] = P(s * (w / 2 + e / 2), 0.08); boite(a, bas - e, b, e, h + e * 2, 0.16, cadre, { ry, ep: 0.02 }); }
    { const [a, b] = P(0, 0.08); boite(a, y + h / 2, b, w + e * 2, e, 0.16, cadre, { ry, ep: 0.02 }); }
    { const [a, b] = P(0, 0.05); boite(a, bas, b, w, h, 0.05, VERRE, { ry, kind: 'verre', contour: false }); }
    if (croisillons) { const [a, b] = P(0, 0.09); boite(a, bas, b, 0.07, h, 0.07, cadre, { ry, contour: false }); boite(a, bas + h * 0.58, b, w, 0.07, 0.07, cadre, { ry, contour: false }); }
    { const [a, b] = P(0, 0.16); boite(a, bas - 0.2, b, w + 0.5, 0.12, 0.32, cadre, { ry, ep: 0.02 }); }
    { const [a, b] = P(0, 0.13); boite(a, y + h / 2 + e, b, w + 0.4, 0.14, 0.24, cadre, { ry, ep: 0.02 }); }
    if (volets) for (const s of [-1, 1]) { const [a, b] = P(s * (w / 2 + e + w * 0.27), 0.1); boite(a, bas, b, w * 0.5, h, 0.06, volets, { ry, motif: MO.bois, ep: 0.02 }); for (let k = 1; k < 6; k++) { const [c, d] = P(s * (w / 2 + e + w * 0.27), 0.14); boite(c, bas + h * k / 6, d, w * 0.45, 0.03, 0.03, '#ffffff', { ry, contour: false, arr: 0 }); } }
  };
  // fenêtre à sommet arrondi avec éventail de croisillons (comme sur les maisons de la série)
  D.fenetreArrondie = (x, y, z, w, h, ry, cadre = CADRE) => {
    const P = (dx, dz) => loc(x, z, ry, dx, dz), hd = h - w / 2, R = w / 2;
    D.vitres.push({ forme: 'arc', x, z, ry, y0: y, w, h: hd, R });
    for (const s of [-1, 1]) { const [a, b] = P(s * (R + 0.06), 0.08); boite(a, y, b, 0.12, hd, 0.16, cadre, { ry, ep: 0.02 }); }
    { const [a, b] = P(0, 0.08); tore(a, y + hd, b, R + 0.06, 0.07, cadre, { ry, arc: PI, seg: 20 }); }
    { const [a, b] = P(0, 0.05); boite(a, y, b, w, hd, 0.05, VERRE, { ry, kind: 'verre', contour: false }); cyl(a, y + hd - 0.025, b, R, R, 0.05, VERRE, { rx: PI / 2, ry, seg: 20, debut: -PI / 2, ang: PI, kind: 'verre', contour: false }); }
    const [m, n] = P(0, 0.09); boite(m, y, n, 0.06, hd, 0.06, cadre, { ry, contour: false, arr: 0 });
    boite(m, y + hd - 0.03, n, w, 0.06, 0.06, cadre, { ry, contour: false, arr: 0 });
    for (let k = 1; k < 5; k++) { const a = PI * k / 5; const [px, pz] = P(Math.cos(a) * R * 0.5, 0.09); boite(px, y + hd + Math.sin(a) * R * 0.5 - R * 0.475, pz, 0.05, R * 0.95, 0.05, cadre, { ry, rz: a - PI / 2, contour: false, arr: 0 }); }
    { const [a, b] = P(0, 0.09); cyl(a, y + hd - 0.03, b, R * 0.25, R * 0.25, 0.06, cadre, { rx: PI / 2, ry, seg: 12, debut: -PI / 2, ang: PI, contour: false }); }
    { const [a, b] = P(0, 0.16); boite(a, y - 0.2, b, w + 0.4, 0.12, 0.3, cadre, { ry, ep: 0.02 }); }
  };
  D.hublot = (x, y, z, r, ry, cadre = CADRE) => {
    D.vitres.push({ forme: 'rond', x, z, ry, y0: y, R: r });
    const [ax, az] = loc(x, z, ry, 0, 0.08), [bx, bz] = loc(x, z, ry, 0, 0.05);
    tore(ax, y, az, r + 0.05, 0.09, cadre, { ry, seg: 24 });
    cyl(bx, y - 0.025, bz, r, r, 0.05, VERRE, { rx: PI / 2, ry, seg: 24, kind: 'verre', contour: false });
    const [cx, cz] = loc(x, z, ry, 0, 0.09); boite(cx, y - r, cz, 0.05, r * 2, 0.05, cadre, { ry, contour: false, arr: 0 }); boite(cx, y - 0.025, cz, r * 2, 0.05, 0.05, cadre, { ry, contour: false, arr: 0 });
  };
  // porte à panneaux : (x, y, z) = bas au centre
  D.porte = (x, y, z, w, h, ry, c = '#ff7a3a', coeur = false) => {
    const P = (dx, dz) => loc(x, z, ry, dx, dz);
    for (const s of [-1, 1]) { const [a, b] = P(s * (w / 2 + 0.07), 0.08); boite(a, y, b, 0.14, h + 0.1, 0.18, CADRE, { ry, ep: 0.02 }); }
    { const [a, b] = P(0, 0.08); boite(a, y + h, b, w + 0.4, 0.16, 0.22, CADRE, { ry, ep: 0.02 }); }
    { const [a, b] = P(0, 0.05); boite(a, y, b, w, h, 0.08, c, { ry, contour: false }); }
    const fc = new THREE.Color(c).multiplyScalar(0.85).getStyle();
    for (const [py, ph] of [[0.12, 0.4], [0.58, 0.32]]) { const [a, b] = P(0, 0.1); boite(a, y + h * py, b, w * 0.7, h * ph, 0.04, fc, { ry, ep: 0.015 }); }
    if (coeur) { const [cx, cz] = P(0, 0.13); for (const s of [-1, 1]) { const [a, b] = loc(cx, cz, ry, s * 0.11, 0); sphere(a, y + h * 0.76, b, 0.15, VERRE, { contour: false, seg: 12, sz: 0.3 }); } }
    const [px, pz] = P(w * 0.36, 0.14); sphere(px, y + h * 0.48, pz, 0.065, '#ffd24a', { contour: false, seg: 10 });
    const [sx, sz] = P(0, 0.35); boite(sx, y - 0.12, sz, w + 0.6, 0.14, 0.6, '#ffffff', { ry });
  };
  // mur droit avec ouvertures : axe 'x' (mur le long de x, épaisseur b0..b1 en z) ou 'z' ; ouvertures : [{ c, w, h, bas = 0, vitre = false }]
  D.mur = (axe, a0, a1, b0, b1, y0, H, c, ouv = [], { motif = MO.mur, tag = null, solide = true, cadre = CADRE } = {}) => {
    const seg = (u0, u1, ya, yb) => { if (u1 - u0 < 0.01 || yb - ya < 0.01) return; if (axe === 'x') boite((u0 + u1) / 2, ya, (b0 + b1) / 2, u1 - u0, yb - ya, b1 - b0, c, { solide, motif, tag, arr: 0.05 }); else boite((b0 + b1) / 2, ya, (u0 + u1) / 2, b1 - b0, yb - ya, u1 - u0, c, { solide, motif, tag, arr: 0.05 }); };
    const verre = (u0, u1, ya, yb) => {
      const bm = (b0 + b1) / 2;
      if (axe === 'x') boite((u0 + u1) / 2, ya, bm, u1 - u0, yb - ya, 0.06, VERRE, { kind: 'verre', contour: false, solide: true });
      else boite(bm, ya, (u0 + u1) / 2, 0.06, yb - ya, u1 - u0, VERRE, { kind: 'verre', contour: false, solide: true });
      const n = Math.max(1, Math.round((u1 - u0) / 1.6));
      for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, ww = i === 0 || i === n ? 0.16 : 0.1; if (axe === 'x') boite(u, ya, bm, ww, yb - ya, 0.16, cadre, { contour: false }); else boite(bm, ya, u, 0.16, yb - ya, ww, cadre, { contour: false }); }
      for (const y of [ya, yb - 0.12, ya + (yb - ya) * 0.7]) { if (axe === 'x') boite((u0 + u1) / 2, y, bm, u1 - u0, y === ya || y === yb - 0.12 ? 0.12 : 0.07, 0.18, cadre, { contour: false }); else boite(bm, y, (u0 + u1) / 2, 0.18, y === ya || y === yb - 0.12 ? 0.12 : 0.07, u1 - u0, cadre, { contour: false }); }
    };
    let u = a0;
    for (const o of [...ouv].sort((p, q) => p.c - q.c)) {
      const g = o.c - o.w / 2, d = o.c + o.w / 2, bas = y0 + (o.bas || 0), haut = y0 + o.h;
      seg(u, g, y0, y0 + H); seg(g, d, haut, y0 + H); if (o.bas) seg(g, d, y0, bas);
      if (o.vitre) verre(g, d, bas, haut);
      u = d;
    }
    seg(u, a1, y0, y0 + H);
  };
  // moulures autour d'un bâtiment rectangulaire : soubassement plus foncé, bandeau, corniche blanche
  D.moulures = (x0, x1, z0, z1, H, socle, { corniche = CADRE, bandeau = null } = {}) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
    if (socle) for (const [a, b, c, e] of [[cx, z0 - 0.08, w + 0.2, 0.16], [cx, z1 + 0.08, w + 0.2, 0.16]]) boite(a, 0, b, c, 0.55, e, socle, { contour: false, motif: MO.pierre, arr: 0.04 });
    if (socle) for (const [a, b, c, e] of [[x0 - 0.08, cz, 0.16, d + 0.2], [x1 + 0.08, cz, 0.16, d + 0.2]]) boite(a, 0, b, c, 0.55, e, socle, { contour: false, motif: MO.pierre, arr: 0.04 });
    // corniche 2 cm au-dessus du haut des murs : avant, les deux dessus étaient au même niveau et le toit scintillait
    boite(cx, H - 0.16, cz, w + 0.5, 0.18, d + 0.5, corniche, { arr: 0.06 }); boite(cx, H - 0.38, cz, w + 0.26, 0.2, d + 0.26, corniche, { contour: false, arr: 0.06 });
    if (bandeau) boite(cx, bandeau, cz, w + 0.18, 0.16, d + 0.18, corniche, { contour: false, arr: 0.04 });
  };
  D.colonne = (x, y, z, h, r = 0.3, c = '#ffffff') => {
    boite(x, y, z, r * 2.6, 0.25, r * 2.6, c, { arr: 0.05 }); cyl(x, y + 0.25, z, r * 1.15, r * 1.2, 0.18, c, { seg: 18 });
    cyl(x, y + 0.43, z, r * 0.88, r, h - 0.86, c, { seg: 18, solide: true });
    cyl(x, y + h - 0.43, z, r * 1.25, r * 0.9, 0.2, c, { seg: 18 }); boite(x, y + h - 0.23, z, r * 2.7, 0.23, r * 2.7, c, { arr: 0.05 });
  };
  // balustrade de a à b (hauteur 1 m) avec barreaux tournés
  D.balustrade = (ax, az, bx, bz, y, c = '#ffffff', solide = true) => {
    const L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(bx - ax, bz - az) - PI / 2, mx = (ax + bx) / 2, mz = (az + bz) / 2;
    boite(mx, y + 0.9, mz, L, 0.12, 0.2, c, { ry, arr: 0.05 }); boite(mx, y, mz, L, 0.12, 0.2, c, { ry, contour: false, arr: 0.04 });
    const n = Math.max(2, Math.round(L / 0.32));
    for (let i = 0; i <= n; i++) { const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t; cyl(x, y + 0.12, z, 0.05, 0.05, 0.78, c, { seg: 8, ep: 0.02 }); sphere(x, y + 0.5, z, 0.08, c, { seg: 8, contour: false, sy: 1.4 }); }
    if (solide) phys.boite(Math.min(ax, bx) - 0.12, Math.max(ax, bx) + 0.12, y, y + 1, Math.min(az, bz) - 0.12, Math.max(az, bz) + 0.12, { sol: false });
  };
  // toit à quatre pentes (tuiles) avec débord, chéneau et faîtage
  D.toitQuatrePentes = (x0, x1, z0, z1, y, haut, c = '#e0553a', deb = 0.6) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0 + deb * 2, d = z1 - z0 + deb * 2;
    const g = new THREE.CylinderGeometry(0.0001, 0.70710678, 1, 4, 1, false, PI / 4).scale(w, haut, d);
    B.placer(g, cx, y + haut / 2 + 0.12, cz); B.forme(g, c, { motif: MO.tuiles, contour: B.placer(new THREE.CylinderGeometry(0.0001, 0.70710678, 1, 4, 1, false, PI / 4).scale(w + 0.1, haut + 0.06, d + 0.1), cx, y + haut / 2 + 0.1, cz) });
    const fonce = new THREE.Color(c).multiplyScalar(0.8).getStyle();
    boite(cx, y - 0.05, cz, w + 0.1, 0.2, d + 0.1, '#ffffff', { contour: false, arr: 0.06 });
    boite(cx, y + 0.12, cz, w + 0.04, 0.08, d + 0.04, fonce, { contour: false, arr: 0 });
    // on marche sur les pentes (avant : on s'enfonçait dans le toit jusqu'au plafond)
    phys.toit(cx, cz, w / 2, d / 2, y + 0.14, y + 0.12 + haut);
    // arêtiers : faîtières le long des quatre arêtes
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const ex = sx * w / 2, ez = sz * d / 2, L = Math.hypot(ex, ez, haut), m = [cx + ex / 2, y + 0.12 + haut / 2, cz + ez / 2];
      const gg = new THREE.CylinderGeometry(0.09, 0.09, L, 8); const dir = new THREE.Vector3(-ex, haut, -ez).normalize(); gg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)); gg.translate(...m); B.forme(gg, fonce); }
  };
  D.toitDeuxPentes = (x0, x1, z0, z1, y, haut, c = '#e0553a', pignon = '#ffe8c2') => {
    const L = x1 - x0, dz = (z1 - z0) / 2, pente = Math.atan2(haut, dz), long = Math.hypot(dz, haut) + 0.5, zm = (z0 + z1) / 2;
    for (const s of [-1, 1]) boite((x0 + x1) / 2, y + haut / 2 - 0.1, zm + s * dz / 2, L + 0.8, 0.22, long, c, { rx: s * pente, motif: MO.tuiles, arr: 0.05 });
    // faîtage couché : cyl() ajoute la demi-longueur à y, on la retire (il flottait au-dessus du toit)
    cyl((x0 + x1) / 2, y + haut + 0.02 - (L + 0.9) / 2, zm, 0.12, 0.12, L + 0.9, new THREE.Color(c).multiplyScalar(0.8).getStyle(), { rz: PI / 2, seg: 10 });
    phys.toit((x0 + x1) / 2, zm, L / 2 + 0.4, dz, y + 0.1, y + haut + 0.12, { ax: 0 });
    for (const x of [x0, x1]) { const sh = new THREE.Shape([new THREE.Vector2(-dz, 0), new THREE.Vector2(dz, 0), new THREE.Vector2(0, haut)]); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false }); B.placer(g, x - 0.1, y, zm, 0, PI / 2, 0); B.forme(g, pignon); }
  };

  /* ---------- salon ---------- */
  D.canapeRond = (cx, y, cz, r, ang, ouv, c1 = '#b9a7f0', c2 = '#ff7ac0') => {
    const arc = PI * 2 - ouv, debut = ang + ouv / 2, n = 48;
    const secteur = (r0, r1, h, yy, c, contour = true) => {
      const sh = new THREE.Shape(); for (let i = 0; i <= n; i++) { const a = debut + arc * i / n; const p = [Math.cos(a) * r1, -Math.sin(a) * r1]; if (i === 0) sh.moveTo(...p); else sh.lineTo(...p); }
      for (let i = n; i >= 0; i--) { const a = debut + arc * i / n; sh.lineTo(Math.cos(a) * r0, -Math.sin(a) * r0); }
      const mk = e => B.placer(new THREE.ExtrudeGeometry(sh, { depth: h + e * 2, bevelEnabled: true, bevelSize: 0.08 + e, bevelThickness: 0.08, bevelSegments: 3, curveSegments: 4 }), cx, yy - e, cz, -PI / 2, 0, 0);
      B.forme(mk(0), c, { motif: MO.tissu, contour: contour ? mk(0.03) : null });
    };
    secteur(r - 0.35, r + 0.3, 0.3, y + 0.08, c1);
    secteur(r + 0.3, r + 0.62, 0.95, y + 0.08, c1);
    for (let i = 0; i < 9; i++) { const a = debut + arc * (i + 0.5) / 9; sphere(cx + Math.cos(a) * (r + 0.15), y + 0.72, cz + Math.sin(a) * (r + 0.15), 0.3, i % 3 === 1 ? '#ffffff' : c2, { sx: 1.1, sy: 0.8, sz: 0.5, ry: -a + PI / 2, motif: MO.tissu, seg: 12 }); }
    const m = Math.round(arc / 0.3);
    for (let i = 0; i <= m; i++) { const a = debut + arc * i / m; phys.cylindre(cx + Math.cos(a) * (r + 0.15), cz + Math.sin(a) * (r + 0.15), 0.45, y, y + 0.45); }
  };
  // canapé droit aux coussins rebondis ; L le long de x local
  D.canape = (x, y, z, ry, L = 2.4, c = '#ff8a3d', c2 = '#ffffff') => {
    const P = (dx, dz) => loc(x, z, ry, dx, dz);
    { const [a, b] = P(0, 0); boite(a, y, b, L, 0.42, 0.95, c, { ry, motif: MO.tissu, arr: 0.12 }); }
    { const [a, b] = P(0, -0.38); boite(a, y + 0.35, b, L, 0.62, 0.28, c, { ry, motif: MO.tissu, arr: 0.12 }); }
    for (const s of [-1, 1]) { const [a, b] = P(s * (L / 2 - 0.12), 0); boite(a, y + 0.3, b, 0.26, 0.38, 0.95, c, { ry, motif: MO.tissu, arr: 0.11 }); }
    const n = Math.max(2, Math.round(L / 0.8));
    for (let i = 0; i < n; i++) { const dx = -L / 2 + 0.3 + (i + 0.5) * (L - 0.6) / n; const [a, b] = P(dx, 0.05); boite(a, y + 0.42, b, (L - 0.6) / n - 0.04, 0.16, 0.8, c, { ry, motif: MO.tissu, arr: 0.07, contour: false }); const [e, f] = P(dx, -0.2); sphere(e, y + 0.78, f, 0.26, i % 2 ? c2 : '#ff4fb4', { sx: 1.2, sy: 0.9, sz: 0.45, ry, seg: 12, motif: MO.tissu }); }
    const [cx, cz] = P(0, 0), hw = Math.abs(Math.cos(ry)) * L / 2 + Math.abs(Math.sin(ry)) * 0.5, hd = Math.abs(Math.sin(ry)) * L / 2 + Math.abs(Math.cos(ry)) * 0.5; phys.boite(cx - hw, cx + hw, y, y + 0.45, cz - hd, cz + hd);
  };
  D.tableVerreRonde = (x, y, z, r = 1.1) => { cyl(x, y, z, 0.32, 0.55, 0.35, '#3f7fe8', { seg: 20 }); cyl(x, y + 0.35, z, r, r, 0.06, VERRE, { seg: 32, kind: 'verre' }); tore(x, y + 0.38, z, r, 0.04, '#ffffff', { rx: PI / 2, seg: 32, contour: false }); phys.cylindre(x, z, r, y, y + 0.43); };
  D.tapisRond = (x, y, z, r, c, c2) => { cyl(x, y, z, r, r, 0.03, c, { seg: 32, contour: false, motif: MO.moquette }); tore(x, y + 0.03, z, r * 0.8, 0.05, c2, { rx: PI / 2, seg: 32, contour: false }); };
  D.fauteuilOeuf = (x, y, z, ry) => {
    cyl(x, y, z, 0.42, 0.55, 0.1, '#ff2f5a', { seg: 16 }); cyl(x, y + 0.1, z, 0.08, 0.08, 0.35, '#ff2f5a', { seg: 8 });
    // coque blanche ouverte vers l'avant, intérieur rose, pois rouges
    // l'ouverture de la coque (entre phi = 1,64 pi et 2 pi) est tournée vers l'avant (ry)
    const a0 = Math.atan2(-Math.cos(PI * 1.82), Math.sin(PI * 1.82)), beta = ry - a0;
    const coque = r => new THREE.SphereGeometry(r, 24, 18, 0, PI * 1.64).scale(1, 1.25, 1).rotateY(beta);
    B.forme(B.placer(coque(0.95), x, y + 1.35, z), '#fff4ea', { contour: B.placer(coque(0.99), x, y + 1.35, z) });
    const int = coque(0.88), ix = int.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } const nm = int.attributes.normal.array; for (let i = 0; i < nm.length; i++) nm[i] = -nm[i];
    B.forme(B.placer(int, x, y + 1.35, z), '#ff7ac0', { motif: MO.tissu });
    const [cx, cz] = loc(x, z, ry, 0, 0.1); sphere(cx, y + 0.75, cz, 0.55, '#ff7ac0', { sy: 0.4, seg: 14, motif: MO.tissu });
    for (let i = 0; i < 18; i++) { const a = ry + PI + (i / 18 - 0.5) * 4.4, b = ((i * 7) % 5 - 2) * 0.32; sphere(x + Math.sin(a) * 0.95 * Math.cos(b), y + 1.35 + Math.sin(b) * 1.18, z + Math.cos(a) * 0.95 * Math.cos(b), 0.13, '#ff2f5a', { sx: 0.5, sy: 0.6, sz: 0.5, contour: false, seg: 8 }); }
    phys.cylindre(x, z, 0.8, y, y + 2.4);
  };
  D.jukebox = (x, y, z, ry) => {
    boite(x, y, z, 1.1, 1.2, 0.6, '#7a3fd0', { ry, arr: 0.1 });
    const [ax, az] = loc(x, z, ry, 0, 0); cyl(ax, y + 1.2 - 0.3, az, 0.55, 0.55, 0.6, '#ff4fb4', { rx: PI / 2, ry, seg: 24, debut: -PI / 2, ang: PI });   // arrondi posé sur le meuble (il flottait 30 cm au-dessus)
    ['#ffe05a', '#3fe0b0', '#7fdcff', '#ff9a4a'].forEach((c, i) => { const [bx, bz] = loc(x, z, ry, 0, 0.31 + i * 0.01); tore(bx, y + 1.2, bz, 0.5 - i * 0.09, 0.035, c, { ry, arc: PI, kind: 'lum', contour: false, seg: 20 }); });
    const [fx, fz] = loc(x, z, ry, 0, 0.31); boite(fx, y + 0.35, fz, 0.7, 0.55, 0.02, '#ffe6a8', { ry, kind: 'lum', contour: false });
    for (let k = 0; k < 6; k++) { const [gx, gz] = loc(x, z, ry, -0.3 + k * 0.12, 0.33); boite(gx, y + 0.08, gz, 0.06, 0.2, 0.02, '#ffe05a', { ry, contour: false, arr: 0 }); }
    const [cx, cz] = loc(x, z, ry, 0, 0); phys.boite(cx - 0.6, cx + 0.6, y, y + 1.8, cz - 0.6, cz + 0.6);
  };
  // bar-aquarium : comptoir vitré rempli d'eau, poissons, algues, étoile de mer, bulles ; L le long de x local
  D.barAquarium = (x, y, z, ry, L = 6) => {
    const P = (dx, dz) => loc(x, z, ry, dx, dz), [cx, cz] = P(0, 0);
    boite(cx, y, cz, L, 0.22, 1, '#ffe3a3', { ry, motif: MO.sable, arr: 0.04 });
    boite(cx, y + 0.22, cz, L, 0.9, 1, '#4fd0ff', { ry, kind: 'verre' });
    boite(cx, y + 1.12, cz, L + 0.3, 0.12, 1.3, '#ff4a2a', { ry, arr: 0.06 });
    for (const s of [-1, 1]) { const [a, b] = P(s * L / 2, 0); boite(a, y, b, 0.12, 1.12, 1.05, '#ff4a2a', { ry, arr: 0.04 }); }
    for (let i = 0; i < 9; i++) { const [px, pz] = P(-L / 2 + 0.5 + i * (L - 1) / 8, ((i * 3) % 5 - 2) * 0.12); const col = ['#ff9a4a', '#ffe05a', '#ff4fb4', '#7fdcff', '#ffffff'][i % 5], yy = y + 0.45 + (i % 3) * 0.2;
      sphere(px, yy, pz, 0.1, col, { sx: 1.7, sy: 1.1, ry, seg: 10, contour: false }); const [tx, tz] = loc(px, pz, ry, -0.2, 0); sphere(tx, yy, tz, 0.07, col, { sx: 0.4, sy: 1.2, ry, seg: 6, contour: false }); }
    for (let i = 0; i < 7; i++) { const [px, pz] = P(-L / 2 + 0.6 + i * 0.8, (i % 2 - 0.5) * 0.5); for (let k = 0; k < 3; k++) cyl(px + k * 0.04, y + 0.22, pz, 0.025, 0.04, 0.35 + ((i + k) % 3) * 0.15, k % 2 ? '#3fae4a' : '#2f9e47', { seg: 5, rz: (k - 1) * 0.25, contour: false }); }
    { const [px, pz] = P(L / 2 - 1, 0.3); for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; boite(px + Math.cos(a) * 0.1, y + 0.24, pz + Math.sin(a) * 0.1, 0.2, 0.04, 0.07, '#ff7a3a', { ry: -a, contour: false, arr: 0 }); } }
    for (let i = 0; i < 8; i++) { const [px, pz] = P(-L / 2 + 0.8 + (i * 0.61 % 1) * (L - 1.6), 0); sphere(px, y + 0.5 + (i % 4) * 0.15, pz, 0.035, '#ffffff', { seg: 6, contour: false }); }
    const hw = Math.abs(Math.cos(ry)) * L / 2 + Math.abs(Math.sin(ry)) * 0.6, hd = Math.abs(Math.sin(ry)) * L / 2 + Math.abs(Math.cos(ry)) * 0.6; phys.boite(cx - hw, cx + hw, y, y + 1.24, cz - hd, cz + hd);
  };
  D.lampeLave = (x, y, z) => { cyl(x, y, z, 0.16, 0.2, 0.25, '#c9c3dc', { seg: 12 }); cyl(x, y + 0.25, z, 0.1, 0.16, 0.5, '#ff6ec7', { seg: 14, kind: 'lum' }); sphere(x, y + 0.42, z, 0.07, '#ffe05a', { kind: 'lum', contour: false, seg: 8 }); sphere(x + 0.03, y + 0.6, z, 0.05, '#ffe05a', { kind: 'lum', contour: false, seg: 8 }); cyl(x, y + 0.75, z, 0.06, 0.1, 0.12, '#c9c3dc', { seg: 12 }); };
  D.telephone = (x, y, z, ry) => { boite(x, y, z, 0.32, 0.1, 0.25, '#e8e2f4', { ry, arr: 0.04 }); const [a, b] = loc(x, z, ry, 0, -0.02); boite(a, y + 0.1, b, 0.36, 0.07, 0.09, '#e8e2f4', { ry, arr: 0.03 }); for (const s of [-1, 1]) { const [c, d] = loc(x, z, ry, s * 0.16, -0.02); sphere(c, y + 0.13, d, 0.05, '#e8e2f4', { seg: 8 }); } };
  D.tabouret = (x, y, z, c = '#7ae05a') => { cyl(x, y, z, 0.22, 0.26, 0.05, '#e9e2f0', { seg: 12 }); cyl(x, y, z, 0.05, 0.05, 0.75, '#e9e2f0', { seg: 8, motif: MO.metal }); cyl(x, y + 0.75, z, 0.25, 0.22, 0.12, c, { seg: 16 }); tore(x, y + 0.3, z, 0.15, 0.02, '#e9e2f0', { rx: PI / 2, seg: 12, contour: false }); };
  D.lit = (x, y, z, ry, c = '#ff9ad5') => {
    boite(x, y, z, 2.2, 0.5, 2.6, '#ffffff', { ry, solide: true });
    boite(x, y + 0.5, z, 2.1, 0.22, 2.5, c, { ry, motif: MO.tissu, arr: 0.1 });
    for (const s of [-0.5, 0.5]) { const [px, pz] = loc(x, z, ry, s, -0.95); sphere(px, y + 0.85, pz, 0.38, '#ffffff', { sx: 1.1, sy: 0.4, sz: 0.6, ry, seg: 12, motif: MO.tissu }); }
    const [tx, tz] = loc(x, z, ry, 0, -1.28); boite(tx, y, tz, 2.3, 1.5, 0.15, '#ff4fb4', { ry, arr: 0.07 }); { const [hx, hz] = loc(x, z, ry, 0, -1.28); cyl(hx, y + 1.5 - 0.075, hz, 1.15, 1.15, 0.15, '#ff4fb4', { rx: PI / 2, ry, seg: 20, debut: -PI / 2, ang: PI }); }
    for (const [a, b] of [[-1.05, -1.25], [1.05, -1.25], [-1.05, 1.25], [1.05, 1.25]]) { const [px, pz] = loc(x, z, ry, a, b); cyl(px, y, pz, 0.05, 0.05, 2.4, '#ffd24a', { seg: 8 }); }
    boite(x, y + 2.4, z, 2.3, 0.12, 2.7, '#ffd1ec', { ry });
    for (const s of [-1, 1]) { const [cx, cz] = loc(x, z, ry, s * 1.08, 0); D.rideau(cx, y + 0.4, cz, ry + PI / 2, 2.6, 2, '#ffd1ec'); }
  };
  // rideau ondulé (plis) ; L le long de x local
  D.rideau = (x, y, z, ry, L, h, c = '#ff9ad5') => { const g = new THREE.PlaneGeometry(L, h, 24, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / L * PI * 10) * 0.07); B.placer(g, x, y + h / 2, z, 0, ry, 0); B.forme(deuxFaces(g), c, { motif: MO.tissu }); };
  D.tableau = (id, x, y, z, w, h, ry) => { const [ax, az] = loc(x, z, ry, 0, 0.04); boite(ax, y - h / 2 - 0.08, az, w + 0.16, h + 0.16, 0.06, '#ffd24a', { ry, ep: 0.02 }); const [bx, bz] = loc(x, z, ry, 0, 0.09); panneau(id, bx, y, bz, w, h, ry); };
  D.lampeSuspendue = (x, y, z, c = '#7ae05a', L = 1) => { cyl(x, y - L, z, 0.012, 0.012, L, '#ffffff', { seg: 4, contour: false }); cyl(x, y - L - 0.38, z, 0.07, 0.42, 0.38, c, { seg: 16 }); sphere(x, y - L - 0.38, z, 0.13, '#fff6c8', { kind: 'lum', contour: false, seg: 10 }); };
  D.tele = (x, y, z, ry) => { boite(x, y, z, 2, 0.5, 0.5, '#ffffff', { ry, solide: true }); const [ax, az] = loc(x, z, ry, 0, 0); boite(ax, y + 0.5, az, 1.8, 1.05, 0.12, '#2a1638', { ry }); const [bx, bz] = loc(x, z, ry, 0, 0.07); boite(bx, y + 0.58, bz, 1.6, 0.88, 0.02, '#5fa8ff', { ry, kind: 'lum', contour: false, arr: 0 }); };
  // moto rouge (décor du salon de la villa de verre)
  D.moto = (x, y, z, ry, c = '#ff2f3a') => {
    const P = (dx, dz) => loc(x, z, ry, dx, dz);
    for (const s of [-0.75, 0.75]) { const [a, b] = P(0, s); tore(a, y + 0.36, b, 0.3, 0.1, '#2a1638', { ry: ry + PI / 2, seg: 20 }); cyl(a, y + 0.36 - 0.06, b, 0.16, 0.16, 0.12, '#e9e2f0', { rz: PI / 2, ry, seg: 14, motif: MO.metal }); }
    const [m, n] = P(0, 0.05); boite(m, y + 0.45, n, 0.32, 0.3, 1.1, '#e9e2f0', { ry, motif: MO.metal });
    const [r, s] = P(0, 0.25); sphere(r, y + 0.85, s, 0.32, c, { sx: 0.8, sy: 0.6, sz: 1.3, ry, seg: 14 });
    const [t, u] = P(0, -0.35); boite(t, y + 0.8, u, 0.32, 0.14, 0.7, '#2a1638', { ry, arr: 0.06 });
    const [v, w] = P(0, -0.7); sphere(v, y + 0.72, w, 0.2, c, { sx: 0.8, sy: 0.7, sz: 0.8, ry, seg: 10 });
    const [f, g] = P(0, 0.75); cyl(f, y + 0.36, g, 0.04, 0.04, 0.8, '#e9e2f0', { rx: -0.35, ry, seg: 6 });
    const [h, k] = P(0, 0.62); boite(h, y + 1.12, k, 0.8, 0.05, 0.05, '#e9e2f0', { ry, arr: 0 }); sphere(h, y + 1, k + 0.1 * Math.cos(ry), 0.12, '#fff6a8', { kind: 'lum', seg: 10 });
    const [cx, cz] = P(0, 0); phys.cylindre(cx, cz, 0.6, y, y + 1.1);
  };

  /* ---------- commerces ---------- */
  D.comptoir = (x, y, z, ry, L, c = '#ff6ec7', dessus = '#ffffff') => {
    const [cx, cz] = loc(x, z, ry, 0, 0);
    boite(cx, y, cz, L, 1, 0.8, c, { ry, arr: 0.1 }); boite(cx, y + 1, cz, L + 0.25, 0.1, 1, dessus, { ry, motif: MO.marbre, arr: 0.05 });
    const [fx, fz] = loc(x, z, ry, 0, 0.41); boite(fx, y + 0.15, fz, L - 0.3, 0.7, 0.03, new THREE.Color(c).offsetHSL(0, 0, 0.08).getStyle(), { ry, contour: false, arr: 0 });
    const hw = Math.abs(Math.cos(ry)) * L / 2 + Math.abs(Math.sin(ry)) * 0.45, hd = Math.abs(Math.sin(ry)) * L / 2 + Math.abs(Math.cos(ry)) * 0.45; phys.boite(cx - hw, cx + hw, y, y + 1.1, cz - hd, cz + hd);
  };
  D.caisse = (x, y, z, ry) => { boite(x, y, z, 0.6, 0.3, 0.45, '#efe9ff', { ry, arr: 0.05 }); const [ax, az] = loc(x, z, ry, 0, -0.1); boite(ax, y + 0.3, az, 0.45, 0.32, 0.06, '#2a1638', { ry, rx: -0.3, arr: 0.02 }); };
  D.etagere = (x, y, z, ry, L, H, c = '#ffffff', objets = 'boites', couleurs = ['#ff4fb4', '#7fdcff', '#ffe05a', '#8ff0c8', '#c69bff', '#ff9a4a']) => {
    const [cx, cz] = loc(x, z, ry, 0, 0); boite(cx, y, cz, L, H, 0.5, c, { ry, solide: true, arr: 0.06 });
    const n = Math.max(2, Math.round(H / 0.7));
    for (let r = 0; r < n; r++) {
      const yy = y + 0.25 + r * (H - 0.35) / n; const [rx, rz] = loc(x, z, ry, 0, 0.26); boite(rx, yy, rz, L - 0.1, 0.05, 0.1, '#e9e2f0', { ry, contour: false, arr: 0 });
      const m = Math.max(2, Math.round(L / 0.45));
      for (let i = 0; i < m; i++) { const [px, pz] = loc(x, z, ry, -L / 2 + 0.3 + i * (L - 0.6) / (m - 1), 0.32); const col = couleurs[(i + r * 2) % couleurs.length];
        if (objets === 'chaussures') { const [qx, qz] = loc(px, pz, ry, 0, 0.04); sphere(qx, yy + 0.1, qz, 0.1, col, { sx: 0.8, sy: 0.6, sz: 1.7, ry, seg: 10 }); cyl(px, yy + 0.05, pz - Math.cos(ry) * 0.1, 0.02, 0.02, 0.18, col, { seg: 6, contour: false }); }
        else if (objets === 'flacons') { cyl(px, yy + 0.05, pz, 0.07, 0.09, 0.22, col, { seg: 10, ep: 0.015 }); sphere(px, yy + 0.32, pz, 0.05, '#ffd24a', { contour: false, seg: 8 }); }
        else if (objets === 'jeux') boite(px, yy + 0.05, pz, 0.28, 0.36, 0.05, col, { ry, ep: 0.015, arr: 0.02 });
        else boite(px, yy + 0.05, pz, 0.3, 0.28 + (i % 3) * 0.08, 0.25, col, { ry, ep: 0.015, arr: 0.04 }); }
    }
  };
  D.portant = (x, y, z, ry, L = 2.4, couleurs = ['#ff4fb4', '#ffe05a', '#7fdcff', '#c69bff', '#8ff0c8', '#ff9a4a']) => {
    for (const s of [-1, 1]) { const [px, pz] = loc(x, z, ry, s * L / 2, 0); cyl(px, y, pz, 0.035, 0.035, 1.6, '#e9e2f0', { seg: 8, motif: MO.metal }); cyl(px, y, pz, 0.25, 0.25, 0.04, '#e9e2f0', { seg: 14 }); }
    const [cx, cz] = loc(x, z, ry, 0, 0); cyl(cx, y + 1.6 - L / 2, cz, 0.025, 0.025, L, '#e9e2f0', { rz: PI / 2, ry, seg: 8 });   // barre posée sur les montants (elle flottait 1 à 1,5 m plus haut)
    const n = Math.round(L / 0.2);
    for (let i = 0; i < n; i++) { const [px, pz] = loc(x, z, ry, -L / 2 + 0.15 + i * (L - 0.3) / (n - 1), 0); const col = couleurs[i % couleurs.length];
      tore(px, y + 1.5, pz, 0.18, 0.012, '#ffffff', { ry: ry + PI / 2, arc: PI, seg: 8, contour: false });
      if (i % 3 === 0) cyl(px, y + 0.5, pz, 0.12, 0.32, 0.95, col, { seg: 12, ep: 0.015, sz: 0.25, ry, motif: MO.tissu }); else boite(px, y + 0.7, pz, 0.08, 0.8, 0.5, col, { ry, ep: 0.015, motif: MO.tissu, arr: 0.03 }); }
    const hw = Math.abs(Math.cos(ry)) * L / 2 + 0.35, hd = Math.abs(Math.sin(ry)) * L / 2 + 0.35; phys.boite(cx - hw, cx + hw, y, y + 1.7, cz - hd, cz + hd);
  };
  D.mannequin = (x, y, z, ry, c = '#ff4fb4', jupe = true) => {
    cyl(x, y, z, 0.25, 0.3, 0.05, '#e9e2f0', { seg: 14 }); cyl(x, y, z, 0.03, 0.03, 0.9, '#e9e2f0', { seg: 6 });
    if (jupe) cyl(x, y + 0.7, z, 0.18, 0.45, 0.65, c, { seg: 16, motif: MO.tissu }); else { cyl(x - 0.1, y + 0.3, z, 0.08, 0.09, 0.95, c, { seg: 10 }); cyl(x + 0.1, y + 0.3, z, 0.08, 0.09, 0.95, c, { seg: 10 }); }
    sphere(x, y + 1.42, z, 0.24, jupe ? c : '#ffffff', { sx: 1, sy: 1.4, sz: 0.75, seg: 14, motif: MO.tissu });
    sphere(x, y + 2, z, 0.17, '#f5ebe6', { sy: 1.15, seg: 14 }); cyl(x, y + 1.78, z, 0.05, 0.05, 0.14, '#f5ebe6', { seg: 8 });
    phys.cylindre(x, z, 0.35, y, y + 2.1);
  };
  D.miroir = (x, y, z, ry, h = 1.8) => { const [ax, az] = loc(x, z, ry, 0, 0.05); boite(ax, y, az, 0.95, h, 0.08, '#ffd24a', { ry, arr: 0.04 }); const [bx, bz] = loc(x, z, ry, 0, 0.1); boite(bx, y + 0.08, bz, 0.78, h - 0.16, 0.02, '#e8fbff', { ry, kind: 'lum', contour: false, arr: 0 }); const [cx, cz] = loc(x, z, ry, 0, 0.05); cyl(cx, y + h - 0.04, cz, 0.48, 0.48, 0.08, '#ffd24a', { rx: PI / 2, ry, seg: 18, debut: -PI / 2, ang: PI }); };
  D.borneArcade = (x, y, z, ry, c = '#6f5bff', id = 'arcade') => {
    boite(x, y, z, 0.9, 1.9, 0.8, c, { ry, solide: true, arr: 0.06 });
    const [ax, az] = loc(x, z, ry, 0, 0.36); boite(ax, y + 0.95, az, 0.9, 0.12, 0.5, '#2a1638', { ry, rx: 0.3 });
    const [bx, bz] = loc(x, z, ry, 0, 0.41); panneau(id, bx, y + 1.45, bz, 0.72, 0.54, ry, -0.12);
    for (const [dx, cc] of [[-0.2, '#ff2f5a'], [0.05, '#ffe05a'], [0.22, '#3fe0b0']]) { const [px, pz] = loc(x, z, ry, dx, 0.5); sphere(px, y + 1.08, pz, 0.05, cc, { contour: false, seg: 8 }); }
    const [tx, tz] = loc(x, z, ry, 0, 0.05); boite(tx, y + 1.9, tz, 0.95, 0.3, 0.75, '#ffe05a', { ry, kind: 'lum', arr: 0.05 });
  };
  D.bacsDisques = (x, y, z, ry, L = 2.4) => {
    const [cx, cz] = loc(x, z, ry, 0, 0); boite(cx, y, cz, L, 0.8, 0.9, '#2a1638', { ry, solide: true, motif: MO.bois });
    const n = Math.round(L / 0.12); for (let i = 0; i < n; i++) { const [px, pz] = loc(x, z, ry, -L / 2 + 0.1 + i * (L - 0.2) / (n - 1), 0); boite(px, y + 0.8, pz, 0.04, 0.32, 0.32, ['#ff4fb4', '#7fdcff', '#ffe05a', '#8ff0c8', '#ffffff'][i % 5], { ry, rx: (i % 2 ? 0.15 : -0.1), contour: false, arr: 0 }); }
  };
  D.tableCafe = (x, y, z, c = '#ffffff', chaises = '#ff9ad5') => {
    cyl(x, y, z, 0.3, 0.32, 0.04, '#e9e2f0', { seg: 14 }); cyl(x, y, z, 0.05, 0.05, 0.72, '#e9e2f0', { seg: 8, motif: MO.metal }); cyl(x, y + 0.72, z, 0.55, 0.55, 0.05, c, { seg: 24, motif: MO.marbre }); phys.cylindre(x, z, 0.55, y, y + 0.78);
    for (let i = 0; i < 2; i++) { const a = i * PI + 0.3, px = x + Math.cos(a) * 0.95, pz = z + Math.sin(a) * 0.95;
      for (const [u, v] of [[0.18, 0.18], [-0.18, 0.18], [0.18, -0.18], [-0.18, -0.18]]) cyl(px + u, y, pz + v, 0.02, 0.02, 0.45, '#e9e2f0', { seg: 4, contour: false });
      cyl(px, y + 0.45, pz, 0.27, 0.25, 0.07, chaises, { seg: 16 }); boite(px + Math.cos(a) * 0.25, y + 0.48, pz + Math.sin(a) * 0.25, 0.46, 0.48, 0.07, chaises, { ry: -a + PI / 2, rx: Math.PI * 0, arr: 0.03 }); }
  };
  D.cabinePhoto = (x, y, z, ry) => {
    const [cx, cz] = loc(x, z, ry, 0, 0);
    boite(cx, y, cz, 1.6, 2.3, 1.6, '#ffffff', { ry, arr: 0.1 }); boite(cx, y + 2.3, cz, 1.7, 0.35, 1.7, '#ff4fb4', { ry, kind: 'lum', arr: 0.08 });
    const g = new THREE.PlaneGeometry(0.95, 1.9, 16, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * 0.04);
    const [rx, rz] = loc(x, z, ry, 0.15, 0.83); B.placer(g, rx, y + 0.2 + 0.95, rz, 0, ry, 0); B.forme(deuxFaces(g), '#ff2f5a', { motif: MO.tissu });
    const [px, pz] = loc(x, z, ry, 0, 0.87); panneau('b-photo', px, y + 2.47, pz, 1.4, 0.32, ry);
    const [sx, sz] = loc(x, z, ry, -0.55, 0.82); boite(sx, y + 1.2, sz, 0.28, 0.4, 0.04, '#7fdcff', { ry, kind: 'lum', contour: false, arr: 0 });
    phys.boite(cx - 0.85, cx + 0.85, y, y + 2.6, cz - 0.85, cz + 0.85);
  };
  D.voitureGaree = (x, z, ry, c, type = 'berline') => {
    const h = type === 'suv' ? 1.3 : 0.9, l = type === 'suv' ? 4.6 : 4.2, w = 1.9;
    const [ax, az] = loc(x, z, ry, 0, 0); boite(ax, 0.32, az, w, h * 0.55, l, c, { ry, solide: true, arr: 0.28 });
    const [cx, cz] = loc(x, z, ry, 0, -0.2); boite(cx, 0.3 + h * 0.55, cz, w * 0.84, h * 0.52, l * 0.55, c, { ry, arr: 0.25, solide: true });
    boite(cx, 0.36 + h * 0.55, cz, w * 0.86, h * 0.38, l * 0.5, VERRE, { ry, contour: false, kind: 'verre' });
    for (const [a, b] of [[-0.86, 1.3], [0.86, 1.3], [-0.86, -1.3], [0.86, -1.3]]) { const [wx, wz] = loc(x, z, ry, a, b); cyl(wx, 0.43 - 0.14, wz, 0.38, 0.38, 0.28, '#2a1638', { rz: PI / 2, ry, seg: 18 }); cyl(wx, 0.43 - 0.15, wz, 0.22, 0.22, 0.3, '#e9e2f0', { rz: PI / 2, ry, seg: 14, contour: false, motif: MO.metal }); }
    for (const s of [-1, 1]) { const [lx, lz] = loc(x, z, ry, s * 0.62, l / 2); sphere(lx, 0.68, lz, 0.15, '#fff6a8', { kind: 'lum', contour: false, seg: 10, sz: 0.5 }); }
    for (const k of [-1, 1]) { const [bx, bz] = loc(x, z, ry, 0, k * (l / 2 + 0.05)); boite(bx, 0.32, bz, w * 0.95, 0.16, 0.12, '#e9e2f0', { ry, motif: MO.metal, arr: 0.05 }); }
  };
  D.loc = loc; D.geoPalme = geoPalme; D.geoFeuille = geoFeuille; D.deuxFaces = deuxFaces;
  return D;
}
