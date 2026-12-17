/* Multivers Escape · Backrooms — plan du niveau 0 (données pures, sans Three.js)
   - Grille de 42 × 42 cases de 3 m (126 m de côté) qui se répète à l'infini dans les deux sens :
     en sortant d'un bord, on revient par l'autre, sans couture (les couloirs se répètent vraiment).
   - Murs posés sur les bords des cases, quelques couloirs rectilignes, des murs « où il n'en faut pas »
     (décollés, trop courts, qui ne touchent pas le plafond, décalés, d'épaisseurs inégales).
   - Lumière précalculée : éclairage des dalles du plafond avec les murs qui font de l'ombre,
     occlusion ambiante dans les coins et taches d'humidité, rangés dans une petite texture (cuisson). */

export const C = 3, N = 42, W = C * N, H = 2.8;
export const ZONE_NOIRE = { x0: 8, z0: 9, x1: 13, z1: 14 };      // cases sans lumière, murs sales (objet-portail)
export const ZONE_SALE = { x0: 31, z0: 12, x1: 35, z1: 16 };     // murs sales mais éclairés (objet à collectionner)
export const SPAWN = { x: 64.5, z: 64.5 };
export const ECHELLE = 2.6;   // la lumière cuite est rangée entre 0 et 1 : on la remultiplie par ce facteur dans les shaders

export function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const mod = (a, n) => ((a % n) + n) % n;
export const wrapD = d => d - W * Math.round(d / W);            // écart le plus court sur le tore (entre -W/2 et W/2)
export const proche = (x, ref) => ref + wrapD(x - ref);          // copie de x la plus proche de ref
export const dist2 = (ax, az, bx, bz) => { const dx = wrapD(ax - bx), dz = wrapD(az - bz); return dx * dx + dz * dz; };
const sm = (a, b, x) => { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
const dansZone = (z, x, y) => x >= z.x0 && x <= z.x1 && y >= z.z0 && y <= z.z1;

export function creerNiveau(points, { resCuisson = 0.5 } = {}){
  const r = mulberry32(2019);
  const id = (x, z) => mod(z, N) * N + mod(x, N);
  const hW = new Uint8Array(N * N), vW = new Uint8Array(N * N);   // mur sur le bord nord / ouest de la case
  const hF = new Uint8Array(N * N), vF = new Uint8Array(N * N);   // bords imposés (jamais retirés ni abîmés)
  const reserve = new Uint8Array(N * N);                          // cases à garder dégagées (pas de murs libres)

  /* 1. murs au hasard sur les bords */
  for (let i = 0; i < N * N; i++) { hW[i] = r() < 0.19 ? 1 : 0; vW[i] = r() < 0.19 ? 1 : 0; }
  /* 2. couloirs rectilignes qui se répètent (portes régulières) */
  for (let k = 0; k < 3; k++) {
    const z0 = Math.floor(r() * N), pas = 3 + Math.floor(r() * 3), dec = Math.floor(r() * pas);
    for (let x = 0; x < N; x++) { hW[id(x, z0)] = (x % pas === dec) ? 0 : 1; hW[id(x, z0 + 1)] = ((x + 1) % pas === dec) ? 0 : 1; vW[id(x, z0)] = 0; }
    const x0 = Math.floor(r() * N), pas2 = 3 + Math.floor(r() * 3), dec2 = Math.floor(r() * pas2);
    for (let z = 0; z < N; z++) { vW[id(x0, z)] = (z % pas2 === dec2) ? 0 : 1; vW[id(x0 + 1, z)] = ((z + 2) % pas2 === dec2) ? 0 : 1; hW[id(x0, z)] = 0; }
  }
  /* 3. pièces dégagées autour des lieux importants */
  const vider = (x0, z0, x1, z1) => {
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      reserve[id(x, z)] = 1;
      if (x > x0) vW[id(x, z)] = 0;
      if (z > z0) hW[id(x, z)] = 0;
    }
  };
  vider(20, 20, 22, 22);            // pièce d'arrivée
  vider(28, 21, 30, 23);            // la voiture dans le plafond
  vider(22, 18, 24, 19);            // couloir des écritures
  vider(25, 23, 26, 25);            // photo
  vider(23, 22, 23, 22);            // néon qui clignote
  vider(17, 22, 19, 24);            // empreintes
  vider(15, 17, 17, 18);            // plan d'évacuation
  vider(26, 17, 28, 19);            // mur qui flotte
  vider(19, 26, 21, 28);            // cassette
  vider(23, 27, 25, 28);            // porte
  vider(10, 11, 12, 13);            // pistolet à portail (zone noire)
  vider(32, 13, 34, 15);            // objet à collectionner
  reserve[id(14, 25)] = 1; reserve[id(15, 25)] = 1;
  const imposer = (tab, fx, x, z, v = 1) => { tab[id(x, z)] = v; fx[id(x, z)] = 1; };
  imposer(hW, hF, 23, 19); imposer(hW, hF, 22, 19); imposer(hW, hF, 24, 19);   // mur des écritures (bord nord)
  imposer(vW, vF, 27, 24);                                                     // photo (bord est de la case 26)
  imposer(hW, hF, 16, 18); imposer(hW, hF, 15, 18);                            // plan (bord nord)
  imposer(hW, hF, 24, 29); imposer(hW, hF, 23, 29);                            // porte (bord sud)
  imposer(hW, hF, 21, 23); imposer(hW, hF, 20, 23);                            // interrupteur (bord sud de la pièce d'arrivée)
  imposer(vW, vF, 18, 23);                                                     // mur d'où sortent les empreintes
  // cage d'escalier : murs au nord, au sud et au fond (ouest), entrée par l'est
  imposer(hW, hF, 14, 25); imposer(hW, hF, 14, 26); imposer(vW, vF, 14, 25); imposer(vW, vF, 15, 25, 0);
  imposer(vW, vF, 16, 25, 0);

  /* 4. tout doit être accessible : on ouvre des passages tant qu'il reste des cases isolées */
  const sx = Math.floor(SPAWN.x / C), sz = Math.floor(SPAWN.z / C);
  const voisins = (x, z) => {
    const out = [];
    if (!vW[id(x + 1, z)]) out.push([x + 1, z]);
    if (!vW[id(x, z)]) out.push([x - 1, z]);
    if (!hW[id(x, z + 1)]) out.push([x, z + 1]);
    if (!hW[id(x, z)]) out.push([x, z - 1]);
    return out.map(([a, b]) => [mod(a, N), mod(b, N)]);
  };
  for (let essai = 0; essai < 400; essai++) {
    const vu = new Uint8Array(N * N), file = [[sx, sz]]; vu[id(sx, sz)] = 1;
    while (file.length) { const [x, z] = file.pop(); for (const [a, b] of voisins(x, z)) if (!vu[id(a, b)]) { vu[id(a, b)] = 1; file.push([a, b]); } }
    const cand = [];
    for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      if (vu[id(x, z)]) continue;
      if (vu[id(x + 1, z)] && !vF[id(x + 1, z)]) cand.push(['v', x + 1, z]);
      if (vu[id(x - 1, z)] && !vF[id(x, z)]) cand.push(['v', x, z]);
      if (vu[id(x, z + 1)] && !hF[id(x, z + 1)]) cand.push(['h', x, z + 1]);
      if (vu[id(x, z - 1)] && !hF[id(x, z)]) cand.push(['h', x, z]);
    }
    if (!cand.length) break;
    // on ouvre une partie des passages à chaque tour (sinon le niveau deviendrait trop ouvert)
    for (let k = 0; k < Math.max(1, cand.length >> 3); k++) { const [t, x, z] = cand[Math.floor(r() * cand.length)]; (t === 'v' ? vW : hW)[id(x, z)] = 0; }
  }

  /* 5. murs : segments fusionnés (4 cases au plus), irréguliers */
  const murs = [];
  const ajouterMur = (m) => { m.sale = m.sale ?? 0; murs.push(m); return m; };
  const saleDe = (cx, cz) => dansZone(ZONE_NOIRE, mod(cx, N), mod(cz, N)) ? 1 : dansZone(ZONE_SALE, mod(cx, N), mod(cz, N)) ? 0.75 : 0;
  // bords nord (murs le long de x)
  for (let z = 0; z < N; z++) {
    let x = 0;
    while (x < N) {
      if (!hW[id(x, z)]) { x++; continue; }
      let L = 1; while (x + L < N && L < 4 && hW[id(x + L, z)] && !hF[id(x + L, z)] === !hF[id(x, z)]) L++;
      const fixe = !!hF[id(x, z)], ep = fixe ? 0.3 : 0.16 + r() * 0.16;
      let x0 = x * C - ep / 2, x1 = (x + L) * C + ep / 2, dz = 0, y1 = H;
      if (!fixe) {
        if (r() < 0.24) { if (r() < 0.5) x0 += 0.4 + r() * 1.1; else x1 -= 0.4 + r() * 1.1; }   // décollé
        if (r() < 0.06) y1 = H - (0.22 + r() * 0.4);                                          // ne touche pas le plafond
        if (r() < 0.06) dz = (r() < 0.5 ? -1 : 1) * (0.18 + r() * 0.2);                       // décalé
      }
      const s = Math.max(saleDe(x, z), saleDe(x, z - 1), saleDe(x + L - 1, z));
      ajouterMur({ x0, x1, z0: z * C - ep / 2 + dz, z1: z * C + ep / 2 + dz, y0: 0, y1, sale: s || (r() < 0.12 ? r() * 0.55 : r() * 0.12) });
      x += L;
    }
  }
  // bords ouest (murs le long de z)
  for (let x = 0; x < N; x++) {
    let z = 0;
    while (z < N) {
      if (!vW[id(x, z)]) { z++; continue; }
      let L = 1; while (z + L < N && L < 4 && vW[id(x, z + L)] && !vF[id(x, z + L)] === !vF[id(x, z)]) L++;
      const fixe = !!vF[id(x, z)], ep = fixe ? 0.3 : 0.16 + r() * 0.16;
      let z0 = z * C - ep / 2, z1 = (z + L) * C + ep / 2, dx = 0, y1 = H;
      if (!fixe) {
        if (r() < 0.24) { if (r() < 0.5) z0 += 0.4 + r() * 1.1; else z1 -= 0.4 + r() * 1.1; }
        if (r() < 0.06) y1 = H - (0.22 + r() * 0.4);
        if (r() < 0.06) dx = (r() < 0.5 ? -1 : 1) * (0.18 + r() * 0.2);
      }
      const s = Math.max(saleDe(x, z), saleDe(x - 1, z), saleDe(x, z + L - 1));
      ajouterMur({ x0: x * C - ep / 2 + dx, x1: x * C + ep / 2 + dx, z0, z1, y0: 0, y1, sale: s || (r() < 0.12 ? r() * 0.55 : r() * 0.12) });
      z += L;
    }
  }
  /* 6. murs « où il n'en faut pas » : piliers et pans de mur isolés, dans un coin de la case
        (la croix centrale reste libre : on peut toujours traverser la case) */
  for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
    if (reserve[id(x, z)] || r() > 0.17) continue;
    const qx = r() < 0.5 ? -1 : 1, qz = r() < 0.5 ? -1 : 1, cx = x * C + 1.5 + qx * 0.85, cz = z * C + 1.5 + qz * 0.85;
    if (r() < 0.4) { const s = 0.3 + r() * 0.3; ajouterMur({ x0: cx - s / 2, x1: cx + s / 2, z0: cz - s / 2, z1: cz + s / 2, y0: 0, y1: H, sale: saleDe(x, z) }); }
    else {
      const long = 0.5 + r() * 0.5, ep = 0.12 + r() * 0.28, alongX = r() < 0.5;
      const y1 = r() < 0.25 ? 1.6 + r() * 0.9 : H;
      if (alongX) ajouterMur({ x0: cx - long, x1: cx + long * 0.6, z0: cz - ep / 2, z1: cz + ep / 2, y0: 0, y1, sale: saleDe(x, z) });
      else ajouterMur({ x0: cx - ep / 2, x1: cx + ep / 2, z0: cz - long, z1: cz + long * 0.6, y0: 0, y1, sale: saleDe(x, z) });
    }
  }
  // dans la pièce d'arrivée : un pan de mur seul au milieu, qui ne tient à rien
  ajouterMur({ x0: 66.2, x1: 68.6, z0: 61.3, z1: 61.55, y0: 0, y1: H, sale: 0.05 });
  // le mur qui flotte (point « mur-flottant ») : ni sol ni plafond
  const pm = points.find(p => p.modele === 'mur-flottant');
  if (pm) ajouterMur({ x0: pm.x - 1.2, x1: pm.x + 1.2, z0: pm.z - 0.12, z1: pm.z + 0.12, y0: 0.42, y1: 2.34, sale: 0.1, flottant: true });

  /* 7. dalles lumineuses : une par case, sauf zone noire et quelques-unes en panne */
  const dalles = [];
  const neon = points.find(p => p.modele === 'neon'), voit = points.find(p => p.modele === 'voiture');
  for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
    if (dansZone(ZONE_NOIRE, x, z)) continue;
    if (voit && x === Math.floor(voit.x / C) && z === Math.floor(voit.z / C)) continue;
    const clign = neon && x === Math.floor(neon.x / C) && z === Math.floor(neon.z / C);
    if (!clign && r() < 0.05) continue;
    dalles.push({ x: x * C + 1.5, z: z * C + 1.5, clign });
  }

  /* 8. grille de collisions : murs rangés par case (avec une marge) */
  const seaux = Array.from({ length: N * N }, () => []);
  const ranger = (i) => {
    const m = murs[i], a = Math.floor((m.x0 - 0.6) / C), b = Math.floor((m.x1 + 0.6) / C), c = Math.floor((m.z0 - 0.6) / C), d = Math.floor((m.z1 + 0.6) / C);
    for (let z = c; z <= d; z++) for (let x = a; x <= b; x++) seaux[id(x, z)].push(i);
  };
  murs.forEach((_, i) => ranger(i));
  let tampon = 1; const vus = new Uint32Array(16384);
  // murs proches d'un point (dans leur copie la plus proche)
  function mursPres(px, pz, out){
    out.length = 0; tampon++; const cx = Math.floor(px / C), cz = Math.floor(pz / C);
    for (let z = cz - 1; z <= cz + 1; z++) for (let x = cx - 1; x <= cx + 1; x++) for (const i of seaux[id(x, z)]) {
      if (vus[i] === tampon) continue; vus[i] = tampon; out.push(i);
    }
    return out;
  }
  function ajouterObstacle(o){ const i = murs.length; murs.push(Object.assign({ sale: 0, invisible: true }, o)); ranger(i); return i; }

  /* 9. cuisson de la lumière : R = éclairage des dalles, G = occlusion ambiante, B = humidité */
  const rb = resCuisson, G = Math.round(W / rb), occ = new Uint8Array(G * G);
  for (const m of murs) {
    if (m.y1 - m.y0 < 1.2) continue;
    const i0 = Math.floor(m.x0 / rb), i1 = Math.floor(m.x1 / rb), j0 = Math.floor(m.z0 / rb), j1 = Math.floor(m.z1 / rb);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const cx = (i + 0.5) * rb, cz = (j + 0.5) * rb;
      if (cx >= m.x0 - rb * 0.35 && cx <= m.x1 + rb * 0.35 && cz >= m.z0 - rb * 0.35 && cz <= m.z1 + rb * 0.35) occ[mod(j, G) * G + mod(i, G)] = 1;
    }
  }
  const dalleCase = new Int32Array(N * N).fill(-1); dalles.forEach((d, k) => { dalleCase[id(Math.floor(d.x / C), Math.floor(d.z / C))] = k; });
  const occAt = (x, z) => occ[mod(Math.floor(z / rb), G) * G + mod(Math.floor(x / rb), G)];
  const R = new Float32Array(G * G), Ao = new Float32Array(G * G), Bw = new Float32Array(G * G);
  const h2 = (H - 0.2) * (H - 0.2), RMAX = 9.5;
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    const x = (i + 0.5) * rb, z = (j + 0.5) * rb, cx = Math.floor(x / C), cz = Math.floor(z / C);
    let E = 0;
    for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) {
      const k = dalleCase[id(cx + dx, cz + dz)]; if (k < 0) continue;
      const d = dalles[k], px = x + wrapD(d.x - x), pz = z + wrapD(d.z - z), ex = px - x, ez = pz - z, dd = ex * ex + ez * ez;
      if (dd > RMAX * RMAX) continue;
      const f = h2 / (h2 + dd), e = f * f * (d.clign ? 0.6 : 1);
      // visibilité : un mur pleine hauteur entre le point et la dalle bloque la lumière directe
      const L = Math.sqrt(dd), n = Math.floor(L / (rb * 0.9));
      let vis = 1;
      for (let s = 1; s < n; s++) { const t = s / n; if (occAt(x + ex * t, z + ez * t)) { vis = 0.05; break; } }
      E += e * vis;
    }
    R[j * G + i] = E;
  }
  // rebond : une lumière douce qui déborde un peu derrière les murs
  const flou = (src, rad, passes) => { // flou en boîte, séparable, qui boucle sur les bords (le niveau se répète)
    const a = new Float32Array(src), b = new Float32Array(G * G), n = 2 * rad + 1;
    for (let p = 0; p < passes; p++) {
      for (let j = 0; j < G; j++) { let s = 0; for (let k = -rad; k <= rad; k++) s += a[j * G + mod(k, G)]; for (let i = 0; i < G; i++) { b[j * G + i] = s / n; s += a[j * G + mod(i + rad + 1, G)] - a[j * G + mod(i - rad, G)]; } }
      for (let i = 0; i < G; i++) { let s = 0; for (let k = -rad; k <= rad; k++) s += b[mod(k, G) * G + i]; for (let j = 0; j < G; j++) { a[j * G + i] = s / n; s += b[mod(j + rad + 1, G) * G + i] - b[mod(j - rad, G) * G + i]; } }
    }
    return a;
  };
  const rebond = flou(R, Math.max(1, Math.round(1.5 / rb)), 2), direct = flou(R, 1, 1);
  for (let k = 0; k < G * G; k++) R[k] = direct[k] * 0.8 + rebond[k] * 0.34;
  // occlusion ambiante : proximité des murs (coins plus sombres)
  const rad = Math.max(1, Math.round(0.9 / rb));
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    let w = 0, t = 0;
    for (let b = -rad; b <= rad; b++) for (let a = -rad; a <= rad; a++) { const p = Math.exp(-(a * a + b * b) / (rad * rad)); t += p; if (occ[mod(j + b, G) * G + mod(i + a, G)]) w += p; }
    Ao[j * G + i] = 1 - 0.75 * Math.min(1, (w / t) * 1.6);
  }
  const ao2 = flou(Ao, 1, 1); Ao.set(ao2);
  // humidité : bruit périodique sur tout le niveau (les taches se répètent avec le niveau)
  const r2 = mulberry32(77), P = 12, lat = new Float32Array(P * P).map(() => r2()), lat2 = new Float32Array(P * 2 * P * 2).map(() => r2());
  const val = (lt, p, u, v) => { const x = u * p, y = v * p, xi = Math.floor(x), yi = Math.floor(y), tx = x - xi, ty = y - yi, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const g = (a, b) => lt[mod(b, p) * p + mod(a, p)]; const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1); return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; };
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    const u = (i + 0.5) / G, v = (j + 0.5) / G, n = val(lat, P, u, v) * 0.68 + val(lat2, P * 2, u, v) * 0.32;
    const cx = Math.floor((i + 0.5) * rb / C), cz = Math.floor((j + 0.5) * rb / C);
    Bw[j * G + i] = Math.min(1, sm(0.6, 0.76, n) * 0.85 + (dansZone(ZONE_NOIRE, cx, cz) ? 0.45 : 0) + (dansZone(ZONE_SALE, cx, cz) ? 0.25 : 0));
  }
  const cuisson = new Uint8Array(G * G * 4);
  for (let k = 0; k < G * G; k++) { cuisson[k * 4] = Math.min(255, R[k] / ECHELLE * 255); cuisson[k * 4 + 1] = Ao[k] * 255; cuisson[k * 4 + 2] = Bw[k] * 255; cuisson[k * 4 + 3] = 255; }

  // niveau de lumière en un point (0 à 1) : sert au bourdonnement et à la carte
  const lumiere = (x, z) => Math.min(1, R[mod(Math.floor(z / rb), G) * G + mod(Math.floor(x / rb), G)] / ECHELLE);

  // déplacements possibles d'une case à l'autre (le clone suit les couloirs)
  const sortiesCase = (x, z) => voisins(x, z);

  return { C, N, W, H, murs, dalles, hW, vW, id, mursPres, ajouterObstacle, cuisson, G, rb, occ, lumiere, sortiesCase, reserve };
}
