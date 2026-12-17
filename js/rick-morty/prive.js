/* Multivers Escape · Rick & Morty — le Point privé (mode « Beaucoup d'anecdotes »)
   Une clairière isolée, la nuit : herbe sombre, ruisseau qui la traverse, cristaux pâles, sapins, montagnes au loin
   et aurores qui ondulent dans le ciel. Au bord du ruisseau, sur une dalle basse, des toilettes en plein air.
   La soucoupe s'y pose et sert à repartir vers le garage.
   Décor original dessiné par l'équipe (aucune image ni décor repris de la série).
   Ce fichier n'est chargé qu'au premier voyage vers le Point privé (import dynamique depuis monde.js). */
import { MOTIF as MO } from './textures.js';

export const XP = -600;            // origine de la clairière (axe x)

export function batirPrive(o){
  const { THREE, scene, B, phys, alea, entre, dentele, extrusion, libre, tube, parLieu, ombres } = o;
  const { boite, cyl, sphere, tore, solide } = B;
  const V3 = THREE.Vector3, PI = Math.PI, X = XP;
  const at = {};

  B.lot('prive');
  /* ----- le sol : une clairière ronde aux bords irréguliers ----- */
  const R = 16, BORD = [];
  for (let i = 0; i < 26; i++) { const a = i / 26 * PI * 2; BORD.push([X + Math.cos(a) * R, Math.sin(a) * R]); }
  const SOL = dentele(BORD, 1.4, 0.7);
  libre(extrusion(SOL, -1.6, 1.6), '#3e5a4a', { motif: MO.mousse, ep: 0.05 });
  solide(X - R - 2, X + R + 2, -2, 0, -R - 2, R + 2);
  phys.anneau(X, 0, R - 1.4, -1, 4);            // on reste dans la clairière
  // tracé du ruisseau (du nord au sud, en serpentant)
  const RIV = []; for (let k = 0; k <= 24; k++) { const z = -R - 1 + k / 24 * (2 * R + 2); RIV.push([X + 5.2 + Math.sin(z * 0.28) * 1.6 + Math.sin(z * 0.11 + 1) * 0.8, z]); }
  const rivX = z => { const t = (z + R + 1) / (2 * R + 2) * 24, i = Math.max(0, Math.min(23, Math.floor(t))), f = t - i; return RIV[i][0] * (1 - f) + RIV[i + 1][0] * f; };
  // touffes d'herbe et petits cailloux
  for (let i = 0; i < 90; i++) { const a = alea() * PI * 2, r = 2 + alea() * (R - 3), x = X + Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x - rivX(z)) < 1.4) continue;
    const h = entre(0.18, 0.4); cyl(x, 0, z, 0.0, 0.07, h, alea() < 0.5 ? '#5d8a62' : '#4c7a5a', { seg: 4, ry: alea() * 3, contour: false }); }
  for (let i = 0; i < 24; i++) { const a = alea() * PI * 2, r = 3 + alea() * (R - 4), x = X + Math.cos(a) * r, z = Math.sin(a) * r; sphere(x, 0.03, z, entre(0.12, 0.3), '#8c8aa0', { sy: 0.5, seg: 6, motif: MO.roche, ry: alea() * 3 }); }

  /* ----- le ruisseau : il traverse la clairière du nord au sud, en serpentant ----- */
  // berges : galets
  for (const [x, z] of RIV) for (const s of [-1, 1]) if (Math.hypot(x - X, z) < R - 0.5) sphere(x + s * entre(0.85, 1.05), 0.02, z + entre(-0.3, 0.3), entre(0.14, 0.24), s < 0 ? '#9a98ad' : '#86849c', { sy: 0.45, seg: 6, motif: MO.roche });
  // l'eau : un ruban animé (à part)
  const eauU = { uT: { value: 0 } };
  { const pos = [], uv = [], ind = []; const L = RIV.length;
    for (let k = 0; k < L; k++) { const [x, z] = RIV[k], [x2, z2] = RIV[Math.min(L - 1, k + 1)], [x0, z0] = RIV[Math.max(0, k - 1)]; let dx = x2 - x0, dz = z2 - z0; const l = Math.hypot(dx, dz); dx /= l; dz /= l; const nx = -dz, nz = dx, w = 0.8;
      pos.push(x + nx * w, 0.02, z + nz * w, x - nx * w, 0.02, z - nz * w); uv.push(0, k / 3, 1, k / 3); if (k < L - 1) { const a = k * 2; ind.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ind);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: eauU, transparent: true, depthWrite: false, fog: false,
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uT; varying vec2 vU;
        void main(){ float bord = smoothstep(0.0, 0.18, vU.x) * smoothstep(1.0, 0.82, vU.x);
          float r = sin(vU.y * 9.0 - uT * 2.2 + sin(vU.x * 6.0) * 1.5) * 0.5 + 0.5, r2 = sin(vU.y * 23.0 - uT * 3.1 + vU.x * 4.0) * 0.5 + 0.5;
          vec3 c = mix(vec3(0.12, 0.33, 0.42), vec3(0.42, 0.86, 0.86), r * r2 * 0.7);
          gl_FragColor = vec4(c + smoothstep(0.92, 1.0, r * r2) * 0.5, 0.82 * bord); }` }));
    m.renderOrder = 1; scene.add(m); parLieu.prive.push(m); }
  // petit pont de pierres plates pour traverser (sans saut)
  for (let k = -1; k <= 1; k++) { const z = 5.6 + k * 0.05, x = rivX(5.6) + k * 0.55; cyl(x, 0, z, 0.32, 0.36, 0.1, '#a5a3b6', { seg: 9, motif: MO.roche }); }

  /* ----- la dalle basse et les toilettes en plein air, au bord du ruisseau ----- */
  const TX = X + 2.4, TZ = -2.6;
  boite(TX, 0, TZ, 2.4, 0.16, 1.9, '#b9b7c6', { motif: MO.beton, arr: 0.04 });
  for (const [dx, dz] of [[-1.25, -0.2], [1.22, 0.5], [0.3, 1.0], [-0.7, -0.98]]) sphere(TX + dx, 0.02, TZ + dz, entre(0.16, 0.26), '#9a98ad', { sy: 0.5, seg: 6, motif: MO.roche });
  { const y = 0.16, P = '#f3f1ea', P2 = '#dcd9cf';
    cyl(TX, y, TZ, 0.17, 0.22, 0.3, P, { seg: 18 });                                  // pied
    sphere(TX + 0.07, y + 0.36, TZ, 0.27, P, { sx: 1.18, sy: 0.5, sz: 0.9, seg: 18, haut: false });   // cuvette
    tore(TX + 0.07, y + 0.47, TZ, 0.23, 0.045, P2, { rx: PI / 2, seg: 24 });          // abattant (siège)
    boite(TX - 0.31, y + 0.42, TZ, 0.06, 0.52, 0.5, P2, { rz: 0.12, arr: 0.04 });     // couvercle relevé
    boite(TX - 0.43, y + 0.36, TZ, 0.22, 0.42, 0.56, P, { arr: 0.05 });              // réservoir
    boite(TX - 0.43, y + 0.78, TZ, 0.26, 0.05, 0.6, P2, { arr: 0.02 });
    boite(TX - 0.3, y + 0.68, TZ + 0.2, 0.05, 0.03, 0.1, '#c9c7bd', { arr: 0 });     // poignée de chasse
    // un dérouleur planté dans la dalle, et un petit tapis
    cyl(TX + 0.55, y, TZ + 0.6, 0.02, 0.02, 0.62, '#8b9192', { seg: 6 }); cyl(TX + 0.55, y + 0.52, TZ + 0.6, 0.07, 0.07, 0.11, '#ffffff', { rx: PI / 2, seg: 12 });
    boite(TX + 0.4, y, TZ, 0.55, 0.012, 0.7, '#6b5a8a', { arr: 0, contour: false, motif: MO.tissu }); }
  phys.cylindre(TX - 0.1, TZ, 0.42, 0.16, 1.05);
  at.toilettes = new V3(TX, 1.0, TZ);

  /* ----- cristaux pâles (prismes à six pans), en bouquets ----- */
  const cristal = (x, z, h, r, c, inc) => { const ry = alea() * PI;
    cyl(x, 0, z, r, r * 1.05, h, c, { seg: 6, rz: inc, ry, ep: 0.02 });
    cyl(x - Math.sin(inc) * h, h * Math.cos(inc), z, 0, r, r * 1.6, c, { seg: 6, rz: inc, ry, ep: 0.02 }); };
  const COULEURS = ['#bfe8f2', '#d9c8f5', '#a9dff0', '#e6d6ff'];
  const bouquet = (x, z, n, t = 1) => { for (let k = 0; k < n; k++) { const h = entre(0.6, 1.7) * t; cristal(x + entre(-0.5, 0.5), z + entre(-0.5, 0.5), h, entre(0.09, 0.2) * t, COULEURS[(k + Math.floor(alea() * 4)) % 4], entre(-0.35, 0.35)); } phys.cylindre(x, z, 0.75 * t, 0, 1.6 * t); };
  for (const [a, r, n, t] of [[2.4, 11.5, 6, 1.2], [3.3, 9.6, 4, 0.9], [4.1, 12.5, 7, 1.4], [5.0, 10.5, 5, 1.0], [0.9, 12.8, 6, 1.25], [1.6, 7.5, 3, 0.7], [5.7, 13, 5, 1.1]]) bouquet(X + Math.cos(a) * r, Math.sin(a) * r, n, t);
  // quelques cristaux près de la dalle (petits)
  bouquet(TX + 1.6, TZ - 1.6, 3, 0.55);

  /* ----- sapins : une couronne autour de la clairière ----- */
  const sapin = (x, z, h) => { cyl(x, 0, z, 0.12 * h / 4, 0.16 * h / 4, h * 0.25, '#4a3a33', { seg: 7, motif: MO.ecorce });
    for (let k = 0; k < 3; k++) { const y = h * (0.2 + k * 0.22), r = h * (0.32 - k * 0.08); cyl(x, y, z, 0, r, h * 0.42, k % 2 ? '#24453f' : '#2c5149', { seg: 8, ry: alea(), ep: 0.03 }); } };
  for (let i = 0; i < 34; i++) { const a = i / 34 * PI * 2 + entre(-0.05, 0.05), r = entre(R - 0.6, R + 4), x = X + Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x - rivX(z)) < 2.2) continue; sapin(x, z, entre(4.5, 8)); }
  for (const [x, z, h] of [[X - 9, -6, 5.2], [X - 10.5, 5.5, 6], [X + 10, 7, 5.5]]) { sapin(x, z, h); phys.cylindre(x, z, 0.5, 0, h); }

  /* ----- au loin : un cirque de montagnes (sommets enneigés), en lot « loin » sans ombres ----- */
  B.lot('loin-prive');
  for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2 + entre(-0.08, 0.08), r = entre(70, 95), h = entre(22, 46), x = X + Math.cos(a) * r, z = Math.sin(a) * r, l = entre(14, 24);
    cyl(x, -2, z, 0, l, h, alea() < 0.5 ? '#5b5f82' : '#4f5577', { seg: 5, ry: alea() * PI, ep: 0.25, motif: MO.roche });
    cyl(x, -2 + h * 0.72, z, 0, l * 0.28, h * 0.28, '#e6ecf7', { seg: 5, ry: alea() * PI, contour: false }); }
  // collines sombres au pied des montagnes
  for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2, r = entre(32, 48), x = X + Math.cos(a) * r, z = Math.sin(a) * r; sphere(x, -3, z, entre(9, 15), '#2b3f45', { sy: 0.45, seg: 10, contour: false }); }

  const groupes = B.finir(scene, ombres, ['prive', 'loin-prive']);
  parLieu.prive.push(groupes.prive, groupes['loin-prive']);

  /* ----- ciel de nuit (dôme) et aurores qui ondulent ----- */
  const cielU = { haut: { value: new THREE.Color('#0b1030') }, horizon: { value: new THREE.Color('#2f3a6e') } };
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({ uniforms: cielU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 haut; uniform vec3 horizon; varying vec3 vP;
      float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main(){ float k = smoothstep(-0.05, 0.6, vP.y); vec3 c = mix(horizon, haut, k);
        vec3 q = floor(vP * 260.0); float e = step(0.9965, h(q)) * smoothstep(0.02, 0.25, vP.y);
        gl_FragColor = vec4(c + e * vec3(0.9, 0.95, 1.0), 1.0); }` }));
  ciel.renderOrder = -10; scene.add(ciel); parLieu.prive.push(ciel);
  const aurU = { uT: { value: 0 } };
  const matAur = new THREE.ShaderMaterial({ uniforms: aurU, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: 'uniform float uT; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z += sin(uv.x * 9.0 + uT * 0.35) * 8.0 + sin(uv.x * 21.0 - uT * 0.5) * 3.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: `uniform float uT; varying vec2 vU;
      void main(){ float bandes = sin(vU.x * 70.0 + sin(vU.x * 9.0 + uT * 0.6) * 3.0) * 0.5 + 0.5;
        float a = smoothstep(0.0, 0.25, vU.y) * smoothstep(1.0, 0.45, vU.y) * smoothstep(0.0, 0.12, vU.x) * smoothstep(1.0, 0.88, vU.x);
        vec3 c = mix(vec3(0.25, 0.95, 0.6), vec3(0.62, 0.42, 0.95), smoothstep(0.35, 0.95, vU.y));
        gl_FragColor = vec4(c * (0.55 + bandes * 0.6), a * (0.35 + bandes * 0.35)); }` });
  const aurores = new THREE.Group(); scene.add(aurores); parLieu.prive.push(aurores);
  for (const [y, z, rx, l, h, ry] of [[70, -150, 0.25, 420, 60, 0.15], [85, -110, 0.35, 360, 50, -0.35], [60, 120, -0.2, 380, 45, 0.6]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(l, h, 80, 1), matAur); m.position.set(X, y, z); m.rotation.set(rx, ry, 0); aurores.add(m); }
  // lueur des cristaux (points de lumière doux, sans ombre)
  for (const [a, r] of [[2.4, 11.5], [4.1, 12.5], [0.9, 12.8]]) { const l = new THREE.PointLight('#a9e4ff', 0.8, 9, 1.6); l.position.set(X + Math.cos(a) * r, 1.2, Math.sin(a) * r); scene.add(l); parLieu.prive.push(l); }
  for (const m of parLieu.prive) m.visible = false;

  /* ----- carte vue de dessus ----- */
  const carte = { x0: X - 22, x1: X + 22, z0: -22, z1: 22, ech: 6, fond: '#141a2e',
    dessin: (x, Rr, Pp, Ci) => { Rr(X - 22, X + 22, -22, 22, '#141a2e'); Pp(SOL, '#3e5a4a', '#0b1418');
      x.strokeStyle = '#6fd6d6'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); RIV.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo']((a - (X - 22)) * 6, (b + 22) * 6)); x.stroke();
      Rr(TX - 1.2, TX + 1.2, TZ - 0.95, TZ + 0.95, '#b9b7c6'); Ci(TX, TZ, 0.35, '#ffffff');
      for (const [a, r] of [[2.4, 11.5], [3.3, 9.6], [4.1, 12.5], [5.0, 10.5], [0.9, 12.8], [1.6, 7.5], [5.7, 13]]) Ci(X + Math.cos(a) * r, Math.sin(a) * r, 0.8, '#bfe8f2');
      x.font = '700 15px Fredoka, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#e6ecf7'; x.fillText('Clairière', 22 * 6, 6 * 6); } };

  function update(dt, t, reduce){ eauU.uT.value = reduce ? 0 : t; aurU.uT.value = reduce ? 0 : t; }
  return { at, carte, update, cielU, rivX };
}
