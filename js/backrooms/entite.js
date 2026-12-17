/* Multivers Escape · Backrooms — l'entité
   Une créature inventée pour le projet (aucun personnage existant n'est repris) : 2,6 m, maigre à faire peur,
   membres très fins et trop longs, doigts qui pendent presque jusqu'au sol, côtes et vertèbres qui saillent,
   peau noire et humide, petite tête penchée avec une mâchoire béante pleine de dents fines et deux points pâles
   au fond des orbites (on les voit encore dans le noir).
   - Elle rôde dans le niveau dès l'arrivée et revient régulièrement vers le joueur.
   - Elle te repère si elle te voit (17 m avec la lumière ou la lampe torche, 6,5 m dans le noir)
     ou si elle t'entend (course à 11 m, marche à 4,5 m, même derrière un mur).
   - Repéré : elle se fige, tourne la tête vers toi, ouvre la mâchoire… puis court, par à-coups, comme une image qui saute.
   - Plus vite que la marche, moins vite que la course. Sans te voir pendant 6 s, elle abandonne.
   - Si elle t'attrape, update() renvoie 'attrape' : la page te ramène au centre du niveau et l'entité repart loin.
   - etat.peur (0 à 1) : sa présence brouille l'image (parasites VHS) et le son.
   Elle ne bouge pas pendant qu'une fenêtre est ouverte (actif = false). */
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { C, N, W, wrapD, proche, mod } from './niveau.js';

export const ENTITE = { vitRode: 1.15, vitTraque: 4.7, vue: 17, vueNoir: 6.5, ouieCourse: 11, ouieMarche: 4.5, oubli: 6, prise: 0.75, repit: 8, fixe: 0.85 };

/* peau : noire, humide, tendons qui filent le long des membres (couleur, relief et brillance dessinés par le code) */
function texturesPeau(THREE, S = 256){
  let graine = 91;
  const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const grille = (px, py) => { const a = new Float32Array(px * py); for (let i = 0; i < a.length; i++) a[i] = alea(); return { a, px, py }; };
  const val = (g, u, v) => { // bruit lissé qui se répète (u autour du membre, v le long)
    const x = u * g.px, y = v * g.py, xi = Math.floor(x), yi = Math.floor(y), tx = x - xi, ty = y - yi, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const k = (i, j) => g.a[((j % g.py + g.py) % g.py) * g.px + ((i % g.px + g.px) % g.px)];
    const a = k(xi, yi), b = k(xi + 1, yi), c = k(xi, yi + 1), d = k(xi + 1, yi + 1); return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
  const g1 = grille(28, 4), g2 = grille(56, 9), g3 = grille(112, 20), gv = grille(10, 3), gt = grille(40, 40);
  const h = new Float32Array(S * S);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const u = i / S, v = j / S;
    const tendons = val(g1, u, v) * 0.55 + val(g2, u, v) * 0.3 + val(g3, u, v) * 0.15;
    const veine = Math.max(0, 1 - Math.abs(val(gv, u, v) - 0.5) / 0.025);          // fines veines en relief
    h[j * S + i] = tendons * 0.8 + veine * 0.35 + val(gt, u, v) * 0.12;
  }
  const col = new Uint8Array(S * S * 4), nor = new Uint8Array(S * S * 4), rug = new Uint8Array(S * S * 4);
  const H = (i, j) => h[((j + S) % S) * S + ((i + S) % S)];
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const k = (j * S + i) * 4, v = H(i, j), fonce = Math.max(0, Math.min(1, (v - 0.25) * 1.6));
    col[k] = 22 + fonce * 36; col[k + 1] = 19 + fonce * 30; col[k + 2] = 17 + fonce * 25; col[k + 3] = 255;
    const dx = (H(i + 1, j) - H(i - 1, j)) * 3.2, dy = (H(i, j + 1) - H(i, j - 1)) * 3.2, L = Math.hypot(dx, dy, 1);
    nor[k] = (-dx / L * 0.5 + 0.5) * 255; nor[k + 1] = (-dy / L * 0.5 + 0.5) * 255; nor[k + 2] = (1 / L * 0.5 + 0.5) * 255; nor[k + 3] = 255;
    rug[k + 1] = (0.4 + (1 - fonce) * 0.35) * 255; rug[k + 3] = 255;                 // plis plus brillants (humides)
  }
  const tex = (d, srgb) => { const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return { map: tex(col, true), normalMap: tex(nor), roughnessMap: tex(rug) };
}

export function creerEntite({ THREE, scene, nv, sons, reduce }){
  const rnd = Math.random, V3 = THREE.Vector3;

  /* ---------- modèle : chaque partie qui bouge est un seul maillage (pièces fusionnées) ---------- */
  const T = texturesPeau(THREE);
  const peau = new THREE.MeshStandardMaterial({ ...T, color: '#ffffff', roughness: 1, metalness: 0, normalScale: new THREE.Vector2(1.3, 1.3) });
  const os = new THREE.MeshStandardMaterial({ color: '#cfc6ad', roughness: 0.45, emissive: '#2c271d', emissiveIntensity: 0.7 });      // dents et griffes (un peu visibles dans le noir)
  const trou = new THREE.MeshBasicMaterial({ color: '#000000' });
  const lueur = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.7, 1.45) });                                                     // pupilles : plus clair que blanc
  const piece = (geo, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) => geo.applyMatrix4(new THREE.Matrix4().compose(new V3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new V3(...s)));
  const fus = (list, mat = peau) => new THREE.Mesh(mergeGeometries(list.map(g => g.index ? g.toNonIndexed() : g)), mat);
  const cyl = (r0, r1, h, seg = 8) => new THREE.CylinderGeometry(r1, r0, h, seg, 3);   // r0 en bas, r1 en haut
  const sph = (r, a = 12, b = 9) => new THREE.SphereGeometry(r, a, b);
  const cone = (r, h) => new THREE.ConeGeometry(r, h, 5);
  const g = new THREE.Group(), corps = new THREE.Group(); g.add(corps);

  // jambes (hanches à 1,45 m) : cuisses et tibias très fins, genoux et chevilles qui saillent, pieds longs à trois orteils
  const jambes = [-1, 1].map(sd => {
    const hanche = new THREE.Group(); hanche.position.set(sd * 0.085, 1.45, 0); corps.add(hanche);
    hanche.add(fus([piece(cyl(0.024, 0.034, 0.72), { p: [0, -0.36, 0] }), piece(sph(0.04), { p: [0, -0.02, 0], s: [1, 1.2, 1] })]));
    const genou = new THREE.Group(); genou.position.y = -0.72; hanche.add(genou);
    const orteils = [-1, 0, 1].map(k => piece(cyl(0.006, 0.011, 0.11, 5), { p: [k * 0.022, -0.705, 0.2], r: [Math.PI / 2 - 0.1, 0, k * 0.15] }));
    genou.add(fus([piece(sph(0.036), { s: [1, 1.15, 1.2] }), piece(cyl(0.016, 0.025, 0.68), { p: [0, -0.34, 0] }), piece(sph(0.022), { p: [0, -0.68, 0] }),
      piece(sph(0.03), { p: [0, -0.7, 0.07], s: [0.9, 0.45, 3.2] }), ...orteils]));
    return { hanche, genou };
  });
  corps.add(fus([piece(sph(0.085), { p: [0, 1.47, 0], s: [1.4, 0.8, 0.8] }), ...[-1, 1].map(sd => piece(sph(0.03), { p: [sd * 0.1, 1.5, 0.03], s: [1, 0.7, 1.2] }))]));

  // buste : taille de guêpe, cage thoracique, côtes, vertèbres, omoplates, clavicules
  const buste = new THREE.Group(); buste.position.y = 1.47; buste.rotation.x = 0.5; corps.add(buste);
  const cotes = [];
  for (let k = 0; k < 6; k++) { // côtes posées sur la cage, seulement devant et sur les flancs
    const y = 0.44 + k * 0.056, q = Math.sqrt(Math.max(0.08, 1 - ((y - 0.56) / 0.198) ** 2)), rx = 0.15 * q + 0.008, rz = 0.105 * q + 0.008;
    const arc = Math.PI * 0.8, geo = new THREE.TorusGeometry(0.13, 0.0075, 5, 16, arc);
    geo.rotateZ(Math.PI / 2 - arc / 2); geo.rotateX(Math.PI / 2 + 0.2);
    cotes.push(piece(geo, { p: [0, y, 0], s: [rx / 0.13, 1, rz / 0.13] }));
  }
  const vertebres = []; for (let k = 0; k < 12; k++) { const y = 0.03 + k * 0.066, z = -0.07 - Math.sin(Math.min(1, y / 0.55) * Math.PI * 0.5) * 0.045; vertebres.push(piece(sph(0.017, 8, 6), { p: [0, y, z], s: [1.2, 0.8, 1] })); }
  buste.add(fus([
    piece(cyl(0.05, 0.042, 0.34), { p: [0, 0.16, 0] }),
    piece(sph(0.1, 14, 10), { p: [0, 0.33, -0.01], s: [0.85, 1.5, 0.55] }),                                                // ventre creux
    piece(sph(0.15, 18, 14), { p: [0, 0.56, -0.005], s: [1.0, 1.32, 0.7] }),
    ...cotes, ...vertebres,
    piece(cyl(0.012, 0.012, 0.36, 5), { p: [0, 0.57, 0.1], r: [0.1, 0, 0] }),                                              // sternum
    ...[-1, 1].map(sd => piece(sph(0.07), { p: [sd * 0.085, 0.66, -0.085], s: [1, 1.3, 0.35], r: [0.2, 0, sd * 0.2] })),     // omoplates
    ...[-1, 1].map(sd => piece(cyl(0.011, 0.013, 0.2, 5), { p: [sd * 0.1, 0.75, 0.045], r: [0, 0, sd * 1.4] })),            // clavicules
    ...[-1, 1].map(sd => piece(sph(0.036), { p: [sd * 0.2, 0.74, 0] }))                                                    // épaules osseuses
  ]));

  // cou long et cassé vers l'avant, petite tête allongée, orbites creuses, mâchoire qui pend
  const cou = new THREE.Group(); cou.position.set(0, 0.78, 0.02); cou.rotation.x = 0.85; buste.add(cou);
  cou.add(fus([piece(cyl(0.034, 0.024, 0.36), { p: [0, 0.18, 0] }), ...[0, 1, 2, 3].map(k => piece(sph(0.014, 6, 5), { p: [0, 0.05 + k * 0.085, -0.026] }))]));
  const tete = new THREE.Group(); tete.position.y = 0.37; tete.rotation.x = -0.2; tete.scale.set(0.74, 0.84, 0.8); cou.add(tete);
  tete.add(fus([
    piece(sph(0.12, 20, 16), { s: [0.82, 1.3, 1.05] }),
    ...[-1, 1].map(sd => piece(sph(0.032), { p: [sd * 0.062, -0.015, 0.085], s: [1, 0.8, 1] })),          // pommettes
    piece(sph(0.05), { p: [0, 0.075, 0.075], s: [1.5, 0.6, 0.8] })                                          // arcade
  ]));
  tete.add(fus([...[-1, 1].map(sd => piece(sph(0.03), { p: [sd * 0.043, 0.035, 0.1], s: [1, 0.85, 0.55] })), piece(sph(0.05), { p: [0, -0.085, 0.07], s: [0.78, 1.6, 0.6] })], trou));
  tete.add(fus([-1, 1].map(sd => piece(sph(0.0105, 8, 6), { p: [sd * 0.043, 0.032, 0.116] })), lueur));
  tete.add(fus(Array.from({ length: 9 }, (_, k) => { const a = (k / 8 - 0.5) * 2.2; return piece(cone(0.0065, 0.048), { p: [Math.sin(a) * 0.034, -0.035 - (1 - Math.cos(a)) * 0.01, 0.094 - (1 - Math.cos(a)) * 0.02], r: [Math.PI, 0, 0] }); }), os));
  const machoire = new THREE.Group(); machoire.position.set(0, -0.06, 0.02); tete.add(machoire);
  machoire.add(fus([piece(sph(0.05), { p: [0, -0.075, 0.035], s: [0.85, 0.45, 1.05] }), ...[-1, 1].map(sd => piece(cyl(0.01, 0.012, 0.1, 5), { p: [sd * 0.045, -0.04, 0.0], r: [0.5, 0, 0] }))]));
  machoire.add(fus(Array.from({ length: 8 }, (_, k) => { const a = (k / 7 - 0.5) * 2.0; return piece(cone(0.006, 0.044), { p: [Math.sin(a) * 0.03, -0.05, 0.075 - (1 - Math.cos(a)) * 0.02] }); }), os));

  // bras trop longs : épaule, coude, poignet, quatre doigts en deux phalanges et des griffes
  const bras = [-1, 1].map(sd => {
    const epaule = new THREE.Group(); epaule.position.set(sd * 0.2, 0.74, 0); epaule.rotation.z = sd * 0.05; buste.add(epaule);
    epaule.add(fus([piece(cyl(0.02, 0.027, 0.74), { p: [0, -0.37, 0] })]));
    const coude = new THREE.Group(); coude.position.y = -0.74; epaule.add(coude);
    const doigts = [], griffes = [];
    for (let k = 0; k < 4; k++) {
      const x = -0.03 + k * 0.02, l1 = 0.13 + (k === 1 || k === 2 ? 0.02 : 0), l2 = 0.12;
      doigts.push(piece(cyl(0.007, 0.009, l1, 5), { p: [x, -0.84 - l1 / 2, 0.005] }), piece(sph(0.009, 6, 5), { p: [x, -0.84 - l1, 0.005] }),
        piece(cyl(0.005, 0.007, l2, 5), { p: [x, -0.84 - l1 - l2 / 2 + 0.004, 0.022], r: [0.35, 0, 0] }));
      griffes.push(piece(cone(0.005, 0.035), { p: [x, -0.84 - l1 - l2 - 0.008, 0.05], r: [Math.PI + 0.5, 0, 0] }));
    }
    coude.add(fus([piece(sph(0.03), { s: [1, 1.2, 1] }), piece(cyl(0.015, 0.021, 0.76), { p: [0, -0.38, 0] }), piece(sph(0.018), { p: [0, -0.77, 0] }),
      piece(sph(0.032), { p: [0, -0.81, 0], s: [0.75, 1.35, 0.35] }), ...doigts]));
    coude.add(fus(griffes, os));
    return { epaule, coude };
  });

  const ombre = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.4, depthWrite: false }));
  ombre.position.y = 0.012; g.add(ombre);
  scene.add(g);

  /* ---------- état ---------- */
  const etat = { x: 0, z: 0, cx: 0, cz: 0, mode: 'rode', chemin: [], dir: [1, 0], direct: false, directAvant: false, vueT: 0, voitJ: false, lv: false, perdu: 0, dernier: null,
    pause: 0, fixe: 0, pas: 0, souffle: 0, ph: 0, phAff: 0, poseT: 0, cap: 0, repit: 0, flair: 14, vit: 0, tic: 0, clign: 0, peur: 0, regard: 0, d: 99 };
  const centre = (cx, cz) => [cx * C + 1.5, cz * C + 1.5];
  const caseDe = v => mod(Math.floor(v / C), N);
  const sens = (a, b) => Math.sign(wrapD((a - b) * C));

  // la ligne entre l'entité et le joueur traverse-t-elle un mur ?
  function voit(x, z, px, pz, max){
    const dx = wrapD(px - x), dz = wrapD(pz - z), L = Math.hypot(dx, dz); if (L > max) return false;
    const n = Math.ceil(L / (nv.rb * 0.8));
    for (let s = 1; s < n; s++) { const t = s / n; if (nv.occ[mod(Math.floor((z + dz * t) / nv.rb), nv.G) * nv.G + mod(Math.floor((x + dx * t) / nv.rb), nv.G)]) return false; }
    return true;
  }
  // plus court chemin de case en case (le niveau boucle sur lui-même)
  const prev = new Int32Array(N * N);
  function chemin(ax, az, bx, bz){
    prev.fill(-1); const debut = az * N + ax, but = bz * N + bx; prev[debut] = debut;
    const file = [debut]; let h = 0;
    while (h < file.length) { const c = file[h++]; if (c === but) break; for (const [a, b] of nv.sortiesCase(c % N, (c / N) | 0)) { const k = b * N + a; if (prev[k] < 0) { prev[k] = c; file.push(k); } } }
    if (prev[but] < 0) return [];
    const out = []; for (let c = but; c !== debut; c = prev[c]) out.push([c % N, (c / N) | 0]); return out.reverse();
  }
  function auHasard(){
    let best = null, bs = -1e9;
    for (const [a, b] of nv.sortiesCase(etat.cx, etat.cz)) { const s = (sens(a, etat.cx) === etat.dir[0] && sens(b, etat.cz) === etat.dir[1] ? 1.4 : 0) + rnd() * 1.5; if (s > bs) { bs = s; best = [a, b]; } }
    return best;
  }
  // repart loin du joueur (au début, et après l'avoir attrapé)
  function eloigner(px, pz, dmin = 30, dmax = 52){
    for (let essai = 0; essai < 400; essai++) {
      const cx = Math.floor(rnd() * N), cz = Math.floor(rnd() * N), [x, z] = centre(cx, cz), d = Math.hypot(wrapD(x - px), wrapD(z - pz));
      if (d < dmin || d > dmax) continue;
      Object.assign(etat, { x, z, cx, cz, chemin: [], mode: 'rode', direct: false, directAvant: false, voitJ: false, perdu: 0, dernier: null, fixe: 0, pause: 1 + rnd() * 2, flair: 12 + rnd() * 8, peur: 0 });
      return;
    }
  }

  function avancer(dt, J, vit){
    if (etat.direct) {
      const dx = wrapD(J.x - etat.x), dz = wrapD(J.z - etat.z), L = Math.hypot(dx, dz); if (L < 1e-3) return 0;
      const s = Math.min(L, vit * dt); etat.x = mod(etat.x + dx / L * s, W); etat.z = mod(etat.z + dz / L * s, W);
      etat.cap = Math.atan2(dx, dz); etat.cx = caseDe(etat.x); etat.cz = caseDe(etat.z); return s / dt;
    }
    if (!etat.chemin.length) {
      if (etat.mode === 'traque' && etat.dernier) etat.chemin = chemin(etat.cx, etat.cz, caseDe(etat.dernier[0]), caseDe(etat.dernier[1]));
      else if (etat.flair <= 0) { // elle revient rôder près du joueur
        etat.flair = 12 + rnd() * 10;
        etat.chemin = chemin(etat.cx, etat.cz, mod(caseDe(J.x) + Math.round((rnd() - 0.5) * 8), N), mod(caseDe(J.z) + Math.round((rnd() - 0.5) * 8), N)).slice(0, 14);
      }
      if (!etat.chemin.length) { const n = auHasard(); if (n) etat.chemin = [n]; else return 0; }
    }
    const n = etat.chemin[0], [tx, tz] = centre(n[0], n[1]);
    const dx = wrapD(tx - etat.x), dz = wrapD(tz - etat.z), L = Math.hypot(dx, dz);
    if (L < 0.06) { // arrivée au centre d'une case : nouvelle décision
      etat.chemin.shift(); etat.dir = [sens(n[0], etat.cx), sens(n[1], etat.cz)]; etat.cx = n[0]; etat.cz = n[1]; etat.x = tx; etat.z = tz;
      if (etat.mode === 'traque') etat.chemin = [];                       // recalcule le chemin vers le joueur
      else if (rnd() < 0.14) etat.pause = 1 + rnd() * 2.5;
      return 0;
    }
    let s = Math.min(L, vit * dt);
    if (etat.mode === 'traque' && !reduce() && rnd() < dt * 0.9) s = Math.min(L, s + 0.35 + rnd() * 0.3);   // image qui saute : elle avance d'un coup
    etat.x = mod(etat.x + dx / L * s, W); etat.z = mod(etat.z + dz / L * s, W);
    etat.cap = Math.atan2(dx, dz); return Math.min(vit * 1.2, s / dt);
  }

  /* J = { x, z, y, cap, actif, court, bouge, allume, lampe } ; renvoie 'repere', 'perdu', 'attrape' ou null */
  function update(dt, t, J){
    let evt = null;
    const dx = wrapD(J.x - etat.x), dz = wrapD(J.z - etat.z), d = Math.hypot(dx, dz); etat.d = d;
    if (J.actif) {
      etat.repit = Math.max(0, etat.repit - dt); etat.flair -= dt;
      etat.vueT -= dt;
      if (etat.vueT <= 0) {
        etat.vueT = 0.15;
        const portee = J.allume || J.lampe ? ENTITE.vue : ENTITE.vueNoir, ouie = J.court ? ENTITE.ouieCourse : J.bouge ? ENTITE.ouieMarche : 1.6;
        etat.lv = voit(etat.x, etat.z, J.x, J.z, portee);
        etat.voitJ = etat.repit <= 0 && (etat.lv || d < ouie);
        etat.direct = etat.voitJ && etat.lv && d < 4.5;
        if (!etat.direct && etat.directAvant) etat.chemin = [[caseDe(etat.x), caseDe(etat.z)]];   // revient au centre de sa case
        etat.directAvant = etat.direct;
      }
      if (etat.voitJ) { etat.dernier = [J.x, J.z]; etat.perdu = 0; if (etat.mode !== 'traque') { etat.mode = 'traque'; etat.pause = 0; etat.fixe = d > 3 ? ENTITE.fixe : 0; evt = 'repere'; } }
      else if (etat.mode === 'traque') { etat.perdu += dt; if (etat.perdu > ENTITE.oubli) { etat.mode = 'rode'; etat.chemin = []; etat.dernier = null; evt = 'perdu'; } }
      if (etat.repit <= 0 && d < ENTITE.prise && J.y < 1.2) evt = 'attrape';
      const vit = etat.mode === 'traque' ? ENTITE.vitTraque : ENTITE.vitRode;
      if (etat.fixe > 0) { etat.fixe -= dt; etat.vit = 0; }                       // repéré : elle se fige et te regarde
      else if (etat.pause > 0) { etat.pause -= dt; etat.vit = 0; }
      else etat.vit = avancer(dt, J, vit);
      // sons : pas lourds et irréguliers, souffle rauque quand elle chasse
      const ang = Math.atan2(wrapD(etat.x - J.x), wrapD(etat.z - J.z)) - J.cap;
      if (etat.vit > 0.2) { etat.pas += dt * etat.vit; const foulee = etat.mode === 'traque' ? 1.55 + rnd() * 0.3 : 0.85; if (etat.pas > foulee) { etat.pas = 0; if (d < 26) sons.pas(d, ang, etat.mode === 'traque' ? 1.6 : 0.9); } }
      etat.souffle -= dt;
      if (etat.souffle <= 0) { etat.souffle = etat.mode === 'traque' ? 1.0 + rnd() * 0.4 : 3 + rnd() * 4; if (d < (etat.mode === 'traque' ? 22 : 11)) sons.souffle(d, ang, etat.mode === 'traque'); }
      // peur : l'image et le son se brouillent quand elle est proche et visible, ou quand elle chasse
      const cible = etat.mode === 'traque' ? Math.max(0.3, 1 - d / 15) : (etat.lv && d < 10 ? (1 - d / 10) * 0.7 : 0);
      etat.peur += (cible - etat.peur) * Math.min(1, dt * 2.5);
    }

    /* ---------- animation ---------- */
    const chasse = etat.mode === 'traque' && etat.fixe <= 0, m = Math.min(1, etat.vit / 1.1), calme = reduce();
    etat.ph += dt * (chasse ? 6.8 : 2.6) * m;
    // en course, la pose ne change que 12 fois par seconde : un mouvement saccadé, pas naturel
    etat.poseT += dt; const saccade = chasse && !calme;
    if (saccade && etat.poseT < 1 / 12) return place(dt, J, evt);
    etat.poseT = 0; etat.phAff = etat.ph;
    const sw = Math.sin(etat.phAff), amp = chasse ? 0.85 : 0.38;
    jambes[0].hanche.rotation.x = -sw * amp * m; jambes[1].hanche.rotation.x = sw * amp * m;
    jambes[0].genou.rotation.x = Math.max(0, sw) * amp * 1.4 * m + 0.08; jambes[1].genou.rotation.x = Math.max(0, -sw) * amp * 1.4 * m + 0.08;
    const pench = chasse ? 0.78 : etat.fixe > 0 ? 0.3 : 0.5;
    buste.rotation.x += (pench - buste.rotation.x) * (saccade ? 0.6 : Math.min(1, dt * 4));
    // bras : pendent à la verticale quand elle marche, tendus vers toi quand elle court
    cou.rotation.x = 0.85 - (buste.rotation.x - 0.5);                       // la tête reste tendue vers l'avant
    const vertical = -buste.rotation.x, jit = saccade ? (rnd() - 0.5) * 0.35 : 0;
    const bAvant = chasse ? vertical - 1.05 : etat.fixe > 0 ? vertical - 0.4 : vertical - 0.12;
    bras[0].epaule.rotation.x = bAvant + sw * (chasse ? 0.5 : 0.22) * m + jit; bras[1].epaule.rotation.x = bAvant - sw * (chasse ? 0.5 : 0.22) * m - jit;
    bras[0].coude.rotation.x = bras[1].coude.rotation.x = chasse ? -0.5 : -0.28;
    bras[0].epaule.rotation.z = -0.05 - (chasse ? 0.25 : 0); bras[1].epaule.rotation.z = 0.05 + (chasse ? 0.25 : 0);
    corps.position.y = Math.abs(sw) * 0.06 * m;
    corps.position.x = saccade ? (rnd() - 0.5) * 0.05 : 0;
    // tête : penchée de travers, à-coups ; repérée, elle se tourne vers toi et la mâchoire s'ouvre
    etat.tic -= dt; if (etat.tic <= 0) etat.tic = calme ? 1 : 0.5 + rnd() * 2.2;
    const versJ = Math.atan2(wrapD(J.x - etat.x), wrapD(J.z - etat.z)) - g.rotation.y, vj = Math.atan2(Math.sin(versJ), Math.cos(versJ));
    const regard = etat.fixe > 0 || etat.vit < 0.05 ? Math.max(-1.3, Math.min(1.3, vj)) : 0;
    etat.regard += (regard - etat.regard) * Math.min(1, dt * (etat.fixe > 0 ? 18 : 3));
    cou.rotation.y = etat.regard * 0.6; tete.rotation.y = etat.regard * 0.4;
    tete.rotation.z = calme ? 0.45 : 0.45 + (etat.tic < 0.16 ? Math.sin(t * 45) * 0.4 : 0) + (saccade ? (rnd() - 0.5) * 0.2 : 0);
    const ouvre = etat.fixe > 0 || chasse ? 0.65 + (saccade ? rnd() * 0.15 : 0) : 0.25 + Math.max(0, Math.sin(t * 0.8)) * 0.08;
    machoire.rotation.x += (ouvre - machoire.rotation.x) * Math.min(1, dt * 10);
    return place(dt, J, evt);
  }
  function place(dt, J, evt){
    const chasse = etat.mode === 'traque';
    const cap = etat.vit < 0.05 && etat.fixe <= 0 ? Math.atan2(wrapD(J.x - etat.x), wrapD(J.z - etat.z)) : etat.cap;
    let dc = cap - g.rotation.y; dc = Math.atan2(Math.sin(dc), Math.cos(dc)); g.rotation.y += dc * Math.min(1, dt * (chasse ? 12 : 3));
    g.position.set(proche(etat.x, J.x), 0, proche(etat.z, J.z));
    // parasite : quand elle chasse, elle disparaît parfois une fraction de seconde
    if (chasse && !reduce() && J.actif && rnd() < dt * 1.2) etat.clign = 0.05 + rnd() * 0.06;
    etat.clign = Math.max(0, etat.clign - dt); g.visible = etat.clign <= 0;
    return evt;
  }
  return { g, etat, update, eloigner };
}
