/* Multivers Escape · Totally Spies — le monde
   Une petite ville chic et ensoleillée de Californie, dans l'esprit des décors de la série (aplats de couleurs vives,
   verrières, toits de tuiles rouges, fenêtres arrondies, salons roses), mais entièrement dessinée par l'équipe :
   - la plage, la promenade et le camion de glaces ;
   - le campus « Mali-U » : portique aux deux tours orange, lycée lilas au dôme bleu (on y entre), résidence, piscine et plongeoir ;
   - le centre commercial « Galeries du Soleil » : 9 boutiques meublées autour d'un atrium vitré et d'une fontaine ;
   - la place du Soleil : kiosque, camion de télévision, café Azur (on y entre), cinéma Ciné Palace (on entre dans le hall) ;
   - les villas : la villa de verre (salon au canapé rond enfoncé, bar-aquarium, mezzanine), la villa rose au dôme et
     son jacuzzi en cœur, la maison aux fenêtres arrondies, la villa méditerranéenne ;
   - le QG secret de l'agence (40 m sous terre) et, au large, l'île et la tour de la Docteure Paillettes.
   Quatre entrées secrètes vers le QG, signalées par une balise rose : le casier n° 7 du lycée, la cabine photo,
   le canapé rond de la villa de verre et le jacuzzi en cœur. Aucune image, aucun logo ni personnage de la série. */
import { creerPhysique, creerBatisseur, cel, serie } from './batisseur.js';
import { MOTIF as MO } from './textures.js';
import { creerDecor } from './decor.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const QG_Y = -40;
export const ILE = { x: 60, z: -112, r: 24 };

export function creerMonde({ THREE, scene, Q, T }){
  const V3 = THREE.Vector3, PI = Math.PI;
  const ombres = Q !== 'performance';
  const phys = creerPhysique();
  const B = creerBatisseur(THREE, T, phys, { motifs: T.motifs });
  const { boite, cyl, sphere, tore, panneau, solide } = B;
  const DC = creerDecor({ THREE, B, phys, MO });
  const D = {};                       // objets animés ou à retrouver (pour main.js)
  const at = {};                      // positions des points d'anecdote (par modèle)
  const ancres = [];                  // anneaux d'accroche du sèche-cheveux grappin
  const passages = [];                // entrées secrètes vers le QG
  const interieurs = [];              // bâtiments où l'on entre : leur toit disparaît quand on est dedans
  const actions = [];                 // petites activités (cabine d'essayage, glaces, juke-box…)
  const eaux = [];                    // piscines (on peut nager dedans)
  const matCel = c => serie(THREE, new THREE.MeshLambertMaterial({ color: c }), T);
  // dalle de sol (sable, trottoir, route, allée, parquet…) : solide, pour qu'on marche dessus et pas 3 à 12 cm dedans
  const sol = (x0, x1, z0, z1, c, y = 0, h = 0.05, o = {}) => boite((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, h, z1 - z0, c, { contour: false, motif: MO.dallage, solide: true, ...o });
  const ancre = (x, y, z) => { ancres.push(new V3(x, y, z)); tore(x, y + 0.08, z, 0.55, 0.09, '#ff4fb4', { rx: PI / 2, kind: 'lum', contour: false, seg: 20 }); };
  const ASPH = '#6f6a9a', TROT = '#fbe6f2', BL = '#ffffff';
  function interieur(id, x0, x1, z0, z1, y0, y1, camMax = 4.6){ const z = { id, x0, x1, z0, z1, y0, y1, camMax, groupe: null, cols: [] }; interieurs.push(z); return z; }
  // toit ou plafond plat d'un intérieur (lot à part : caché quand on est dedans)
  function plafond(id, x0, x1, z0, z1, y, c = BL, ep = 0.3, bord = null){
    B.lot('toit-' + id);
    boite((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0 - 0.02, ep, z1 - z0 - 0.02, c, { solide: true, tag: id, contour: !!bord });   // 1 cm en retrait : ses bords ne touchent plus les faces des murs
    if (bord) boite((x0 + x1) / 2, y + ep, (z0 + z1) / 2, x1 - x0 + 0.3, 0.35, z1 - z0 + 0.3, bord, { solide: true, tag: id });
    B.lot('ville');
  }
  // piscine : bassin creusé (fond à -1,2), marches à une extrémité, eau transparente
  // eau des piscines : turquoise, réseau de reflets qui ondule (caustiques) et éclats blancs, comme dans la série
  const eauU = { uT: { value: 0 }, uLum: cel(THREE).uLum };
  const matEau = new THREE.ShaderMaterial({ uniforms: eauU, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uT; uniform vec3 uLum; varying vec3 vP;
      float res(vec2 p){ vec2 q = p; float c = 0.0; for (int i = 0; i < 3; i++) { q = vec2(q.x + sin(q.y * 1.7 + uT * 0.9) * 0.45, q.y + sin(q.x * 1.3 - uT * 0.7) * 0.45); c += abs(sin(q.x * 2.1) * sin(q.y * 2.3)); } return c / 3.0; }
      void main(){
        vec2 p = vP.xz * 0.9; float c = res(p), l = smoothstep(0.62, 0.8, c);
        vec3 col = mix(vec3(0.16, 0.72, 0.98), vec3(0.42, 0.9, 1.0), smoothstep(0.2, 0.7, c));
        float ec = step(0.985, sin(vP.x * 1.3 + vP.z * 0.7 + uT * 0.8) * sin(vP.z * 1.1 - uT * 0.6));
        col = mix(col, vec3(1.0), l * 0.55 + ec * 0.6);
        gl_FragColor = vec4(col * mix(vec3(1.0), uLum, 0.8), 0.72 + l * 0.2);
      }` });
  const PISCINES = [[-21, -7, -3, 5], [62, 80, -3, 5], [30, 42, -8, -2]];
  // piscine : bassin creusé (fond à -1,2) en mosaïque, margelle blanche arrondie, marches, eau animée
  function piscine(x0, x1, z0, z1, { marches = 'e' } = {}){
    eaux.push({ x0, x1, z0, z1 });
    boite((x0 + x1) / 2, -1.4, (z0 + z1) / 2, x1 - x0, 0.3, z1 - z0, '#7fdcff', { contour: false, solide: true, motif: MO.mosaique, arr: 0 });
    for (const [a, b, c, d] of [[x0, x1, z0 - 0.15, z0], [x0, x1, z1, z1 + 0.15], [x0 - 0.15, x0, z0, z1], [x1, x1 + 0.15, z0, z1]]) boite((a + b) / 2, -1.2, (c + d) / 2, b - a, 1.24, d - c, '#9fe8ff', { contour: false, motif: MO.mosaique, arr: 0 });
    for (const [a, b, c, d] of [[x0 - 0.45, x1 + 0.45, z0 - 0.45, z0 + 0.01], [x0 - 0.45, x1 + 0.45, z1 - 0.01, z1 + 0.45], [x0 - 0.45, x0 + 0.01, z0, z1], [x1 - 0.01, x1 + 0.45, z0, z1]]) boite((a + b) / 2, -0.02, (c + d) / 2, b - a, 0.16, d - c, '#ffffff', { contour: false, arr: 0.07, motif: MO.pierre, solide: true });   // margelle 1 cm au-dessus de l'eau (son bord ne se confond plus avec le carrelage et la terrasse)
    const xs = marches === 'e' ? [x1 - 1.5, x1 - 1, x1 - 0.5] : [x0, x0, x0], tops = [-0.8, -0.45, -0.1];
    for (let i = 0; i < 3; i++) { const a = marches === 'e' ? xs[i] : x0, b = marches === 'e' ? x1 : x0 + 1.5 - i * 0.5; boite((a + b) / 2, -1.2, (z0 + z1) / 2, b - a, tops[i] + 1.2, Math.min(2.4, z1 - z0), '#ffffff', { contour: false, solide: true, arr: 0.04 }); }
    for (const s2 of [-1, 1]) { const x = marches === 'e' ? x1 - 0.2 : x0 + 0.2, z = (z0 + z1) / 2 + s2 * 1.4; tore(x, 0.5, z, 0.35, 0.04, '#e9e2f0', { arc: PI, ry: PI / 2, seg: 10, contour: false }); cyl(x - 0.35 * (marches === 'e' ? 1 : -1), -0.9, z, 0.04, 0.04, 1.4, '#e9e2f0', { seg: 6, contour: false }); }
    const eau = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-PI / 2), matEau);
    eau.position.set((x0 + x1) / 2, -0.12, (z0 + z1) / 2); eau.renderOrder = 3; scene.add(eau);
  }
  const refletsEau = T.reflets.clone(); refletsEau.repeat.set(0.25, 0.25); refletsEau.needsUpdate = true;
  // balises bien visibles (anecdotes, entrées du QG) : un badge et une colonne de lumière qui dépasse des toits
  const texBadge = { anecdote: T.badge('anecdote'), fait: T.badge('fait'), qg: T.badge('qg'), portail: T.badge('portail') };
  const geoFaisceau = new THREE.CylinderGeometry(0.55, 0.55, 46, 12, 1, true).translate(0, 23, 0);
  { const uv = geoFaisceau.attributes.uv, n = uv.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = uv.getY(i); geoFaisceau.setAttribute('k', new THREE.BufferAttribute(a, 1)); }
  const matFaisceau = c => new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(c) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'attribute float k; varying float vK; varying float vD; void main(){ vK = k; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 c; varying float vK; varying float vD; void main(){ float a = 0.78 * (1.0 - vK * 0.8) * smoothstep(9.0, 22.0, vD); if (a < 0.01) discard; gl_FragColor = vec4(mix(c, vec3(1.0), 0.2 * (1.0 - vK)), a); }' });
  function balise(type, x, y, z, couleur){
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBadge[type], transparent: true, depthWrite: false })); s.scale.set(1.4, 1.4, 1); s.position.set(x, y, z); s.renderOrder = 6; scene.add(s);
    const f = new THREE.Mesh(geoFaisceau, matFaisceau(couleur)); f.renderOrder = 5;
    f.position.set(x, y + 0.7, z); scene.add(f);
    if (y < -20) f.scale.y = 0.17; // sous terre (QG) : colonne courte, sinon elle perçait le sol du campus
    s.userData = { y0: y, faisceau: f, type }; return s;
  }

  /* ================= sol, plage, mer, collines ================= */
  // pelouse : une forme percée aux piscines (sinon l'herbe recouvrait l'eau, qui paraissait verte)
  { const sh = new THREE.Shape([new THREE.Vector2(-92, 36), new THREE.Vector2(112, 36), new THREE.Vector2(112, -106), new THREE.Vector2(-92, -106)]);
    for (const [x0, x1, z0, z1] of PISCINES) sh.holes.push(new THREE.Path([new THREE.Vector2(x0, -z0), new THREE.Vector2(x0, -z1), new THREE.Vector2(x1, -z1), new THREE.Vector2(x1, -z0)]));
    const gazon = new THREE.ShapeGeometry(sh).rotateX(-PI / 2); B.forme(gazon, '#5ccb3f', { motif: MO.herbe }); }
  sol(-92, 112, -52, -36, '#ffd98a', 0, 0.03, { motif: MO.sable });
  sol(-92, 112, -52.8, -52, BL, 0, 0.05, { kind: 'lum' });
  sol(-92, 112, -36, -31, '#ffc3e1', 0, 0.06);
  for (let x = -92; x < 112; x += 4) sol(x, x + 0.12, -36, -31, '#ffffff', 0.06, 0.01, { contour: false });
  const mer = new THREE.Mesh(new THREE.PlaneGeometry(3000, 1500).rotateX(-PI / 2), matCel('#1fa3ff'));
  mer.position.set(0, -0.4, -803); scene.add(mer);
  T.reflets.repeat.set(90, 45);
  const reflets = new THREE.Mesh(new THREE.PlaneGeometry(3000, 1500).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: T.reflets, transparent: true, opacity: 0.55, depthWrite: false }));
  reflets.position.set(0, -0.36, -803); scene.add(reflets);
  // collines vertes à l'horizon (au sud, à l'est et à l'ouest), avec quelques maisons
  for (let i = 0; i < 16; i++) { const a = -0.25 + i / 15 * (PI + 0.5), r = 230 + (i % 3) * 40; sphere(10 + Math.cos(a) * r * 1.1, -20, 40 + Math.sin(a) * r, 55 + (i % 4) * 14, i % 2 ? '#6fd05a' : '#58bf4c', { sy: 0.55, seg: 16, contour: false }); }
  // campagne autour de la ville jusqu'aux collines (avant : la ville flottait au-dessus du vide et on voyait le ciel rose
  // tout autour, surtout de haut) ; prairie à l'est, à l'ouest et au sud, plage qui continue à l'est et à l'ouest
  { const G = 1300, plan = (x0, x1, z0, z1, y, c, o) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); B.forme(g, c, o); };
    plan(-G, -92, -36, G, 0, '#5ccb3f', { motif: MO.herbe }); plan(112, G, -36, G, 0, '#5ccb3f', { motif: MO.herbe }); plan(-92, 112, 106, G, 0, '#5ccb3f', { motif: MO.herbe });
    plan(-G, -92, -52, -36, 0.03, '#ffd98a', { motif: MO.sable }); plan(112, G, -52, -36, 0.03, '#ffd98a', { motif: MO.sable });
    plan(-G, -92, -52.8, -52, 0.05, '#ffffff', { kind: 'lum' }); plan(112, G, -52.8, -52, 0.05, '#ffffff', { kind: 'lum' }); }
  // limites (murs invisibles, plus hauts que le plafond du vol), la mer reste ouverte au nord
  solide(-95, -92, -1, 70, -52, 108); solide(112, 115, -1, 70, -52, 108); solide(-95, 115, -1, 70, 106, 109);

  /* ================= routes et trottoirs ================= */
  const route = (x0, x1, z0, z1) => sol(x0, x1, z0, z1, ASPH, 0, 0.05, { motif: MO.asphalte });
  route(-88, 108, 18, 25); route(-88, 108, 94, 101); route(-88, -81, 25, 94); route(101, 108, 25, 94);
  for (let x = -80; x <= 100; x += 7) { sol(x - 1.5, x + 1.5, 21.4, 21.6, BL, 0.05, 0.02); sol(x - 1.5, x + 1.5, 97.4, 97.6, BL, 0.05, 0.02); }
  for (let z = 30; z <= 90; z += 7) { sol(-84.6, -84.4, z - 1.5, z + 1.5, BL, 0.05, 0.02); sol(104.4, 104.6, z - 1.5, z + 1.5, BL, 0.05, 0.02); }
  const pieton = (x0, x1, z0, z1) => { for (let k = 0; k < 6; k++) { const a = x0 + (x1 - x0) * (k + 0.2) / 6; sol(a, a + (x1 - x0) / 6 * 0.6, z0, z1, BL, 0.05, 0.02); } };
  pieton(-33, -27, 18.4, 24.6); pieton(0, 6, 18.4, 24.6); pieton(72, 78, 18.4, 24.6);
  sol(-88, 108, 15.5, 18, TROT, 0, 0.12); sol(-81, 101, 25, 27.5, TROT, 0, 0.12); sol(-81, 101, 91.5, 94, TROT, 0, 0.12); sol(-88, 108, 101, 103.5, TROT, 0, 0.12);
  sol(-81, -78.5, 27.5, 91.5, TROT, 0, 0.12); sol(98.5, 101, 27.5, 91.5, TROT, 0, 0.12);
  for (let x = -76; x <= 96; x += 16) { DC.lampadaire(x, 16.6, '#ff4fb4'); DC.lampadaire(x + 8, 26.4, '#7a54ff'); }

  /* ================= plage et promenade ================= */
  for (let x = -86; x <= 106; x += 12) if (Math.abs(x + 30) > 7 && Math.abs(x - 60) > 6) DC.palmier(x, -33.6, 7 + (x % 3), 0.28, -PI / 2 + (x % 5) * 0.1);
  for (let x = -80; x <= 100; x += 24) DC.banc(x + 6, -31.6, PI, '#7fdcff');
  // tour de surveillance des sauveteurs (escalier, plateforme, anneau d'accroche) : les lunettes de Malik sont là-haut
  { const X = -72, Z = -44;
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cyl(X + a, 0, Z + b, 0.1, 0.12, 3, BL, { seg: 6 });
    boite(X, 3, Z, 2.8, 0.2, 2.8, '#ffffff', { solide: true });
    for (const s of [-1, 1]) boite(X + s * 1.35, 3.2, Z, 0.1, 0.9, 2.8, '#ff2f5a', {}); boite(X, 3.2, Z - 1.35, 2.8, 0.9, 0.1, '#ff2f5a', {});
    for (const [a, b] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) cyl(X + a, 3.2, Z + b, 0.05, 0.05, 2, BL, { seg: 6 });
    DC.toitQuatrePentes(X - 1.6, X + 1.6, Z - 1.6, Z + 1.6, 5.2, 1, '#ff2f5a', 0.2);
    for (let i = 0; i < 8; i++) boite(X, 0, Z + 1.5 + (7 - i) * 0.3 + 0.15, 1.2, 0.4 * (i + 1), 0.3, i % 2 ? '#ffffff' : '#ffe05a', { solide: true, contour: i === 7 });
    phys.boite(X - 1.4, X + 1.4, 3.2, 4.1, Z - 1.4, Z - 1.3); phys.boite(X - 1.4, X - 1.3, 3.2, 4.1, Z - 1.4, Z + 1.4); phys.boite(X + 1.3, X + 1.4, 3.2, 4.1, Z - 1.4, Z + 1.4);
    ancre(X + 0.6, 3.2, Z - 0.6); D.lunettes = new V3(X - 0.5, 3.35, Z - 0.6); }
  // serviettes, parasols, filet de volley, cabines de plage
  [[-56, -45, 0.2, '#ff4fb4', '#ffe05a'], [-44, -46, -0.3, '#7fdcff', '#ffffff'], [-14, -44, 0.1, '#8ff0c8', '#ff9a4a'], [14, -46, -0.2, '#c69bff', '#ffe05a'], [84, -45, 0.3, '#ff9a4a', '#ffffff']].forEach(([x, z, r, a, b], i) => { DC.serviette(x, z, r, a, b); DC.parasol(x + 1.6, z - 1.2, i % 2 ? '#ff4fb4' : '#ffe05a', '#ffffff', 0.03); });
  for (const s of [-1, 1]) cyl(30 + s * 4, 0, -44, 0.07, 0.07, 2.4, BL, { seg: 6 });
  boite(30, 1.5, -44, 8, 0.9, 0.04, '#fff6e0', { contour: false }); boite(30, 2.35, -44, 8, 0.08, 0.06, '#ff4fb4', { contour: false });
  sphere(26, 0.3, -42, 0.3, '#ff2f5a', { seg: 12 });
  [['#ff4fb4', 80], ['#7fdcff', 85], ['#ffe05a', 90], ['#8ff0c8', 95]].forEach(([c, x]) => { boite(x, 0, -40, 3, 2.6, 2.4, c, { solide: true }); for (let k = 0; k < 3; k++) boite(x - 1 + k, 0.02, -38.79, 0.4, 2.5, 0.02, BL, { contour: false }); DC.toitDeuxPentes(x - 1.6, x + 1.6, -41.3, -38.7, 2.6, 0.8, BL, c); });
  // camion de glaces de Lina sur la promenade
  { const X = -12, Z = -34;
    // cabine 3 cm en avant de la caisse (même face avant : elle scintillait) ; roues posées sur la promenade (elles flottaient)
    boite(X, 0.4, Z, 6, 2.4, 2.4, '#8ff0c8', { solide: true }); boite(X + 2.33, 0.4, Z, 1.4, 1.5, 2.3, '#ff9ad5', {});
    boite(X - 0.5, 1.3, Z + 1.22, 3, 1, 0.05, '#2a1638', { contour: false }); boite(X - 0.5, 2.3, Z + 1.45, 3.4, 0.12, 0.6, '#ff4fb4', { rx: -0.4 });
    for (const [a, b] of [[-2, -1.1], [2, -1.1], [-2, 1.1], [2, 1.1]]) cyl(X + a, 0.06 + 0.42 - 0.15, Z + b, 0.42, 0.42, 0.3, '#2a1638', { rz: PI / 2, seg: 12 });
    cyl(X - 1, 2.8, Z, 0.55, 0.05, 1.6, '#e8a860', { rx: PI, seg: 12 }); sphere(X - 1, 3.6, Z, 0.62, '#ff9ad5', { seg: 12 }); sphere(X - 1, 4.15, Z, 0.45, '#fff2dc', { seg: 12 }); sphere(X - 1, 4.6, Z, 0.12, '#ff2f5a', { seg: 8 });
    panneau('b-glaces', X - 0.5, 2.65, Z + 1.24, 2.6, 0.65, 0);
    actions.push({ id: 'glace', at: new V3(X - 0.5, 1.2, Z + 2.2), r: 2.4, verbe: 'acheter une glace fraise-paillettes' }); }

  /* ================= pont et île de la Docteure Paillettes ================= */
  const BX = ILE.x;
  for (let i = 0; i < 5; i++) boite(BX, 0, -40 - i * 1.6 - 0.8, 8, 0.2 + i * 0.2, 1.6, '#e9e2f0', { solide: true, contour: false });
  boite(BX, 0.6, -69, 8, 0.4, 42, '#e9e2f0', { solide: true, motif: MO.bois });
  for (const x of [BX - 3.8, BX + 3.8]) { boite(x, 1.0, -69, 0.2, 1, 42, '#ff9ad5', {}); phys.boite(x - 0.15, x + 0.15, 1, 2.2, -90, -48, { sol: false }); }
  for (let z = -52; z >= -88; z -= 12) { cyl(BX, -3, z, 0.9, 0.9, 3.6, '#cfc6e8', { seg: 12 }); DC.lampadaire(BX - 3.6, z, '#ff4fb4', 1); }
  const barriere = new THREE.Group();
  for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 2.4, 0.5), matCel(i % 2 ? '#ff4fb4' : '#3a2257')); m.position.set(BX - 3.5 + i, 2.2, -50); barriere.add(m); }
  scene.add(barriere);
  D.barriere = { g: barriere, col: phys.boite(BX - 4, BX + 4, 1, 3.4, -50.4, -49.6, { sol: false }) };
  panneau('prive', BX + 6.5, 2.4, -48, 4, 1.25, 0); boite(BX + 6.5, 0, -48.2, 0.2, 1.8, 0.2, '#3a2257', {});
  cyl(ILE.x, -3, ILE.z, ILE.r, ILE.r + 2, 4, '#b9a2ee', { seg: 32, solide: true, motif: MO.sable });
  for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; sphere(ILE.x + Math.cos(a) * (ILE.r + 1), 0.2, ILE.z + Math.sin(a) * (ILE.r + 1), 2.4 + (i % 3) * 0.8, '#8a6fc4', { sy: 0.6, seg: 8 }); }
  for (const a of [0.4, 1.3, 2.4, 3.4, 4.2, 5.6]) DC.palmier(ILE.x + Math.cos(a) * 18, ILE.z + Math.sin(a) * 18, 8, 0.3, a + PI, 1);
  const TR = { x: ILE.x, z: ILE.z, r: 6, h: 40 };
  cyl(TR.x, 1, TR.z, TR.r, TR.r + 1, TR.h, '#3a2257', { seg: 20, solide: true });
  for (let y = 6; y < TR.h; y += 8) { tore(TR.x, 1 + y, TR.z, TR.r + 0.6, 0.22, '#ff4fb4', { rx: PI / 2, kind: 'lum', contour: false, seg: 40 }); cyl(TR.x, y - 2.5, TR.z, TR.r + 0.08, TR.r + 0.08, 2.6, '#7fdcff', { seg: 20, kind: 'verre', contour: false }); }
  boite(TR.x, 1, TR.z + TR.r + 0.4, 4, 4.4, 0.6, '#ff4fb4', { kind: 'lum', contour: false }); boite(TR.x, 1, TR.z + TR.r + 0.5, 3, 3.8, 0.6, '#120a2a', { contour: false });
  panneau('tour', TR.x, 6.2, TR.z + TR.r + 0.85, 4.8, 1.5, 0);
  cyl(TR.x, TR.h, TR.z, 12, 11, 1, '#3a2a5a', { seg: 32, solide: true });
  tore(TR.x, TR.h + 1.02, TR.z, 8, 0.18, '#ff4fb4', { rx: PI / 2, kind: 'lum', contour: false, seg: 48 });
  tore(TR.x, TR.h + 2.1, TR.z, 11.6, 0.08, '#ffe05a', { rx: PI / 2, seg: 64, arc: PI * 1.9, rz: PI / 2 + 0.16 });
  for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; if (Math.abs(Math.atan2(Math.sin(a - PI / 2), Math.cos(a - PI / 2))) < 0.22) continue; cyl(TR.x + Math.cos(a) * 11.6, TR.h + 1, TR.z + Math.sin(a) * 11.6, 0.06, 0.06, 1.1, '#ffe05a', { seg: 6, contour: false }); }
  phys.anneau(TR.x, TR.z, 11.4, TR.h + 1, TR.h + 3, { a: PI / 2, l: 0.45 });
  const AS = { x: TR.x, z: TR.z + 14.5 };
  for (const dx of [-1.4, 1.4]) boite(AS.x + dx, 1, AS.z, 0.25, TR.h, 0.25, '#e9e2f0', {});
  boite(AS.x, TR.h, TR.z + 12.9, 3, 1, 2.2, '#3a2a5a', { solide: true });
  const cabineAsc = new THREE.Group();
  { const v = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.8, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#8fdcff', transparent: true, opacity: 0.4, side: THREE.DoubleSide })); v.position.y = 1.5; cabineAsc.add(v);
    const f = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.2, 16), matCel('#ff4fb4')); cabineAsc.add(f); const t = f.clone(); t.position.y = 2.9; cabineAsc.add(t); }
  cabineAsc.position.set(AS.x, 1, AS.z); scene.add(cabineAsc);
  D.ascTour = { g: cabineAsc, bas: new V3(AS.x, 1, AS.z), haut: new V3(AS.x, TR.h + 1, AS.z), col: phys.cylindre(AS.x, AS.z, 1.4, 0.9, 1.1) };
  ancre(TR.x, TR.h + 1, TR.z + 10);
  cyl(TR.x, TR.h + 1, TR.z, 3, 3.3, 1.2, '#e9e2f0', { seg: 20, solide: true });
  cyl(TR.x, TR.h + 2.2, TR.z, 0.6, 0.8, 4, '#c9c3dc', { seg: 12, solide: true });
  const machine = new THREE.Group(); machine.position.set(TR.x, TR.h + 6.4, TR.z); scene.add(machine);
  { const parab = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 12, 0, PI * 2, 0, PI / 2.6), serie(THREE, new THREE.MeshLambertMaterial({ color: '#ffd1ec', side: THREE.DoubleSide }), T)); parab.rotation.x = PI; parab.position.y = 1.1; machine.add(parab);
    const emet = new THREE.Mesh(new THREE.OctahedronGeometry(0.6), new THREE.MeshBasicMaterial({ color: '#ff4fb4' })); emet.position.y = 0.4; machine.add(emet);
    for (let i = 0; i < 2; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(3.2 + i * 0.7, 0.12, 8, 48), new THREE.MeshBasicMaterial({ color: i ? '#ffe05a' : '#c69bff' })); a.position.y = -2.2; a.userData.tourne = i ? -0.7 : 1; machine.add(a); } }
  machine.rotation.x = 0.35; machine.rotation.y = 0.9;
  const cristaux = [];
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * PI * 2 + PI / 6, x = TR.x + Math.cos(a) * 5.5, z = TR.z + Math.sin(a) * 5.5;
    cyl(x, TR.h + 1, z, 0.7, 0.9, 1, '#e9e2f0', { seg: 10, solide: true });
    const g = new THREE.Group(); g.position.set(x, TR.h + 2.8, z);
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.75), new THREE.MeshLambertMaterial({ color: '#ff4fb4', emissive: '#ff2f9e', emissiveIntensity: 0.6 })); m.scale.y = 1.6; g.add(m);
    const o = new THREE.Mesh(new THREE.OctahedronGeometry(0.82), B.mats.contour); o.scale.y = 1.6; g.add(o);
    scene.add(g); cristaux.push({ g, m, at: new V3(x, TR.h + 2.4, z), pv: 3 });
  }
  const rayon = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 3.2, 300, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#ff6ec7', transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  rayon.position.set(TR.x, TR.h + 158, TR.z); rayon.visible = false; scene.add(rayon);
  D.tour = { x: TR.x, z: TR.z, h: TR.h, machine, cristaux, rayon };

  /* ================= campus Mali-U ================= */
  sol(-33, -27, -31, 15.5, '#fff1d6', 0, 0.05);                      // grande allée
  sol(-42, -33, -11.5, -8.5, '#fff1d6', 0, 0.05); sol(-53.5, -50.5, 0, 15.5, '#fff1d6', 0, 0.05); sol(-27, -24, 2, 4, '#fff1d6', 0, 0.05);
  // portique : deux tours orange, arche
  for (const tx of [-37, -23]) {
    boite(tx, 0, -31, 4, 10, 4, '#ff9a3c', { solide: true }); boite(tx, 10, -31, 4.4, 0.4, 4.4, '#ffc06a', {}); boite(tx, 3, -31, 4.1, 0.3, 4.1, '#ffc06a', { contour: false });
    for (const ry of [0, PI]) for (const y of [5.6, 8.2]) DC.fenetreArrondie(tx + 0, y - 1.1, -31 + (ry ? -2 : 2), 1.2, 1.9, ry);
    DC.toitQuatrePentes(tx - 2.2, tx + 2.2, -33.2, -28.8, 10.4, 2.4, '#e0553a', 0.3);
  }
  tore(-30, 6, -31, 5.2, 0.45, '#ffc06a', { arc: PI, seg: 32 }); boite(-30, 9, -31, 10, 0.7, 1, '#ff9a3c', {});
  for (const tx of [-37, -23]) { DC.moulures(tx - 2, tx + 2, -33, -29, 10.2, '#d9772a', {}); DC.buisson(tx + (tx < -30 ? -3 : 3), -28.6, 0.9, '#3fae4a', 0, '#ffe05a'); }
  // panneau du campus, face à la plage
  boite(-39.5, 0, -25, 7, 1.6, 0.8, '#ffffff', { solide: true }); panneau('campus', -39.5, 1.1, -25.45, 6.4, 1.4, PI);
  DC.fleurs(-43.5, -35.5, -23.6, -22.2);
  // lycée lilas au dôme bleu (on entre par l'est ou par le sud)
  const LY = { x0: -62, x1: -42, z0: -20, z1: 0, h: 7, c: '#c3a4ff' };
  sol(LY.x0, LY.x1, LY.z0, LY.z1, '#fff0f8', -0.2, 0.3, { solide: true });
  DC.mur('x', LY.x0 - 0.5, LY.x1 + 0.5, LY.z0 - 0.5, LY.z0, 0, LY.h, LY.c, [{ c: -57, w: 2, h: 5.6, bas: 3.4, vitre: true }, { c: -47, w: 2, h: 5.6, bas: 3.4, vitre: true }]);
  DC.mur('x', LY.x0 - 0.5, LY.x1 + 0.5, LY.z1, LY.z1 + 0.5, 0, LY.h, LY.c, [{ c: -58, w: 3, h: 3.2, bas: 0.9, vitre: true }, { c: -52, w: 3, h: 3.4 }, { c: -46, w: 3, h: 3.2, bas: 0.9, vitre: true }]);
  DC.mur('z', LY.z0, LY.z1, LY.x0 - 0.5, LY.x0, 0, LY.h, LY.c, [{ c: -14, w: 3, h: 3.2, bas: 0.9, vitre: true }, { c: -5, w: 3, h: 3.2, bas: 0.9, vitre: true }]);
  DC.mur('z', LY.z0, LY.z1, LY.x1, LY.x1 + 0.5, 0, LY.h, LY.c, [{ c: -16, w: 2.6, h: 3.2, bas: 0.9, vitre: true }, { c: -10, w: 3, h: 3.4 }, { c: -4, w: 2.6, h: 3.2, bas: 0.9, vitre: true }]);
  for (const [x, z, ry] of [[-57, -20.5, PI], [-47, -20.5, PI]]) DC.fenetreArrondie(x, 4.2, z, 1.8, 2.4, ry);
  // bandeaux blancs 4 cm en saillie (avant : à fleur du mur, ils scintillaient avec le lilas)
  boite((LY.x0 + LY.x1) / 2, 6.3, LY.z1 + 0.34, LY.x1 - LY.x0 + 1.08, 0.3, 0.4, BL, {}); boite(LY.x1 + 0.34, 6.3, (LY.z0 + LY.z1) / 2, 0.4, 0.3, LY.z1 - LY.z0 + 1.08, BL, {});
  DC.moulures(LY.x0 - 0.5, LY.x1 + 0.5, LY.z0 - 0.5, LY.z1 + 0.5, LY.h, '#9a7ee0', { bandeau: 3.7 });
  for (const x of [LY.x0 - 0.5, -57, -47, LY.x1 + 0.5]) for (const z of [LY.z0 - 0.62, LY.z1 + 0.62]) boite(x, 0, z, 0.7, LY.h - 0.3, 0.26, '#d6c2ff', { contour: false, arr: 0.08 });
  boite(-52, 3.6, 1.9, 5.4, 0.3, 3.4, '#ffffff', { arr: 0.1 }); for (const x of [-54.3, -49.7]) DC.colonne(x, 0, 3.2, 3.6, 0.24);
  boite(-40.6, 3.5, -10, 2.4, 0.25, 4.6, '#ff4fb4', { arr: 0.08 }); for (const z of [-12, -8]) DC.colonne(-39.6, 0, z, 3.5, 0.2);
  for (const x of [-58, -46]) { boite(x, 0.75, 0.9, 3.2, 0.4, 0.5, '#ffffff', { arr: 0.08 }); for (let k = 0; k < 5; k++) DC.buisson(x - 1.2 + k * 0.6, 0.9, 0.28, '#3fae4a', 1.05, ['#ff4fb4', '#ffe05a'][k % 2]); }
  const zLycee = interieur('lycee', LY.x0, LY.x1, LY.z0, LY.z1, 0, LY.h);
  B.lot('toit-lycee');
  boite((LY.x0 + LY.x1) / 2, LY.h, (LY.z0 + LY.z1) / 2, LY.x1 - LY.x0 + 1.2, 0.35, LY.z1 - LY.z0 + 1.2, '#58c45a', { solide: true, tag: 'lycee' });
  boite((LY.x0 + LY.x1) / 2, LY.h + 0.35, (LY.z0 + LY.z1) / 2, LY.x1 - LY.x0 + 1.4, 0.3, LY.z1 - LY.z0 + 1.4, '#ffffff', { contour: false, solide: true, tag: 'lycee' });
  cyl(-52, LY.h + 0.35, -10, 4.7, 4.7, 1.6, '#3f7fe8', { seg: 8, solide: true, tag: 'lycee' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + PI / 8; DC.hublot(-52 + Math.cos(a) * 4.75, LY.h + 1.15, -10 + Math.sin(a) * 4.75, 0.4, PI / 2 - a); }
  sphere(-52, LY.h + 1.95, -10, 4.6, '#4f8ff0', { haut: true, seg: 8, sy: 0.95 });
  phys.dome(-52, -10, 4.6 * 0.96, LY.h + 1.95, LY.h + 1.95 + 4.6 * 0.95, { tag: 'lycee' });   // avant : deux cylindres, on s'enfonçait jusqu'à 2,5 m dans la coupole
  cyl(-52, LY.h + 6.0, -10, 1.7, 1.9, 0.4, '#ffffff', { seg: 8, solide: true, tag: 'lycee' });
  for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4; cyl(-52 + Math.cos(a) * 1.35, LY.h + 6.4, -10 + Math.sin(a) * 1.35, 0.08, 0.08, 1.7, BL, { seg: 6 }); }
  cyl(-52, LY.h + 8.1, -10, 0, 1.8, 1.2, '#3f7fe8', { seg: 8 }); sphere(-52, LY.h + 9.4, -10, 0.22, '#ffe05a', { seg: 8 }); phys.dome(-52, -10, 1.8, LY.h + 8.1, LY.h + 9.3, { cone: true, tag: 'lycee' });
  B.lot('ville');
  ancre(-43, LY.h + 0.35, -1); ancre(-50.9, LY.h + 6.4, -10);
  D.piece = { at: new V3(-52.6, LY.h + 7.4, -10) };
  // intérieur du lycée : casiers (le n° 7 cache un passage), vitrine des trophées, tableau, salle de classe
  { const Y0 = 0.1;
    boite(-54, Y0, -19.25, 12, 2.2, 0.5, '#ffffff', { solide: true }); panneau('casiers', -54, Y0 + 1.1, -18.98, 11.9, 2.1, 0);
    boite(-44.5, Y0, -19.2, 3, 2.4, 0.6, '#ffd24a', { solide: true }); boite(-44.5, Y0 + 0.9, -19.1, 2.8, 1.3, 0.5, '#bfefff', { kind: 'verre', contour: false });
    for (let i = 0; i < 3; i++) { cyl(-45.5 + i, Y0 + 1, -19, 0.12, 0.05, 0.3, '#ffc72c', { seg: 8 }); sphere(-45.5 + i, Y0 + 1.42, -19, 0.17, '#ffc72c', { seg: 8, haut: true, rx: PI }); }
    DC.tableau('tableau-liege', -61.68, 2.4, -15, 3, 2, PI / 2); DC.tableau('tableau-vague', -42.62, 2.6, -15.5, 2, 1.5, -PI / 2);
    for (const z of [-16.5, -13.5]) DC.banc(-49, z, 0, '#7fdcff', Y0);
    DC.plante(-60.5, Y0, -18.4); DC.plante(-43.5, Y0, -1.2);
    // salle de classe (moitié sud)
    DC.tableau('tableau-noir', -61.68, 2.2, -5, 4, 2, PI / 2);
    boite(-59.5, Y0, -5, 1.6, 0.8, 0.8, '#a8743f', { ry: PI / 2, solide: true });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = -56 + j * 3.2, z = -8 + i * 2.6; boite(x, Y0 + 0.72, z, 1.4, 0.08, 0.8, '#ffd24a', { solide: true }); for (const s of [-0.6, 0.6]) boite(x + s, Y0, z, 0.08, 0.72, 0.7, BL, { contour: false }); boite(x, Y0 + 0.42, z + 0.75, 0.6, 0.08, 0.5, '#ff6ec7', {}); boite(x, Y0 + 0.42, z + 1.02, 0.6, 0.6, 0.06, '#ff6ec7', {}); } }
  passages.push({ id: 'casier', nom: 'Casier n° 7', indice: 'un courant d’air froid sort du casier n° 7…', at: new V3(-54.5, 1.2, -18.7), sortie: { x: -54.5, y: 0.1, z: -17, yaw: 0 } });
  // résidence jaune au toit rouge
  { const X0 = -22, X1 = 0, Z0 = -26, Z1 = -12;
    boite((X0 + X1) / 2, 0, (Z0 + Z1) / 2, X1 - X0, 7.6, Z1 - Z0, '#ffd36b', { solide: true });
    boite((X0 + X1) / 2, 3.6, (Z0 + Z1) / 2, X1 - X0 + 0.2, 0.3, Z1 - Z0 + 0.2, '#ffffff', { contour: false });
    for (let i = 0; i < 6; i++) for (const y of [2.8, 6.4]) { DC.fenetre(X0 + 2 + i * 3.6, y, Z1, 1.6, 2, 0); DC.fenetre(X0 + 2 + i * 3.6, y, Z0, 1.6, 2, PI); }
    for (let i = 0; i < 3; i++) for (const y of [2.8, 6.4]) DC.fenetre(X0, y, Z0 + 3 + i * 4, 1.6, 2, -PI / 2);
    DC.toitQuatrePentes(X0, X1, Z0, Z1, 7.6, 3, '#e0553a', 0.7);
    DC.moulures(X0, X1, Z0, Z1, 7.6, '#e0a84a', { bandeau: 3.6 });
    for (const z of [-21, -17]) DC.colonne(X0 - 2, 0, z, 3.6, 0.24); boite(X0 - 1.2, 3.6, -19, 2.8, 0.3, 6, '#ffffff', { arr: 0.08 });
    for (let i = 0; i < 6; i++) { const x = X0 + 2 + i * 3.6; boite(x, 4.4, Z1 + 0.6, 2.4, 0.2, 1.2, '#ffffff', { arr: 0.06 }); DC.balustrade(x - 1.2, Z1 + 1.15, x + 1.2, Z1 + 1.15, 4.6, '#ffffff', false); }
    for (const x of [-20, -2]) DC.buisson(x, -10.5, 0.9, '#3fae4a', 0, '#ff4fb4');
    DC.porte(X0, 0, -19, 2, 2.8, -PI / 2, '#ff6ec7'); ancre(X0 - 1.6, 3.9, -19); }
  // piscine du campus, plongeoir, transats
  sol(-24, -4, -6, -3, '#ffc1df', 0, 0.06); sol(-24, -4, 5, 8, '#ffc1df', 0, 0.06); sol(-24, -21, -3, 5, '#ffc1df', 0, 0.06); sol(-7, -4, -3, 5, '#ffc1df', 0, 0.06);
  piscine(-21, -7, -3, 5, { marches: 'e' });
  boite(-23.2, 0, 1, 1.6, 0.85, 1, BL, { solide: true }); boite(-21.4, 0.85, 1, 4, 0.12, 0.9, '#7fdcff', { solide: true });
  D.plongeoir = { x0: -21.5, x1: -19.4, z0: 0.5, z1: 1.5, y: 0.97 };
  for (let i = 0; i < 4; i++) DC.transat(-19 + i * 3.4, 6.6, PI, ['#ff6ec7', '#ffe05a', '#7fdcff', '#8ff0c8'][i], 0.06);
  DC.parasol(-22.5, 7, '#ff4fb4', '#ffffff', 0.06); DC.parasol(-5.6, -4.8, '#7fdcff', '#ffffff', 0.06);
  // cabine de la radio du campus
  { const X = -1, Z = 10.5; sol(X - 1.8, X + 1.8, Z - 1.8, Z + 1.8, '#ffffff', 0, 0.08);
    for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) cyl(X + a, 0, Z + b, 0.1, 0.1, 2.8, '#3fe0b0', { seg: 8 });
    for (const s of [-1, 1]) { boite(X, 0.08, Z + s * 1.5, 3, 2.6, 0.06, '#9fe8ff', { kind: 'verre', contour: false, solide: true }); boite(X + s * 1.5, 0.08, Z, 0.06, 2.6, 3, '#9fe8ff', { kind: 'verre', contour: false, solide: s > 0 }); }
    boite(X, 2.8, Z, 3.6, 0.3, 3.6, '#3fe0b0', {}); panneau('onair', X, 3.4, Z, 1.4, 0.55, -PI / 2); panneau('radio', X - 1.82, 3.0, Z, 2.4, 0.5, -PI / 2);
    boite(X, 0.08, Z, 1.2, 0.8, 0.7, '#ffffff', {}); cyl(X - 0.3, 0.88, Z, 0.03, 0.03, 0.4, '#2a1638', { seg: 6 }); sphere(X - 0.3, 1.33, Z, 0.09, '#2a1638', { seg: 8, sy: 1.4 });
    at.radio = new V3(X - 2.6, 1.3, Z); }
  // parking (la décapotable rose y attend) et allée vers le boulevard
  sol(6, 24, 6, 14, ASPH, 0, 0.05, { motif: MO.asphalte }); sol(13, 17, 14, 15.6, ASPH, 0, 0.05, { motif: MO.asphalte });
  for (let x = 7.5; x <= 22.5; x += 3) sol(x - 0.06, x + 0.06, 6.3, 9.5, BL, 0.05, 0.02);
  DC.voitureGaree(9, 7.8, 0, '#ffe05a'); DC.voitureGaree(21, 7.8, 0, '#7fdcff', 'suv');
  D.voitureSpawn = { x: 15, z: 11.5, yaw: PI / 2 };
  // parc : arbres ronds, tables de pique-nique, massifs
  for (const [x, z, s, c] of [[8, -24, 1.1, '#3f9e3a'], [18, -20, 1, '#4fb04a'], [6, -12, 0.9, '#3f9e3a'], [20, -6, 1.2, '#2f8e3a'], [12, 0, 0.8, '#4fb04a'], [-8, -6, 0.9, '#3f9e3a']]) DC.arbre(x, z, s, c);
  for (const [x, z] of [[13, -14], [13, -2]]) { boite(x, 0.72, z, 2.4, 0.1, 1, '#c98f55', { solide: true, motif: MO.bois }); for (const s of [-1, 1]) boite(x, 0.42, z + s * 0.9, 2.4, 0.08, 0.35, '#c98f55', { motif: MO.bois }); }
  DC.fleurs(2, 6, -30, -27); DC.fleurs(16, 22, -29.5, -27.5);
  for (const [x, z] of [[-40, -28], [-20, -28], [-36, 12], [-24, 12], [-44, 10], [-60, 6]]) DC.arbreFleuri(x, z, 0.9);
  for (let z = -22; z <= 12; z += 8) { DC.palmier(-34.5, z, 6.5, 0.2, PI); DC.palmier(-25.5, z, 6.5, 0.2, 0); }
  DC.banc(-36, -2, PI / 2, '#ff9ad5'); DC.banc(-24, -12, -PI / 2, '#ff9ad5');

  /* ================= centre commercial « Galeries du Soleil » ================= */
  const MC = { x0: -76, x1: -22, z0: 32, z1: 86, h: 9 };
  sol(MC.x0, MC.x1, MC.z0, MC.z1, '#fff3fa', -0.2, 0.3, { solide: true });
  sol(-64, -22, 44, 74, '#ffe1f0', 0.1, 0.02);
  for (let x = -62; x < -22; x += 4) for (let z = 46; z < 74; z += 4) if (((x + z) / 4) % 2 === 0) sol(x, x + 2, z, z + 2, '#ffd0e8', 0.11, 0.015);   // 5 mm au-dessus du sol rose (avant : même niveau, ça scintillait)
  const ROSE = '#ff9fcf', ROSEC = '#ffd1ea';
  DC.mur('x', MC.x0 - 0.5, MC.x1 + 0.5, MC.z0 - 0.5, MC.z0, 0, MC.h, ROSE);
  DC.mur('x', MC.x0 - 0.5, MC.x1 + 0.5, MC.z1, MC.z1 + 0.5, 0, MC.h, ROSE);
  DC.mur('z', MC.z0, MC.z1, MC.x0 - 0.5, MC.x0, 0, MC.h, ROSE);
  DC.mur('z', MC.z0, MC.z1, MC.x1, MC.x1 + 0.5, 0, MC.h, ROSE, [{ c: 59, w: 6, h: 4.5 }, { c: 50, w: 4, h: 3.6, bas: 0.6, vitre: true }, { c: 68, w: 4, h: 3.6, bas: 0.6, vitre: true }]);
  for (const [a, b, c, d] of [[MC.x0 - 0.6, MC.x1 + 0.6, MC.z0 - 0.6, MC.z0 - 0.4], [MC.x0 - 0.6, MC.x1 + 0.6, MC.z1 + 0.4, MC.z1 + 0.6], [MC.x0 - 0.6, MC.x0 - 0.4, MC.z0, MC.z1], [MC.x1 + 0.4, MC.x1 + 0.6, MC.z0, MC.z1]]) { boite((a + b) / 2, 4.4, (c + d) / 2, b - a, 0.4, d - c, ROSEC, { contour: false }); boite((a + b) / 2, 8.6, (c + d) / 2, b - a + 0.3, 0.5, d - c + 0.3, BL, { solide: true }); }
  for (let z = MC.z0; z <= MC.z1; z += 6) { boite(MC.x1 + 0.5, 0, z, 0.5, MC.h - 0.4, 0.9, '#ffd1ea', { contour: false, arr: 0.1 }); boite(MC.x0 - 0.5, 0, z, 0.5, MC.h - 0.4, 0.9, '#ffd1ea', { contour: false, arr: 0.1 }); }
  for (let x = MC.x0; x <= MC.x1; x += 6) { boite(x, 0, MC.z0 - 0.5, 0.9, MC.h - 0.4, 0.5, '#ffd1ea', { contour: false, arr: 0.1 }); boite(x, 0, MC.z1 + 0.5, 0.9, MC.h - 0.4, 0.5, '#ffd1ea', { contour: false, arr: 0.1 }); }
  for (const z of [50, 68]) { for (let k = 0; k < 6; k++) boite(-21.3 + 0.0, 4.1, z - 2.5 + k * 0.85, 1.4, 0.1, 0.85, k % 2 ? '#ff4fb4' : '#ffffff', { rz: -0.35, contour: false, arr: 0 }); }
  for (const z of [38, 80]) DC.plante(-21, 0.06, z, 1.3, '#ffffff');
  // entrée : arche, enseigne, écran géant, plan
  tore(-21.6, 4.5, 59, 3.4, 0.35, '#ff4fb4', { arc: PI, ry: PI / 2, seg: 24 }); for (const s of [-1, 1]) cyl(-21.6, 0, 59 + s * 3.4, 0.35, 0.35, 4.5, '#ff4fb4', { seg: 10 });
  panneau('centre', -21.4, 6.6, 59, 8.6, 1.35, PI / 2);
  boite(-21.5, 4.2, 45, 0.4, 5, 9.4, '#2a1638', {}); panneau('tv-mall', -21.25, 6.7, 45, 8.6, 4.4, PI / 2);
  at.ecran = new V3(-19.4, 1.6, 45); at.arche = new V3(-19.6, 1.4, 59);
  sol(-22, -14, 30, 90, '#ffd6ea', 0, 0.06);
  for (const z of [36, 82]) DC.palmier(-17, z, 7, 0.2, PI); DC.fleurs(-20.5, -15.5, 40, 42); DC.fleurs(-20.5, -15.5, 76, 78);
  // verrière de l'atrium (reste visible quand on est dedans)
  boite(-43, MC.h - 0.2, 59, 42, 0.12, 30, '#bdf4ff', { kind: 'verre', contour: false, solide: true });
  for (let x = -62; x <= -24; x += 6) boite(x, MC.h - 0.1, 59, 0.25, 0.3, 30, BL, { contour: false });
  for (let z = 47; z <= 71; z += 6) boite(-43, MC.h - 0.1, z, 42, 0.3, 0.25, BL, { contour: false });
  ancre(-23, MC.h + 0.05, 33.5); ancre(-75, MC.h + 0.05, 85);
  // toit opaque des blocs fermés (coins)
  boite(-70, 0, 38, 12, 5.2, 12, ROSEC, { solide: true }); boite(-70, 0, 80, 12, 5.2, 12, ROSEC, { solide: true });
  boite(-70, 5.2, 38, 12, 0.3, 12, BL, { solide: true }); boite(-70, 5.2, 80, 12, 0.3, 12, BL, { solide: true });
  // les boutiques (rangées nord et sud de 14 m, rangée ouest de 10 m), vitrines et portes vers l'atrium
  const BOUT = [
    { id: 'paillettes', nom: 'Paillettes', x0: -64, x1: -50, z0: 32, z1: 44, face: 'z1', sol: '#ffd1ec', mur: '#ffffff', ens: 'b-paillettes' },
    { id: 'talons', nom: 'Talons Hauts', x0: -50, x1: -36, z0: 32, z1: 44, face: 'z1', sol: '#ffe0c8', mur: '#fff6ee', ens: 'b-chaussures' },
    { id: 'bijoux', nom: 'Bijoux Soleil', x0: -36, x1: -22, z0: 32, z1: 44, face: 'z1', sol: '#fff6c8', mur: '#ffffff', ens: 'b-bijoux' },
    { id: 'jeux', nom: 'Game Zone', x0: -64, x1: -50, z0: 74, z1: 86, face: 'z0', sol: '#4a3a9a', mur: '#6f5bff', ens: 'b-jeux' },
    { id: 'beaute', nom: 'Beauté Pop', x0: -50, x1: -36, z0: 74, z1: 86, face: 'z0', sol: '#ffd1ec', mur: '#ffe6f4', ens: 'b-beaute' },
    { id: 'glacier', nom: 'Glaces Coco', x0: -36, x1: -22, z0: 74, z1: 86, face: 'z0', sol: '#d6fff0', mur: '#ffffff', ens: 'b-glaces' },
    { id: 'voyage', nom: 'Évasion', x0: -76, x1: -64, z0: 44, z1: 54, face: 'x1', sol: '#fff0c0', mur: '#ffffff', ens: 'b-voyage' },
    { id: 'photo', nom: 'Photo Minute', x0: -76, x1: -64, z0: 54, z1: 64, face: 'x1', sol: '#e8f6ff', mur: '#ffffff', ens: 'b-photo' },
    { id: 'disques', nom: 'Disco Star', x0: -76, x1: -64, z0: 64, z1: 74, face: 'x1', sol: '#2a1638', mur: '#3a2a6a', ens: 'b-musique' }
  ];
  const HB = 5;
  for (const b of BOUT) {
    sol(b.x0, b.x1, b.z0, b.z1, b.sol, 0.1, 0.03, { motif: b.id === 'jeux' || b.id === 'disques' ? MO.tissu : MO.dallage });
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    const ouv = c => [{ c: c - 4.2, w: 4.6, h: 3.6, bas: 0.5, vitre: true }, { c, w: 3.4, h: 3.4 }, { c: c + 4.2, w: 4.6, h: 3.6, bas: 0.5, vitre: true }];
    if (b.face === 'z1') DC.mur('x', b.x0, b.x1, 44, 44.4, 0, HB, b.mur, ouv(cx));
    else if (b.face === 'z0') DC.mur('x', b.x0, b.x1, 73.6, 74, 0, HB, b.mur, ouv(cx));
    else DC.mur('z', b.z0, b.z1, -64.4, -64, 0, HB, b.mur, [{ c: cz - 3.2, w: 2.6, h: 3.6, bas: 0.5, vitre: true }, { c: cz, w: 3, h: 3.4 }, { c: cz + 3.2, w: 2.6, h: 3.6, bas: 0.5, vitre: true }]);
    // enseigne au-dessus de la vitrine, côté atrium
    if (b.face === 'z1') panneau(b.ens, cx, 5.9, 44.75, 5.2, 1.3, 0); else if (b.face === 'z0') panneau(b.ens, cx, 5.9, 73.25, 5.2, 1.3, PI); else panneau(b.ens, -63.25, 5.9, cz, 4.4, 1.1, PI / 2);
    b.zone = interieur(b.id, b.x0 + 0.2, b.x1 - 0.2, b.z0 + 0.2, b.z1 - 0.2, 0, HB, 4.2);
    plafond(b.id, b.x0, b.x1, b.z0, b.z1, HB, '#ffffff');
  }
  // cloisons entre boutiques et bandeau au-dessus des vitrines (jusqu'à la verrière)
  for (const x of [-64, -50, -36]) { DC.mur('z', 32, 44, x - 0.2, x + 0.2, 0, HB, '#ffffff'); DC.mur('z', 74, 86, x - 0.2, x + 0.2, 0, HB, '#ffffff'); }
  for (const z of [44, 54, 64, 74]) DC.mur('x', -76, -64.4, z - 0.2, z + 0.2, 0, HB, '#ffffff');   // s'arrêtent dans la vitrine (avant : leur bout scintillait côté atrium)
  boite(-43, HB, 44.2, 42, MC.h - HB, 0.4, ROSEC, { solide: true }); boite(-43, HB, 73.8, 42, MC.h - HB, 0.4, ROSEC, { solide: true }); boite(-64.2, HB, 59, 0.4, MC.h - HB, 30, ROSEC, { solide: true });
  for (const [x, z, ry] of [[-43, 44.45, 0], [-43, 73.55, PI]]) boite(x, HB + 0.05, z, 42, 0.18, 0.15, '#ff4fb4', { ry, kind: 'lum', contour: false });
  const zAtrium = interieur('atrium', -64, -22, 44, 74, 0, MC.h, 99); void zAtrium;
  // atrium : fontaine, bancs, palmiers en bac, aire de restauration, plan, bannières
  { const FX = -43, FZ = 59, Y0 = 0.1;
    cyl(FX, Y0, FZ, 4, 4.2, 0.6, '#ffffff', { seg: 28, solide: true }); cyl(FX, Y0 + 0.6, FZ, 3.6, 3.6, 0.02, '#4fd0ff', { seg: 28, kind: 'lum', contour: false });
    cyl(FX, Y0 + 0.6, FZ, 0.5, 0.6, 1.6, '#ffffff', { seg: 12 }); cyl(FX, Y0 + 2.2, FZ, 1.6, 0.6, 0.4, '#ffd1ea', { seg: 16 }); cyl(FX, Y0 + 2.6, FZ, 0.3, 0.35, 1, '#ffffff', { seg: 10 }); cyl(FX, Y0 + 3.6, FZ, 0.8, 0.3, 0.3, '#ffd1ea', { seg: 14 });
    D.fontaine = new V3(FX, Y0 + 3.9, FZ);
    for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4; DC.banc(FX + Math.cos(a) * 6.4, FZ + Math.sin(a) * 6.4, -a - PI / 2, '#7fdcff', Y0); }
    for (const [x, z] of [[-60, 48], [-26, 48], [-60, 70], [-26, 70]]) { cyl(x, Y0, z, 1, 1.1, 0.8, '#ff9a4a', { seg: 12, solide: true }); DC.palmier(x, z, 5.5, 0.15, 0, Y0 + 0.8); }
    for (const [x, z] of [[-55, 63], [-55, 67], [-51, 65], [-58.5, 65]]) DC.tableCafe(x, Y0, z, '#ffffff', '#ffe05a');
    boite(-24.6, Y0, 53.4, 1.2, 2.4, 0.3, '#ffffff', { solide: true }); panneau('plan-centre', -24.6, Y0 + 1.5, 53.6, 1.05, 1.4, 0);
    for (let i = 0; i < 6; i++) { const x = -60 + i * 7; cyl(x, MC.h - 1.4, 59, 0.02, 0.02, 1.4, BL, { seg: 4, contour: false }); boite(x, MC.h - 3.4, 59, 1.6, 2, 0.05, ['#ff4fb4', '#7fdcff', '#ffe05a', '#8ff0c8', '#c69bff', '#ff9a4a'][i], { contour: false }); }
  }
  // ---- intérieurs des boutiques ----
  const Y0 = 0.13;
  // Paillettes (mode) : portants, mannequins en vitrine, cabine d'essayage, comptoir
  DC.portant(-60, Y0, 36.5, 0, 3); DC.portant(-55, Y0, 36.5, 0, 3); DC.portant(-60, Y0, 40, 0, 2.4, ['#ffffff', '#ff4fb4', '#3fe0b0']);
  for (const [x, c, j] of [[-62.5, '#ff4fb4', true], [-51.5, '#7fdcff', false]]) DC.mannequin(x, Y0, 42.6, 0, c, j);
  boite(-62.3, Y0, 33.6, 2.6, 2.4, 0.15, '#ffffff', {}); boite(-63.6, Y0, 34.6, 0.1, 2.4, 2.2, '#ffffff', {}); boite(-62.3, Y0 + 0.1, 35.7, 2.4, 2.2, 0.06, '#ff4fb4', { motif: MO.tissu }); cyl(-62.3, Y0 + 2.4 - 1.3, 35.7, 0.03, 0.03, 2.6, '#ffd24a', { rz: PI / 2, seg: 6 });   // tringle du rideau (flottait 1,3 m trop haut)
  phys.boite(-63.7, -61, Y0, Y0 + 2.4, 33.5, 35.8);
  actions.push({ id: 'essayage', at: new V3(-62.3, 1.2, 36.6), r: 1.8, verbe: 'entrer dans la cabine d’essayage (changer de look)' });
  DC.miroir(-50.6, Y0, 34.2, -PI / 2); DC.comptoir(-52.6, Y0, 39.5, -PI / 2, 2.6, '#ff4fb4'); DC.caisse(-52.6, Y0 + 1.1, 39.2, -PI / 2);
  DC.tableau('affiche-mode', -57, 2.6, 32.42, 1.6, 2.4, 0); DC.plante(-50.9, Y0, 43.2, 0.8);
  // Talons Hauts : étagères de chaussures, poufs, miroir
  DC.etagere(-43, Y0, 32.9, 0, 12, 2.6, '#fff6ee', 'chaussures'); DC.etagere(-49.5, Y0, 38, -PI / 2, 9, 2.2, '#fff6ee', 'chaussures');
  for (const [x, z] of [[-44, 38], [-41, 38], [-42.5, 40.5]]) { cyl(x, Y0, z, 0.55, 0.55, 0.45, ['#ff9a6e', '#ff4fb4', '#ffe05a'][Math.round(x) % 3 < 0 ? 0 : 1], { seg: 14, solide: true }); }
  DC.miroir(-36.6, Y0, 37, -PI / 2); DC.comptoir(-38.5, Y0, 42, 0, 2.4, '#ff9a6e'); DC.mannequin(-48.5, Y0, 42.6, 0, '#ff9a6e', true);
  // Bijoux Soleil : vitrines de bijoux, miroirs
  for (const [x, z] of [[-32, 37], [-26, 37], [-29, 40.5]]) { boite(x, Y0, z, 3, 1, 1, '#ffffff', { solide: true }); boite(x, Y0 + 1, z, 2.8, 0.35, 0.8, '#bff4ff', { kind: 'verre', contour: false }); for (let i = 0; i < 5; i++) sphere(x - 1 + i * 0.5, Y0 + 1.08, z, 0.09, ['#ffc72c', '#ff4fb4', '#7fdcff', '#ffffff', '#c69bff'][i], { seg: 8, contour: false }); }
  DC.etagere(-29, Y0, 32.9, 0, 10, 2.2, '#fff6c8', 'boites', ['#ffc72c', '#ff4fb4', '#ffffff', '#7fdcff']); DC.miroir(-22.6, Y0, 37, -PI / 2); DC.plante(-35.2, Y0, 43, 0.8);
  // Game Zone : étagères de jeux, bornes d'arcade, présentoir des consoles
  DC.etagere(-57, Y0, 85.1, PI, 12, 2.6, '#6f5bff', 'jeux'); DC.etagere(-63.5, Y0, 80, PI / 2, 8, 2.2, '#6f5bff', 'jeux');
  DC.borneArcade(-52, Y0, 84.2, PI, '#ff4fb4'); DC.borneArcade(-53.4, Y0, 84.2, PI, '#3fe0b0', 'arcade');
  at.arcade = new V3(-52.7, 1.4, 82.2);
  boite(-58, Y0, 79.5, 3.4, 0.9, 1.6, '#ffffff', { solide: true }); boite(-58.9, Y0 + 0.9, 79.5, 1.1, 0.12, 0.7, '#e8e2f4', {}); boite(-57.3, Y0 + 0.9, 79.6, 0.9, 0.14, 0.5, '#2a1638', {}); boite(-58.9, Y0 + 1.02, 79.5, 0.6, 0.02, 0.4, '#3fe0b0', { kind: 'lum', contour: false });
  DC.tableau('affiche-jeux', -57, 3.4, 85.58, 1.8, 1.8, PI); at.jeux = new V3(-58, 1.4, 77.6);
  DC.comptoir(-51.5, Y0, 77.6, 0, 2.4, '#3fe0b0'); DC.caisse(-51.5, Y0 + 1.1, 77.4, PI);
  // Beauté Pop : poudrier géant (anecdote), étagères de flacons, miroirs à ampoules
  { const X = -43, Z = 80; cyl(X, Y0, Z, 1.2, 1.4, 0.8, '#ffffff', { seg: 20, solide: true }); cyl(X, Y0 + 0.8, Z, 1, 1, 0.3, '#ff4fb4', { seg: 24 }); cyl(X, Y0 + 1.1, Z, 0.85, 0.85, 0.04, '#ffd1ec', { seg: 24, contour: false });
    cyl(X, Y0 + 1.15, Z - 0.9, 0.95, 0.95, 0.12, '#ff4fb4', { seg: 24, rx: -1.1 }); cyl(X, Y0 + 1.17, Z - 0.92, 0.75, 0.75, 0.05, '#e8fbff', { seg: 24, rx: -1.1, kind: 'lum', contour: false });
    at.poudrier = new V3(X, 1.5, Z - 2); }
  DC.etagere(-43, Y0, 85.1, PI, 12, 2.4, '#ffe6f4', 'flacons'); DC.etagere(-36.6, Y0, 79, -PI / 2, 8, 2.2, '#ffe6f4', 'flacons');
  for (const x of [-48.5, -46.5]) { boite(x, Y0, 76, 1.6, 0.8, 0.6, '#ffffff', { solide: true }); DC.miroir(x, Y0 + 0.8, 76.4, PI, 1.1); for (let k = 0; k < 4; k++) sphere(x - 0.6 + k * 0.4, Y0 + 2, 76.3, 0.07, '#fff6c8', { kind: 'lum', contour: false, seg: 6 }); }
  DC.tableau('affiche-poudrier', -49.58, 2.6, 81, 1.8, 1.8, PI / 2);
  // Glaces Coco : vitrine des parfums, tables, cornet géant, carte
  { boite(-29, Y0, 84, 8, 1.1, 1.2, '#ffffff', { solide: true }); boite(-29, Y0 + 1.1, 84, 7.6, 0.45, 1, '#bff4ff', { kind: 'verre', contour: false });
    for (let i = 0; i < 8; i++) sphere(-32.4 + i * 0.95, Y0 + 1.15, 84, 0.3, ['#ff9ad5', '#fff2dc', '#7a4a2a', '#8ff0c8', '#ffe05a', '#ff2f5a', '#c69bff', '#ff9a4a'][i], { haut: true, seg: 10, contour: false });
    DC.tableau('menu', -24, 3, 85.58, 1.5, 2, PI); for (const [x, z] of [[-33, 78], [-28, 78], [-25, 80.5]]) DC.tableCafe(x, Y0, z, '#ffffff', '#ff9ad5');
    cyl(-23.6, Y0, 76, 0.5, 0.05, 1.8, '#e8a860', { rx: PI, seg: 12 }); sphere(-23.6, Y0 + 2.1, 76, 0.6, '#ff9ad5', { seg: 12 }); phys.cylindre(-23.6, 76, 0.6, Y0, Y0 + 2.6);
    actions.push({ id: 'glace', at: new V3(-29, 1.3, 82.4), r: 2.2, verbe: 'commander une glace fraise-paillettes' }); }
  // Évasion (agence de voyages) : bureau, affiches (anecdote Singapour), valises, globe
  DC.comptoir(-71, Y0, 47.5, PI / 2, 3, '#ffd24a'); boite(-71.3, Y0 + 1.1, 47.5, 0.5, 0.4, 0.6, '#2a1638', {}); for (const z of [46.5, 48.5]) { cyl(-68.8, Y0, z, 0.3, 0.3, 0.45, '#ff4fb4', { seg: 12 }); boite(-68.5, Y0 + 0.45, z, 0.1, 0.6, 0.6, '#ff4fb4', {}); }
  DC.tableau('affiche-singapour', -75.42, 2.5, 51.5, 1.6, 2.4, PI / 2); DC.tableau('affiche-plage', -75.42, 2.5, 46.5, 1.6, 2.4, PI / 2);
  at.agence = new V3(-73.4, 1.4, 51.5);
  for (const [z, c] of [[52.6, '#ff4fb4'], [53.2, '#7fdcff']]) boite(-66.5, Y0, z, 0.8, 1, 0.45, c, {}); cyl(-66, Y0, 45.4, 0.15, 0.3, 0.9, '#ffd24a', { seg: 8 }); sphere(-66, Y0 + 1.4, 45.4, 0.5, '#4fb8ff', { seg: 14 });
  // Photo Minute : la cabine photo (entrée secrète du QG), photos aux murs
  DC.cabinePhoto(-74.6, Y0, 59, PI / 2);
  passages.push({ id: 'photo', nom: 'Cabine photo', indice: 'elle ne rend jamais les photos… et elle souffle de l’air froid', at: new V3(-73.2, 1.2, 59), sortie: { x: -68.5, y: Y0, z: 59, yaw: PI / 2 } });
  DC.comptoir(-66.5, Y0, 62.2, 0, 2.6, '#7fdcff'); DC.caisse(-66.5, Y0 + 1.1, 62, PI);
  for (let i = 0; i < 3; i++) DC.tableau(['tableau1', 'tableau2', 'tableau3'][i], -71 + i * 2.2, 2.8, 54.42, 1.6, 1.2, 0);
  // Disco Star : bacs de disques, juke-box, pochettes au mur
  DC.bacsDisques(-70, Y0, 67, 0, 3); DC.bacsDisques(-70, Y0, 70.5, 0, 3); DC.jukebox(-75.2, Y0, 72.4, PI / 2);
  actions.push({ id: 'jukebox', at: new V3(-74.4, 1.2, 72.4), r: 2.3, verbe: 'lancer le juke-box' });
  DC.tableau('vinyles', -70, 3, 73.58, 3.6, 1.8, PI); boite(-66.5, Y0, 65.5, 1.6, 1, 0.8, '#ff4fb4', { solide: true }); cyl(-66.5, Y0 + 1, 65.5, 0.35, 0.35, 0.05, '#2a1638', { seg: 16 });

  /* ================= place du Soleil : kiosque, café Azur, cinéma, camion télé ================= */
  sol(-14, 46, 30, 90, '#ffe3f0', 0, 0.05); sol(-14, 46, 27.5, 30, '#fff1d6', 0, 0.05);
  for (let x = -12; x < 44; x += 6) sol(x, x + 3, 30, 90, '#ffd2e8', 0.05, 0.01);
  // kiosque à journaux de Noah
  { const X = -2, Z = 39; cyl(X, 0.05, Z, 2.2, 2.2, 2.6, '#7fdcff', { seg: 6, solide: true }); cyl(X, 2.65, Z, 0.2, 3, 1.4, '#ff4fb4', { seg: 6 }); phys.dome(X, Z, 2.9, 2.65, 4.05, { cone: true }); sphere(X, 4.1, Z, 0.25, '#ffe05a', { seg: 8 });
    panneau('magazines', X, 1.4, Z - 2.0, 2.2, 1.1, PI); panneau('magazines', X - 1.75, 1.4, Z - 1.0, 2.2, 1.1, PI + PI / 3);
    at.kiosque = new V3(X, 1.3, Z - 3.2); }
  // camion de la télévision
  { const X = 2, Z = 58; DC.voitureGaree(X, Z, 0, '#ffffff', 'suv'); boite(X, 1.9, Z - 0.6, 1.2, 0.3, 1.2, '#2a7fd6', {}); cyl(X, 2.2, Z - 0.6, 0.06, 0.06, 0.8, '#ffffff', { seg: 6 });
    sphere(X, 3.1, Z - 0.6, 0.9, '#ffffff', { haut: true, rx: PI / 2 + 0.5, seg: 14 }); panneau('camion', X + 0.97, 1.3, Z, 3.2, 0.8, PI / 2);
    // creux de l'antenne : une demi-sphère retournée (vue de face, on voyait le contour noir à travers la coque ouverte)
    { const g = new THREE.SphereGeometry(0.88, 14, 7, 0, PI * 2, 0, PI / 2).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal;
      for (let i = 0; i < p.count; i += 3) for (const a of [p, n]) { const t = [a.getX(i + 1), a.getY(i + 1), a.getZ(i + 1)]; a.setXYZ(i + 1, a.getX(i + 2), a.getY(i + 2), a.getZ(i + 2)); a.setXYZ(i + 2, ...t); }
      for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
      B.placer(g, X, 3.1, Z - 0.6, PI / 2 + 0.5, 0, 0); B.forme(g, '#e9e2f0'); }
    at.camion = new V3(X + 2.4, 1.4, Z); }
  // café Azur (on y entre) et sa terrasse
  { const X0 = 20, X1 = 34, Z0 = 30, Z1 = 42, H = 4.6, C = '#7fdcff';
    sol(X0, X1, Z0, Z1, '#fff6e0', -0.2, 0.3, { solide: true, motif: MO.bois });
    DC.mur('x', X0 - 0.4, X1 + 0.4, Z0 - 0.4, Z0, 0, H, C); DC.mur('x', X0 - 0.4, X1 + 0.4, Z1, Z1 + 0.4, 0, H, C, [{ c: 27, w: 6, h: 3.2, bas: 0.8, vitre: true }]);
    DC.mur('z', Z0, Z1, X0 - 0.4, X0, 0, H, C, [{ c: 32.5, w: 3, h: 3.2, bas: 0.8, vitre: true }, { c: 36.5, w: 3, h: 3.2 }, { c: 40, w: 2.4, h: 3.2, bas: 0.8, vitre: true }]);
    DC.mur('z', Z0, Z1, X1, X1 + 0.4, 0, H, C);
    for (let i = 0; i < 8; i++) boite(X0 - 1, 3.4, 33 + i * 0.95, 1.6, 0.1, 0.95, i % 2 ? '#ff4fb4' : '#ffffff', { rz: 0.35, contour: false }); boite(X0 - 0.5, 4.3, 36.5, 0.6, 0.6, 9, BL, {});
    panneau('b-azur', X0 - 0.45, 4, 36.5, 3.6, 0.9, -PI / 2);
    DC.moulures(X0 - 0.4, X1 + 0.4, Z0 - 0.4, Z1 + 0.4, H, '#4fb8e8', {}); for (const z of [31, 42]) DC.plante(X0 - 1, 0.05, z, 1.1, '#ffffff');
    interieur('cafe', X0, X1, Z0, Z1, 0, H, 4); plafond('cafe', X0 - 0.4, X1 + 0.4, Z0 - 0.4, Z1 + 0.4, H, '#ffffff', 0.3, '#ff4fb4');
    const y = 0.13; DC.comptoir(31.6, y, 35, PI / 2, 6, '#ff6ec7'); boite(32.1, y + 1.1, 33, 0.5, 0.6, 0.5, '#c9c3dc', {}); boite(31.6, y + 1.1, 36.6, 0.7, 0.5, 1.6, '#bff4ff', { kind: 'verre', contour: false });
    for (let i = 0; i < 4; i++) sphere(31.6, y + 1.3, 36 + i * 0.4, 0.13, ['#ff9ad5', '#ffe05a', '#a8743f', '#8ff0c8'][i], { seg: 8, contour: false });
    DC.tableau('menu', 33.58, 2.8, 38.5, 1.2, 1.6, -PI / 2); DC.tableau('tableau-coeur', 27, 2.7, 30.42, 1.4, 1.4, 0);
    for (const [x, z] of [[23.5, 33], [23.5, 39], [27.5, 36]]) DC.tableCafe(x, y, z, '#ffffff', '#7fdcff');
    for (const x of [23, 28]) DC.lampeSuspendue(x, H, 36, '#ffe05a', 1.2); DC.plante(20.8, y, 31, 0.8);
    for (const [x, z] of [[14, 33], [14, 37.5], [14, 42]]) { DC.tableCafe(x, 0.05, z, '#ffffff', '#ff4fb4'); DC.parasol(x, z, '#ff4fb4', '#ffffff', 0.05); } }
  // cinéma Ciné Palace (on entre dans le hall)
  { const X0 = 18, X1 = 44, Z0 = 60, Z1 = 88, H = 9, C = '#6a3fd0', XH = 32;
    sol(X0, XH, Z0, Z1, '#e8304a', -0.2, 0.3, { solide: true, motif: MO.tissu }); sol(XH, X1, Z0, Z1, '#4a2a8a', -0.2, 0.3);
    DC.mur('x', X0 - 0.5, X1 + 0.5, Z0 - 0.5, Z0, 0, H, C); DC.mur('x', X0 - 0.5, X1 + 0.5, Z1, Z1 + 0.5, 0, H, C);
    DC.mur('z', Z0, Z1, X0 - 0.5, X0, 0, H, C, [{ c: 74, w: 5, h: 3.6 }, { c: 66, w: 3, h: 3, bas: 0.6, vitre: true }, { c: 82, w: 3, h: 3, bas: 0.6, vitre: true }]);
    DC.mur('z', Z0, Z1, X1, X1 + 0.5, 0, H, C); DC.mur('z', Z0, Z1, XH, XH + 0.4, 0, H, '#8a5ae8');
    boite(X0 - 1.2, 4.2, 74, 1.4, 2.2, 14, '#2a1638', {}); panneau('cinema', X0 - 1.95, 5.3, 74, 13, 2.5, -PI / 2);
    for (let i = 0; i < 14; i++) sphere(X0 - 1.95, 4.05, 67.4 + i, 0.12, i % 2 ? '#ffe05a' : '#fff6c8', { kind: 'lum', contour: false, seg: 6 });
    boite(X0 - 1.3, 8.6, 74, 1.4, 4.4, 2, '#ff4fb4', {}); for (const z of [62.5, 85.5]) DC.tableau('affiche-film', X0 - 0.55, 2.6, z, 1.8, 2.7, -PI / 2);
    DC.moulures(X0 - 0.5, X1 + 0.5, Z0 - 0.5, Z1 + 0.5, H, '#4a2a8a', { corniche: '#ffd24a', bandeau: 6.6 }); for (const z of [70.5, 77.5]) DC.colonne(X0 - 1.6, 0.05, z, 4.2, 0.25, '#ffd24a');
    interieur('cinema', X0, XH, Z0, Z1, 0, H, 5);
    B.lot('toit-cinema'); boite((X0 + X1) / 2, H, (Z0 + Z1) / 2, X1 - X0 + 1, 0.4, Z1 - Z0 + 1, '#4a2a8a', { solide: true, tag: 'cinema' }); boite((X0 + X1) / 2, H + 0.4, (Z0 + Z1) / 2, X1 - X0 + 1.3, 0.3, Z1 - Z0 + 1.3, '#ffd24a', { contour: false, solide: true, tag: 'cinema' }); B.lot('ville');
    ancre(43, H + 0.4, 61);
    const y = 0.13; DC.comptoir(26, y, 61.6, 0, 8, '#ff2f5a', '#ffe05a'); boite(29, y + 1.1, 61.4, 1.2, 1.2, 0.8, '#bff4ff', { kind: 'verre' }); for (let i = 0; i < 10; i++) sphere(28.6 + (i % 3) * 0.35, y + 1.4 + Math.floor(i / 3) * 0.2, 61.4, 0.12, '#fff2a0', { seg: 6, contour: false });
    panneau('popcorn', 25, 3.6, 60.08, 4, 1.25, 0); DC.tableau('seances', 31.4, 2.8, 69, 2.2, 1.5, -PI / 2);
    DC.tableau('affiche-film', 25, 2.4, 87.42, 1.8, 2.7, PI); DC.tableau('affiche-film', 21, 2.4, 87.42, 1.8, 2.7, PI); at.cinema = new V3(25, 1.5, 85.6);
    for (const z of [72, 78]) { DC.porte(XH, y, z, 2.2, 3, -PI / 2, '#ff2f5a'); } for (let i = 0; i < 5; i++) { cyl(22 + i * 1.5, y, 70, 0.08, 0.15, 1, '#ffd24a', { seg: 8 }); } boite(25, y + 0.85, 70, 6, 0.06, 0.06, '#ff2f5a', { contour: false });
    DC.banc(22, 80, PI / 2, '#ff2f5a', y); DC.plante(31, y, 86.5, 0.9); }
  // décor de la place
  for (const [x, z] of [[-10, 34], [-10, 86], [14, 50], [14, 88], [44, 50]]) DC.palmier(x, z, 7, 0.22, x * 0.1);
  DC.fleurs(-8, -4, 48, 52); DC.fleurs(6, 10, 66, 70); DC.fleurs(-8, -4, 74, 78);
  for (const [x, z, r] of [[-6, 62, PI / 2], [8, 80, -PI / 2], [0, 86, PI], [10, 44, -PI / 2]]) DC.banc(x, z, r, '#ff9ad5', 0.05);
  for (const [x, z] of [[-12, 46], [-12, 70], [16, 70], [16, 56]]) DC.lampadaire(x, z, '#ff4fb4', 0.05);
  { const sh = new THREE.Shape(); sh.moveTo(0, -1); sh.bezierCurveTo(-1.8, 0.2, -1, 1.8, 0, 0.9); sh.bezierCurveTo(1, 1.8, 1.8, 0.2, 0, -1);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 }); B.placer(g, 4, 2.2, 72, 0, PI / 2, 0); B.forme(g, '#ff2f5a'); cyl(4, 0.05, 72, 0.6, 0.8, 1.2, '#ffffff', { seg: 12, solide: true }); }

  /* ================= les villas ================= */
  sol(46, 100, 9, 12, '#ffd6ea', 0, 0.05);
  // ---- villa de verre (lilas, grande verrière, salon au canapé rond enfoncé, bar-aquarium, mezzanine) ----
  { const X0 = 58, X1 = 86, Z0 = -26, Z1 = -8, H = 5.5, C = '#b9a2ee', Y = 0.4, PX0 = 62, PX1 = 71, PZ0 = -21, PZ1 = -13;
    for (const [a, b, c, d] of [[X0, X1, Z0, PZ0], [X0, X1, PZ1, Z1], [X0, PX0, PZ0, PZ1], [PX1, X1, PZ0, PZ1]]) sol(a, b, c, d, '#ff6a3a', -0.2, Y + 0.2, { solide: true, contour: false });
    sol(PX0, PX1, PZ0, PZ1, '#b9a7f0', 0, 0.03, { motif: MO.tissu });
    // liseré jaune du salon enfoncé : 2 cm devant les bords du parquet et 2 cm plus haut (avant, mêmes faces : ça scintillait)
    for (const [a, b, c, d] of [[PX0, PX1, PZ0 - 0.12, PZ0 + 0.02], [PX0, PX1, PZ1 - 0.02, PZ1 + 0.12], [PX0 - 0.12, PX0 + 0.02, PZ0, PZ1], [PX1 - 0.02, PX1 + 0.12, PZ0, PZ1]]) boite((a + b) / 2, 0, (c + d) / 2, b - a, Y + 0.02, d - c, '#ffe05a', { contour: false });
    DC.mur('x', X0 - 0.5, X1 + 0.5, Z1, Z1 + 0.5, 0, H, C, [{ c: 64.5, w: 9, h: 4.6, bas: 0.5, vitre: true }, { c: 72, w: 3, h: 3.6 }, { c: 79.5, w: 9, h: 4.6, bas: 0.5, vitre: true }]);
    DC.mur('x', X0 - 0.5, X1 + 0.5, Z0 - 0.5, Z0, 0, H, C, [{ c: 80, w: 6, h: 5, bas: 3.6, vitre: true }]);
    DC.mur('z', Z0, Z1, X0 - 0.5, X0, 0, H, C, [{ c: -17, w: 6, h: 4, bas: 1, vitre: true }]);
    DC.mur('z', Z0, Z1, X1, X1 + 0.5, 0, H, C, [{ c: -16, w: 6, h: 4, bas: 1, vitre: true }]);
    for (const [a, b, c, d] of [[X0 - 0.6, X1 + 0.6, Z1 + 0.5, Z1 + 0.7], [X0 - 0.6, X1 + 0.6, Z0 - 0.7, Z0 - 0.5]]) boite((a + b) / 2, H, (c + d) / 2, b - a, 0.4, d - c, BL, {});
    DC.moulures(X0 - 0.5, X1 + 0.5, Z0 - 0.5, Z1 + 0.5, H + 0.2, '#8f78d8', {});
    for (const x of [X0 - 0.5, 69.5, 75, X1 + 0.5]) boite(x, 0, Z1 + 0.62, 0.6, H, 0.26, '#cbb8ff', { contour: false, arr: 0.08 });
    // la verrière : deux pans de verre turquoise, chevrons blancs, pignons vitrés
    // chevrons et losanges répartis exactement sur la largeur du vitrage (avant, le dernier losange dépassait de 2,6 m dans le vide)
    const VX0 = X0 - 0.5, VX1 = X1 + 0.5, nC = Math.round((VX1 - VX0) / 3.5), pas = (VX1 - VX0) / nC;
    const yF = 11.5, zF = -17, pan = (za, zb) => { const L = Math.hypot(zb - za, yF - H), a = Math.atan2(yF - H, zb - za); boite((X0 + X1) / 2, (H + yF) / 2 - 0.05, (za + zb) / 2, X1 - X0 + 1, 0.06, L, '#8ff0ff', { rx: -a, kind: 'verre', contour: false });
      for (let i = 0; i <= nC; i++) boite(Math.min(VX1 - 0.09, Math.max(VX0 + 0.09, VX0 + i * pas)), (H + yF) / 2 - 0.1, (za + zb) / 2, 0.18, 0.2, L, BL, { rx: -a, contour: false });
      // montants en diagonale (losanges), comme la grande verrière de la série
      for (let i = 0; i < nC; i++) for (const dir of [-1, 1]) { const Ld = Math.hypot(pas, L); const g = new THREE.BoxGeometry(0.1, 0.12, Ld); g.rotateY(dir * Math.atan2(pas, L)); g.rotateX(-a); g.translate(VX0 + (i + 0.5) * pas, (H + yF) / 2 - 0.08, (za + zb) / 2); B.forme(g, BL); } };
    pan(Z1 + 0.4, zF); pan(Z0 - 0.4, zF); boite((X0 + X1) / 2, yF - 0.15, zF, X1 - X0 + 1.2, 0.3, 0.3, BL, {});
    phys.toit((X0 + X1) / 2, zF, (X1 - X0 + 1) / 2, zF - (Z0 - 0.4), H + 0.05, yF + 0.05, { ax: 0, cam: false });   // on se pose sur la verrière au lieu de passer à travers
    for (const x of [X0 - 0.3, X1 + 0.3]) { const sh = new THREE.Shape([new THREE.Vector2(Z0 - 0.4, 0), new THREE.Vector2(Z1 + 0.4, 0), new THREE.Vector2(zF, yF - H)]); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }); B.placer(g, x, H, 0, 0, -PI / 2, 0); B.forme(g, '#8ff0ff', { kind: 'verre' }); }
    interieur('villa', X0, X1, Z0, Z1, 0, 9, 5.5);
    // salon enfoncé : canapé rond, table en verre ; un coussin rose cache un bouton…
    const SX = (PX0 + PX1) / 2, SZ = (PZ0 + PZ1) / 2;
    DC.canapeRond(SX, 0.03, SZ, 2.5, 0, 1.1, '#b9a7f0', '#ff7ac0'); DC.tableVerreRonde(SX, 0.03, SZ, 1);
    boite(SX - 2.6, 0.5, SZ, 0.55, 0.42, 0.55, '#ff2f5a', { rx: -0.2 });
    passages.push({ id: 'canape', nom: 'Canapé rond', indice: 'un coussin rose cache un petit bouton qui clignote…', at: new V3(SX - 2.4, 0.9, SZ), sortie: { x: 74, y: Y, z: -15, yaw: PI / 2 } });
    // bar-aquarium et tabourets, cuisine, fauteuil-œuf, juke-box, télévision
    DC.barAquarium(79, Y, -21, 0, 6); for (const x of [77, 79, 81]) DC.tabouret(x, Y, -19.6, '#7ae05a');
    DC.comptoir(85, Y, -21, -PI / 2, 5, '#ffffff', '#ff4fb4'); boite(85.5, Y + 1.1, -19.6, 0.6, 0.5, 0.5, '#ff4fb4', {});
    DC.fauteuilOeuf(83, Y, -11.4, -2.4); DC.jukebox(58.9, Y, -11.2, PI / 2);
    actions.push({ id: 'jukebox', at: new V3(59.8, 1.4, -11.2), r: 2.3, verbe: 'lancer le juke-box' });
    DC.tele(58.9, Y, -17, PI / 2); DC.plante(59, Y, -24.8, 1.2); DC.plante(85, Y, -9, 1.3); DC.plante(70.5, Y, -9, 1); DC.plante(81.5, Y, -24.8, 1.1, '#ffffff');
    DC.canape(77, Y, -11.5, PI, 3.4, '#ff8a3d', '#ffe05a'); DC.tapisRond(77, Y + 0.01, -13.8, 1.7, '#ffe05a', '#ff4fb4'); DC.tableVerreRonde(77, Y, -14, 0.7);
    DC.moto(61, Y, -10.5, PI / 2 + 0.4); DC.lampeLave(76.1, Y + 1.22, -21.4); DC.telephone(81.6, Y + 1.22, -21.2, 0); DC.vaseTulipes(78.5, Y + 1.22, -21.3, '#ff2f5a');
    DC.vaseTulipes(84.8, Y + 1.1, -22.5, '#ffe05a');
    for (const x of [63.4, 80.8]) { DC.rideau(x - 4.3, Y + 0.4, -8.45, 0, 1, 4.6, '#ff9ad5'); DC.rideau(x + 4.3, Y + 0.4, -8.45, 0, 1, 4.6, '#ff9ad5'); }
    DC.tableau('tableau-coeur', 75, 3.2, -25.42, 1.6, 1.6, 0); DC.tableau('tableau-vague', 85.42, 3.2, -11, 2, 1.5, -PI / 2);
    for (const [x, z, c] of [[66.5, -17, '#7ae05a'], [79, -21, '#ffe05a'], [72, -12, '#ff4fb4']]) DC.lampeSuspendue(x, 10, z, c, 5.2);
    // mezzanine et escalier (le lit à baldaquin)
    boite(64.3, 3.3, -23.9, 11.6, 0.3, 4.2, '#ffffff', { solide: true }); for (const x of [58.8, 69.8]) boite(x, Y, -22.2, 0.3, 2.9, 0.3, BL, {});
    boite(64.3, 3.6, -21.95, 11.6, 0.9, 0.1, '#ff4fb4', { solide: true }); DC.lit(63, 3.6, -24.4, 0);
    for (let i = 0; i < 8; i++) boite(70.8 + (7 - i) * 0.6 + 0.3, 0, -24.95, 0.6, Y + 0.4 * (i + 1), 1.5, i % 2 ? '#ffffff' : '#ffd1ec', { solide: true, contour: i === 7 });
    // perron, terrasse, piscine, sculpture de tubes rouges, palmiers
    boite(72, 0, -7, 4, 0.2, 1.4, '#ff9ad5', { solide: true });
    for (const [a, b, c, d] of [[X0, X1, -6.6, -3], [X0, X1, 5, 8], [X0, 62, -3, 5], [80, X1, -3, 5]]) sol(a, b, c, d, '#ffb3d9', 0, 0.06); piscine(62, 80, -3, 5, { marches: 'e' });
    for (let i = 0; i < 3; i++) DC.transat(64 + i * 4, 6.8, PI, ['#ff4fb4', '#7fdcff', '#ffe05a'][i], 0.06);
    for (const [x, h] of [[84, 4], [85.4, 3]]) { cyl(x, 0, -4, 0.28, 0.28, h, '#ff2f5a', { seg: 12, solide: true }); tore(x - 0.6, h, -4, 0.6, 0.28, '#ff2f5a', { arc: PI / 2, seg: 10, rz: 0 }); }
    DC.palmier(57, -4, 8, 0.25, PI); DC.palmier(87, 4, 7, 0.25, 0); DC.palmier(57, 6, 6.5, 0.2, PI);
    for (const [x, z] of [[59.5, -7.4], [85, -7.4], [66, -7.4]]) DC.planteJardin(x, z, 0.9);
    for (const [x, z, c] of [[56.5, -14, '#ff4fb4'], [56.5, -22, '#ffe05a'], [87.5, -20, '#ff4fb4'], [87.5, -12, null]]) DC.buisson(x, z, 1, '#2f9e47', 0, c);
    for (const x of [70.6, 73.4]) DC.plante(x, 0.2, -6.4, 0.8, '#ff4fb4');
    sol(70, 74, 8, 9, '#ffb3d9', 0, 0.06);
    // allée et abri de la deuxième voiture (le coupé sport jaune)
    sol(88, 95, 0, 15.5, ASPH, 0, 0.06, { motif: MO.asphalte });   // 1 cm au-dessus de l'allée rose qu'elle croise (même niveau : ça scintillait) for (const x of [88.4, 94.6]) for (const z of [1, 9]) DC.colonne(x, 0.05, z, 3.2, 0.14);
    boite(91.5, 3.25, 5, 7.6, 0.25, 10, '#b9a2ee', { arr: 0.1, solide: true }); D.voiture2Spawn = { x: 91.5, z: 5, yaw: 0 }; }
  // ---- villa méditerranéenne (tuiles, arcades, cheminée) et sa piscine ----
  { const X0 = 26, X1 = 48, Z0 = -26, Z1 = -12, C = '#ffe8c2';
    boite((X0 + X1) / 2, 0, (Z0 + Z1) / 2, X1 - X0, 5, Z1 - Z0, C, { solide: true });
    for (let i = 0; i < 5; i++) DC.fenetreArrondie(X0 + 2.5 + i * 4.2, 0.6, Z1, 1.8, 3, 0, '#ffffff');
    for (let i = 0; i < 4; i++) DC.fenetre(X0 + 3 + i * 5.4, 2.6, Z0, 1.3, 1.8, PI, '#ffffff', { volets: '#3fa6d6' });
    DC.moulures(X0, X1, Z0, Z1, 5, '#e8c28e', {});
    for (let i = 0; i < 4; i++) { const x = X0 + 4.6 + i * 4.2; DC.colonne(x, 0, Z1 + 2.4, 3.6, 0.22, '#fff4e0'); } boite((X0 + X1) / 2, 3.6, Z1 + 1.3, X1 - X0 - 2, 0.3, 2.8, '#fff4e0', { arr: 0.08 });
    for (const [x, z] of [[X0 + 1, Z1 + 3.4], [X1 - 1, Z1 + 3.4]]) DC.plante(x, 0.06, z, 1.1, '#d9643a');
    for (const x of [X0 - 1.5, X1 + 1.5]) DC.buisson(x, (Z0 + Z1) / 2, 1.2, '#2f9e47', 0, '#ff4fb4');
    DC.toitQuatrePentes(X0, X1, Z0, Z1, 5, 3.2, '#e0603a', 0.8);
    boite(X0 + 4, 5, Z0 + 4, 1.2, 4.6, 1.2, C, { solide: true }); boite(X0 + 4, 9.6, Z0 + 4, 1.4, 0.3, 1.4, '#e0603a', { solide: true });
    for (const [a, b, c, d] of [[X0, X1, -12, -8], [X0, X1, -2, 4], [X0, 30, -8, -2], [42, X1, -8, -2]]) sol(a, b, c, d, '#ffe9c8', 0, 0.06); piscine(30, 42, -8, -2, { marches: 'e' }); DC.parasol(45, -5, '#ff4fb4', '#ffffff', 0.06); DC.transat(44, -1, PI, '#7fdcff', 0.06);
    DC.palmier(24, -10, 7, 0.25, PI); DC.palmier(50, 0, 7, 0.25, 0); DC.arbre(52, -20, 1, '#3f9e3a'); }
  // ---- maison aux fenêtres arrondies (comme dans la série : murs crème, toits framboise, hublots) ----
  { const X0 = 92, X1 = 110, Z0 = -24, Z1 = -10;
    boite((X0 + X1) / 2, 0, (Z0 + Z1) / 2, X1 - X0, 3.8, Z1 - Z0, '#f6e7a6', { solide: true });
    boite(X0 + 2.5, 0, Z1 - 0.1, 5, 1.2, 0.3, '#a99be8', {}); boite(X1 - 3, 0, Z1 - 0.1, 6, 1.2, 0.3, '#a99be8', {});
    DC.toitQuatrePentes(X0, X0 + 7, Z0, Z1, 3.8, 2.2, '#d63f6e', 0.6); DC.toitQuatrePentes(X0 + 7, X1, Z0, Z1, 3.8, 2.2, '#d63f6e', 0.6);
    boite(102, 3.8, -20, 7, 2.8, 7, '#f6e7a6', { solide: true }); for (let i = 0; i < 3; i++) DC.fenetre(99.8 + i * 2.2, 5.9, -16.5, 1.6, 1.3, 0, '#3a2257'); DC.toitQuatrePentes(98.5, 105.5, -23.5, -16.5, 6.6, 1.8, '#d63f6e', 0.5);
    for (const x of [94.5, 104]) DC.fenetreArrondie(x, 0.7, Z1, 2.6, 2.6, 0); DC.hublot(97.6, 2.2, Z1, 0.6, 0);
    DC.porte(100.4, 0, Z1, 1.3, 2.4, 0, '#ff7a3a', true); boite(100.4, 0, Z1 + 0.4, 2.2, 0.15, 1, '#ffd1ec', { solide: true });
    boite(108.5, 0, Z1 - 0.05, 2.8, 2.6, 0.2, '#a99be8', {}); cyl(108.5, 2.6 - 0.1, Z1 - 0.05, 1.4, 1.4, 0.2, '#a99be8', { rx: PI / 2, seg: 16, debut: -PI / 2, ang: PI });
    sol(106, 111, -10, 15.5, '#c9c3dc', 0, 0.05); DC.arbre(97, -4, 1.1, '#2f8e3a'); DC.buisson(93, -8, 0.8, '#2f9e47', 0, '#ff4fb4'); DC.buisson(104, -8, 0.7);
    DC.moulures(X0, X1, Z0, Z1, 3.8, '#a99be8', {});
    cyl(X0 + 6.8, 0, Z1 - 1.2, 1.4, 1.4, 3.8, '#f6e7a6', { seg: 20, debut: 0, ang: PI, ry: -PI / 2 }); DC.fenetreArrondie(X0 + 6.8, 0.8, Z1 + 0.2, 1.3, 2.2, 0);
    boite(X0 + 2, 5, Z0 + 3, 1, 2.4, 1, '#e86a8e', { solide: true }); boite(X0 + 2, 7.4, Z0 + 3, 1.2, 0.2, 1.2, '#a99be8', { solide: true });
    cyl(99, 0, -7.5, 0.06, 0.06, 1, '#ffffff', { seg: 6 }); boite(99, 1, -7.5, 0.45, 0.3, 0.6, '#ff4fb4', { arr: 0.1 });
    DC.fleurs(X0 + 0.5, X0 + 5, Z1 + 0.2, Z1 + 1.2); DC.fleurs(X1 - 5.5, X1 - 3.4, Z1 + 0.2, Z1 + 1.2);
    sol(99.6, 101.2, -10, 9, '#fff1d6', 0, 0.05); }
  // ---- villa rose au dôme et son jardin au jacuzzi en cœur ----
  { const C = '#ff8cc6';
    boite(76, 0, 45, 12, 8, 22, C, { solide: true }); cyl(76, 8, 45, 5.2, 5.2, 1.2, '#ffd1ea', { seg: 16 }); sphere(76, 9.2, 45, 5, '#ff6fb0', { haut: true, seg: 16 }); cyl(76, 14, 45, 0.6, 0.8, 1, BL, { seg: 10 }); sphere(76, 15.2, 45, 0.3, '#ffe05a', { seg: 8 });
    phys.cylindre(76, 45, 5.2, 8, 9.2); phys.dome(76, 45, 5, 9.2, 14.2); phys.cylindre(76, 45, 0.8, 14, 15); ancre(76, 14.2, 47.2);   // avant : deux cylindres, on s'enfonçait dans la coupole
    for (const [x0, x1] of [[60, 70], [82, 92]]) { boite((x0 + x1) / 2, 0, 46, x1 - x0, 6, 20, C, { solide: true }); DC.toitQuatrePentes(x0, x1, 36, 56, 6, 2.6, '#e0553a', 0.7); for (let i = 0; i < 3; i++) { DC.fenetreArrondie(x0 + 1.8 + i * 3.2, 1, 36, 1.6, 2.4, PI); DC.fenetre(x0 + 1.8 + i * 3.2, 5, 36, 1.4, 1.4, PI); } }
    for (let i = 0; i < 5; i++) DC.colonne(71.6 + i * 2.2, 0.2, 32.8, 5.8, 0.3); boite(76, 6, 33.4, 11, 0.6, 2.6, BL, { arr: 0.1 }); boite(76, 0, 33.5, 10.4, 0.2, 2.8, '#ffffff', { motif: MO.marbre, solide: true });
    DC.balustrade(70.6, 32.2, 81.4, 32.2, 6.6); DC.balustrade(70.6, 32.2, 70.6, 34.4, 6.6); DC.balustrade(81.4, 32.2, 81.4, 34.4, 6.6);
    DC.moulures(70, 82, 34, 56, 8, '#e86aa8', { bandeau: 4 }); DC.moulures(60, 70, 36, 56, 6, '#e86aa8', {}); DC.moulures(82, 92, 36, 56, 6, '#e86aa8', {});
    for (const x of [64, 88]) for (const z of [31, 33]) DC.buisson(x + (z - 32) * 1.5, z, 0.8, '#2f9e47', 0, '#ffe05a');
    DC.porte(76, 0.2, 34, 2.2, 3.2, PI, '#ff4fb4'); for (const x of [72.2, 79.8]) DC.fenetreArrondie(x, 1, 34, 1.6, 3, PI);
    D.voiture3Spawn = { x: 81.5, z: 28.2, yaw: PI / 2 };
    sol(74, 78, 27.5, 32.5, '#ffd6ea', 0, 0.05); DC.buisson(68, 31.5, 1); DC.buisson(84, 31.5, 1); DC.arbreFleuri(62, 30, 0.9); DC.arbreFleuri(90, 30, 0.9);
    // jardin : dallage rose, jacuzzi en cœur, paravent en bois, plantes
    sol(64, 88, 58, 82, '#ffb3d9', 0, 0.06);
    const sh = new THREE.Shape(); sh.moveTo(0, -2.4); sh.bezierCurveTo(-3.6, 0.3, -2.2, 3.4, 0, 1.7); sh.bezierCurveTo(2.2, 3.4, 3.6, 0.3, 0, -2.4);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.55, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.06, bevelSegments: 2 }); B.placer(g, 76, 0.06, 70, -PI / 2, 0, 0); B.forme(g, '#ff4fb4', { contour: B.placer(new THREE.ExtrudeGeometry(sh, { depth: 0.57, bevelEnabled: true, bevelSize: 0.17, bevelThickness: 0.06, bevelSegments: 2 }), 76, 0.05, 70, -PI / 2, 0, 0) });
    const ge = new THREE.ShapeGeometry(sh, 24).scale(0.84, 0.84, 1); B.placer(ge, 76, 0.71, 70.2, -PI / 2, 0, 0); const mj = new THREE.Mesh(ge, matEau); mj.renderOrder = 3; scene.add(mj);
    phys.cylindre(76, 70, 2.6, 0, 0.62); D.jacuzzi = new V3(76, 0.9, 70);
    passages.push({ id: 'jacuzzi', nom: 'Jacuzzi en cœur', indice: 'les bulles tournent à l’envers… comme si l’eau était aspirée', at: new V3(76, 1, 67.6), sortie: { x: 69, y: 0.06, z: 64, yaw: -PI / 2 } });
    for (let i = 0; i < 3; i++) { const a = 0.35 * (i - 1); boite(84.6 + i * 0.1, 0.06, 68.6 + i * 1.3, 0.12, 2.6, 1.3, '#e07a3a', { ry: a, motif: MO.bois }); }
    for (const [x, z] of [[67, 60], [85, 60], [66.5, 80], [85.5, 80]]) DC.plante(x, 0.06, z, 1.2); DC.arbreFleuri(62, 74, 1.1); DC.arbreFleuri(90, 64, 1); DC.arbre(92, 82, 1.1, '#3f9e3a');
    for (const x of [70, 82]) DC.transat(x, 77, 0, '#ffffff', 0.06); }
  // arbres et massifs entre les villas
  for (const [x, z, s] of [[52, 30, 1], [54, 46, 1.1], [50, 62, 0.9], [54, 78, 1], [96, 36, 1], [96, 52, 0.9], [96, 68, 1.1], [50, -2, 0.9]]) DC.arbre(x, z, s, ['#3f9e3a', '#4fb04a', '#2f8e3a'][Math.round(x + z) % 3]);
  for (const [x, z] of [[48, 88], [60, 88], [90, 88]]) DC.buisson(x, z, 1.1);

  // pièce fermée (sol, plafond, quatre murs, ouvertures) : portes = [{ cote: 'n'|'s'|'e'|'o', c, w, h }]
  // couloir : petit passage entre deux salles ; son sol est 5 mm plus haut et ses murs latéraux s'arrêtent aux murs des salles
  // (avant, sols et embrasures des portes étaient dans le même plan que ceux des salles voisines : ils scintillaient)
  function salle(x0, x1, z0, z1, y0, h, { mur = '#2a7fd6', solC = '#cfeeff', plafC = '#0e2a55', ep = 0.5, portes = [], plafond = true, bas = null, solMotif = MO.carrelage, couloir = false } = {}){
    boite((x0 + x1) / 2, y0 - 0.5 + (couloir ? 0.005 : 0), (z0 + z1) / 2, x1 - x0 + ep * 2, 0.5, z1 - z0 + ep * 2, solC, { solide: true, contour: false, motif: solMotif });
    if (plafond) boite((x0 + x1) / 2, y0 + h, (z0 + z1) / 2, x1 - x0 + ep * 2, 0.5, z1 - z0 + ep * 2, plafC, { solide: true, sol: false, contour: false });
    const murs = { n: [x0 - ep, x1 + ep, z0 - ep, z0, 'x'], s: [x0 - ep, x1 + ep, z1, z1 + ep, 'x'], o: [x0 - ep, x0, z0, z1, 'z'], e: [x1, x1 + ep, z0, z1, 'z'] };
    for (const [cote, [a0, a1, b0, b1, axe]] of Object.entries(murs)) {
      const ouv = portes.filter(p => p.cote === cote).sort((a, b) => a.c - b.c);
      let debut = axe === 'x' ? a0 : b0, fin = axe === 'x' ? a1 : b1;
      if (couloir && !ouv.length) { debut = (axe === 'x' ? x0 : z0) + ep; fin = (axe === 'x' ? x1 : z1) - ep; }
      const piece = (u0, u1, ya, yb) => { if (u1 - u0 < 0.01) return; if (axe === 'x') boite((u0 + u1) / 2, ya, (b0 + b1) / 2, u1 - u0, yb - ya, b1 - b0, mur, { solide: true }); else boite((a0 + a1) / 2, ya, (u0 + u1) / 2, a1 - a0, yb - ya, u1 - u0, mur, { solide: true }); };
      for (const p of ouv) { piece(debut, p.c - p.w / 2, y0, y0 + h); piece(p.c - p.w / 2, p.c + p.w / 2, y0 + (p.h || 3), y0 + h); debut = p.c + p.w / 2; }
      piece(debut, fin, y0, y0 + h);
      if (bas) { if (axe === 'x') boite((a0 + a1) / 2, y0, cote === 'n' ? b1 + 0.06 : b0 - 0.06, a1 - a0, 0.6, 0.12, bas, { contour: false }); else boite(cote === 'o' ? a1 + 0.06 : a0 - 0.06, y0, (b0 + b1) / 2, 0.12, 0.6, b1 - b0, bas, { contour: false }); }
    }
  }
  /* ================= QG secret (40 m sous le campus) ================= */
  B.lot('qg');
  const Y = QG_Y, BLEU = '#2a7fd6', BLF = '#1f5fb0', CY = '#5fe0ff';
  // salle des tubes (arrivée)
  salle(-32, -16, -8, 8, Y, 7, { mur: BLEU, solC: '#cfeeff', plafC: '#0e2a55', portes: [{ cote: 'e', c: 0, w: 4, h: 3.4 }, { cote: 's', c: -23, w: 4, h: 3.4 }], bas: BLF });
  for (const [x, z] of [[-27, -4], [-23, 0], [-19, -4]]) { cyl(x, Y + 4, z, 0.9, 0.9, 3, '#ff6ec7', { seg: 14 }); cyl(x, Y + 3.6, z, 1.3, 0.9, 0.5, '#ff4fb4', { seg: 14 }); }
  cyl(-23, Y, 0, 2.2, 2.4, 0.5, '#ff9ad5', { seg: 20, solide: true }); tore(-23, Y + 0.5, 0, 2.2, 0.14, '#ffffff', { rx: PI / 2, seg: 32 });
  D.arrivee = { x: -23, y: Y + 0.5, z: 0, yaw: -PI / 2 };
  // couloir vers le centre de commandement
  salle(-16, -14, -2, 2, Y, 3.4, { mur: BLF, solC: '#cfeeff', couloir: true, portes: [{ cote: 'o', c: 0, w: 4, h: 3.4 }, { cote: 'e', c: 0, w: 4, h: 3.4 }] });
  // centre de commandement : écrans géants inclinés, console en arc, plateau rond lumineux, ascenseur
  salle(-14, 24, -16, 16, Y, 12, { mur: BLEU, solC: '#d8f2ff', plafC: '#0e2a55', portes: [{ cote: 'o', c: 0, w: 4, h: 3.4 }, { cote: 'e', c: 0, w: 4, h: 3.4 }, { cote: 's', c: 5, w: 3.4, h: 3.6 }], bas: BLF });
  for (let i = 0; i < 9; i++) boite(-13.4, Y + 4 + (i % 3) * 2.4, -12 + Math.floor(i / 3) * 5.5 + (i % 2) * 0.8, 0.2, 1.8, 3.2, '#9fe8ff', { kind: 'lum', ry: 0.25 * (i % 2 ? 1 : -1), rz: 0.15, ep: 0.04 });
  for (let i = 0; i < 6; i++) boite(23.4, Y + 4.5 + (i % 2) * 2.6, -9 + Math.floor(i / 2) * 7, 0.2, 2, 4, '#9fe8ff', { kind: 'lum', ry: 0.2, ep: 0.04 });
  boite(5, Y + 1.4, -15.6, 30, 10, 0.3, '#163a72', { contour: false });
  for (const x of [-10, 20]) boite(x, Y, -15.4, 1.2, 12, 0.6, '#0e2a55', {});
  for (let i = 0; i < 13; i++) { const a = PI + 0.25 + i / 12 * (PI - 0.5), x = 5 + Math.cos(a) * 9, z = -2 + Math.sin(a) * 9 * 0.9; boite(x, Y, z, 1.6, 1.0, 1.2, '#1f5fb0', { ry: -a - PI / 2, solide: true }); boite(x, Y + 1, z, 1.5, 0.12, 1.1, '#5fe0ff', { ry: -a - PI / 2, kind: 'lum', contour: false }); }
  panneau('console-qg', 5, Y + 1.5, -10.8, 2.4, 1.2, 0, -0.5);
  cyl(5, Y, 4, 4.5, 4.5, 0.25, '#ffffff', { seg: 32, solide: true }); tore(5, Y + 0.27, 4, 4.5, 0.12, CY, { rx: PI / 2, kind: 'lum', contour: false, seg: 48 });
  D.terminal = new V3(5, Y + 1.2, -9.6);
  boite(5, Y, 18, 3.4, 4, 3, BLF, { contour: false }); solide(3.3, 6.7, Y, Y + 4, 16.5, 19.6);
  cyl(5, Y, 17.6, 1.3, 1.3, 3.2, '#8fdcff', { kind: 'verre', seg: 16 }); cyl(5, Y, 17.6, 1.4, 1.4, 0.15, '#ff4fb4', { seg: 16 });
  panneau('qg', 5, Y + 7.6, 15.62, 4, 4, PI);
  D.ascenseurQG = new V3(5, Y + 1.1, 15.6);
  // labo des gadgets
  salle(24, 26, -2, 2, Y, 3.4, { mur: BLF, solC: '#cfeeff', couloir: true, portes: [{ cote: 'o', c: 0, w: 4, h: 3.4 }, { cote: 'e', c: 0, w: 4, h: 3.4 }] });
  salle(26, 44, -12, 12, Y, 8, { mur: '#2f8fe0', solC: '#e8f6ff', plafC: '#0e2a55', portes: [{ cote: 'o', c: 0, w: 4, h: 3.4 }], bas: BLF });
  panneau('labo', 23.6, Y + 4.4, 0, 6, 1.1, -PI / 2);
  const presentoirs = [];
  for (let i = 0; i < 5; i++) { const x = 28.5 + i * 3.3, z = -10.4; cyl(x, Y, z, 0.6, 0.75, 1.1, '#ffffff', { seg: 14, solide: true }); tore(x, Y + 1.12, z, 0.6, 0.06, '#ff4fb4', { rx: PI / 2, kind: 'lum', contour: false, seg: 24 }); presentoirs.push({ at: new V3(x, Y + 1.5, z) }); }
  D.presentoirs = presentoirs;
  for (let i = 0; i < 3; i++) { cyl(43.4, Y + 1.5 + i * 1.7, -4 + i * 4, 0.7, 0.7, 0.1, '#ffffff', { rz: PI / 2, seg: 20 }); cyl(43.3, Y + 1.5 + i * 1.7, -4 + i * 4, 0.45, 0.45, 0.1, '#ff4fb4', { rz: PI / 2, seg: 20 }); }
  D.cibles = [0, 1, 2].map(i => new V3(43.3, Y + 1.5 + i * 1.7, -4 + i * 4));
  D.mannequins = [28.5, 34, 39.5].map(x => new V3(x, Y, 6));
  // salle des pièces à conviction, derrière la porte « haute sécurité »
  salle(-25, -21, 8, 12, Y, 4, { mur: BLF, solC: '#cfeeff', couloir: true, portes: [{ cote: 'n', c: -23, w: 4, h: 3.4 }, { cote: 's', c: -23, w: 4, h: 3.4 }] });
  salle(-30, -16, 12, 24, Y, 6, { mur: '#245fae', solC: '#d8f2ff', plafC: '#0e2a55', portes: [{ cote: 'n', c: -23, w: 4, h: 3.4 }], bas: BLF });
  // cadre octogonal à bandes, panneau « HAUTE SÉCURITÉ », boîtier à code
  for (let i = 0; i < 8; i++) { const zc = 11.68; boite(-25.6 - 0.05, Y + i * 0.5, zc, 0.6, 0.5, 0.4, i % 2 ? '#ffd24a' : '#0e2a55', { contour: false }); boite(-20.4 + 0.05, Y + i * 0.5, zc, 0.6, 0.5, 0.4, i % 2 ? '#ffd24a' : '#0e2a55', { contour: false }); }
  boite(-23, Y + 3.4, 11.68, 5.8, 0.6, 0.4, '#0e2a55', {}); panneau('securite', -23, Y + 4.05, 11.43, 5.4, 0.74, PI);   // cadre 2 cm devant le mur (même face avant : ça scintillait)
  boite(-26.2, Y + 1.3, 11.4, 0.5, 0.7, 0.2, '#0e2a55', {}); boite(-26.2, Y + 1.55, 11.28, 0.25, 0.18, 0.04, '#3fe0b0', { kind: 'lum', contour: false });
  const porte = new THREE.Group(); scene.add(porte);
  const battant = s => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(2, 3.4, 0.2), matCel('#2f6fb8')); m.position.set(s * 1, 1.7, 0); g.add(m);
    const o = new THREE.Mesh(new THREE.BoxGeometry(2.08, 3.48, 0.28), B.mats.contour); o.position.copy(m.position); g.add(o);
    for (const [y, sy] of [[2.5, 1], [0.9, 1.1]]) { const d = new THREE.Mesh(new THREE.BoxGeometry(1.3, sy, 0.04), new THREE.MeshBasicMaterial({ color: '#5fb8ff' })); d.position.set(s * 1, y, -0.12); g.add(d); }
    g.position.set(-23, Y, 11.8); porte.add(g); return g; };
  D.porte = { gauche: battant(-1), droite: battant(1), col: phys.boite(-25, -21, Y, Y + 3.4, 11.7, 11.9, { sol: false }), at: new V3(-23, Y + 1.2, 11.8), ouverte: 0 };
  for (let i = 0; i < 5; i++) { const x = -28 + i * 2.5; if (i === 2) continue; cyl(x, Y, 22.6, 0.5, 0.6, 1, '#ffffff', { seg: 12, solide: true }); boite(x, Y + 1, 22.6, 1, 1, 1, '#9fe8ff', { kind: 'verre' }); }
  boite(-28, Y + 1.15, 22.6, 0.25, 0.6, 0.25, '#ff2f5a', {}); cyl(-25.5, Y + 1.1, 22.6, 0.25, 0.3, 0.5, '#ff9ad5', { seg: 10 }); sphere(-20.5, Y + 1.45, 22.6, 0.3, '#ffd24a', { seg: 10 }); boite(-18, Y + 1.1, 22.6, 0.6, 0.4, 0.2, '#c69bff', {});
  cyl(-23, Y, 18, 0.8, 0.9, 1.1, '#ffffff', { seg: 16, solide: true }); boite(-23, Y + 1.1, 18, 1.4, 1.4, 1.4, '#9fe8ff', { kind: 'verre', ep: 0.04 });
  panneau('preuves', -23, Y + 4.5, 23.45, 5, 0.9, PI);
  const vitrine = new THREE.Group(); vitrine.position.set(-23, Y + 1.8, 18); scene.add(vitrine);
  D.vitrine = vitrine; at.objet = new V3(-23, Y + 1.3, 18);
  B.lot('ville');


  /* ================= finitions ================= */
  const groupes = B.finir(scene, ombres);
  for (const zi of interieurs) { zi.groupe = groupes['toit-' + zi.id] || null; zi.cols = phys.objets.filter(o => o.tag === zi.id); }
  // les toits ne coupent pas les colonnes de lumière : rien à faire, elles passent au-dessus

  /* ================= ciel, soleil, nuages (plats, comme dans la série) ================= */
  const cielU = { haut: { value: new THREE.Color('#2f8fff') }, horizon: { value: new THREE.Color('#bfe9ff') } };
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 16), new THREE.ShaderMaterial({
    uniforms: cielU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 haut; uniform vec3 horizon; varying vec3 vP; void main(){ float k = smoothstep(-0.02, 0.32, vP.y); gl_FragColor = vec4(mix(horizon, haut, sqrt(k)), 1.0); }'
  }));
  ciel.renderOrder = -10; scene.add(ciel);
  const nuages = new THREE.Group(); scene.add(nuages);
  { const mb = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), mo = new THREE.MeshBasicMaterial({ color: '#dcd6ff', fog: false });
    for (let i = 0; i < 14; i++) { const g = new THREE.Group(), a = i / 14 * PI * 2 + Math.random() * 0.3, r = 420 + Math.random() * 260;
      for (let k = 0; k < 5; k++) { const s = 14 + Math.random() * 16; const m = new THREE.Mesh(new THREE.SphereGeometry(s, 14, 8), mb); m.position.set((k - 2) * 18, Math.random() * 6, 0); m.scale.y = 0.62; g.add(m); const o = new THREE.Mesh(new THREE.SphereGeometry(s * 0.92, 14, 8), mo); o.position.set((k - 2) * 18, -s * 0.22, 2); o.scale.y = 0.5; g.add(o); }
      g.position.set(Math.cos(a) * r, 110 + Math.random() * 90, Math.sin(a) * r - 60); g.lookAt(0, g.position.y, 0); nuages.add(g); } }
  const soleil = new THREE.DirectionalLight('#ffffff', 2.5);
  soleil.castShadow = ombres;
  const OMBRE = { taille: Q === 'qualite' ? 4096 : 2048, demi: Q === 'qualite' ? 55 : 48 };
  if (ombres) { soleil.shadow.mapSize.set(OMBRE.taille, OMBRE.taille); const c = soleil.shadow.camera; c.left = -OMBRE.demi; c.right = OMBRE.demi; c.top = OMBRE.demi; c.bottom = -OMBRE.demi; c.near = 1; c.far = 400; soleil.shadow.bias = -0.0004; soleil.shadow.normalBias = 0.05; }
  // repère de la lumière, pour caler la caméra d'ombre sur la grille des texels
  const SOL_DIR = new V3(60, 120, 70), sAx = new V3(), sAy = new V3(), sP = new V3();
  { const d = SOL_DIR.clone().normalize(); sAx.crossVectors(new V3(0, 1, 0), d).normalize(); sAy.crossVectors(d, sAx).normalize(); }
  scene.add(soleil, soleil.target);
  const hemi = new THREE.HemisphereLight('#ffffff', '#ffe0f0', 1.15); scene.add(hemi);
  const lampeQG = new THREE.PointLight('#bfefff', 0, 60, 1.2); lampeQG.position.set(5, Y + 9, 0); scene.add(lampeQG);
  scene.fog = new THREE.Fog('#cdeeff', 140, 620);

  // ambiances (comme les trois versions d'un même décor dans la série : jour, coucher de soleil, nuit) + mode mission
  const AMB = {
    jour: { haut: '#1f7fff', horizon: '#9fdcff', brume: '#bfe6ff', soleil: '#ffffff', fs: 2.5, fh: 1.15, lum: [1, 1, 1], ombre: [0.7, 0.62, 0.92], voile: [0, 0, 0, 0], nuit: false },
    aurore: { haut: '#a8285e', horizon: '#ff9a3c', brume: '#ff9a72', soleil: '#ffd0a0', fs: 2.1, fh: 1.0, lum: [1.1, 0.72, 0.56], ombre: [0.62, 0.3, 0.44], voile: [0.85, 0.22, 0.12, 0.22], nuit: false },
    nuit: { haut: '#0b1450', horizon: '#3a3a9e', brume: '#2b2a70', soleil: '#c0ccff', fs: 0.9, fh: 0.8, lum: [0.46, 0.5, 0.9], ombre: [0.25, 0.25, 0.58], voile: [0.06, 0.08, 0.3, 0.4], nuit: true },
    mission: { haut: '#3b1a6f', horizon: '#ff4fb4', brume: '#c25ab0', soleil: '#ffc0e8', fs: 1.9, fh: 0.95, lum: [1.05, 0.78, 1.0], ombre: [0.5, 0.3, 0.68], voile: [0.55, 0.1, 0.5, 0.16], nuit: true }
  };
  const QGAMB = { lum: [1, 1, 1], ombre: [0.68, 0.7, 0.96], voile: [0, 0, 0, 0] };
  // le ciel violet et rose du mode mission sert pour toutes les ambiances (plus foncé la nuit)
  const CIEL = { haut: AMB.mission.haut, horizon: AMB.mission.horizon, brume: AMB.mission.brume }, CIEL_NUIT = { haut: '#160832', horizon: '#7a2470', brume: '#3e2260' };
  const C = cel(THREE);
  let ambActuelle = 'jour', sousTerreAvant = null;
  function appliquerCel(sousTerre){ const a = AMB[ambActuelle] || AMB.jour, t = sousTerre ? QGAMB : a; C.uLum.value.setRGB(...t.lum); C.uOmbre.value.setRGB(...t.ombre); C.uVoile.value.set(...t.voile); C.uSeuil.value = 0.22 * (sousTerre ? 2.5 / 1.4 : a.fs / a.fh); }
  function ambiance(nom){
    const a = AMB[nom] || AMB.jour; ambActuelle = nom;
    const k = nom === 'nuit' ? CIEL_NUIT : CIEL; cielU.haut.value.set(k.haut); cielU.horizon.value.set(k.horizon); scene.fog.color.set(k.brume);
    soleil.color.set(a.soleil); soleil.intensity = a.fs; hemi.intensity = a.fh;
    B.mats.panneau.color.setRGB(...a.lum.map(v => Math.min(1, 0.45 + v * 0.55)));
    rayon.visible = nom === 'mission'; nuages.visible = false;
    for (const s of lumieresNuit) s.visible = a.nuit;
    appliquerCel(sousTerreAvant === true);
  }
  // à la nuit (et pendant la mission), les fenêtres s'allument : une plaque jaune posée exactement sur chaque vitre
  // (avant, des rectangles placés à la main flottaient de travers devant les façades)
  const lumieresNuit = [];
  { const geos = [];
    for (const v of DC.vitres) {
      if (v.y0 < -5) continue;
      let g;
      if (v.forme === 'rect') g = new THREE.PlaneGeometry(v.w, v.h).translate(0, v.y0 + v.h / 2, 0);
      else if (v.forme === 'rond') g = new THREE.CircleGeometry(v.R, 20).translate(0, v.y0, 0);
      else { const sh = new THREE.Shape(); sh.moveTo(-v.R, 0); sh.lineTo(v.R, 0); sh.lineTo(v.R, v.h); sh.absarc(0, v.h, v.R, 0, PI, false); sh.lineTo(-v.R, 0); g = new THREE.ShapeGeometry(sh, 12).translate(0, v.y0, 0); }
      geos.push(g.translate(0, 0, 0.085).rotateY(v.ry).translate(v.x, 0, v.z));
    }
    if (geos.length) {
      const m = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshBasicMaterial({ color: '#ffe39a' }));
      m.visible = false; m.renderOrder = 1; scene.add(m); lumieresNuit.push(m); geos.forEach(g => g.dispose());
    } }

  /* ================= carte vue de dessus (dessinée une fois) ================= */
  const CARTE = { x0: -100, x1: 120, z0: -140, z1: 112, ech: 3 };
  const cc = document.createElement('canvas'); cc.width = (CARTE.x1 - CARTE.x0) * CARTE.ech; cc.height = (CARTE.z1 - CARTE.z0) * CARTE.ech;
  { const x = cc.getContext('2d'), E = CARTE.ech, R = (x0, x1, z0, z1, c) => { x.fillStyle = c; x.fillRect((x0 - CARTE.x0) * E, (z0 - CARTE.z0) * E, (x1 - x0) * E, (z1 - z0) * E); };
    const Ci = (cx, cz, r, c) => { x.fillStyle = c; x.beginPath(); x.arc((cx - CARTE.x0) * E, (cz - CARTE.z0) * E, r * E, 0, 7); x.fill(); };
    const BT = (x0, x1, z0, z1, c) => { R(x0 - 0.7, x1 + 0.7, z0 - 0.7, z1 + 0.7, '#3a2257'); R(x0, x1, z0, z1, c); };
    R(CARTE.x0, CARTE.x1, CARTE.z0, CARTE.z1, '#3fb6ff'); R(-92, 112, -36, 106, '#7ad85a'); R(-92, 112, -52, -36, '#ffe3a3'); R(-92, 112, -36, -31, '#ffc3e1');
    for (const [a, b, c, d] of [[-88, 108, 18, 25], [-88, 108, 94, 101], [-88, -81, 25, 94], [101, 108, 25, 94]]) R(a, b, c, d, '#8e88b0');
    R(-33, -27, -31, 15.5, '#fff1d6'); R(-14, 46, 27.5, 90, '#ffe3f0'); R(-22, -14, 30, 90, '#ffd6ea'); R(6, 24, 6, 14, '#8e88b0');
    BT(-62, -42, -20, 0, '#c3a4ff'); Ci(-52, -10, 4.7, '#3f7fe8'); BT(-22, 0, -26, -12, '#ffd36b'); BT(-39, -35, -33, -29, '#ff9a3c'); BT(-25, -21, -33, -29, '#ff9a3c');
    R(-24, -4, -6, 8, '#ffc1df'); R(-21, -7, -3, 5, '#39c4ff');
    BT(-76, -22, 32, 86, '#ff9fcf'); R(-64, -22, 44, 74, '#fff3fa'); Ci(-43, 59, 4, '#39c4ff');
    BT(20, 34, 30, 42, '#7fdcff'); BT(18, 44, 60, 88, '#6a3fd0'); Ci(-2, 39, 2.2, '#7fdcff');
    BT(58, 86, -26, -8, '#b9a2ee'); R(58, 86, -6.6, 8, '#ffb3d9'); R(62, 80, -3, 5, '#39c4ff');
    BT(26, 48, -26, -12, '#ffe8c2'); R(30, 42, -8, -2, '#39c4ff'); BT(92, 110, -24, -10, '#f6e7a6');
    BT(60, 92, 36, 56, '#ff8cc6'); Ci(76, 45, 5, '#ff6fb0'); R(64, 88, 58, 82, '#ffb3d9'); Ci(76, 70, 2.4, '#7ff6ff');
    R(BX - 4, BX + 4, -90, -40, '#e9e2f0'); Ci(ILE.x, ILE.z, ILE.r, '#b9a2ee'); Ci(ILE.x, ILE.z, 12, '#3a2257'); Ci(ILE.x, ILE.z, 11, '#3a2a5a');
    x.font = `700 ${7 * E}px Fredoka, sans-serif`; x.textAlign = 'center'; x.fillStyle = '#3a2257';
    for (const [t, a, b] of [['Mali-U', -40, 6], ['Galeries', -49, 62], ['Place', 2, 76], ['Plage', -10, -42], ['Villas', 72, 20]]) x.fillText(t, (a - CARTE.x0) * E, (b - CARTE.z0) * E); }
  const CARTE_QG = { x0: -36, x1: 48, z0: -20, z1: 28, ech: 6 };
  const cq = document.createElement('canvas'); cq.width = (CARTE_QG.x1 - CARTE_QG.x0) * CARTE_QG.ech; cq.height = (CARTE_QG.z1 - CARTE_QG.z0) * CARTE_QG.ech;
  { const x = cq.getContext('2d'), R = (x0, x1, z0, z1, c) => { x.fillStyle = c; x.fillRect((x0 - CARTE_QG.x0) * CARTE_QG.ech, (z0 - CARTE_QG.z0) * CARTE_QG.ech, (x1 - x0) * CARTE_QG.ech, (z1 - z0) * CARTE_QG.ech); };
    R(-36, 48, -20, 28, '#06204a');
    for (const [x0, x1, z0, z1] of [[-32, -16, -8, 8], [-16, -14, -2, 2], [-14, 24, -16, 16], [24, 26, -2, 2], [26, 44, -12, 12], [-25, -21, 8, 12], [-30, -16, 12, 24], [3.3, 6.7, 16, 19.6]]) { R(x0 - 0.5, x1 + 0.5, z0 - 0.5, z1 + 0.5, '#5fe0ff'); R(x0, x1, z0, z1, '#2a7fd6'); } }

  /* ================= balises : anecdotes (jaunes) et entrées du QG (roses) ================= */
  function repere(x, y, z){ return balise('anecdote', x, y, z, '#ffd21a'); }
  function marquer(s, fait){ s.material.map = texBadge[fait ? 'fait' : 'anecdote']; s.material.needsUpdate = true; s.userData.faisceau.visible = !fait; }
  for (const pa of passages) { pa.balise = balise('qg', pa.at.x, pa.at.y + 1.7, pa.at.z, '#ff4fb4'); }

  /* ================= objet-portail : modèle selon l'univers de destination ================= */
  function objetPortail(slug){
    while (vitrine.children.length) vitrine.remove(vitrine.children[0]);
    const add = (geo, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, matCel(c)); m.position.set(x, y, z); vitrine.add(m); const o = new THREE.Mesh(geo, B.mats.contour); o.position.copy(m.position); o.scale.setScalar(1.08); vitrine.add(o); return m; };
    if (slug === 'minecraft') { add(new THREE.BoxGeometry(0.7, 0.5, 0.7), '#8b5a2b', 0, -0.1); add(new THREE.BoxGeometry(0.72, 0.2, 0.72), '#5dbb46', 0, 0.25); }
    else if (slug === 'mario') { const m = add(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 24), '#ffc72c'); m.rotation.x = PI / 2; }
    else if (slug === 'backrooms') { add(new THREE.BoxGeometry(0.8, 0.8, 0.2), '#d8c46e'); add(new THREE.BoxGeometry(0.06, 0.8, 0.22), '#bba858', -0.2); add(new THREE.BoxGeometry(0.06, 0.8, 0.22), '#bba858', 0.2); }
    else if (slug === 'stranger-things') { const cols = ['#ff3b3b', '#ffd93b', '#3bb2ff', '#3bff6e', '#ff8a3d']; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: cols[i % 5] })); m.position.set(-0.5 + i * 0.2, -Math.sin(i / 5 * PI) * 0.2, 0); vitrine.add(m); } add(new THREE.TorusGeometry(0.5, 0.02, 6, 24, PI), '#1d1d1d', 0, 0.05).rotation.z = PI; }
    else { const m = new THREE.Mesh(new THREE.TorusKnotGeometry(0.32, 0.09, 64, 8), new THREE.MeshBasicMaterial({ color: '#7dff4a' })); vitrine.add(m); }
  }

  /* ================= vie de la ville : mouettes, jets de la fontaine, vapeur du jacuzzi ================= */
  const mouettes = [];
  { const mb = new THREE.MeshBasicMaterial({ color: '#ffffff' }), mc = B.mats.contour;
    for (let i = 0; i < 7; i++) { const g = new THREE.Group(); const corps = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6).scale(1, 0.8, 2), mb); g.add(corps);
      const ailes = [-1, 1].map(s => { const a = new THREE.Group(); a.position.x = s * 0.15; const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.4).translate(s * 0.55, 0, 0), mb); a.add(m); const o = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.08, 0.44).translate(s * 0.55, 0, 0), mc); a.add(o); g.add(a); return a; });
      scene.add(g); mouettes.push({ g, ailes, cx: -60 + i * 22, cz: -48 - (i % 3) * 8, r: 6 + (i % 4) * 3, h: 12 + (i % 3) * 4, v: 0.25 + (i % 3) * 0.08, ph: i }); } }
  const jets = [];
  { const m = new THREE.MeshBasicMaterial({ color: '#bff4ff', transparent: true, opacity: 0.8 });
    for (let i = 0; i < 16; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), m); scene.add(s); jets.push({ s, ph: i / 16 }); } }
  const vapeur = [];
  { const tx = T.nuage.clone(); tx.needsUpdate = true; for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, color: '#ffffff', transparent: true, depthWrite: false, opacity: 0.5 })); s.scale.setScalar(1.6); scene.add(s); vapeur.push({ s, ph: i / 8 }); } }

  /* ================= animation ================= */
  let ecranT = 0, etatEcran = 'veille', zoneAvant = null;
  const zoneDe = (x, y, z) => { for (const zi of interieurs) if (x > zi.x0 && x < zi.x1 && z > zi.z0 && z < zi.z1 && y > zi.y0 - 0.5 && y < zi.y1) return zi; return null; };
  function update(dt, t, px, py, pz){
    T.reflets.offset.x = (t * 0.004) % 1; T.reflets.offset.y = (t * 0.002) % 1; eauU.uT.value = t;
    { const tx = OMBRE.demi * 2 / OMBRE.taille; sP.set(px, py, pz); const a = sP.dot(sAx), b = sP.dot(sAy); sP.addScaledVector(sAx, Math.round(a / tx) * tx - a).addScaledVector(sAy, Math.round(b / tx) * tx - b);
      soleil.target.position.copy(sP); soleil.position.copy(sP).add(SOL_DIR); }
    ciel.position.set(px, 0, pz); nuages.position.set(px * 0.6, 0, pz * 0.6);
    const sousTerre = py < -20;
    if (sousTerre !== sousTerreAvant) { sousTerreAvant = sousTerre; appliquerCel(sousTerre); }
    lampeQG.intensity = sousTerre ? 70 : 0; hemi.intensity = (AMB[ambActuelle] || AMB.jour).fh * (sousTerre ? 1.25 : 1);
    // toits des bâtiments où l'on se trouve : cachés (et sans collision) pour voir l'intérieur
    const zi = zoneDe(px, py, pz);
    if (zi !== zoneAvant) { for (const z of interieurs) { const dedans = z === zi; if (z.groupe) z.groupe.visible = !dedans; for (const c of z.cols) c.off = dedans; } zoneAvant = zi; }
    for (const c of machine.children) if (c.userData.tourne) c.rotation.z += dt * c.userData.tourne;
    machine.children[1].rotation.y += dt * 2;
    for (const c of cristaux) if (c.g.visible) { c.g.rotation.y += dt * 1.5; c.g.position.y = c.at.y + 0.4 + Math.sin(t * 2 + c.at.x) * 0.15; }
    if (rayon.visible) rayon.material.opacity = 0.22 + Math.sin(t * 5) * 0.08;
    vitrine.rotation.y += dt * 1.2;
    if (sousTerre) { ecranT -= dt; if (ecranT <= 0) { ecranT = 0.12; for (const e of Object.values(T.ecrans)) e.maj(t, etatEcran); } }
    const p = D.porte, cible = Math.hypot(px - p.at.x, pz - p.at.z) < 4.5 && Math.abs(py - p.at.y) < 3 ? 1 : 0;
    p.ouverte += (cible - p.ouverte) * Math.min(1, dt * 5); p.gauche.position.x = -23 - p.ouverte * 1.9; p.droite.position.x = -23 + p.ouverte * 1.9; p.col.off = p.ouverte > 0.6;
    if (!sousTerre) {
      for (const m of mouettes) { const a = t * m.v + m.ph; m.g.position.set(m.cx + Math.cos(a) * m.r, m.h + Math.sin(t * 0.7 + m.ph) * 0.8, m.cz + Math.sin(a) * m.r); m.g.rotation.y = -a; const f = Math.sin(t * 6 + m.ph) * 0.5; m.ailes[0].rotation.z = f; m.ailes[1].rotation.z = -f; }
      for (const j of jets) { const k = (t * 0.6 + j.ph) % 1, a = j.ph * PI * 2; j.s.position.set(D.fontaine.x + Math.cos(a) * k * 2.6, D.fontaine.y + Math.sin(k * PI) * 1.4 - k * 1.2, D.fontaine.z + Math.sin(a) * k * 2.6); }
      for (const v of vapeur) { const k = (t * 0.25 + v.ph) % 1; v.s.position.set(D.jacuzzi.x + Math.sin(v.ph * 9) * 1.4, D.jacuzzi.y + k * 2.4, D.jacuzzi.z + Math.cos(v.ph * 7) * 1); v.s.material.opacity = 0.45 * Math.sin(k * PI); }
    }
  }
  // écrans du QG (maillages séparés : textures animées)
  for (const [nom, w, h, x, y, z, ry] of [['mission', 10, 5.6, 5, Y + 6.2, -15.35, 0], ['carte', 7.2, 4.05, -6.5, Y + 5.6, -14.4, 0.35], ['radar', 4.2, 4.2, 16.5, Y + 5.6, -14.6, -0.35]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.ecrans[nom].tex })); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m);
    const cadre = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.2), matCel('#0e2a55')); cadre.position.set(x - Math.sin(ry) * 0.12, y, z - Math.cos(ry) * 0.12); cadre.rotation.y = ry; scene.add(cadre);
    T.ecrans[nom].maj(0, 'veille');
  }
  // globe holographique au-dessus du plateau
  const globe = new THREE.Group(); globe.position.set(5, Y + 3.4, 4); scene.add(globe);
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 16), new THREE.MeshBasicMaterial({ color: '#5fe0ff', wireframe: true, transparent: true, opacity: 0.5 })));
  globe.add(new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.04, 6, 48), new THREE.MeshBasicMaterial({ color: '#ff6ec7' })));
  D.globe = globe;


  // sol naturel : 0 sur la terre ferme (sauf dans les piscines), rien en mer, rien sous terre sauf le QG
  const terrain = (x, z, y) => { if (!(y > -8 && z > -52 && z < 106 && x > -92 && x < 112)) return -1000; for (const e of eaux) if (x > e.x0 && x < e.x1 && z > e.z0 && z < e.z1) return -1000; return 0; };
  const hauteurSol = (x, z, y) => phys.hauteurSol(x, z, y, terrain);
  const dansEau = (x, z, y) => { if (y > 0.05 || y < -1.6) return false; for (const e of eaux) if (x > e.x0 && x < e.x1 && z > e.z0 && z < e.z1) return true; return false; };

  return {
    phys, hauteurSol, dansEau, pousser: (p, r, h) => phys.pousser(p, r, h), dans: (x, y, z, m) => phys.dans(x, y, z, m), plafond: (x, z, y, h) => phys.plafond(x, z, y, h),
    D, at, ancres, passages, actions, interieur: zoneDe, carte: { canvas: cc, ...CARTE }, carteQG: { canvas: cq, ...CARTE_QG },
    ambiance, update, repere, marquer, balise, objetPortail, soleil, hemi,
    setEcran: e => { etatEcran = e; },
    spawn: { x: -30, z: -34.5, yaw: 0 },
    boucle: [new V3(-84.5, 0.05, 21.5), new V3(104.5, 0.05, 21.5), new V3(104.5, 0.05, 97.5), new V3(-84.5, 0.05, 97.5)],   // sur le bitume (5 cm), pas dedans
    trottoirs: [
      [new V3(-84, 0.06, -33.5), new V3(104, 0.06, -33.5)],
      [new V3(-30, 0.05, -26), new V3(-30, 0.05, 13)],
      [new V3(-10, 0.05, 31.5), new V3(16, 0.05, 31.5), new V3(16, 0.05, 89), new V3(-10, 0.05, 89)],
      [new V3(-60, 0.1, 47.5), new V3(-27, 0.1, 47.5), new V3(-27, 0.1, 70.5), new V3(-60, 0.1, 70.5)],
      [new V3(-79, 0.12, 16.8), new V3(99, 0.12, 16.8)],
      [new V3(48, 0.05, 10.5), new V3(99, 0.05, 10.5)]
    ],
    sbiresSol: [[-30, -24], [-6, 4], [-40, 52], [-2, 50], [28, 50], [72, 2], [76, 29], [-58, -44]],
    sbiresToit: [0, 1, 2].map(i => { const a = i / 3 * PI * 2 + PI / 2; return [TR.x + Math.cos(a) * 8.5, TR.z + Math.sin(a) * 8.5]; })
  };
}
