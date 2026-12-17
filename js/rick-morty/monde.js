/* Multivers Escape · Rick & Morty — le monde
   Deux lieux dans la même scène, reliés par la soucoupe :
   - le GARAGE et son allée, un fragment de banlieue qui flotte dans un vide étoilé hors du temps, entouré de chats
     qui dérivent : montants de bois apparents, néons, établi encombré, écrans cathodiques, tableau blanc sur pieds
     (schéma inventé de lignes temporelles qui se dédoublent), étagère et sa guirlande (objet-portail), rangements,
     grande porte ouverte sur le vide ; la soucoupe garée sur l'allée fissurée ;
   - la DIMENSION 35-C (x ≈ 600) : ciel jaune, nuages verts, plateau de roche ocre où se pose la soucoupe, rochers à
     œil, bottes posées au bord de la falaise, chemin balisé sur la paroi, bosquet de Méga-Arbres violets aux fruits roses.
   - en mode « Beaucoup d'anecdotes », le POINT PRIVÉ (x ≈ -600) : une clairière de nuit (ruisseau, cristaux, aurores,
     toilettes en plein air), construite seulement au premier voyage (prive.js, chargé à la demande).
   L'objet-portail est un lanceur de portails posé sur un rocher plat au pied de la falaise de 35-C, juste après la descente
   par la paroi ; la guirlande de l'étagère du garage n'est plus qu'un décor. Le cockpit reçoit un autoradio et un écran de navigation.
   La soucoupe (coque + cockpit) est un seul groupe qu'on déplace d'un lieu à l'autre.
   Tout est dessiné par l'équipe : aucun logo, personnage, image ni décor repris de la série. */
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { creerPhysique, creerBatisseur, cel, serie } from './batisseur.js';
import { MOTIF as MO } from './textures.js';

export const X35 = 600;          // origine de la dimension 35-C
export const PLATEAU = 16;       // hauteur du plateau d'atterrissage
export const XPRIVE = -600;      // origine du Point privé (voir prive.js)
export const LIEUX = {
  garage: { x: 9.4, y: 0, z: 0, yaw: Math.PI },     // garée le nez vers le garage
  c35: { x: 594, y: PLATEAU, z: -2, yaw: 0 },
  prive: { x: XPRIVE - 6, y: 0, z: 4.5, yaw: 0.7 }   // dans la clairière, le nez vers les toilettes
};
export const zoneDe = x => x > 300 ? 'c35' : x < -300 ? 'prive' : 'garage';

export function creerMonde({ THREE, scene, Q, T }){
  const V3 = THREE.Vector3, PI = Math.PI;
  const ombres = Q !== 'performance';
  const phys = creerPhysique();
  const B = creerBatisseur(THREE, T, phys, { motifs: T.motifs });
  const { boite, cyl, sphere, tore, panneau, solide, forme } = B;
  const D = {};                       // objets animés ou à retrouver (pour main.js)
  const at = {};                      // positions des points d'anecdote (par modèle)
  const matCel = c => serie(THREE, new THREE.MeshLambertMaterial({ color: c }), T);
  let graine = 5; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const entre = (a, b) => a + alea() * (b - a);

  /* ---------- outils : polygones dentelés, extrusions, contours gonflés ---------- */
  function dentele(pts, pas, amp){
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[(i + 1) % pts.length], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / pas)), nx = -(bz - az) / L, nz = (bx - ax) / L;
      for (let k = 0; k < n; k++) { const t = k / n, j = k === 0 ? 0 : (alea() - 0.5) * 2 * amp; out.push([ax + (bx - ax) * t + nx * j, az + (bz - az) * t + nz * j]); }
    }
    return out;
  }
  const forme2D = pts => new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  function extrusion(pts, y0, h){ const g = new THREE.ExtrudeGeometry(forme2D(pts), { depth: h, bevelEnabled: false, curveSegments: 4 }).rotateX(-PI / 2).translate(0, y0, 0); g.clearGroups(); return g; }
  // copie gonflée le long des normales (sommets fusionnés) : le trait de contour des formes libres
  function gonfler(geo, ep){
    const p = geo.attributes.position, idx = geo.index, cle = new Map(), id = new Int32Array(p.count), uniques = [];
    for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`; let u = cle.get(k); if (u === undefined) { u = uniques.length; cle.set(k, u); uniques.push(i); } id[i] = u; }
    const acc = new Float32Array(uniques.length * 3), a = new V3(), b = new V3(), c = new V3(), n = new V3();
    const nTri = idx ? idx.count / 3 : p.count / 3, sommet = k => idx ? idx.getX(k) : k;
    for (let t = 0; t < nTri; t++) { const i0 = sommet(t * 3), i1 = sommet(t * 3 + 1), i2 = sommet(t * 3 + 2); a.fromBufferAttribute(p, i0); b.fromBufferAttribute(p, i1); c.fromBufferAttribute(p, i2); n.subVectors(c, b).cross(a.clone().sub(b)); const l = n.length(); if (l < 1e-9) continue; n.divideScalar(l);
      for (const i of [i0, i1, i2]) { const u = id[i]; acc[u * 3] += n.x; acc[u * 3 + 1] += n.y; acc[u * 3 + 2] += n.z; } }
    const g = new THREE.BufferGeometry(), pos = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const u = id[i]; n.set(acc[u * 3], acc[u * 3 + 1], acc[u * 3 + 2]).normalize(); pos[i * 3] = p.getX(i) + n.x * ep; pos[i * 3 + 1] = p.getY(i) + n.y * ep; pos[i * 3 + 2] = p.getZ(i) + n.z * ep; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (idx) g.setIndex(idx.clone()); return g;
  }
  const libre = (geo, c, o = {}) => { geo.clearGroups && geo.clearGroups(); forme(geo, c, { motif: o.motif || 0, kind: o.kind, contour: o.ep === 0 ? null : gonfler(geo, o.ep || 0.03) }); };
  // dessous rocheux d'un fragment flottant : anneaux qui se resserrent vers une pointe
  function dessous(pts, y0, prof, cx, cz){
    const N = pts.length, R = 5, pos = [], ind = [];
    for (let k = 0; k <= R; k++) { const t = k / R, s = (1 - t) ** 1.25;
      for (let i = 0; i < N; i++) { const [x, z] = pts[i], j = k === 0 || k === R ? 0 : (alea() - 0.5) * 1.1; pos.push(cx + (x - cx) * s + j, y0 - prof * (t ** 0.9) + (k ? (alea() - 0.5) * 0.6 : 0), cz + (z - cz) * s + j); } }
    pos.push(cx, y0 - prof - 0.8, cz);
    for (let k = 0; k < R; k++) for (let i = 0; i < N; i++) { const a = k * N + i, b = k * N + (i + 1) % N, c = (k + 1) * N + i, d = (k + 1) * N + (i + 1) % N; ind.push(a, c, b, b, c, d); }
    const pointe = (R + 1) * N; for (let i = 0; i < N; i++) ind.push(R * N + i, pointe, R * N + (i + 1) % N);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ind); g.computeVertexNormals(); return g;
  }
  const tube = (pts, r, c, o = {}) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V3(...p))), o.seg || 24, r, o.rs || 6, false); forme(g, c, { motif: o.motif || 0, kind: o.kind, contour: o.contour ? gonfler(g, o.contour) : null }); };
  // câble qui pend entre deux points
  const cable = (a, b, flèche, r, c) => { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * PI) * flèche, a[2] + (b[2] - a[2]) * t]); } tube(pts, r, c, { seg: 16, rs: 5 }); };

  /* ---------- balises : badge et, dehors, colonne de lumière ---------- */
  const texBadge = { anecdote: T.badge('anecdote'), fait: T.badge('fait'), portail: T.badge('portail'), action: T.badge('action') };
  const geoFaisceau = new THREE.CylinderGeometry(0.45, 0.45, 30, 12, 1, true).translate(0, 15, 0);
  { const uv = geoFaisceau.attributes.uv, n = uv.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = uv.getY(i); geoFaisceau.setAttribute('k', new THREE.BufferAttribute(a, 1)); }
  const matFaisceau = c => new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(c) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    vertexShader: 'attribute float k; varying float vK; varying float vD; void main(){ vK = k; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 c; varying float vK; varying float vD; void main(){ float a = 0.7 * (1.0 - vK * 0.85) * smoothstep(6.0, 16.0, vD); if (a < 0.01) discard; gl_FragColor = vec4(mix(c, vec3(1.0), 0.25 * (1.0 - vK)), a); }' });
  function balise(type, x, y, z, couleur, { colonne = true, taille = 1.1 } = {}){
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBadge[type], transparent: true, depthWrite: false, fog: false })); s.scale.set(taille, taille, 1); s.position.set(x, y, z); s.renderOrder = 6; scene.add(s);
    const f = new THREE.Mesh(geoFaisceau, matFaisceau(couleur)); f.renderOrder = 5; f.position.set(x, y + 0.55, z); f.visible = colonne; scene.add(f);
    s.userData = { y0: y, faisceau: f, type, colonne }; return s;
  }
  function repere(x, y, z, o){ return balise('anecdote', x, y, z, '#F9D85A', o); }
  function marquer(s, fait){ s.material.map = texBadge[fait ? 'fait' : 'anecdote']; s.material.needsUpdate = true; s.userData.faisceau.visible = !fait && s.userData.colonne; }

  /* =====================================================================
     LE GARAGE (intérieur x -5 → 4,6 ; z -3,9 → 3,9 ; plafond à 2,9 m)
     ===================================================================== */
  const BETON = '#a29d91', OSB = '#c59b60', MONTANT = '#dcb77e', BARDAGE = '#d8c9a2', BOISERIE = '#efe9da', TOIT = '#6d625b', HERBE = '#7c9f45';
  const GX0 = -5, GX1 = 4.6, GZ0 = -3.9, GZ1 = 3.9, GH = 2.9, PORTE = { z0: -2.7, z1: 2.7, h: 2.45 }, MAISON = { x0: -3.85, x1: -2.95 };
  B.lot('garage');
  // dalle de béton (taches d'huile et siphon)
  boite((GX0 + GX1) / 2, -0.3, 0, GX1 - GX0, 0.3, GZ1 - GZ0, BETON, { contour: false, motif: MO.beton, solide: true, arr: 0 });
  for (const [x, z, r] of [[1.2, 0.6, 0.55], [2.0, -0.3, 0.35], [-1.6, 1.4, 0.4], [6.6, 0.4, 0.7], [8.6, -1.6, 0.5], [10.6, 1.2, 0.6]]) { const g = new THREE.CircleGeometry(r, 18).rotateX(-PI / 2); g.scale(1, 1, 0.7 + alea() * 0.5); g.translate(x, 0.006, z); forme(g, '#6d6a63', { motif: MO.beton }); }
  cyl(-0.4, 0, 0.4, 0.12, 0.12, 0.008, '#4b4a46', { contour: false, seg: 14 });

  B.lot('plafond-murs');   // murs, plafond et toit : ne projettent pas d'ombre (sinon tout le garage serait dans le noir)
  // mur : coque extérieure (bardage) + panneau intérieur d'OSB
  function mur(x0, x1, z0, z1, y0, y1, int){
    boite((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, BARDAGE, { motif: MO.bardage, solide: true, arr: 0, ep: 0.03 });
    if (int) { const [a, b, c, d] = int; boite((a + b) / 2, y0, (c + d) / 2, b - a, y1 - y0, d - c, OSB, { motif: MO.osb, contour: false, arr: 0 }); }
  }
  // nord (porte de la maison), ouest, sud, est (grande porte)
  mur(GX0 - 0.2, MAISON.x0, GZ0 - 0.2, GZ0, 0, 3.0, [GX0, MAISON.x0, GZ0, GZ0 + 0.025]);
  mur(MAISON.x1, GX1 + 0.2, GZ0 - 0.2, GZ0, 0, 3.0, [MAISON.x1, GX1, GZ0, GZ0 + 0.025]);
  mur(MAISON.x0, MAISON.x1, GZ0 - 0.2, GZ0, 2.05, 3.0, [MAISON.x0, MAISON.x1, GZ0, GZ0 + 0.025]);
  mur(GX0 - 0.2, GX0, GZ0, GZ1, 0, 3.0, [GX0, GX0 + 0.025, GZ0, GZ1]);
  mur(GX0 - 0.2, GX1 + 0.2, GZ1, GZ1 + 0.2, 0, 3.0, [GX0, GX1, GZ1 - 0.025, GZ1]);
  mur(GX1, GX1 + 0.2, GZ0, PORTE.z0, 0, 3.0, [GX1 - 0.025, GX1, GZ0, PORTE.z0]);
  mur(GX1, GX1 + 0.2, PORTE.z1, GZ1, 0, 3.0, [GX1 - 0.025, GX1, PORTE.z1, GZ1]);
  mur(GX1, GX1 + 0.2, PORTE.z0, PORTE.z1, PORTE.h, 3.0, [GX1 - 0.025, GX1, PORTE.z0, PORTE.z1]);
  // montants apparents (tous les 60 cm), lisses haute et basse, entretoises
  const montantsLe = (axe, fixe, a0, a1, sens, trous = []) => {
    for (let a = a0 + 0.02; a <= a1 - 0.02; a += 0.6) { if (trous.some(([t0, t1]) => a > t0 - 0.05 && a < t1 + 0.05)) continue;
      if (axe === 'x') boite(a, 0.04, fixe + sens * 0.07, 0.045, 2.82, 0.09, MONTANT, { motif: MO.bois, arr: 0.005, ep: 0.012 });
      else boite(fixe + sens * 0.07, 0.04, a, 0.09, 2.82, 0.045, MONTANT, { motif: MO.bois, arr: 0.005, ep: 0.012 }); }
    for (const y of [0, 2.86]) { if (axe === 'x') boite((a0 + a1) / 2, y, fixe + sens * 0.07, a1 - a0, 0.04, 0.09, MONTANT, { motif: MO.bois, arr: 0, ep: 0.012 }); else boite(fixe + sens * 0.07, y, (a0 + a1) / 2, 0.09, 0.04, a1 - a0, MONTANT, { motif: MO.bois, arr: 0, ep: 0.012 }); }
    for (let a = a0 + 0.32; a < a1 - 0.3; a += 1.2) { if (trous.some(([t0, t1]) => a > t0 - 0.4 && a < t1 + 0.4)) continue; if (axe === 'x') boite(a, 1.22, fixe + sens * 0.07, 0.56, 0.09, 0.09, MONTANT, { motif: MO.bois, arr: 0, ep: 0.012 }); else boite(fixe + sens * 0.07, 1.22, a, 0.09, 0.09, 0.56, MONTANT, { motif: MO.bois, arr: 0, ep: 0.012 }); }
  };
  montantsLe('x', GZ0 + 0.025, GX0, GX1, 1, [[MAISON.x0, MAISON.x1]]);
  montantsLe('x', GZ1 - 0.025, GX0, GX1, -1);
  montantsLe('z', GX0 + 0.025, GZ0, GZ1, 1);
  montantsLe('z', GX1 - 0.025, GZ0, PORTE.z0, -1); montantsLe('z', GX1 - 0.025, PORTE.z1, GZ1, -1);
  // porte de la maison (fermée), encadrement, marche, interrupteur
  boite((MAISON.x0 + MAISON.x1) / 2, 0.17, GZ0 + 0.05, MAISON.x1 - MAISON.x0 - 0.04, 1.86, 0.05, '#e6dfcd', { motif: MO.enduit, arr: 0.01 });
  for (const [x, y] of [[-3.65, 0.5], [-3.65, 1.25], [-3.15, 0.5], [-3.15, 1.25]]) boite(x, y, GZ0 + 0.08, 0.34, 0.6, 0.012, '#ddd5c1', { arr: 0.005, ep: 0.008 });
  for (const [x0, x1, y0, y1] of [[MAISON.x0 - 0.08, MAISON.x0, 0, 2.12], [MAISON.x1, MAISON.x1 + 0.08, 0, 2.12], [MAISON.x0 - 0.08, MAISON.x1 + 0.08, 2.04, 2.12]]) boite((x0 + x1) / 2, y0, GZ0 + 0.06, x1 - x0, y1 - y0, 0.05, BOISERIE, { arr: 0.01 });
  sphere(-3.08, 1.02, GZ0 + 0.13, 0.04, '#c7a24a', { seg: 10 });
  boite(-3.4, 0, GZ0 + 0.35, 1.2, 0.17, 0.5, '#8f8a80', { motif: MO.beton, solide: true, arr: 0.02 });
  boite(-2.55, 1.15, GZ0 + 0.04, 0.08, 0.12, 0.02, '#efe9da', { arr: 0.01, ep: 0.008 });
  // plafond (OSB), solives, toit à deux pans, pignon
  boite((GX0 + GX1) / 2, GH, 0, GX1 - GX0 + 0.4, 0.05, GZ1 - GZ0 + 0.4, OSB, { motif: MO.osb, contour: false, arr: 0 });
  solide(GX0, GX1, GH - 0.14, 3.1, GZ0, GZ1, { sol: false });
  for (let x = GX0 + 0.3; x < GX1; x += 0.6) boite(x, GH - 0.14, 0, 0.045, 0.14, GZ1 - GZ0, MONTANT, { motif: MO.bois, arr: 0, ep: 0.012 });
  { const larg = (GZ1 - GZ0) / 2 + 0.6, haut = 1.5, pente = Math.atan2(haut, larg), L = Math.hypot(larg, haut);
    for (const s of [-1, 1]) boite((GX0 + GX1) / 2, 3.0 + haut / 2 - 0.08, s * larg / 2, GX1 - GX0 + 0.9, 0.14, L, TOIT, { rx: s * pente, motif: MO.bardeaux, arr: 0.02, ep: 0.04 });
    boite((GX0 + GX1) / 2, 3.0 + haut - 0.02, 0, GX1 - GX0 + 0.95, 0.12, 0.3, '#5a514b', { arr: 0.03, ep: 0.03 });
    const tri = new THREE.Shape([new THREE.Vector2(-larg + 0.6, 0), new THREE.Vector2(larg - 0.6, 0), new THREE.Vector2(0, haut - 0.05)]);
    for (const x of [GX0 - 0.2, GX1]) { const g = new THREE.ExtrudeGeometry(tri, { depth: 0.2, bevelEnabled: false }).rotateY(PI / 2).translate(x, 3.0, 0); g.clearGroups(); libre(g, BARDAGE, { motif: MO.bardage, ep: 0.02 }); }
    // gouttières
    for (const s of [-1, 1]) cyl((GX0 + GX1) / 2, 3.0 - (GX1 - GX0 + 0.8) / 2, s * (larg + 0.05), 0.07, 0.07, GX1 - GX0 + 0.8, '#d9d3c4', { rz: PI / 2, seg: 8, ep: 0.015 });
    cyl(GX1 + 0.32, 0, GZ1 + 0.4, 0.05, 0.05, 3.0, '#d9d3c4', { seg: 8, ep: 0.015 });
  }
  // façade côté allée : encadrement blanc de la grande porte, applique
  for (const [z0, z1, y0, y1] of [[PORTE.z0 - 0.12, PORTE.z0, 0, PORTE.h + 0.12], [PORTE.z1, PORTE.z1 + 0.12, 0, PORTE.h + 0.12], [PORTE.z0 - 0.12, PORTE.z1 + 0.12, PORTE.h, PORTE.h + 0.12]]) boite(GX1 + 0.24, y0, (z0 + z1) / 2, 0.06, y1 - y0, z1 - z0, BOISERIE, { arr: 0.01 });
  boite(GX1 + 0.27, 2.62, -3.25, 0.1, 0.3, 0.2, '#2b3437', { arr: 0.02 }); boite(GX1 + 0.32, 2.66, -3.25, 0.05, 0.2, 0.14, '#fff0b8', { kind: 'lum', contour: false });

  // la maison attenante (au nord) : un bout de pavillon arraché avec le garage
  { const x0 = -6.6, x1 = 3.0, z0 = -9.6, z1 = -4.1, h = 5.4;
    boite((x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, h, z1 - z0, '#d3c49c', { motif: MO.bardage, solide: true, arr: 0, ep: 0.04 });
    const larg = (z1 - z0) / 2 + 0.5, haut = 2.0, pente = Math.atan2(haut, larg), L = Math.hypot(larg, haut);
    for (const s of [-1, 1]) boite((x0 + x1) / 2, h + haut / 2 - 0.1, (z0 + z1) / 2 + s * larg / 2, x1 - x0 + 0.8, 0.16, L, TOIT, { rx: s * pente, motif: MO.bardeaux, arr: 0.02, ep: 0.04 });
    const tri = new THREE.Shape([new THREE.Vector2(-larg + 0.5, 0), new THREE.Vector2(larg - 0.5, 0), new THREE.Vector2(0, haut - 0.08)]);
    for (const x of [x0, x1 - 0.2]) { const g = new THREE.ExtrudeGeometry(tri, { depth: 0.2, bevelEnabled: false }).rotateY(PI / 2).translate(x, h, (z0 + z1) / 2); g.clearGroups(); libre(g, '#d3c49c', { motif: MO.bardage, ep: 0.02 }); }
    // fenêtres allumées (façade est et sud)
    const fenetre = (x, y, z, ry, w = 1.1, hh = 1.2) => { const ax = Math.cos(ry), az = -Math.sin(ry);
      boite(x, y - 0.06, z, ry ? 0.12 : w + 0.2, hh + 0.12, ry ? w + 0.2 : 0.12, BOISERIE, { arr: 0.01 });
      boite(x + (ry ? 0.04 : 0), y, z + (ry ? 0 : 0.04), ry ? 0.06 : w, hh, ry ? w : 0.06, '#ffd98a', { kind: 'lum', contour: false });
      boite(x + (ry ? 0.08 : 0), y, z + (ry ? 0 : 0.08), ry ? 0.03 : 0.05, hh, ry ? 0.05 : 0.03, BOISERIE, { arr: 0, contour: false });
      boite(x + (ry ? 0.08 : 0), y + hh / 2, z + (ry ? 0 : 0.08), ry ? 0.03 : w, 0.05, ry ? w : 0.03, BOISERIE, { arr: 0, contour: false }); void ax; void az; };
    fenetre(x1 + 0.02, 0.95, -6.0, PI / 2); fenetre(x1 + 0.02, 3.4, -6.0, PI / 2); fenetre(x1 + 0.02, 3.4, -8.3, PI / 2);
    fenetre(-6.0, 3.4, z1 + 0.02, 0, 0.9, 1.0);
    boite(x1 + 0.02, 0, -8.2, 0.14, 2.2, 1.1, '#7a4a3a', { arr: 0.02 }); sphere(x1 + 0.13, 1.05, -7.8, 0.04, '#c7a24a', { seg: 8 });
    for (const [x, z, r] of [[x1 + 0.7, -5.0, 0.55], [x1 + 0.6, -6.9, 0.45], [x1 + 0.8, -9.2, 0.6]]) sphere(x, r * 0.8, z, r, '#4f7a35', { sy: 0.85, seg: 12, motif: MO.mousse });
  }

  // pelouses, allée fissurée, trottoir, boîte aux lettres
  const pelouse = (x0, x1, z0, z1) => boite((x0 + x1) / 2, -0.25, (z0 + z1) / 2, x1 - x0, 0.25, z1 - z0, HERBE, { contour: false, motif: MO.mousse, solide: true, arr: 0 });
  pelouse(3.0, 13.6, -6.0, -4.1); pelouse(-6.8, 13.6, 4.1, 6.0); pelouse(-6.8, GX0 - 0.2, -4.1, 4.1);
  boite(9.1, -0.3, 0, 9.0, 0.3, 8.2, '#5d5f60', { contour: false, motif: MO.asphalte, solide: true, arr: 0 });
  boite(13.0, -0.28, 0, 1.3, 0.32, 12.0, '#b9b4a8', { contour: false, motif: MO.beton, solide: true, arr: 0 });
  for (let z = -5.5; z < 6; z += 1.4) boite(13.0, 0.04, z, 1.3, 0.004, 0.03, '#8a867c', { contour: false, arr: 0 });
  cyl(12.9, 0, -5.2, 0.05, 0.05, 1.05, '#5a4a3a', { seg: 6 }); boite(12.9, 1.05, -5.2, 0.5, 0.26, 0.24, '#3d5f8a', { arr: 0.08 }); boite(13.1, 1.2, -5.12, 0.04, 0.2, 0.03, '#c0392b', { arr: 0 });
  // bords du fragment : murets invisibles (on ne tombe pas dans le vide)
  solide(-7.2, -6.8, -1, 2, -4.2, 6.4); solide(-7.2, 14.0, -1, 2, 6.0, 6.4); solide(13.6, 14.0, -1, 2, -6.4, 6.4); solide(3.0, 14.0, -1, 2, -6.4, -6.0);

  // la grande porte sectionnelle repliée sous le plafond, rails, moteur
  boite(GX1 - 1.3, 2.46, 0, 2.5, 0.05, PORTE.z1 - PORTE.z0 + 0.1, '#ddd6c5', { motif: MO.bardage, arr: 0.01, ep: 0.015 });
  for (let i = 0; i < 4; i++) boite(GX1 - 2.45 + i * 0.62, 2.43, 0, 0.03, 0.03, PORTE.z1 - PORTE.z0, '#b9b2a2', { arr: 0, contour: false });
  for (const z of [PORTE.z0 - 0.04, PORTE.z1 + 0.04]) { boite(GX1 - 0.04, 0, z, 0.05, 2.5, 0.05, '#8b9192', { arr: 0, ep: 0.012 }); boite(GX1 - 1.4, 2.5, z, 2.8, 0.05, 0.05, '#8b9192', { arr: 0, ep: 0.012 }); }
  boite(0.9, 2.58, 0, 0.5, 0.2, 0.4, '#d5d1c4', { arr: 0.03, ep: 0.015 }); boite(2.6, 2.7, 0, 3.4, 0.04, 0.08, '#8b9192', { arr: 0, ep: 0.01 });
  cable([0.9, 2.62, 0.18], [-0.3, 2.76, 0.6], 0.12, 0.012, '#1d1f22');

  // néons (deux réglettes) : tubes à part, pour l'ambiance « éclairage de secours »
  const geoTubes = [];
  for (const x of [-2.0, 1.8]) { boite(x, 2.66, 0.4, 1.3, 0.06, 0.26, '#e8e6dc', { arr: 0.01, ep: 0.012 }); for (const dz of [-0.06, 0.06]) geoTubes.push(new THREE.CylinderGeometry(0.022, 0.022, 1.2, 8).rotateZ(PI / 2).translate(x, 2.63, 0.4 + dz)); cable([x - 0.5, 2.72, 0.4], [x - 0.5, 2.88, 0.4], 0, 0.006, '#777'); cable([x + 0.5, 2.72, 0.4], [x + 0.5, 2.88, 0.4], 0, 0.006, '#777'); }
  const parLieu = { garage: [], c35: [], prive: [] };
  const matTubes = new THREE.MeshBasicMaterial({ color: '#fffbe8', fog: false });
  for (const g of geoTubes) { const m = new THREE.Mesh(g, matTubes); scene.add(m); parLieu.garage.push(m); }
  // lampe de secours rouge au-dessus de la porte de la maison
  B.lot('garage');
  boite(-3.4, 2.3, GZ0 + 0.1, 0.32, 0.16, 0.16, '#2b3437', { arr: 0.02 });
  const matSecours = new THREE.MeshBasicMaterial({ color: '#5a1a14', fog: false });
  { const m = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.04), matSecours); m.position.set(-3.4, 2.38, GZ0 + 0.19); scene.add(m); parLieu.garage.push(m); }
  const lampeSecours = new THREE.PointLight('#ff3a2a', 0, 14, 1.6); lampeSecours.position.set(-2.4, 2.2, -2.6); scene.add(lampeSecours);

  /* ----- l'établi au milieu du garage, et le tableau blanc sur pieds derrière ----- */
  const EX0 = -1.4, EX1 = 2.4, EZ0 = -2.5, EZ1 = -1.7, EH = 0.95, EX = (EX0 + EX1) / 2, EZ = (EZ0 + EZ1) / 2;
  boite(EX, EH - 0.06, EZ, EX1 - EX0, 0.06, EZ1 - EZ0, '#a87b47', { motif: MO.bois, arr: 0.01 });
  for (const [x, z] of [[EX0 + 0.06, EZ0 + 0.06], [EX1 - 0.06, EZ0 + 0.06], [EX0 + 0.06, EZ1 - 0.06], [EX1 - 0.06, EZ1 - 0.06]]) boite(x, 0, z, 0.08, EH - 0.06, 0.08, '#8a6238', { motif: MO.bois, arr: 0.005 });
  boite(EX, 0.22, EZ, EX1 - EX0 - 0.12, 0.03, EZ1 - EZ0 - 0.1, '#b78c58', { motif: MO.osb, arr: 0 });
  solide(EX0 - 0.05, EX1 + 0.05, 0, EH, EZ0 - 0.05, EZ1 + 0.05);
  // sous l'établi : caisses, bidon, rallonge
  boite(-0.9, 0.25, -2.1, 0.5, 0.3, 0.4, '#c79a5e', { motif: MO.carton, arr: 0.01 }); boite(0.1, 0.25, -2.15, 0.36, 0.42, 0.3, '#b83a2e', { motif: MO.tole, arr: 0.03 });
  cyl(1.5, 0.25, -2.1, 0.15, 0.15, 0.34, '#2f6f3a', { seg: 12, motif: MO.plastique }); tore(2.0, 0.3, -2.05, 0.13, 0.035, '#e0a020', { rx: PI / 2, seg: 16 });
  // écrans cathodiques (face à l'avant de l'établi)
  const crt = (x, z, w, h, id, y = EH) => { boite(x, y, z, w, h, 0.42, '#cbc2a8', { motif: MO.plastique, arr: 0.04 }); boite(x, y + h * 0.1, z - 0.24, w * 0.7, h * 0.7, 0.12, '#b8af96', { motif: MO.plastique, arr: 0.03 }); panneau(id, x, y + h * 0.53, z + 0.215, w * 0.8, h * 0.68, 0); };
  crt(-0.95, -2.25, 0.46, 0.4, 'crt1'); crt(-0.35, -2.28, 0.42, 0.36, 'crt3'); crt(-0.66, -2.3, 0.38, 0.32, 'crt2', EH + 0.4);
  cable([-0.95, 1.05, -2.47], [-1.2, 0.05, -2.9], 0.05, 0.012, '#1d1f22'); cable([-0.35, 1.05, -2.5], [-1.1, 0.03, -3.4], 0.1, 0.012, '#2a2a2a'); cable([-0.66, 1.4, -2.5], [-1.3, 0.04, -3.1], 0.06, 0.01, '#1d1f22');
  cable([-1.25, 0.02, -3.0], [-4.9, 0.05, -1.0], 0.0, 0.012, '#1d1f22');
  // lampe d'architecte
  cyl(1.05, EH, -2.3, 0.1, 0.12, 0.04, '#2b3437', { seg: 12 }); boite(1.05, EH, -2.3, 0.025, 0.5, 0.025, '#2b3437', { rz: 0.35, arr: 0 }); boite(1.18, EH + 0.45, -2.3, 0.025, 0.45, 0.025, '#2b3437', { rz: -1.1, arr: 0 });
  cyl(1.55, EH + 0.5, -2.3, 0.04, 0.13, 0.17, '#c94b3c', { rz: -0.7, seg: 12 }); sphere(1.6, EH + 0.46, -2.3, 0.05, '#fff6c8', { kind: 'lum', contour: false, seg: 8 });
  // étau, fer à souder, appareil démonté, fioles de liquide vert, tasse, papiers, outils
  boite(2.25, EH, -1.85, 0.16, 0.1, 0.24, '#5b6f78', { motif: MO.tole, arr: 0.02 }); boite(2.25, EH + 0.1, -1.8, 0.14, 0.12, 0.08, '#5b6f78', { arr: 0.02 }); boite(2.25, EH + 0.1, -1.92, 0.14, 0.12, 0.05, '#5b6f78', { arr: 0.02 }); cyl(2.25, EH - 0.03, -1.72, 0.012, 0.012, 0.3, '#9aa3a6', { rx: PI / 2, seg: 6 });
  cyl(0.3, EH, -1.95, 0.06, 0.07, 0.04, '#2b3437', { seg: 10 }); tore(0.3, EH + 0.09, -1.95, 0.05, 0.008, '#9aa3a6', { seg: 12, contour: false }); cyl(0.38, EH + 0.06, -1.95, 0.012, 0.012, 0.24, '#c94b3c', { rz: 1.1, seg: 6 });
  boite(0.1, EH, -2.25, 0.4, 0.12, 0.3, '#3f4a4d', { motif: MO.tole, arr: 0.01 }); boite(0.1, EH + 0.12, -2.25, 0.36, 0.02, 0.26, '#2f8f46', { arr: 0, contour: false });
  for (let i = 0; i < 5; i++) cable([0.0 + i * 0.05, EH + 0.14, -2.2], [0.35 + i * 0.03, EH + 0.02, -1.85 - i * 0.02], 0.02, 0.006, ['#d1342f', '#2753c9', '#e0a020', '#2f8f46', '#ffffff'][i]);
  const fiole = (x, z, s = 1) => { cyl(x, EH, z, 0.025 * s, 0.075 * s, 0.13 * s, '#dff4ff', { kind: 'verre', contour: false, seg: 12 }); cyl(x, EH + 0.13 * s, z, 0.024 * s, 0.024 * s, 0.07 * s, '#dff4ff', { kind: 'verre', contour: false, seg: 10 }); cyl(x, EH + 0.005, z, 0.04 * s, 0.068 * s, 0.07 * s, '#97CE4C', { kind: 'lum', contour: false, seg: 12 }); };
  fiole(0.62, -1.95); fiole(0.75, -2.15, 0.8); fiole(0.5, -2.2, 1.2);
  cyl(1.95, EH, -1.9, 0.045, 0.045, 0.1, '#e9e2cf', { seg: 12 }); tore(2.0, EH + 0.05, -1.9, 0.03, 0.008, '#e9e2cf', { seg: 10 });
  for (const [x, z, r] of [[1.35, -1.95, 0.2], [1.5, -2.2, -0.3], [-0.2, -1.85, 0.6]]) boite(x, EH, z, 0.21, 0.004, 0.3, '#f3efe4', { ry: r, arr: 0, contour: false });
  boite(1.7, EH, -2.05, 0.03, 0.02, 0.24, '#9aa3a6', { ry: 0.5, arr: 0 }); tore(1.77, EH + 0.015, -1.95, 0.03, 0.01, '#9aa3a6', { rx: PI / 2, seg: 10 }); cyl(-1.1, EH - 0.063, -1.9, 0.012, 0.012, 0.18, '#e0a020', { rz: PI / 2, ry: 0.4, seg: 6 });
  // tabouret
  cyl(0.0, 0.62, -1.25, 0.2, 0.2, 0.05, '#7b5a40', { seg: 16, motif: MO.tissu }); for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2; boite(Math.cos(a) * 0.13, 0, -1.25 + Math.sin(a) * 0.13, 0.03, 0.63, 0.03, '#2b3437', { rx: Math.sin(a) * 0.12, rz: -Math.cos(a) * 0.12, arr: 0 }); }
  phys.cylindre(0.0, -1.25, 0.24, 0, 0.67);
  // tableau blanc sur pieds (schéma inventé de lignes temporelles)
  { const tx = EX, tz = -3.15, w = 2.3, h = 1.28, y0 = 1.08;
    boite(tx, y0, tz, w + 0.08, h + 0.08, 0.04, '#c9ced0', { motif: MO.brosse, arr: 0.01 });
    panneau('tableau', tx, y0 + 0.04 + h / 2, tz + 0.023, w - 0.04, h - 0.04, 0);
    boite(tx, y0 - 0.04, tz + 0.06, w * 0.8, 0.03, 0.08, '#c9ced0', { arr: 0 });
    for (const [x, c] of [[tx - 0.4, '#d1342f'], [tx - 0.3, '#2753c9'], [tx - 0.2, '#2f8f46']]) cyl(x, y0 - 0.058, tz + 0.06, 0.012, 0.012, 0.12, c, { rz: PI / 2, seg: 6 });
    for (const s of [-1, 1]) { const x = tx + s * (w / 2 + 0.06); boite(x, 0.08, tz, 0.05, y0 + h - 0.08, 0.05, '#9aa3a6', { arr: 0.01, ep: 0.012 }); boite(x, 0.06, tz, 0.06, 0.05, 0.7, '#9aa3a6', { arr: 0.01, ep: 0.012 }); for (const dz of [-0.32, 0.32]) sphere(x, 0.04, tz + dz, 0.04, '#2b3437', { seg: 8 }); }
    solide(EX0 - 0.1, EX1 + 0.1, 0, 2.45, GZ0, EZ0 - 0.05);
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = 224; const c = cv.getContext('2d');
    c.fillStyle = '#f4e7c3'; c.fillRect(0, 0, 320, 224); c.fillStyle = '#e8d6a6'; c.fillRect(0, 0, 320, 34);
    c.fillStyle = '#5a4a2a'; c.font = '700 19px "Space Mono", monospace'; c.fillText('POINT PRIVÉ', 16, 24);
    c.font = '700 13px "Space Mono", monospace'; c.fillStyle = '#a0461e'; c.fillText('NE PAS COMMUNIQUER', 16, 62);
    c.fillStyle = '#26323a'; c.font = '700 50px "Space Mono", monospace'; c.fillText('04-02-17', 16, 128);
    c.strokeStyle = '#26323a'; c.lineWidth = 2; c.beginPath(); c.moveTo(16, 146); c.lineTo(300, 146); c.stroke();
    c.font = '700 21px Kalam, cursive'; c.fillStyle = '#2753c9'; c.fillText('à sélectionner à bord', 16, 186);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const fiche = new THREE.Group(); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.294), new THREE.MeshLambertMaterial({ map: tex })); fiche.add(f);
    const aim = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 12).rotateX(PI / 2), new THREE.MeshLambertMaterial({ color: '#d1342f' })); aim.position.set(0, 0.12, 0.012); fiche.add(aim);
    fiche.position.set(tx - 0.92, y0 + h - 0.22, tz + 0.03); fiche.rotation.z = 0.05; fiche.visible = false; scene.add(fiche);   // visibilité gérée par main.js (mode « Beaucoup d'anecdotes »)
    at.fiche = new V3(tx - 0.92, y0 + h - 0.22, tz + 0.05); D.fiche = fiche; }
  // panneau à outils (mur nord, à droite)
  { const x0 = 2.9, x1 = 4.35, z = GZ0 + 0.13; panneau('peg', (x0 + x1) / 2, 1.5, z, x1 - x0, 0.75, 0); boite((x0 + x1) / 2, 1.1, z - 0.02, x1 - x0 + 0.05, 0.8, 0.02, '#8a6238', { arr: 0, contour: false });
    boite(3.15, 1.45, z + 0.03, 0.04, 0.35, 0.02, '#9aa3a6', { rz: 0.1, arr: 0 }); tore(3.16, 1.66, z + 0.03, 0.035, 0.012, '#9aa3a6', { seg: 10 });
    boite(3.5, 1.35, z + 0.03, 0.05, 0.32, 0.03, '#7b5a40', { arr: 0 }); boite(3.5, 1.65, z + 0.03, 0.2, 0.07, 0.04, '#5b6f78', { arr: 0.01 });
    boite(3.95, 1.25, z + 0.02, 0.35, 0.2, 0.01, '#c9ced0', { arr: 0 }); boite(3.95, 1.45, z + 0.03, 0.12, 0.08, 0.04, '#c94b3c', { arr: 0.01 });
    cyl(4.25, 1.3, z + 0.04, 0.015, 0.015, 0.3, '#e0a020', { seg: 6 }); }
  boite(3.7, 0, GZ0 + 0.25, 0.5, 0.55, 0.35, '#c79a5e', { motif: MO.carton, arr: 0.01, solide: true }); panneau('et-cables', 3.7, 0.36, GZ0 + 0.43, 0.32, 0.16, 0);

  /* ----- l'étagère du mur ouest (avec la guirlande, objet-portail) ----- */
  const SX0 = GX0 + 0.03, SX1 = GX0 + 0.52, SZ0 = -1.4, SZ1 = 1.6;
  for (const z of [SZ0, (SZ0 + SZ1) / 2, SZ1]) for (const x of [SX0 + 0.03, SX1 - 0.03]) boite(x, 0, z, 0.04, 2.35, 0.04, '#7d878a', { motif: MO.brosse, arr: 0.005, ep: 0.012 });
  for (const y of [0.12, 0.62, 1.1, 1.6, 2.1]) boite((SX0 + SX1) / 2, y, (SZ0 + SZ1) / 2, SX1 - SX0, 0.03, SZ1 - SZ0 + 0.04, '#b5895a', { motif: MO.bois, arr: 0.005 });
  solide(SX0, SX1, 0, 2.35, SZ0 - 0.05, SZ1 + 0.05);
  const pot = (x, y, z, c) => { cyl(x, y, z, 0.1, 0.1, 0.19, '#c9c4b4', { seg: 14, motif: MO.brosse }); cyl(x, y + 0.19, z, 0.1, 0.1, 0.012, c, { seg: 14 }); };
  pot(GX0 + 0.25, 0.15, -1.1, '#3f7f8f'); pot(GX0 + 0.25, 0.15, -0.85, '#c94b3c'); pot(GX0 + 0.3, 0.15, 1.3, '#e0c04a');
  boite(GX0 + 0.27, 0.15, 0.4, 0.4, 0.22, 0.55, '#b83a2e', { motif: MO.tole, arr: 0.03 }); boite(GX0 + 0.27, 0.37, 0.4, 0.3, 0.04, 0.06, '#2b3437', { arr: 0.01 });
  boite(GX0 + 0.27, 0.65, -0.8, 0.42, 0.34, 0.5, '#c79a5e', { motif: MO.carton, arr: 0.01 }); panneau('et-cables', GX0 + 0.49, 0.82, -0.8, 0.36, 0.18, PI / 2);
  boite(GX0 + 0.27, 0.65, 0.95, 0.42, 0.28, 0.6, '#bf9358', { motif: MO.carton, arr: 0.01 }); panneau('et-pieces', GX0 + 0.49, 0.79, 0.95, 0.36, 0.18, PI / 2);
  boite(GX0 + 0.27, 1.63, -0.55, 0.44, 0.42, 0.75, '#c79a5e', { motif: MO.carton, arr: 0.01 }); panneau('et-noel', GX0 + 0.5, 1.84, -0.55, 0.5, 0.25, PI / 2);
  for (const [z, c] of [[0.55, '#5b8f6a'], [0.8, '#d1a54a'], [1.05, '#8f5b9a']]) { cyl(GX0 + 0.25, 1.63, z, 0.07, 0.07, 0.2, '#dff4ff', { kind: 'verre', contour: false, seg: 10 }); cyl(GX0 + 0.25, 1.64, z, 0.06, 0.06, 0.12, c, { seg: 10, contour: false }); }
  boite(GX0 + 0.27, 2.13, 0.2, 0.44, 0.3, 0.9, '#b48b56', { motif: MO.carton, arr: 0.01 }); tore(GX0 + 0.27, 2.2, -0.9, 0.2, 0.06, '#2f8f46', { rx: PI / 2, seg: 18 });
  // la guirlande : fil vert sur l'étagère du milieu, boucles qui pendent ; ampoules à part (elles clignotent)
  const GUI = new V3(GX0 + 0.3, 1.13, 0.1);
  tore(GUI.x, 1.16, GUI.z - 0.1, 0.17, 0.018, '#2f5f2f', { rx: PI / 2, seg: 20, ep: 0.008 }); tore(GUI.x - 0.03, 1.2, GUI.z - 0.12, 0.13, 0.018, '#2f5f2f', { rx: PI / 2 + 0.2, seg: 18, ep: 0.008 });
  const ampoulesPos = [];
  { const boucle = (z0, z1, fl) => { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([SX1 + 0.02, 1.13 - Math.sin(t * PI) * fl, z0 + (z1 - z0) * t]); } tube(pts, 0.01, '#2f5f2f', { seg: 18, rs: 4 }); for (let i = 1; i < 10; i += 2) ampoulesPos.push(new V3(pts[i][0] + 0.02, pts[i][1] - 0.03, pts[i][2])); };
    boucle(-0.35, 0.25, 0.28); boucle(0.25, 0.85, 0.22); boucle(0.85, 1.4, 0.3);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; ampoulesPos.push(new V3(GUI.x + Math.cos(a) * 0.17, 1.19, GUI.z - 0.1 + Math.sin(a) * 0.17)); } }
  const AMP_C = ['#ff4a3d', '#ffd23a', '#3ab0ff', '#57e05a', '#ff8a2a'];
  const matsAmpoules = AMP_C.map(c => new THREE.MeshBasicMaterial({ color: c, fog: false }));
  const ampoules = ampoulesPos.map((p, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8).scale(1, 1.4, 1), matsAmpoules[i % 5]); m.position.copy(p); scene.add(m); parLieu.garage.push(m); return m; });
  at.guirlande = new V3(GUI.x + 0.25, 1.15, GUI.z + 0.4);
  D.guirlande = { at: at.guirlande, ampoules, mats: matsAmpoules, couleurs: AMP_C.map(c => new THREE.Color(c)) };

  /* ----- rangements du coin sud-ouest, congélateur, tondeuse, outils de jardin ----- */
  B.lot('garage');
  { const x0 = GX0 + 0.05, x1 = -3.0, z0 = GZ1 - 0.5, z1 = GZ1 - 0.03;
    for (const x of [x0 + 0.02, (x0 + x1) / 2, x1 - 0.02]) for (const z of [z0 + 0.02, z1 - 0.02]) boite(x, 0, z, 0.04, 1.9, 0.04, '#7d878a', { motif: MO.brosse, arr: 0.005, ep: 0.012 });
    for (const y of [0.1, 0.65, 1.2, 1.85]) boite((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, 0.03, z1 - z0, '#9aa3a6', { motif: MO.brosse, arr: 0 });
    solide(x0, x1, 0, 1.95, z0 - 0.05, z1);
    boite(-4.5, 0.13, z0 + 0.24, 0.6, 0.4, 0.42, '#c79a5e', { motif: MO.carton, arr: 0.01 }); panneau('et-bric', -4.5, 0.33, z0 + 0.025, 0.4, 0.2, PI);
    boite(-3.75, 0.13, z0 + 0.24, 0.55, 0.32, 0.42, '#bf9358', { motif: MO.carton, arr: 0.01 }); panneau('et-fragile', -3.75, 0.29, z0 + 0.025, 0.38, 0.19, PI);
    boite(-4.3, 0.68, z0 + 0.24, 0.8, 0.45, 0.42, '#c79a5e', { motif: MO.carton, arr: 0.01 }); panneau('et-pieces', -4.3, 0.9, z0 + 0.025, 0.4, 0.2, PI);
    pot(-3.5, 0.68, z0 + 0.25, '#3f7f8f'); pot(-3.25, 0.68, z0 + 0.25, '#c0c0c0'); panneau('peinture', -3.5, 0.78, z0 + 0.145, 0.18, 0.09, PI);
    boite(-4.4, 1.23, z0 + 0.24, 0.9, 0.5, 0.42, '#b48b56', { motif: MO.carton, arr: 0.01 }); boite(-3.5, 1.23, z0 + 0.24, 0.6, 0.3, 0.4, '#5b8f6a', { motif: MO.plastique, arr: 0.04 });
    boite(-4.0, 1.88, z0 + 0.24, 1.6, 0.35, 0.44, '#c79a5e', { motif: MO.carton, arr: 0.01 }); }
  boite(-2.0, 0, GZ1 - 0.36, 1.4, 0.86, 0.66, '#e6e4dc', { motif: MO.plastique, solide: true, arr: 0.05 }); boite(-2.0, 0.86, GZ1 - 0.36, 1.42, 0.05, 0.68, '#d9d7ce', { arr: 0.03 }); boite(-2.0, 0.7, GZ1 - 0.7, 0.4, 0.05, 0.04, '#9aa3a6', { arr: 0.01 });
  { const x = 0.3, z = 2.9; boite(x, 0.1, z, 0.55, 0.22, 0.75, '#c0392b', { motif: MO.tole, arr: 0.06 }); for (const [dx, dz] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) cyl(x + dx, 0.07, z + dz, 0.1, 0.1, 0.06, '#1d1f22', { rz: PI / 2, seg: 12 }); boite(x, 0.32, z + 0.05, 0.3, 0.16, 0.3, '#2b3437', { arr: 0.03 });
    for (const s of [-1, 1]) boite(x + s * 0.22, 0.3, z - 0.55, 0.03, 0.85, 0.03, '#2b3437', { rx: -0.6, arr: 0 }); boite(x, 0.95, z - 0.98, 0.5, 0.04, 0.04, '#2b3437', { arr: 0 }); phys.cylindre(x, z - 0.2, 0.45, 0, 0.5); }
  cyl(1.4, 0, 3.4, 0.28, 0.24, 0.8, '#3c5a3f', { seg: 14, motif: MO.plastique, solide: true }); cyl(1.4, 0.8, 3.4, 0.3, 0.3, 0.06, '#33503a', { seg: 14 });
  for (const [x, rz, c] of [[2.3, 0.12, '#8a6238'], [2.55, -0.08, '#8a6238'], [2.8, 0.15, '#6f5a3a']]) { boite(x, 0, GZ1 - 0.12, 0.03, 1.5, 0.03, c, { rz, arr: 0 }); }
  boite(2.42, 0.0, GZ1 - 0.13, 0.22, 0.3, 0.02, '#7d878a', { rz: 0.12, arr: 0 });
  panneau('plan', -2.0, 1.75, GZ1 - 0.13, 1.0, 0.75, PI); panneau('calendrier', 3.4, 1.6, GZ1 - 0.13, 0.36, 0.54, PI);
  // côté est : enrouleur de tuyau, balai
  cyl(GX1 - 0.2, 1.0, 3.3, 0.25, 0.25, 0.12, '#2f8f46', { rz: PI / 2, seg: 16 }); tore(GX1 - 0.2, 1.06, 3.3, 0.2, 0.04, '#3fa356', { ry: PI / 2, seg: 18 });
  boite(GX1 - 0.15, 0, -3.3, 0.03, 1.4, 0.03, '#c9a54a', { rz: -0.1, arr: 0 }); boite(GX1 - 0.12, 0, -3.3, 0.06, 0.15, 0.3, '#2b3437', { arr: 0.02 });
  cable([GX0 + 0.1, 2.75, -2.0], [GX0 + 0.1, 2.75, 1.5], 0.25, 0.01, '#1d1f22');

  /* =====================================================================
     LE FRAGMENT FLOTTANT ET LE VIDE
     ===================================================================== */
  const BORD = dentele([[-7.8, -10.5], [3.9, -10.7], [4.1, -7.0], [14.8, -7.1], [15.2, 0], [14.7, 7.0], [4, 7.3], [-7.9, 7.0]], 1.0, 0.35);
  B.lot('fragment');
  { const g = extrusion(BORD, -1.4, 1.38); libre(g, '#6b5039', { motif: MO.terre, ep: 0.05 });
    const top = extrusion(BORD, -0.04, 0.03); forme(top, '#6f8f3e', { motif: MO.mousse });
    const d = dessous(BORD, -1.4, 7.5, 4, -1.5); libre(d, '#5c4a3c', { motif: MO.terre, ep: 0.06 });
    // racines et tuyau arraché qui pendent sous le fragment
    for (let i = 0; i < 9; i++) { const a = alea() * PI * 2, r = 5 + alea() * 4, x = 4 + Math.cos(a) * r, z = -1.5 + Math.sin(a) * r * 0.8; tube([[x, -1.4, z], [x + entre(-0.4, 0.4), -2.4, z + entre(-0.4, 0.4)], [x + entre(-0.6, 0.6), -3.3 - alea(), z + entre(-0.6, 0.6)]], 0.04, '#4a3a2a', { seg: 10, rs: 5 }); }
    cyl(6, -3.2, -6.6, 0.08, 0.08, 2.2, '#8b9192', { seg: 10, rx: 0.15 }); cyl(6.15, -3.4, -6.8, 0.11, 0.11, 0.12, '#8b9192', { seg: 10, rx: 0.15 });
    cable([10, -1.4, 6.2], [10.6, -3.8, 7.2], 0.3, 0.015, '#1d1f22'); }

  // chats qui flottent dans le vide (4 pelages, géométrie fusionnée : 2 appels de rendu par chat)
  const PELAGES = [
    { corps: '#8f9198', ventre: '#d9d9dc', rayures: '#6a6c74', yeux: '#c9e04a' },
    { corps: '#e39a4c', ventre: '#f6dcb8', rayures: '#b8692e', yeux: '#7fc95a' },
    { corps: '#35363c', ventre: '#4a4b52', rayures: null, yeux: '#f2d24a' },
    { corps: '#eee6d8', ventre: '#ffffff', rayures: '#d8a060', yeux: '#6fb6e8' }
  ];
  PELAGES.forEach((p, i) => { B.lot('chat' + i);
    sphere(0, 0, 0, 0.2, p.corps, { sx: 0.9, sy: 0.82, sz: 1.6, seg: 16, ep: 0.012, motif: MO.tissu });
    sphere(0, -0.06, 0.04, 0.15, p.ventre, { sx: 0.9, sy: 0.7, sz: 1.5, seg: 12, contour: false });
    sphere(0, 0.12, 0.36, 0.145, p.corps, { seg: 16, ep: 0.012 }); sphere(0, 0.08, 0.47, 0.07, p.ventre, { sx: 1.2, sy: 0.75, seg: 10, contour: false });
    for (const s of [-1, 1]) { cyl(s * 0.075, 0.22, 0.36, 0, 0.055, 0.1, p.corps, { rz: -s * 0.3, seg: 4, ep: 0.01 }); sphere(s * 0.055, 0.15, 0.49, 0.026, p.yeux, { seg: 8, contour: false }); sphere(s * 0.055, 0.15, 0.512, 0.011, '#111111', { sy: 1.8, seg: 6, contour: false }); }
    sphere(0, 0.1, 0.53, 0.014, '#e88a9a', { seg: 6, contour: false });
    for (const [x, z] of [[-0.1, 0.18], [0.1, 0.18], [-0.1, -0.18], [0.1, -0.18]]) cyl(x, -0.32, z, 0.035, 0.03, 0.22, p.corps, { seg: 8, ep: 0.01, rx: z > 0 ? 0.4 : -0.4 });
    tube([[0, 0.02, -0.3], [0, 0.1, -0.5], [0.1, 0.28, -0.56], [0.16, 0.38, -0.45]], 0.032, p.corps, { seg: 14, rs: 6, contour: 0.012 });
    if (p.rayures) for (let k = 0; k < 4; k++) boite(0, 0.12, -0.18 + k * 0.11, 0.3, 0.02, 0.035, p.rayures, { rx: 0, contour: false, arr: 0.009 });
  });
  B.lot('garage');

  /* =====================================================================
     LA SOUCOUPE (repère local : avant vers +x, sol à y = 0)
     ===================================================================== */
  const COQUE = '#a6aeae', COQUE2 = '#8b9595', CHROME = '#cdd2cf', SOMBRE = '#2b3437';
  B.lot('soucoupe');
  cyl(0, 0.32, 0, 1.3, 0.95, 0.16, '#5f6668', { seg: 32, motif: MO.tole });
  cyl(0, 0.48, 0, 2.05, 1.3, 0.44, COQUE, { seg: 40, motif: MO.tole, ep: 0.03 });
  tore(0, 0.93, 0, 2.06, 0.1, CHROME, { rx: PI / 2, seg: 48, rseg: 8 });
  { const sh = new THREE.Shape(); sh.absarc(0, 0, 2.0, 0, PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, 1.16, 0, PI * 2, true); sh.holes.push(h);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false, curveSegments: 40 }).rotateX(-PI / 2).translate(0, 0.92, 0); g.clearGroups(); libre(g, COQUE2, { motif: MO.tole, ep: 0.02 }); }
  // pièces rapportées, rivets, rouille
  for (const [a, w, d, c] of [[0.6, 0.45, 0.3, '#93a0a2'], [2.1, 0.35, 0.4, '#a58660'], [3.4, 0.5, 0.28, '#8f9a9b'], [4.6, 0.3, 0.3, '#9c7e5c'], [5.5, 0.4, 0.35, '#97a3a4']]) {
    const r = 1.58; boite(Math.cos(a) * r, 1.02, Math.sin(a) * r, w, 0.02, d, c, { ry: -a, arr: 0.005, motif: MO.tole, ep: 0.01 });
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const lx = dx * (w / 2 - 0.04), lz = dz * (d / 2 - 0.04); sphere(Math.cos(a) * r + lx * Math.cos(a) + lz * Math.sin(a), 1.045, Math.sin(a) * r - lx * Math.sin(a) + lz * Math.cos(a), 0.016, '#6f777b', { seg: 6, contour: false }); } }
  // avant : pare-chocs, calandre, phares
  boite(2.02, 0.5, 0, 0.16, 0.22, 1.5, SOMBRE, { arr: 0.05, motif: MO.tole }); for (let i = -3; i <= 3; i++) boite(2.1, 0.54, i * 0.18, 0.02, 0.14, 0.03, CHROME, { arr: 0, contour: false });
  for (const s of [-1, 1]) { cyl(1.92, 0.7, s * 0.62, 0.14, 0.14, 0.12, CHROME, { rz: -PI / 2, seg: 16 }); sphere(2.0, 0.76, s * 0.62, 0.11, '#fff1b0', { kind: 'lum', contour: false, seg: 12, sx: 0.5 }); }
  // arrière : deux réacteurs, aileron, antenne, plaque
  for (const s of [-1, 1]) { cyl(-1.95, 0.45, s * 0.62, 0.24, 0.2, 0.5, '#6f777b', { rz: PI / 2, seg: 18, motif: MO.tole }); tore(-2.21, 0.7, s * 0.62, 0.2, 0.04, CHROME, { ry: PI / 2, seg: 18 }); cyl(-2.21, 0.69, s * 0.62, 0.16, 0.16, 0.02, '#84D7EA', { rz: PI / 2, kind: 'lum', contour: false, seg: 16 }); }
  boite(-1.75, 0.98, 0, 0.6, 0.45, 0.06, COQUE2, { rz: 0.5, arr: 0.03, motif: MO.tole });
  cyl(-1.5, 1.0, 0.9, 0.012, 0.012, 0.9, '#2b3437', { seg: 6, rz: 0.25 }); sphere(-1.61, 1.89, 0.9, 0.04, '#c94b3c', { seg: 8 });
  boite(-2.04, 0.46, 0, 0.12, 0.2, 0.9, SOMBRE, { arr: 0.04 }); panneau('plaque', -2.105, 0.56, 0, 0.42, 0.16, -PI / 2);
  // tuyaux sur les flancs, pieds d'atterrissage
  for (const s of [-1, 1]) tube([[1.2, 0.95, s * 1.52], [0.4, 1.0, s * 1.92], [-0.8, 0.98, s * 1.75], [-1.5, 0.9, s * 1.1]], 0.04, '#7d878a', { seg: 20, rs: 6, contour: 0.012 });
  for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, c = Math.cos(a), s = Math.sin(a); boite(c * 1.2, 0.08, s * 1.2, 0.08, 0.5, 0.08, '#5f6668', { rz: -c * 0.35, rx: s * 0.35, arr: 0.02 }); cyl(c * 1.42, 0, s * 1.42, 0.18, 0.2, 0.06, '#3f4648', { seg: 12 }); }

  B.lot('cockpit');
  cyl(0, 0.9, 0, 1.14, 1.14, 0.03, '#3d4446', { seg: 32, motif: MO.plastique, contour: false });
  for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; boite(Math.cos(a) * 1.15, 0.9, Math.sin(a) * 1.15, 0.06, 0.32, 0.31, '#6c7576', { ry: -a, arr: 0, motif: MO.tole, contour: false }); }
  // sièges (tissu usé, scotch)
  for (const z of [-0.45, 0.45]) {
    boite(-0.28, 0.93, z, 0.58, 0.24, 0.52, '#7b5a40', { motif: MO.tissu, arr: 0.06 });
    boite(-0.6, 1.08, z, 0.14, 0.66, 0.52, '#7b5a40', { motif: MO.tissu, arr: 0.06, rz: 0.16 });
    boite(-0.7, 1.72, z, 0.12, 0.2, 0.34, '#6b4c36', { motif: MO.tissu, arr: 0.05, rz: 0.16 });
    boite(-0.2, 1.17, z + 0.1, 0.22, 0.012, 0.09, '#b9b9b0', { ry: 0.4, arr: 0, contour: false });
  }
  // tableau de bord : caisson olive, plaque inclinée face au pilote
  const PL = { c: new V3(0.66, 1.24, 0), rz: -0.45 };
  boite(0.76, 0.92, 0, 0.3, 0.36, 1.4, '#7f7b4f', { motif: MO.tole, arr: 0.03 });
  boite(PL.c.x, PL.c.y - 0.2, 0, 0.06, 0.4, 1.44, '#9b9566', { rz: PL.rz, motif: MO.tole, arr: 0.02 });
  boite(0.8, 1.27, 0, 0.3, 0.05, 1.4, '#6f6b45', { rz: 0.3, arr: 0.02 });
  const nP = new V3(-Math.cos(PL.rz), -Math.sin(PL.rz), 0);   // normale de la plaque (vers le pilote)
  const uP = new V3(-Math.sin(PL.rz), Math.cos(PL.rz), 0);
  const surPlaque = (z, dv, off = 0.034) => PL.c.clone().addScaledVector(nP, off).addScaledVector(uP, dv).setZ(z);   // point sur la face de la plaque
  const cadranAt = [surPlaque(-0.6, 0.09), surPlaque(-0.24, 0.09)];
  for (const p of cadranAt) { panneau('cadran', p.x, p.y, p.z, 0.19, 0.19, -PI / 2, PL.rz); }
  for (const p of cadranAt) tore(p.x + nP.x * 0.005, p.y + nP.y * 0.005, p.z, 0.1, 0.012, CHROME, { ry: -PI / 2, rx: PL.rz, seg: 20 });
  const battAt = surPlaque(0.25, -0.03); panneau('batterie', battAt.x, battAt.y, battAt.z, 0.44, 0.22, -PI / 2, PL.rz);
  const voyAt = surPlaque(0.6, 0.12); panneau('voyants', voyAt.x, voyAt.y, voyAt.z, 0.22, 0.055, -PI / 2, PL.rz);
  for (let i = 0; i < 10; i++) { const z = -0.68 + i * 0.151, p = surPlaque(z, i % 2 ? 0.17 : -0.17, 0.03); sphere(p.x, p.y, p.z, 0.011, '#c9c4b2', { seg: 6, contour: false }); }
  // levier de vitesse entre les sièges, caisse de bric-à-brac derrière, câbles sous le tableau de bord
  cyl(0.3, 0.93, 0.0, 0.06, 0.08, 0.06, SOMBRE, { seg: 10 }); cyl(0.31, 0.95, 0.0, 0.016, 0.016, 0.2, '#9aa3a6', { rz: -0.25, seg: 6 }); sphere(0.335, 1.14, 0.0, 0.035, '#c0392b', { seg: 10 });
  boite(-0.95, 0.93, 0, 0.3, 0.22, 0.7, '#5b6f78', { motif: MO.tole, arr: 0.02 }); cyl(-0.95, 1.15, 0.2, 0.05, 0.05, 0.14, '#97CE4C', { kind: 'lum', seg: 8, contour: false });
  for (let i = 0; i < 4; i++) cable([0.62, 0.96, -0.6 + i * 0.32], [0.62, 0.96, -0.42 + i * 0.32], 0.12 + i * 0.03, 0.01, ['#d1342f', '#1d1f22', '#e0a020', '#2753c9'][i]);
  // verrière : dôme de verre et nervures
  tore(0, 1.22, 0, 1.17, 0.045, CHROME, { rx: PI / 2, seg: 40 });
  for (const ry of [0, PI / 2, PI / 4, -PI / 4]) tore(0, 1.2, 0, 1.175, 0.025, '#8b9595', { arc: PI, ry, seg: 24, rseg: 6 });
  sphere(0, 2.37, 0, 0.07, CHROME, { seg: 10 });

  /* =====================================================================
     DIMENSION 35-C (x ≈ 600) : plateau, falaise et bosquet des Méga-Arbres
     ===================================================================== */
  const X = X35, PY = PLATEAU;
  B.lot('c35');
  const PLAT = dentele([[577.5, -17.5], [596, -18.6], [612, -16.5], [612, 16.5], [598, 18.2], [578, 17.6], [574.5, 0]], 1.6, 0.6).map(([x, z]) => x > 611.6 && Math.abs(z) < 16 ? [612, z] : [x, z]);
  { const g = extrusion(PLAT, -3, PY + 3); libre(g, '#b9763d', { motif: MO.roche, ep: 0.08 }); }
  // sol du plateau : dalles de roche plus claires, cailloux, pousses violettes
  { const g = extrusion(dentele([[579, -15.5], [610.8, -15.5], [610.8, 15.5], [579, 15.5]], 2.2, 0.5), PY, 0.04); forme(g, '#c9934f', { motif: MO.terre }); }
  solide(574, 612, -3, PY, -19, 19);
  solide(574, 579.2, PY - 1, PY + 2, -19, 19); solide(574, 612, PY - 1, PY + 2, -19, -15.6); solide(574, 612, PY - 1, PY + 2, 15.6, 19); solide(611.2, 613, PY - 1, PY + 2, -16, 16);
  // aire d'atterrissage roussie
  { const g = new THREE.CircleGeometry(2.8, 28).rotateX(-PI / 2).translate(LIEUX.c35.x, PY + 0.05, LIEUX.c35.z); forme(g, '#8a5a32', { motif: MO.terre }); }
  for (let i = 0; i < 26; i++) { const x = entre(581, 609), z = entre(-14, 14); if (Math.hypot(x - LIEUX.c35.x, z - LIEUX.c35.z) < 3.6 || (x > 600 && Math.abs(z - 5) < 2)) continue; const r = entre(0.2, 0.7); sphere(x, PY + r * 0.2, z, r, alea() < 0.5 ? '#b37a42' : '#a86a38', { sy: 0.5, seg: 6, motif: MO.terre, ry: alea() * 3 }); }
  const pousse = (x, y, z, h, c = '#9165B5') => { tube([[x, y, z], [x + 0.05, y + h * 0.5, z], [x + h * 0.25, y + h, z + 0.05], [x + h * 0.32, y + h * 0.85, z + 0.1]], 0.04 * Math.max(0.6, h), c, { seg: 10, rs: 5, contour: 0.01 }); sphere(x + h * 0.32, y + h * 0.85, z + 0.1, 0.07 * Math.max(0.7, h), '#ff8fc8', { seg: 8, ep: 0.01 }); };
  for (let i = 0; i < 22; i++) { const x = entre(582, 610), z = entre(-14, 14); if (Math.hypot(x - LIEUX.c35.x, z - LIEUX.c35.z) < 3.5) continue; pousse(x, PY, z, entre(0.35, 0.9)); }
  // rochers à œil : colonnes de roche en strates, un grand œil qui suit le voyageur
  const yeux = [];
  for (const [x, z, h, r] of [[584, -11.5, 7.5, 1.3], [588.5, 12.2, 5.5, 1.1], [606.5, -12.5, 4.2, 0.9]]) {
    cyl(x, PY, z, r * 0.8, r * 1.25, h * 0.55, '#b06f3a', { seg: 12, motif: MO.roche, solide: true, ep: 0.05 });
    cyl(x + 0.2, PY + h * 0.55, z, r * 0.65, r * 0.8, h * 0.45, '#c07c42', { seg: 12, motif: MO.roche, ep: 0.05 });
    sphere(x + 0.2, PY + h + 0.1, z, r * 0.7, '#c98a4c', { sy: 0.6, seg: 12, motif: MO.roche, ep: 0.04 });
    const ey = PY + h * 0.62, ex = x + 0.2;
    tore(ex, ey, z, r * 0.62, r * 0.2, '#a5653a', { seg: 20, ry: 0, rseg: 8 });
    yeux.push({ pos: new V3(ex, ey, z), r: r * 0.55 });
  }
  // les bottes, posées sur un rocher plat près du bord
  const BOT = new V3(605.5, PY, 5.2);
  cyl(BOT.x, PY, BOT.z, 0.55, 0.65, 0.35, '#a86a38', { seg: 12, motif: MO.roche, solide: true });
  at.bottes = new V3(BOT.x, PY + 0.9, BOT.z);
  // bord de la falaise : bornes et début du chemin balisé
  const DESC = { haut: new V3(611.0, PY, -4.0), bas: new V3(613.2, 0, -0.3), paroiHaut: new V3(612.06, PY - 0.35, -4.0), paroiBas: new V3(612.06, 0.45, -0.6) };
  for (const dz of [-1, 1]) { cyl(611.3, PY, DESC.haut.z + dz * 0.9, 0.06, 0.08, 0.9, '#5b6f78', { seg: 8 }); sphere(611.3, PY + 0.92, DESC.haut.z + dz * 0.9, 0.08, '#B4F53B', { kind: 'lum', seg: 8, contour: false }); }
  { const a = DESC.paroiHaut, b = DESC.paroiBas, L = a.distanceTo(b), n = Math.floor(L / 0.8), ang = Math.atan2(a.z - b.z, a.y - b.y);
    for (let i = 0; i < n; i++) { const t = (i + 0.3) / n; boite(612.035, a.y + (b.y - a.y) * t - 0.22, a.z + (b.z - a.z) * t, 0.03, 0.45, 0.12, '#B4F53B', { rx: ang, kind: 'lum', contour: false, arr: 0 }); }
    for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6; cyl(612.1, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t + 0.35, 0.03, 0.03, 0.16, '#5b6f78', { rz: PI / 2, seg: 6 }); } }
  // le bosquet en bas de la falaise
  B.lot('c35');
  { const g = extrusion(dentele([[612, -24], [654, -24], [654, 24], [612, 24]], 2.4, 0.9), -0.6, 0.6); libre(g, '#7c9a3b', { motif: MO.mousse, ep: 0.04 }); }
  solide(612, 656, -2, 0, -25, 25);
  solide(654, 656, -1, 4, -25, 25); solide(612, 656, -1, 4, -25, -23.4); solide(612, 656, -1, 4, 23.4, 25);
  // murets de rochers en bordure du bosquet
  const rocher = (x, z) => { const r = entre(0.8, 1.7); sphere(x, r * 0.25, z, r, alea() < 0.5 ? '#a86a38' : '#b97a40', { sy: 0.65, seg: 6, motif: MO.roche, ep: 0.04, ry: alea() * 3, rz: entre(-0.15, 0.15) }); };
  for (let z = -23; z <= 23; z += 2.6) rocher(654 + entre(-0.4, 0.6), z); for (let x = 614; x < 654; x += 2.8) { rocher(x, -24 + entre(-0.3, 0.5)); rocher(x, 24 + entre(-0.5, 0.3)); }
  for (let i = 0; i < 40; i++) pousse(entre(614, 652), 0, entre(-21, 21), entre(0.4, 1.2), alea() < 0.3 ? '#7a4bb0' : '#9165B5');
  // champignons lumineux
  for (let i = 0; i < 16; i++) { const x = entre(615, 650), z = entre(-20, 20), h = entre(0.25, 0.6); cyl(x, 0, z, 0.04, 0.06, h, '#e9e2cf', { seg: 6, ep: 0.01 }); sphere(x, h, z, h * 0.45, '#84D7EA', { haut: true, seg: 10, kind: 'lum', contour: false }); }
  // Méga-Arbres : tronc violet torsadé, branches qui retombent, grappes de fruits roses
  const fruitsArbres = [];
  const megaArbre = (x, z, H, rB) => {
    let px = x, pz = z, py = 0, r = rB; const seg = 6, pts = [[px, 0, pz]];
    for (let i = 1; i <= seg; i++) { const t = i / seg; px += Math.sin(i * 1.7 + x) * 0.5; pz += Math.cos(i * 1.3 + z) * 0.5; py = H * t; pts.push([px, py, pz]); }
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new V3(...p)));
    const gT = new THREE.TubeGeometry(curve, 24, 1, 12, false);
    { const p = gT.attributes.position, n = p.count; for (let i = 0; i < n; i++) { const t = Math.floor(i / 13) / 24, k = 0; const c = curve.getPointAt(t); const dx = p.getX(i) - c.x, dy = p.getY(i) - c.y, dz = p.getZ(i) - c.z, d = Math.hypot(dx, dy, dz) || 1; p.setXYZ(i, c.x + dx / d * (rB * (1 - t * 0.62)), c.y + dy / d * (rB * (1 - t * 0.62)), c.z + dz / d * (rB * (1 - t * 0.62))); void k; } gT.computeVertexNormals(); }
    libre(gT, '#7d4fae', { motif: MO.ecorce, ep: 0.06 });
    cyl(x, -0.1, z, rB * 1.5, rB * 2.1, 0.8, '#6e4398', { seg: 12, motif: MO.ecorce, ep: 0.05 });
    phys.cylindre(x, z, rB * 1.3, 0, H);
    const top = pts[pts.length - 1];
    sphere(top[0], top[1] + 0.4, top[2], rB * 2.4, '#5a3486', { sy: 0.55, seg: 14, motif: MO.ecorce, ep: 0.05 });
    const nb = 7;
    for (let b = 0; b < nb; b++) {
      const a = b / nb * PI * 2 + x, L = H * entre(0.38, 0.5);
      const p0 = [top[0], top[1], top[2]], p1 = [top[0] + Math.cos(a) * L * 0.5, top[1] + L * 0.3, top[2] + Math.sin(a) * L * 0.5], p2 = [top[0] + Math.cos(a) * L, top[1] + L * 0.05, top[2] + Math.sin(a) * L], p3 = [top[0] + Math.cos(a) * L * 1.1, top[1] - L * 0.35, top[2] + Math.sin(a) * L * 1.1];
      const cb = new THREE.CatmullRomCurve3([p0, p1, p2, p3].map(p => new V3(...p))), gB = new THREE.TubeGeometry(cb, 16, 1, 8, false);
      { const p = gB.attributes.position; for (let i = 0; i < p.count; i++) { const t = Math.floor(i / 9) / 16, c = cb.getPointAt(t), rr = rB * 0.42 * (1 - t * 0.75); const dx = p.getX(i) - c.x, dy = p.getY(i) - c.y, dz = p.getZ(i) - c.z, d = Math.hypot(dx, dy, dz) || 1; p.setXYZ(i, c.x + dx / d * rr, c.y + dy / d * rr, c.z + dz / d * rr); } gB.computeVertexNormals(); }
      libre(gB, '#8657b8', { motif: MO.ecorce, ep: 0.04 });
      sphere(p2[0], p2[1] + 0.5, p2[2], rB * 1.5, b % 2 ? '#5a3486' : '#4c2c74', { sy: 0.5, seg: 10, motif: MO.ecorce, ep: 0.04 });
      for (let f = 0; f < 3; f++) { const fx = p3[0] + entre(-0.5, 0.5), fz = p3[2] + entre(-0.5, 0.5), fy = p3[1] - 0.3 - f * 0.35; tube([[p3[0], p3[1], p3[2]], [fx, fy + 0.3, fz]], 0.03, '#4c2c74', { seg: 4, rs: 4 }); sphere(fx, fy, fz, 0.32 + alea() * 0.12, '#ff86c8', { seg: 12, ep: 0.02 }); fruitsArbres.push(new V3(fx, fy, fz)); }
    }
  };
  for (const [x, z, H, r] of [[625, -13, 12, 0.75], [636, 2.5, 14, 0.85], [627, 15, 11, 0.7], [644, -8, 13, 0.8], [647, 13, 10.5, 0.65], [619, 1, 8.5, 0.5]]) megaArbre(x, z, H, r);
  // le Méga-Fruit tombé, fendu : chair rose pâle et graines
  const FR = new V3(630.5, 0, 6.2);
  sphere(FR.x - 0.12, 0.42, FR.z, 0.5, '#ff7fc2', { haut: true, rz: PI / 2 + 0.25, seg: 16, ep: 0.02 }); sphere(FR.x + 0.14, 0.42, FR.z, 0.5, '#ff7fc2', { haut: true, rz: -PI / 2 - 0.25, seg: 16, ep: 0.02 });
  cyl(FR.x, 0.02, FR.z, 0.42, 0.3, 0.16, '#ffd3e8', { seg: 16, contour: false });
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; sphere(FR.x + Math.cos(a) * 0.13, 0.2 + (i % 2) * 0.12, FR.z + Math.sin(a) * 0.22, 0.06, '#3b2a55', { sy: 1.4, seg: 8, contour: false }); }
  tube([[FR.x, 0.9, FR.z], [FR.x + 0.1, 1.05, FR.z + 0.05]], 0.04, '#4c2c74', { seg: 4, rs: 5 });
  at.fruit = new V3(FR.x, 0.7, FR.z);
  // le lanceur de portails (objet-portail, création de l'équipe) : boîtier orange arrondi, cadran crème, émetteur à lentille,
  // fiole de liquide vert vissée sur le flanc ; posé sur un rocher plat au pied de la falaise, juste après la descente
  { const LX = 616.4, LZ = -3.2;
    cyl(LX, 0, LZ, 0.55, 0.7, 0.32, '#a86a38', { seg: 10, motif: MO.roche, ep: 0.04 });
    phys.cylindre(LX, LZ, 0.6, 0, 0.32);
    const L = new THREE.Group(); const C0 = '#d9822b', C1 = '#efe3c4', C2 = '#3a3530';
    const mL = c => serie(THREE, new THREE.MeshLambertMaterial({ color: c }), T);
    const trait = (geo, mat, ep = 1.07) => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat)); const o = new THREE.Mesh(geo, B.mats.contour); o.scale.setScalar(ep); g.add(o); return g; };
    L.add(trait(new RoundedBoxGeometry(0.28, 0.1, 0.14, 2, 0.04), mL(C0)));                                              // boîtier
    { const g = trait(new RoundedBoxGeometry(0.12, 0.03, 0.1, 1, 0.012), mL(C1)); g.position.set(-0.04, 0.06, 0); L.add(g); }   // plaque du cadran
    { const g = trait(new THREE.CylinderGeometry(0.032, 0.036, 0.03, 16), mL(C2)); g.position.set(-0.04, 0.085, 0); L.add(g);
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.006, 0.026), new THREE.MeshBasicMaterial({ color: '#ffffff' })); r.position.set(-0.04, 0.102, 0.008); L.add(r); }
    { const g = trait(new THREE.CylinderGeometry(0.035, 0.05, 0.08, 16).rotateZ(-PI / 2), mL(C2)); g.position.set(0.17, 0, 0); L.add(g);   // émetteur
      const lent = new THREE.Mesh(new THREE.CircleGeometry(0.032, 16).rotateY(PI / 2), new THREE.MeshBasicMaterial({ color: '#c9ff8a' })); lent.position.set(0.211, 0, 0); L.add(lent); }
    { const g = trait(new RoundedBoxGeometry(0.06, 0.1, 0.05, 1, 0.015), mL(C0)); g.position.set(-0.1, -0.08, 0); g.rotation.z = 0.25; L.add(g); }   // poignée
    const fv = new THREE.Group(); fv.position.set(0.01, 0, 0.1); fv.rotation.z = -PI / 2;                                    // fiole
    fv.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.17, 14), new THREE.MeshBasicMaterial({ color: '#dff4ff', transparent: true, opacity: 0.45, depthWrite: false })));
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.14, 14), new THREE.MeshBasicMaterial({ color: '#97CE4C' })); fv.add(liq);
    { const b = trait(new THREE.CylinderGeometry(0.033, 0.033, 0.03, 14), mL(C2)); b.position.y = 0.1; fv.add(b); const b2 = trait(new THREE.CylinderGeometry(0.033, 0.033, 0.03, 14), mL(C2)); b2.position.y = -0.1; fv.add(b2); }
    L.add(fv);
    L.position.set(LX, 0.32 + 0.11 * 1.6, LZ); L.rotation.set(0.05, 2.3, 0.18); L.scale.setScalar(1.6);
    L.traverse(m => { if (m.isMesh) m.castShadow = true; }); scene.add(L); parLieu.c35.push(L);
    // une petite flaque de lueur verte au pied du rocher
    { const g = new THREE.CircleGeometry(1.1, 24).rotateX(-PI / 2).translate(LX, 0.03, LZ); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#B4F53B', transparent: true, opacity: 0.16, depthWrite: false })); scene.add(m); parLieu.c35.push(m); }
    const lueur = new THREE.PointLight('#b4f53b', 1.2, 3.5, 2); lueur.position.set(LX + 0.2, 0.9, LZ + 0.2); scene.add(lueur); parLieu.c35.push(lueur);
    at.pistolet = new V3(LX, 0.75, LZ);
    D.lanceur = { g: L, liquide: liq, lueur }; }

  /* ----- au loin : mesas, arche, rochers flottants (sans ombres) ----- */
  B.lot('loin-c35');
  for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2 + 0.2, r = entre(170, 300), x = 615 + Math.cos(a) * r, z = Math.sin(a) * r, h = entre(30, 80), rr = entre(18, 40);
    cyl(x, -5, z, rr * 0.85, rr, h, i % 3 === 0 ? '#c07c42' : i % 3 === 1 ? '#a8673a' : '#b98a56', { seg: 14, motif: MO.roche, ep: 0.6 }); cyl(x, h - 5, z, rr * 0.6, rr * 0.85, h * 0.3, '#c98f4f', { seg: 14, motif: MO.roche, ep: 0.5 }); }
  tore(700, 0, -120, 40, 9, '#b06f3a', { arc: PI, seg: 24, rseg: 10, motif: MO.roche, ep: 0.5 });
  for (let i = 0; i < 9; i++) { const x = 600 + entre(-200, 220), z = entre(-220, 220), y = entre(40, 90); if (Math.abs(x - 615) < 60 && Math.abs(z) < 60) continue; const r = entre(4, 10); sphere(x, y, z, r, '#b5733a', { sy: 0.45, seg: 10, motif: MO.roche, ep: 0.3 }); const d = dessous(dentele([[x - r, z - r * 0.8], [x + r, z - r * 0.8], [x + r, z + r * 0.8], [x - r, z + r * 0.8]], r * 0.5, r * 0.15), y, r * 1.6, x, z); libre(d, '#8f5a32', { motif: MO.roche, ep: 0.25 }); }
  { const g = new THREE.CircleGeometry(900, 40).rotateX(-PI / 2).translate(615, -5.2, 0); forme(g, '#c29256', { motif: MO.terre }); }

  B.lot('garage');
  const groupes = B.finir(scene, ombres);

  // modèles de chats : on récupère les 4 groupes et on en fait 14 copies qui dérivent autour du fragment
  const modelesChats = PELAGES.map((p, i) => { const g = groupes['chat' + i]; scene.remove(g); return g; });
  const chats = [];
  for (let i = 0; i < 14; i++) { const g = modelesChats[i % 4].clone(); const a = i / 14 * PI * 2 + entre(-0.2, 0.2), r = entre(10, 26);
    const c = { g, base: new V3(4 + Math.cos(a) * r, entre(-7, 9), -1 + Math.sin(a) * r), ph: alea() * 7, vr: new V3(entre(-0.3, 0.3), entre(-0.4, 0.4), entre(-0.3, 0.3)) };
    g.scale.setScalar(entre(1.0, 1.6)); g.rotation.set(alea() * 6, alea() * 6, alea() * 6); scene.add(g); chats.push(c); parLieu.garage.push(g); }
  // le chat qu'on observe, juste au-delà de la pelouse sud
  { const g = modelesChats[1].clone(); g.scale.setScalar(1.25); const c = { g, base: new V3(8.6, 1.3, 8.6), ph: 0, vr: new V3(0.05, 0.25, 0.04), obs: true }; scene.add(g); chats.push(c); parLieu.garage.push(g); D.chatObs = c; }
  at.chat = new V3(8.2, 1.0, 5.5);

  for (const n of ['garage', 'plafond-murs', 'fragment']) parLieu.garage.push(groupes[n]);
  for (const n of ['c35', 'loin-c35']) parLieu.c35.push(groupes[n]);
  // la soucoupe : coque et cockpit dans un même groupe, qu'on déplace
  const vaisseau = new THREE.Group(); scene.add(vaisseau);
  vaisseau.add(groupes.soucoupe, groupes.cockpit);
  // verrière : verre très clair (on voit dehors depuis le siège), bord plus visible et un reflet fin
  { const m = new THREE.Mesh(new THREE.SphereGeometry(1.17, 40, 20, 0, PI * 2, 0, PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vL; void main(){ vL = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vL; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 3.0); float r = smoothstep(0.0, 0.03, abs(fract((vL.x + vL.y * 0.7) * 0.9) - 0.5) - 0.44) * (1.0 - smoothstep(0.03, 0.06, abs(fract((vL.x + vL.y * 0.7) * 0.9) - 0.5) - 0.44)); gl_FragColor = vec4(vec3(0.86, 1.0, 0.97), 0.04 + f * 0.45 + r * 0.12); }' }));
    m.position.y = 1.2; m.renderOrder = 3; vaisseau.add(m); }
  // pièces animées du cockpit : volant, aiguilles, jauge de batterie, molettes, voyants
  const matC = c => serie(THREE, new THREE.MeshLambertMaterial({ color: c }), T);
  const encre = B.mats.contour;
  const avecTrait = (geo, mat, ep = 1.06) => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat)); const o = new THREE.Mesh(geo, encre); o.scale.setScalar(ep); g.add(o); return g; };
  const placerSurPlaque = (o, p) => { o.position.copy(p); o.rotation.set(PL.rz, -PI / 2, 0, 'YXZ'); vaisseau.add(o); return o; };
  const volant = new THREE.Group(), roue = new THREE.Group(); volant.add(roue);
  { roue.add(avecTrait(new THREE.TorusGeometry(0.17, 0.022, 8, 28), matC('#2b3437'), 1.04));
    for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.022, 0.02).translate(0.075, 0, 0), matC('#5b6f78')); s.rotation.z = i / 3 * PI * 2 + PI / 2; roue.add(s); }
    roue.add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12).rotateX(PI / 2), matC('#c0392b')));
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.24, 8).rotateX(PI / 2).translate(0, 0, -0.12), matC('#2b3437')); volant.add(col);
    placerSurPlaque(volant, surPlaque(-0.42, -0.07, 0.2)); }
  const aiguilles = cadranAt.map(p => { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.085, 0.004).translate(0, 0.035, 0), new THREE.MeshBasicMaterial({ color: '#c0392b' })); g.add(a); g.add(new THREE.Mesh(new THREE.CircleGeometry(0.012, 10), new THREE.MeshBasicMaterial({ color: '#1b2224' })));
    const h = new THREE.Group(); h.add(g); placerSurPlaque(h, p.clone().addScaledVector(nP, 0.006)); return g; });
  // barre de la batterie (dans le cadre dessiné sur la façade) et trois molettes
  const matBarre = new THREE.MeshBasicMaterial({ color: '#ff5a3a' });
  const barre = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0), matBarre);
  { const h = new THREE.Group(); h.add(barre); barre.position.set(-0.44 * 0.5 + 0.44 * (34 / 512), 0.22 * (0.5 - 100 / 256), 0.001); barre.scale.set(0.44 * (440 / 512), 0.22 * (48 / 256), 1); placerSurPlaque(h, battAt.clone().addScaledVector(nP, 0.003)); }
  const molettes = [0, 1, 2].map(i => { const g = new THREE.Group(); const m = avecTrait(new THREE.CylinderGeometry(0.022, 0.024, 0.03, 12).rotateX(PI / 2).translate(0, 0, 0.015), matC(['#c0392b', '#e0a020', '#2f8f46'][i]), 1.12); g.add(m);
    const rep = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.02, 0.006).translate(0, 0.012, 0.032), new THREE.MeshBasicMaterial({ color: '#ffffff' })); g.add(rep);
    const h = new THREE.Group(); h.add(g); g.position.set(-0.44 * 0.5 + 0.44 * ((100 + i * 156) / 512), 0.22 * (0.5 - 172 / 256), 0); placerSurPlaque(h, battAt.clone().addScaledVector(nP, 0.004)); return g; });
  const voyants = [0, 1, 2, 3, 4].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: '#3a3a36' })); const h = new THREE.Group(); h.add(m); m.position.set(-0.11 + 0.22 * ((60 + i * 98) / 512), 0.0, 0.006); placerSurPlaque(h, voyAt.clone()); return m; });
  // zones cliquables du cockpit (invisibles)
  const zone = (nom, geo, p) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); m.userData.zone = nom; placerSurPlaque(m, p); return m; };
  const zonesCockpit = [zone('volant', new THREE.BoxGeometry(0.46, 0.46, 0.2), surPlaque(-0.42, -0.04, 0.2)), zone('batterie', new THREE.BoxGeometry(0.5, 0.28, 0.06), battAt), zone('voyants', new THREE.BoxGeometry(0.26, 0.09, 0.06), voyAt)];
  // autoradio et écran de navigation (mode « Beaucoup d'anecdotes ») : écrans dessinés à la volée
  const ecranCanvas = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; return { cv, x: cv.getContext('2d'), tex }; };
  const radio = new THREE.Group(); vaisseau.add(radio);
  const ecranRadio = ecranCanvas(256, 96);
  { const RX = 0.565, RY = 0.99, RZ = -0.72;
    const corps = avecTrait(new THREE.BoxGeometry(0.09, 0.13, 0.34), matC('#2b3437'), 1.04); corps.position.set(RX + 0.03, RY, RZ); radio.add(corps);
    const cadre = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.135, 0.345), matC('#9aa3a6')); cadre.position.set(RX - 0.017, RY, RZ); radio.add(cadre);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.075), new THREE.MeshBasicMaterial({ map: ecranRadio.tex })); face.rotation.y = -PI / 2; face.position.set(RX - 0.024, RY + 0.012, RZ + 0.03); radio.add(face);
    for (const dz of [-0.135, 0.15]) { const k = avecTrait(new THREE.CylinderGeometry(0.022, 0.024, 0.03, 14).rotateZ(PI / 2), matC('#c0392b'), 1.1); k.position.set(RX - 0.035, RY - 0.005, RZ + dz); radio.add(k); }
    for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.03), matC('#cdd2cf')); b.position.set(RX - 0.024, RY - 0.045, RZ - 0.06 + i * 0.04); radio.add(b); }
    for (const s of [-1, 1]) { const pat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.02), matC('#5b6f78')); pat.position.set(RX + 0.08, RY + 0.07, RZ + s * 0.15); radio.add(pat); }
    const z = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.17, 0.38), new THREE.MeshBasicMaterial({ visible: false })); z.position.set(RX, RY, RZ); z.userData.zone = 'radio'; radio.add(z); radio.userData.zone = z; }
  function majRadio(txt, ok){ const { x, tex } = ecranRadio; x.fillStyle = '#0d1a14'; x.fillRect(0, 0, 256, 96); x.fillStyle = ok ? '#B4F53B' : '#84D7EA';
    x.font = '700 44px "Space Mono", monospace'; x.textAlign = 'left'; x.fillText(txt, 14, 60); x.font = '700 16px "Space Mono", monospace'; x.fillStyle = '#a9bfbd'; x.fillText('FM', 208, 34); x.fillText(ok ? '♪' : '~', 214, 72); tex.needsUpdate = true; }
  majRadio('---,-', false);
  const nav = new THREE.Group(); vaisseau.add(nav);
  const ecranNav = ecranCanvas(256, 140);
  { const p = surPlaque(0.6, -0.085); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.11), new THREE.MeshBasicMaterial({ map: ecranNav.tex })); const h = new THREE.Group(); h.add(m); placerSurPlaque(h, p.clone().addScaledVector(nP, 0.004)); nav.add(h);
    const cadre = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.125, 0.01), matC('#2b3437')); const h2 = new THREE.Group(); h2.add(cadre); placerSurPlaque(h2, p.clone()); nav.add(h2);
    const z = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.06), new THREE.MeshBasicMaterial({ visible: false })); z.userData.zone = 'destinations'; const h3 = new THREE.Group(); h3.add(z); placerSurPlaque(h3, p); nav.add(h3); nav.userData.zone = z; }
  function majNav(l1, l2, ok){ const { x, tex } = ecranNav; x.fillStyle = '#0d1a14'; x.fillRect(0, 0, 256, 140); x.fillStyle = '#a9bfbd'; x.font = '700 18px "Space Mono", monospace'; x.textAlign = 'left'; x.fillText('NAV', 14, 30);
    x.fillStyle = ok ? '#B4F53B' : '#84D7EA'; x.font = '700 26px "Space Mono", monospace'; x.fillText(l1, 14, 78); x.fillStyle = '#eef6e6'; x.font = '700 18px "Space Mono", monospace'; x.fillText(l2, 14, 116); tex.needsUpdate = true; }
  majNav('35-C', 'trajet habituel', false);
  radio.visible = nav.visible = false;
  zonesCockpit.push(radio.userData.zone, nav.userData.zone);
  // collisions de la soucoupe aux deux emplacements
  for (const L of Object.values(LIEUX)) phys.cylindre(L.x, L.z, 2.15, L.y, L.y + 1.2, { tag: 'soucoupe' });
  function placerVaisseau(lieu){ const L = LIEUX[lieu] || LIEUX.garage; vaisseau.position.set(L.x, L.y, L.z); vaisseau.rotation.set(0, L.yaw, 0); }
  placerVaisseau('garage');

  // bottes : modèle à part (on les prend), et paire qu'on accroche aux pieds du voyageur
  function modeleBotte(){ const g = new THREE.Group();
    g.add(avecTrait(new THREE.CylinderGeometry(0.11, 0.12, 0.26, 12).translate(0, 0.17, -0.02), matC('#7a4a32'), 1.08));
    const pied = avecTrait(new THREE.SphereGeometry(0.13, 12, 8).scale(1, 0.55, 1.5).translate(0, 0.05, 0.06), matC('#7a4a32'), 1.07); g.add(pied);
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 14).scale(1, 1, 1.4).translate(0, 0.0, 0.05), matC('#ff7fc2')));
    g.add(new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.014, 6, 16).rotateX(PI / 2).translate(0, 0.28, -0.02), new THREE.MeshBasicMaterial({ color: '#B4F53B' })));
    return g; }
  const bottesSol = new THREE.Group(); for (const s of [-1, 1]) { const b = modeleBotte(); b.position.set(s * 0.16, 0, 0); b.rotation.y = s * 0.15; bottesSol.add(b); }
  bottesSol.position.set(BOT.x, PY + 0.35, BOT.z); bottesSol.rotation.y = -0.6; bottesSol.scale.setScalar(1.4); scene.add(bottesSol); parLieu.c35.push(bottesSol);

  // portail vert (voyage de la soucoupe) : spirale animée
  const portailU = { uT: { value: 0 }, uA: { value: 0 } };
  const portail = new THREE.Mesh(new THREE.CircleGeometry(4.2, 64), new THREE.ShaderMaterial({ uniforms: portailU, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uT; uniform float uA; varying vec2 vU;
      void main(){ float r = length(vU), a = atan(vU.y, vU.x); if (r > 1.0) discard;
        float sp = sin(a * 3.0 + r * 14.0 - uT * 6.0) * 0.5 + 0.5, bord = smoothstep(1.0, 0.82, r), coeur = smoothstep(0.55, 0.0, r);
        vec3 c = mix(vec3(0.18, 0.5, 0.12), vec3(0.71, 0.96, 0.23), sp); c = mix(c, vec3(0.95, 1.0, 0.82), coeur * 0.8);
        float lis = smoothstep(0.86, 0.95, r) * smoothstep(1.0, 0.95, r);
        gl_FragColor = vec4(c + lis * 0.6, uA * (bord * 0.92 + lis)); }` }));
  portail.visible = false; portail.renderOrder = 7; scene.add(portail);

  /* =====================================================================
     CIEL, LUMIÈRES ET AMBIANCES
     ===================================================================== */
  // ciel jaune de 35-C (dôme), nuages verts, planète à anneaux
  const cielU = { haut: { value: new THREE.Color('#efb941') }, horizon: { value: new THREE.Color('#fff2b4') } };
  const ciel35 = new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 16), new THREE.ShaderMaterial({ uniforms: cielU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 haut; uniform vec3 horizon; varying vec3 vP; void main(){ float k = smoothstep(-0.05, 0.55, vP.y); gl_FragColor = vec4(mix(horizon, haut, k), 1.0); }' }));
  ciel35.renderOrder = -10; scene.add(ciel35);
  const deco35 = new THREE.Group(); scene.add(deco35);
  { const p = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 20), new THREE.MeshBasicMaterial({ color: '#f6ecd0', fog: false })); p.position.set(-420, 330, -760); deco35.add(p);
    const o = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 20, 0, PI), new THREE.MeshBasicMaterial({ color: '#e3cf9e', fog: false })); o.position.copy(p.position); o.rotation.set(0.3, 1.9, 0); deco35.add(o);
    const ann = new THREE.Mesh(new THREE.RingGeometry(95, 140, 64), new THREE.MeshBasicMaterial({ color: '#d9b97a', side: THREE.DoubleSide, transparent: true, opacity: 0.75, fog: false })); ann.position.copy(p.position); ann.rotation.set(1.25, 0.2, 0.35); deco35.add(ann);
    const lune = new THREE.Mesh(new THREE.SphereGeometry(18, 20, 12), new THREE.MeshBasicMaterial({ color: '#cfe3a0', fog: false })); lune.position.set(380, 420, -620); deco35.add(lune);
    const mb = new THREE.MeshBasicMaterial({ color: '#a9bf52', fog: false }), mo = new THREE.MeshBasicMaterial({ color: '#7f9a38', fog: false });
    for (let i = 0; i < 16; i++) { const g = new THREE.Group(), a = i / 16 * PI * 2 + alea() * 0.3, r = 380 + alea() * 300;
      for (let k = 0; k < 5; k++) { const s = 18 + alea() * 18, m = new THREE.Mesh(new THREE.SphereGeometry(s, 14, 8), mb); m.position.set((k - 2) * 22, alea() * 6, 0); m.scale.y = 0.55; g.add(m); const o2 = new THREE.Mesh(new THREE.SphereGeometry(s * 0.92, 14, 8), mo); o2.position.set((k - 2) * 22, -s * 0.25, 4); o2.scale.y = 0.45; g.add(o2); }
      g.position.set(Math.cos(a) * r, 150 + alea() * 120, Math.sin(a) * r); g.lookAt(0, g.position.y, 0); deco35.add(g); } }
  const soleil = new THREE.DirectionalLight('#ffffff', 2.2);
  soleil.castShadow = ombres;
  const OMBRE = { taille: Q === 'qualite' ? 4096 : 2048, demi: Q === 'qualite' ? 34 : 30 };
  if (ombres) { soleil.shadow.mapSize.set(OMBRE.taille, OMBRE.taille); const c = soleil.shadow.camera; c.left = -OMBRE.demi; c.right = OMBRE.demi; c.top = OMBRE.demi; c.bottom = -OMBRE.demi; c.near = 1; c.far = 400; soleil.shadow.bias = -0.0004; soleil.shadow.normalBias = 0.04; }
  scene.add(soleil, soleil.target);
  const hemi = new THREE.HemisphereLight('#ffffff', '#6a5a48', 1.0); scene.add(hemi);
  scene.fog = new THREE.Fog('#0e1a1f', 40, 170);
  const ZONES = {
    garage: { dir: new V3(14, 40, 22) },
    c35: { dir: new V3(70, 85, 30) },
    prive: { dir: new V3(-30, 60, 40) }
  };
  const sAx = new V3(), sAy = new V3(), sP = new V3();
  let dirSol = ZONES.garage.dir;
  const calerAxes = d => { dirSol = d; const n = d.clone().normalize(); sAx.crossVectors(new V3(0, 1, 0), n).normalize(); sAy.crossVectors(n, sAx).normalize(); };
  calerAxes(dirSol);
  const AMB = {
    atelier: { soleil: '#ffe9c4', fs: 2.0, ciel: '#d6dcef', sol: '#4a3c2e', fh: 0.95, lum: [0.98, 0.93, 0.84], ombre: [0.42, 0.46, 0.54], voile: [0, 0, 0, 0], tubes: '#fffbe8', secours: '#5a1a14', rouge: 0, brume: '#0e1a1f' },
    secours: { soleil: '#ff9a7a', fs: 0.85, ciel: '#ff8a7a', sol: '#200c0c', fh: 0.6, lum: [0.9, 0.52, 0.48], ombre: [0.24, 0.14, 0.18], voile: [0.2, 0.02, 0.02, 0.06], tubes: '#3d3c36', secours: '#ff3a24', rouge: 18, brume: '#1a0b0d' },
    c35: { soleil: '#fff4dc', fs: 2.5, ciel: '#fff0b4', sol: '#b07a3a', fh: 1.1, lum: [1.03, 1, 0.94], ombre: [0.6, 0.46, 0.74], voile: [0, 0, 0, 0], brume: '#f2d98c' },
    prive: { soleil: '#d6e4ff', fs: 1.5, ciel: '#8fb0e8', sol: '#2a2f45', fh: 0.85, lum: [0.86, 0.92, 1.04], ombre: [0.3, 0.32, 0.52], voile: [0.02, 0.03, 0.08, 0.05], brume: '#232c52' }
  };
  const C = cel(THREE);
  let ambNom = 'atelier', zoneAct = null;
  function appliquer(){
    const z35 = zoneAct === 'c35', zp = zoneAct === 'prive', a = z35 ? AMB.c35 : zp ? AMB.prive : AMB[ambNom] || AMB.atelier;
    soleil.color.set(a.soleil); soleil.intensity = a.fs; hemi.color.set(a.ciel); hemi.groundColor.set(a.sol); hemi.intensity = a.fh;
    C.uLum.value.setRGB(...a.lum); C.uOmbre.value.setRGB(...a.ombre); C.uVoile.value.set(...a.voile); C.uSeuil.value = 0.24 * a.fs / a.fh;
    B.mats.panneau.color.setRGB(...a.lum.map(v => Math.min(1, 0.35 + v * 0.65)));
    scene.fog.color.set(a.brume); scene.fog.near = z35 ? 90 : zp ? 45 : 40; scene.fog.far = z35 ? 720 : zp ? 260 : 170;
    scene.background = z35 || zp ? null : T.etoiles; ciel35.visible = z35; deco35.visible = z35;
    if (!z35 && !zp) { matTubes.color.set(a.tubes); matSecours.color.set(a.secours); lampeSecours.intensity = a.rouge; } else lampeSecours.intensity = 0;
    calerAxes(ZONES[zoneAct] ? ZONES[zoneAct].dir : ZONES.garage.dir);
    for (const o of parLieu.garage) o.visible = !z35 && !zp; for (const o of parLieu.c35) o.visible = z35; for (const o of parLieu.prive) o.visible = zp;
  }
  function ambiance(nom){ ambNom = AMB[nom] ? nom : 'atelier'; appliquer(); }

  /* =====================================================================
     CARTES VUES DE DESSUS (une par lieu, dessinées une fois)
     ===================================================================== */
  const dessinCarte = (cadre, dessin) => { const cv = document.createElement('canvas'); cv.width = (cadre.x1 - cadre.x0) * cadre.ech; cv.height = (cadre.z1 - cadre.z0) * cadre.ech; const x = cv.getContext('2d'), E = cadre.ech;
    const R = (x0, x1, z0, z1, c) => { x.fillStyle = c; x.fillRect((x0 - cadre.x0) * E, (z0 - cadre.z0) * E, (x1 - x0) * E, (z1 - z0) * E); };
    const P = (pts, c, trait) => { x.beginPath(); pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo']((a - cadre.x0) * E, (b - cadre.z0) * E)); x.closePath(); if (c) { x.fillStyle = c; x.fill(); } if (trait) { x.strokeStyle = trait; x.lineWidth = 2; x.stroke(); } };
    const Ci = (cx, cz, r, c) => { x.fillStyle = c; x.beginPath(); x.arc((cx - cadre.x0) * E, (cz - cadre.z0) * E, r * E, 0, 7); x.fill(); };
    dessin(x, R, P, Ci, E); return { canvas: cv, ...cadre }; };
  const cartes = {
    garage: dessinCarte({ x0: -16, x1: 26, z0: -18, z1: 16, ech: 8, fond: '#0b1418' }, (x, R, P, Ci) => {
      R(-16, 26, -18, 16, '#0b1418'); P(BORD, '#5f7c38', '#1a2225');
      R(3.0, 13.6, -6.0, -4.1, '#7c9f45'); R(-6.8, 13.6, 4.1, 6.0, '#7c9f45'); R(-6.8, -5.2, -4.1, 4.1, '#7c9f45');
      R(4.6, 13.6, -4.1, 4.1, '#55585a'); R(12.35, 13.65, -6, 6, '#b9b4a8');
      R(-6.6, 3.0, -9.6, -4.1, '#1a2225'); R(-6.45, 2.85, -9.45, -4.25, '#c9b98f');
      R(GX0 - 0.2, GX1 + 0.2, GZ0 - 0.2, GZ1 + 0.2, '#1a2225'); R(GX0, GX1, GZ0, GZ1, '#a29d91'); R(GX1, GX1 + 0.2, PORTE.z0, PORTE.z1, '#a29d91');
      R(EX0, EX1, EZ0, EZ1, '#a87b47'); R(EX0, EX1, -3.2, -3.1, '#ffffff'); R(SX0, SX1, SZ0, SZ1, '#7d878a'); R(GX0 + 0.05, -3.0, GZ1 - 0.5, GZ1, '#7d878a'); R(-2.7, -1.3, GZ1 - 0.7, GZ1, '#e6e4dc');
      R(MAISON.x0, MAISON.x1, GZ0 - 0.25, GZ0 + 0.05, '#e6dfcd');
      x.font = '700 22px Fredoka, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#efe6c8'; x.fillText('Garage', 16 * 8, 18.8 * 8); x.fillText('Allée', 25.4 * 8, 24.6 * 8); }),
    c35: dessinCarte({ x0: 560, x1: 668, z0: -34, z1: 34, ech: 4, fond: '#ecca6a' }, (x, R, P, Ci) => {
      R(560, 668, -34, 34, '#e9c264'); P(PLAT, '#c98f4f', '#6a3f1f'); R(612, 654, -24, 24, '#7c9a3b'); R(611.5, 612.5, -16.5, 16.5, '#6a3f1f');
      x.strokeStyle = '#B4F53B'; x.lineWidth = 3; x.setLineDash([6, 5]); x.beginPath(); x.moveTo((610.6 - 560) * 4, (-4 + 34) * 4); x.lineTo((613.4 - 560) * 4, (-0.3 + 34) * 4); x.stroke(); x.setLineDash([]);
      for (const [a, b, h, r] of [[625, -13, 12, 0.75], [636, 2.5, 14, 0.85], [627, 15, 11, 0.7], [644, -8, 13, 0.8], [647, 13, 10.5, 0.65], [619, 1, 8.5, 0.5]]) { Ci(a, b, r * 5, '#4c2c74'); Ci(a, b, r * 1.6, '#9165B5'); void h; }
      for (const y of yeux) Ci(y.pos.x, y.pos.z, 1.4, '#8a5530');
      x.font = '700 15px Fredoka, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#4a2a10'; x.fillText('Plateau', (594 - 560) * 4, (-9 + 34) * 4); x.fillStyle = '#22320f'; x.fillText('Méga-Arbres', (634 - 560) * 4, (-19 + 34) * 4); })
  };

  /* =====================================================================
     ANIMATION
     ===================================================================== */
  let clignT = 0, motif = 0;
  function update(dt, t, px, py, pz, { reduce = false, regard = null } = {}){
    const z = zoneDe(px);
    if (z !== zoneAct) { zoneAct = z; appliquer(); }
    { const tx = OMBRE.demi * 2 / OMBRE.taille; sP.set(px, py, pz); const a = sP.dot(sAx), b = sP.dot(sAy); sP.addScaledVector(sAx, Math.round(a / tx) * tx - a).addScaledVector(sAy, Math.round(b / tx) * tx - b);
      soleil.target.position.copy(sP); soleil.position.copy(sP).add(dirSol); }
    ciel35.position.set(px, 0, pz); deco35.position.set(px * 0.7, 0, pz * 0.7);
    portailU.uT.value = t;
    if (z === 'garage') {
      for (const c of chats) { const k = reduce ? 0 : t; c.g.position.set(c.base.x + Math.sin(k * 0.21 + c.ph) * 1.2, c.base.y + Math.sin(k * 0.37 + c.ph * 2) * 0.6, c.base.z + Math.cos(k * 0.17 + c.ph) * 1.2);
        if (!reduce) { c.g.rotation.x += c.vr.x * dt; c.g.rotation.y += c.vr.y * dt; c.g.rotation.z += c.vr.z * dt; } }
      // guirlande (décor) : les ampoules clignotent en vagues
      clignT -= dt; if (clignT <= 0) { clignT = reduce ? 1e9 : 0.22; motif++;
        D.guirlande.ampoules.forEach((m, i) => { const on = reduce || ((i + motif) % 3 !== 0); m.material = on ? D.guirlande.mats[i % 5] : eteinte; }); }
    } else if (z === 'prive') { if (prive) prive.update(dt, t, reduce);
    } else {
      if (D.lanceur) D.lanceur.lueur.intensity = reduce ? 1.1 : 1.0 + Math.sin(t * 2.4) * 0.35;
      for (const y of yeux) if (regard) y.mesh.lookAt(regard.x, regard.y + 1.3, regard.z);
      bottesSol.rotation.y += reduce ? 0 : dt * 0.6;
    }
  }
  const eteinte = new THREE.MeshBasicMaterial({ color: '#3a3530', fog: false });
  // les globes oculaires (texture dessinée) : un maillage par œil, orienté vers le voyageur
  for (const y of yeux) { const m = new THREE.Mesh(new THREE.SphereGeometry(y.r, 24, 16), serie(THREE, new THREE.MeshLambertMaterial({ map: T.oeil }), T)); m.position.copy(y.pos); m.rotation.y = -PI / 2; scene.add(m); y.mesh = m; parLieu.c35.push(m);
    const p = new THREE.Mesh(new THREE.SphereGeometry(y.r * 1.04, 24, 16, 0, PI * 2, 0, PI * 0.32), matCel('#a5653a')); p.position.copy(y.pos); p.rotation.z = 0; scene.add(p); y.paupiere = p; parLieu.c35.push(p); }
  // la texture d'œil regarde vers +z de la sphère : on tourne la sphère pour que ce soit la face avant
  for (const y of yeux) { const g = y.mesh.geometry; g.rotateY(-PI / 2); }

  // le Point privé : construit (et son fichier chargé) seulement au premier voyage
  let prive = null, privePromesse = null;
  function construirePrive(){
    if (!privePromesse) privePromesse = import('./prive.js').then(m => {
      prive = m.batirPrive({ THREE, scene, B, phys, T, alea, entre, dentele, extrusion, libre, tube, parLieu, ombres });
      Object.assign(at, prive.at); cartes.prive = dessinCarte(prive.carte, prive.carte.dessin);
      zoneAct = null; return prive; });
    return privePromesse;
  }
  // sol naturel : rien (le vide) ; les sols sont des boîtes de collision
  const terrain = () => -1000;
  const hauteurSol = (x, z, y) => phys.hauteurSol(x, z, y, terrain);

  D.vaisseau = vaisseau; D.volant = volant; D.roue = roue; D.aiguilles = aiguilles; D.barre = barre; D.matBarre = matBarre; D.molettes = molettes; D.voyants = voyants; D.zonesCockpit = zonesCockpit;
  D.portail = portail; D.portailU = portailU; D.bottesSol = bottesSol; D.descente = DESC; D.fruitsArbres = fruitsArbres; D.yeux = yeux;
  D.pilote = new V3(-0.3, 1.66, -0.45);      // œil du pilote, repère local de la soucoupe
  D.radio = radio; D.nav = nav; D.majRadio = majRadio; D.majNav = majNav;
  return {
    phys, hauteurSol, pousser: (p, r, h) => phys.pousser(p, r, h), dans: (x, y, z, m) => phys.dans(x, y, z, m), plafond: (x, z, y, h) => phys.plafond(x, z, y, h),
    D, at, modeleBotte, placerVaisseau, LIEUX,
    carte: zone => cartes[zone], zone: zoneDe, construirePrive, priveConstruit: () => !!prive,
    dansGarage: (x, y, z) => x > GX0 && x < GX1 + 0.1 && z > GZ0 && z < GZ1 && y < 2.5,
    ambiance, update, repere, marquer, balise,
    spawn: { x: -3.1, z: -2.6, yaw: 1.25 },
    spawn35: { x: 598.5, z: 1.5, yaw: PI / 2 },
    sortieSoucoupe: { garage: new V3(9.4, 0, -3.1), c35: new V3(594, PLATEAU, 1.3), prive: new V3(XPRIVE - 3.8, 0, 2.6) }
  };
}
