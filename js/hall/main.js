/* =====================================================================
   Multivers Escape · Hall des portails (moteur 3D)
   Île flottante, portails, personnage, caméra, ambiances, HUD et questionnaire.
   Configuration : config.js · parcours : parcours.js · styles : css/hall.css
   ===================================================================== */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { UNIVERS, CONFIG } from './config.js';
import { loadParcours, saveParcours, entrerUnivers, creerParcoursApi } from './parcours.js';
{ const pc0 = loadParcours(); if (pc0 && pc0.courant !== 'hall') { pc0.courant = 'hall'; saveParcours(pc0); } } // le joueur est revenu sur l'île
import { Sons } from '../commun/sons.js';
import { rendreInventaire, ajouterObjet, possede, setOutil, compte, lire as lireInventaire } from '../commun/inventaire.js';
import { creerManette, BTN, piloterMenu, G } from '../commun/manette.js';
import { creerPerso, changerPerso } from '../commun/perso.js';
import { creerApercu } from '../commun/apercu.js';
import { terminerParcours, rendreRecap, recommencer } from '../commun/recap.js';
import { ajouterStat } from '../commun/stats.js';
import { lireSkin, rendreSkins, iconeSkin } from '../commun/skins.js';
import { installerExtras, elements, pourcent } from '../commun/extras.js';
import { creerJoystick } from '../commun/tactile.js';
import { UNIVERS as INFOS, ANECDOTES as TOUTES } from '../commun/site.js';


const qs = new URLSearchParams(location.search);
const $ = s => document.querySelector(s);
const V3 = THREE.Vector3;
const tmpV = new V3(), tmpV2 = new V3(), tmpC = new THREE.Color();
const tick = () => new Promise(r => requestAnimationFrame(() => r()));
const setLoad = (txt, p) => { $('#loadTxt').textContent = txt; $('#loadBar').style.width = p + '%'; };

let store = {};
try { store = JSON.parse(localStorage.getItem('multivers-hall') || '{}') || {}; } catch (e) { store = {}; }
const save = () => { try { localStorage.setItem('multivers-hall', JSON.stringify(store)); } catch (e) {} };

let reduceMotion = typeof store.reduce === 'boolean' ? store.reduce : matchMedia('(prefers-reduced-motion: reduce)').matches;
let invertY = !!store.invert;
// qualité : « qualite » (tout activé), « equilibre » (ancien mode économe), « performance » (petites configs : textures réduites)
const QNOM = { qualite: 'Qualité', equilibre: 'Équilibré', performance: 'Performance' };
const faible = (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2;
// lancement du jeu (nouvel onglet ou nouvelle visite) : qualité Équilibré ; ensuite, le choix du joueur est gardé d'une page à l'autre
try { if (!sessionStorage.getItem('multivers-qualite')) { sessionStorage.setItem('multivers-qualite', '1'); store.quality = 'equilibre'; delete store.qualiteDefaut; localStorage.setItem('multivers-hall', JSON.stringify({ ...JSON.parse(localStorage.getItem('multivers-hall') || '{}'), quality: 'equilibre' })); } } catch (e) {}
let quality = QNOM[store.quality] ? store.quality : store.quality === 'haute' ? 'qualite' : store.quality === 'basse' ? 'equilibre' : faible ? 'performance' : 'equilibre';
store.quality = quality; save();
const PERF = quality === 'performance';   // fixé au chargement : textures divisées par 2, sans anticrénelage ni ombres
const TQ = PERF ? 0.5 : 1;
const pixelRatio = () => quality === 'qualite' ? Math.min(devicePixelRatio, 1.75) : quality === 'equilibre' ? 1 : Math.min(devicePixelRatio, 1) * 0.7;
Sons.init({}, store.sons !== false);
let mode = null; // choix obligatoire à chaque lancement (questionnaire)
let densite = store.densite === 'riche' ? 'riche' : 'essentiel';
const MODES = { guide: 'Mode guidé', exploration: 'Mode exploration' };

function mulberry32(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = mulberry32(20261209);
const rr = (a, b) => a + rand() * (b - a);
const smooth = (a, b, x) => { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lum = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
const bright = (hex, target = 2.6) => { const c = new THREE.Color(hex); return c.multiplyScalar(Math.min(14, target / Math.max(lum(c), 0.1))); };

function showNoGL(){
  document.body.classList.add('ready');
  $('#nogl').hidden = false;
  $('#noglList').innerHTML = UNIVERS.map((u, i) => `<button class="btn" data-i="${i}">Entrer dans ${u.nom}</button>`).join('');
  $('#noglList').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const slug = UNIVERS[+b.dataset.i].slug, page = CONFIG.pages[slug]; location.href = page ? `${page}?mode=${mode || 'guide'}&densite=${densite}&entree=${encodeURIComponent(slug)}` : CONFIG.url(slug, mode || 'guide', densite); });
}

/* ================= MOTEUR ================= */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: !PERF, powerPreference: PERF ? 'default' : 'high-performance' });
} catch (e) { showNoGL(); throw e; }
renderer.setPixelRatio(pixelRatio());
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = !PERF;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 2400);
camera.position.set(80, 34, 0);
scene.fog = new THREE.Fog(0xcde6fb, 150, 680);

// post-traitement (bloom, vignette) : créé seulement en mode Qualité
let composer = null, bloom = null;
function ensureComposer(){
  if (composer) return composer;
  composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new ShaderPass({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
      void main(){ vec4 c = texture2D(tDiffuse, vUv); bvec3 bad = bvec3(isnan(c.r) || isinf(c.r), isnan(c.g) || isinf(c.g), isnan(c.b) || isinf(c.b));
        if (any(bad)) c.rgb = vec3(0.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 64.0), 1.0); }`
  }));
  bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.5, 2.1);
  composer.addPass(bloom);
  // étalonnage léger : vignette + saturation
  composer.addPass(new ShaderPass({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
      void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; c.rgb *= 1.0 - dot(d, d) * 0.5;
        float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)); c.rgb = max(mix(vec3(l), c.rgb, 1.08), 0.0); gl_FragColor = c; }`
  }));
  composer.addPass(new OutputPass());
  composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight);
  return composer;
}
if (quality === 'qualite') ensureComposer();
let useBloom = quality === 'qualite';

const uTime = { value: 0 };
const sunDir = new V3(0.52, 0.76, 0.38).normalize();

/* ---------- ambiances (couleur du hall, F3) ---------- */
const AMB = {
  jour:   { nom:'Jour',   top:'#1f6fd0', mid:'#93cdfc', bot:'#e6f5ff', fog:'#c4e0fa', sun:'#fff0d4', sunI:3.1, hs:'#d2eaff', hg:'#5c8a3a', hI:1.05, exp:0.95,  stars:0, ce:0.30, sg:1.0, ct:'#ffffff', cb:'#a9bcd8' },
  aurore: { nom:'Aurore', top:'#3a56a6', mid:'#ffb995', bot:'#ffe7cf', fog:'#f6cfb2', sun:'#ffb06a', sunI:2.8, hs:'#ffd9bf', hg:'#6c7a3a', hI:1.1, exp:1.05, stars:0, ce:0.30, sg:1.2, ct:'#fff0e2', cb:'#b9919f' },
  nuit:   { nom:'Nuit',   top:'#030820', mid:'#132250', bot:'#22336a', fog:'#18264e', sun:'#a8bfff', sunI:0.9, hs:'#3a5196', hg:'#1b2a22', hI:0.6, exp:1.2, stars:1, ce:0.10, sg:0.5, ct:'#56679a', cb:'#1a2346' },
};
const AMB_KEYS = Object.keys(AMB);
let ambKey = AMB[store.amb] ? store.amb : 'jour';
const ambCur = {}, ambTgt = {};
function ambSet(key, instant){
  const a = AMB[key];
  for (const k of ['top','mid','bot','fog','sun','hs','hg','ct','cb']) { ambTgt[k] = new THREE.Color(a[k]); if (instant || !ambCur[k]) ambCur[k] = ambTgt[k].clone(); }
  for (const k of ['sunI','hI','exp','stars','ce','sg']) { ambTgt[k] = a[k]; if (instant || ambCur[k] === undefined) ambCur[k] = a[k]; }
  $('#btnAmb').textContent = 'Ambiance : ' + a.nom;
  updateEnv();
}

/* ---------- ciel ---------- */
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top:{ value:new THREE.Color() }, mid:{ value:new THREE.Color() }, bot:{ value:new THREE.Color() }, sunDir:{ value:sunDir }, sunGain:{ value:1 } },
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform vec3 top, mid, bot, sunDir; uniform float sunGain; varying vec3 vDir;
    void main(){
      vec3 d = normalize(vDir); float h = d.y;
      vec3 c = h > 0.0 ? mix(mid, top, pow(clamp(h,0.0,1.0), 0.55)) : mix(mid, bot, pow(clamp(-h,0.0,1.0), 0.45));
      float s = max(dot(d, normalize(sunDir)), 0.0);
      c += vec3(1.0,0.93,0.78) * (pow(s, 900.0) * 6.0 + pow(s, 18.0) * 0.28) * sunGain;
      gl_FragColor = vec4(c, 1.0);
    }`
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 40, 20), skyMat);
sky.frustumCulled = false;
scene.add(sky);
// reflets : le ciel sert de carte d'environnement (eau, cristal, pièces, pierre)
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene(), envSkyMat = skyMat.clone();
envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), envSkyMat));
let envRT = null;
scene.environmentIntensity = 0.45;
function updateEnv(){
  for (const k of ['top', 'mid', 'bot']) envSkyMat.uniforms[k].value.copy(ambTgt[k]);
  envSkyMat.uniforms.sunGain.value = 0.25;
  const rt = pmrem.fromScene(envScene, 0, 0.1, 200);
  if (envRT) envRT.dispose();
  envRT = rt; scene.environment = rt.texture;
}

const starGeo = new THREE.BufferGeometry();
{ const a = []; for (let i = 0; i < 1600; i++) { const u = rand() * 2 - 1, th = rand() * Math.PI * 2, s = Math.sqrt(1 - u * u); const y = Math.abs(u) * 0.9 + 0.05; a.push(Math.cos(th) * s * 1000, y * 1000, Math.sin(th) * s * 1000); } starGeo.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); }
const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
const stars = new THREE.Points(starGeo, starMat);
stars.frustumCulled = false; stars.renderOrder = -2;
scene.add(stars);

/* ---------- lumières ---------- */
const hemi = new THREE.HemisphereLight(0xd6ecff, 0x5c8a3a, 1.7);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d4, 3.3);
sun.position.copy(sunDir).multiplyScalar(130);
sun.castShadow = quality === 'qualite' && !PERF;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left:-58, right:58, top:58, bottom:-58, near:20, far:320 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
scene.add(sun, sun.target);

/* ================= ÎLE ================= */
const perlin = new ImprovedNoise();
const n2 = (x, z) => perlin.noise(x, z, 0.37);
const R = 38, PR = 24;
const edgeR = a => R + n2(Math.cos(a) * 1.4 + 7.3, Math.sin(a) * 1.4 + 3.1) * 4.2 + Math.sin(a * 6 + 1) * 0.7;
const PORT = UNIVERS.map((u, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return { ...u, i, a, x: Math.cos(a) * PR, z: Math.sin(a) * PR }; });
const POND = { r: 6.0, level: -0.85, z: 0, kx: 1.35, hw: 2.7 }; POND.x = edgeR(0) - 8.0; POND.xc = POND.x + 4.0;
// lac ovale bien contenu dans l'île + ruisseau creusé qui descend jusqu'au bord, où naît la cascade
const pondQ = (x, z) => Math.hypot((x - POND.x) * POND.kx, z - POND.z) / POND.r;
const streamWS = s => POND.level - 0.6 * s * s;
const inPond = (x, z, m) => pondQ(x, z) < 1 + m / POND.r || (x > POND.xc - 1.5 && Math.abs(z - POND.z) < POND.hw + 0.5 + m);
const streamS = (x, z, er) => clamp((x - POND.xc) / (Math.sqrt(Math.max(1, er * er - z * z)) - POND.xc), 0, 1);

function segDist(px, pz, ax, az, bx, bz){ const vx = bx - ax, vz = bz - az; const t = clamp(((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(px - ax - vx * t, pz - az - vz * t); }
function pathDist(x, z){
  const r = Math.hypot(x, z);
  let d = Math.min(r - 7, Math.abs(r - PR) - 1.1);
  for (const p of PORT) d = Math.min(d, segDist(x, z, 0, 0, p.x, p.z) - 1.25, Math.hypot(x - p.x, z - p.z) - 4.3);
  return d;
}
function terrainHeight(x, z){
  const r = Math.hypot(x, z), er = edgeR(Math.atan2(z, x));
  const dome = 1.4 * Math.exp(-(r * r) / 260);
  let h = n2(x * 0.045, z * 0.045) * 2.6 + n2(x * 0.13 + 5.2, z * 0.13 - 1.7) * 0.7 + n2(x * 0.3, z * 0.3) * 0.15 + dome;
  const low = n2(x * 0.02, z * 0.02) * 1.0 + dome + 0.15;
  const f = smooth(2.6, 0, pathDist(x, z));
  h = h * (1 - f) + low * f;
  const nearP = x > 0 ? smooth(10, 6, Math.abs(z - POND.z)) * smooth(POND.x - 6, POND.x - 2, x) : 0, q = pondQ(x, z);
  if (nearP > 0) h += Math.max(0, -0.1 - h) * nearP * smooth(0.85, 1.0, q); // berge qui retient l'eau côté vide
  h -= 2.8 * smooth(1.25, 0.3, q);
  const e = smooth(er - 7 + 4.6 * nearP, er, r);
  h = h * (1 - e) - 1.3 * e;
  const cw = smooth(3.0, 1.9, Math.abs(z - POND.z)) * smooth(POND.xc - 3.5, POND.xc - 1.2, x);
  if (cw > 0) { const bed = streamWS(streamS(x, z, er)) - 0.35; h += (Math.min(h, bed) - h) * cw; }
  return h;
}
const C = h => new THREE.Color(h);
const PAL = { g1:C('#4fae3f'), g2:C('#86d85e'), g3:C('#3a8d33'), path:C('#dcc894'), path2:C('#c4ab74'), plaza:C('#d8cfb6'), sand:C('#f0e3b2'), rim:C('#4b8c34'),
  soil:C('#6e4a2c'), soil2:C('#8c5e36'), rock1:C('#a39a8e'), rock2:C('#857d74'), rock3:C('#6a6560') };
function groundColor(x, z, h, out){
  const n = n2(x * 0.08 + 3, z * 0.08) * 0.5 + 0.5;
  out.copy(PAL.g1).lerp(PAL.g2, clamp(n * 0.9 + Math.max(0, h) * 0.1, 0, 1));
  out.lerp(PAL.g3, smooth(0.5, 0.12, n) * 0.55);
  const pd = pathDist(x, z), pm = smooth(0.45, -0.35, pd);
  if (pm > 0) { tmpV.set(0, 0, 0); const base = Math.hypot(x, z) < 7.3 ? PAL.plaza : PAL.path; const c2 = base.clone().lerp(PAL.path2, (n2(x * 0.7, z * 0.7) * 0.5 + 0.5) * 0.5); out.lerp(c2, pm); }
  const wet = smooth(0.75, 0.2, h - POND.level);
  out.lerp(PAL.sand, smooth(1.23, 1.02, pondQ(x, z)) * (1 - pm) * wet);
  { const cz = Math.abs(z - POND.z); if (x > POND.xc - 2.5 && cz < 4) { const k = smooth(3.8, 2.9, cz) * smooth(POND.xc - 2.5, POND.xc - 0.8, x); out.lerp(PAL.sand, k * (1 - pm) * Math.max(wet, smooth(-0.6, -1.0, h))); out.lerp(PAL.rock1, smooth(2.0, 0.9, cz) * k * 0.5); } }
  const r = Math.hypot(x, z), er = edgeR(Math.atan2(z, x));
  out.lerp(PAL.rim, smooth(er - 3.5, er, r) * 0.6);
  return out;
}

const SEG = 360;
const ERS = Array.from({ length: SEG }, (_, j) => edgeR(j / SEG * Math.PI * 2));
function buildTop(){
  const RINGS = 80, pos = [], col = [], idx = [], uvs = [], pth = [];
  const push = (x, z) => { const h = terrainHeight(x, z); pos.push(x, h, z); groundColor(x, z, h, tmpC); col.push(tmpC.r, tmpC.g, tmpC.b); uvs.push(x * 0.22, z * 0.22); pth.push(smooth(0.45, -0.35, pathDist(x, z)) * (Math.hypot(x, z) < 7.3 ? 0.55 : 1)); };
  push(0, 0);
  for (let i = 1; i <= RINGS; i++) { const t = i / RINGS; for (let j = 0; j < SEG; j++) { const a = j / SEG * Math.PI * 2, r = ERS[j] * t; push(Math.cos(a) * r, Math.sin(a) * r); } }
  for (let j = 0; j < SEG; j++) idx.push(0, 1 + (j + 1) % SEG, 1 + j);
  for (let i = 1; i < RINGS; i++) for (let j = 0; j < SEG; j++) {
    const a = 1 + (i - 1) * SEG + j, b = 1 + (i - 1) * SEG + (j + 1) % SEG, c = 1 + i * SEG + j, d = 1 + i * SEG + (j + 1) % SEG;
    idx.push(a, b, d, a, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('aPath', new THREE.Float32BufferAttribute(pth, 1));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, terrainMaterial());
  m.receiveShadow = true;
  return m;
}
function buildUnder(){
  const LV = 18, DEPTH = 30, C1 = SEG + 1, pos = [], col = [], uvs = [], idx = [];
  for (let lv = 0; lv <= LV; lv++) {
    const t = lv / LV;
    for (let jj = 0; jj <= SEG; jj++) {
      const j = jj % SEG, a = j / SEG * Math.PI * 2, er = ERS[j], ca = Math.cos(a), sa = Math.sin(a);
      let x, y, z;
      if (lv === 0) { x = ca * er; z = sa * er; y = terrainHeight(x, z); col.push(PAL.rim.r, PAL.rim.g, PAL.rim.b); }
      else {
        const f = Math.pow(1 - t, 0.95) * (lv === 1 ? 1.02 : 1);
        const wob = 1 + n2(ca * 2.2 + lv * 0.31, sa * 2.2) * 0.2 * Math.min(1, t * 3);
        x = ca * er * f * wob; z = sa * er * f * wob;
        y = lv === 1 ? -2.0 : -1.3 - t * DEPTH * (0.85 + 0.35 * (n2(ca * 3, sa * 3) * 0.5 + 0.5));
        const d = (-1.3 - y) / DEPTH, band = Math.sin(y * 1.6 + n2(x * 0.2, z * 0.2) * 2.5) * 0.5 + 0.5;
        if (d < 0.1) tmpC.copy(PAL.soil).lerp(PAL.soil2, band * 0.7);
        else { tmpC.copy(PAL.rock1).lerp(PAL.rock2, band); tmpC.lerp(PAL.rock3, smooth(0.35, 1, d) * 0.75); }
        col.push(tmpC.r, tmpC.g, tmpC.b);
      }
      pos.push(x, y, z); uvs.push(jj / SEG * 16, -y / 7);
    }
  }
  const tip = pos.length / 3; pos.push(0, -1.3 - DEPTH * 1.25, 0); col.push(PAL.rock3.r, PAL.rock3.g, PAL.rock3.b); uvs.push(0.5, (1.3 + DEPTH * 1.25) / 7);
  for (let lv = 0; lv < LV; lv++) for (let j = 0; j < SEG; j++) {
    const a = lv * C1 + j, b = a + 1, c = (lv + 1) * C1 + j, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  for (let j = 0; j < SEG; j++) idx.push(LV * C1 + j, LV * C1 + j + 1, tip);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const rt = TEX.rock.clone(); rt.needsUpdate = true;
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true, map: rt, bumpMap: rt, bumpScale: 2.5 }));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

/* ---------- utilitaires de modélisation ---------- */
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, flatShading: true }, o));
function mesh(geo, m, { x = 0, y = 0, z = 0, cast = true, recv = false } = {}){ const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = recv; return me; }
const stoneMat = mat('#e2dccd'), stoneDark = mat('#aca595');
const colliders = [];
const anims = [];
let dotTex;
{ const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); dotTex = new THREE.CanvasTexture(cv); }

/* ---------- textures procédurales : générées au chargement, aucune image externe ---------- */
function makeVNoise(seed){
  const r = mulberry32(seed), N = 256, tb = new Float32Array(N * N); for (let i = 0; i < tb.length; i++) tb[i] = r();
  return (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, wx = a => ((a % px) + px) % px, wy = a => ((a % py) + py) % py;
    const g = (i, j) => tb[wx(i) * N + wy(j)], u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
const VN = makeVNoise(77);
const fbm = (u, v, fx, fy, oct) => { let s = 0, a = 0.5, n = 0; for (let o = 0; o < oct; o++) { s += a * VN(u * fx, v * fy, fx, fy); n += a; a *= 0.5; fx *= 2; fy *= 2; } return s / n; };
const hashN = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); };
const maxAniso = PERF ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
function texFrom(size0, fn){
  // en mode Performance la texture est calculée en moitié moins de pixels (mêmes motifs)
  const size = Math.max(16, Math.round(size0 * TQ)), kk = size0 / size;
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const c = fn(x / size, y / size, Math.floor(x * kk), Math.floor(y * kk)), i = (y * size + x) * 4; d[i] = c[0] * 255; d[i + 1] = c[1] * 255; d[i + 2] = c[2] * 255; d[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = maxAniso;
  return t;
}
const TEX = {};
const gray = k => [k, k, k];
function buildTextures(){
  // herbe : variations douces + petits points clairs et sombres
  TEX.grass = texFrom(512, (u, v, x, y) => { const b = fbm(u, v, 8, 8, 4), f = fbm(u, v, 64, 64, 2), h = hashN(x, y); let k = 0.72 + 0.2 * b + 0.1 * f; if (h > 0.985) k += 0.12; else if (h < 0.02) k -= 0.12; return gray(clamp(k, 0.55, 1)); });
  // graviers des chemins (Voronoï qui se répète)
  const G = 12, pts = [], pr = mulberry32(5);
  for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) pts.push([(i + 0.15 + pr() * 0.7) / G, (j + 0.15 + pr() * 0.7) / G, 0.8 + pr() * 0.2]);
  TEX.pebble = texFrom(512, (u, v) => {
    let d1 = 9, d2 = 9, sh = 1; const ci = Math.floor(u * G), cj = Math.floor(v * G);
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { const p = pts[((ci + di + G) % G) * G + ((cj + dj + G) % G)]; let dx = p[0] - u, dy = p[1] - v; dx -= Math.round(dx); dy -= Math.round(dy); const dd = Math.hypot(dx, dy); if (dd < d1) { d2 = d1; d1 = dd; sh = p[2]; } else if (dd < d2) d2 = dd; }
    return gray(clamp((0.6 + 0.4 * smooth(0, 0.022, d2 - d1)) * sh * (0.92 + 0.08 * fbm(u, v, 32, 32, 2)), 0.42, 1));
  });
  // pierre taillée (portails, socles, pas japonais)
  TEX.stone = texFrom(256, (u, v, x, y) => { const b = fbm(u, v, 8, 8, 4), h = hashN(x + 3, y), cr = Math.abs(fbm(u, v, 4, 4, 4) - 0.5) < 0.012 ? -0.16 : 0; return gray(clamp(0.8 + 0.16 * b + (h > 0.93 ? 0.06 : h < 0.07 ? -0.07 : 0) + cr, 0.5, 1)); });
  // roche en strates avec fissures (dessous de l'île, îlots)
  TEX.rock = texFrom(512, (u, v) => { const w = fbm(u, v, 4, 4, 3), band = Math.sin((v * 22 + w * 3) * Math.PI) * 0.5 + 0.5, n = fbm(u, v, 16, 16, 3), ridge = 1 - Math.abs(2 * fbm(u, v, 8, 8, 4) - 1); return gray(clamp(0.66 + 0.14 * band + 0.2 * n - (ridge > 0.94 ? 0.22 : 0), 0.4, 1)); });
  // écorce (stries verticales)
  TEX.bark = texFrom(256, (u, v) => { const n = fbm(u, v, 24, 3, 3), m = fbm(u, v, 8, 1, 2); return gray(clamp(0.62 + 0.3 * n + 0.08 * m - (n < 0.32 ? 0.12 : 0), 0.4, 1)); });
  // eau : carte de normales tirée d'un relief de bruit
  const S = 256, hg = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) hg[y * S + x] = fbm(x / S, y / S, 6, 6, 4);
  const H = (a, b) => hg[((b + S) % S) * S + ((a + S) % S)];
  TEX.water = texFrom(S, (u, v, x, y) => { const dx = (H(x + 1, y) - H(x - 1, y)) * 6, dy = (H(x, y + 1) - H(x, y - 1)) * 6, l = Math.hypot(dx, dy, 1); return [-dx / l * 0.5 + 0.5, -dy / l * 0.5 + 0.5, 1 / l * 0.5 + 0.5]; });
}
function normalTex(size, hfn, k){
  const hg = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) hg[y * size + x] = hfn(x / size, y / size, x, y);
  const H = (a, b) => hg[((b + size) % size) * size + ((a + size) % size)];
  return texFrom(size, (u, v, x, y) => { const dx = (H(x + 1, y) - H(x - 1, y)) * k, dy = (H(x, y + 1) - H(x, y - 1)) * k, l = Math.hypot(dx, dy, 1); return [-dx / l * 0.5 + 0.5, dy / l * 0.5 + 0.5, 1 / l * 0.5 + 0.5]; });
}
function canvasTex(S, draw, srgb = true, H = S){
  const cv = document.createElement('canvas'); cv.width = S; cv.height = H; const x = cv.getContext('2d'); draw(x, S, H);
  let src = cv;
  if (TQ < 1 && S >= 128) { src = document.createElement('canvas'); src.width = Math.round(S * TQ); src.height = Math.round(H * TQ); src.getContext('2d').drawImage(cv, 0, 0, src.width, src.height); }
  const t = new THREE.CanvasTexture(src); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = maxAniso; return t;
}
const hsl = (h, s, l) => `hsl(${h.toFixed(0)},${s.toFixed(0)}%,${l.toFixed(0)}%)`;
function drawLeaf(x, L, W, c1, c2, vein){
  x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(L * 0.25, -W, L * 0.75, -W * 0.8, L, 0); x.bezierCurveTo(L * 0.75, W * 0.8, L * 0.25, W, 0, 0); x.closePath();
  const g = x.createLinearGradient(0, 0, L, 0); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fill();
  if (vein) { x.strokeStyle = vein; x.lineWidth = Math.max(1, W * 0.07); x.beginPath(); x.moveTo(L * 0.05, 0); x.lineTo(L * 0.88, 0); x.stroke(); }
}
function glyph(x, s, r){
  const P = () => [(Math.round(r() * 4) / 4 - 0.5) * s, (Math.round(r() * 4) / 4 - 0.5) * s * 1.4];
  x.beginPath(); const a = P(); x.moveTo(a[0], a[1]); for (let k = 0; k < 3; k++) { const b = P(); x.lineTo(b[0], b[1]); }
  const y1 = (r() - 0.5) * s; x.moveTo(-s * 0.4, y1); x.lineTo(s * 0.4, y1 + (r() - 0.5) * s * 0.4);
  if (r() < 0.5) { x.moveTo(s * 0.22, -s * 0.62); x.arc(0, -s * 0.62, s * 0.22, 0, Math.PI); }
  x.stroke();
}
// feuillage : grappes de feuilles peintes (chêne, pin, arbre en fleurs)
function foliageTex(kind){
  return canvasTex(512, (x, S) => {
    const r = mulberry32(kind === 'oak' ? 31 : kind === 'pine' ? 32 : 33), C = S / 2; x.lineCap = 'round';
    if (kind === 'pine') {
      for (let pass = 0; pass < 2; pass++) for (let b = 0; b < 9; b++) {
        const a = b / 9 * Math.PI * 2 + r() * 0.5 + pass * 0.35, len = S * (0.3 + r() * 0.12), l0 = pass ? 30 + r() * 8 : 19 + r() * 6;
        x.save(); x.translate(C, C); x.rotate(a);
        x.strokeStyle = hsl(30, 35, 20 + pass * 6); x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(len, 0); x.stroke();
        for (let k = 0; k < 26; k++) {
          const t = 0.08 + k / 26 * 0.9, px = len * t, nl = S * 0.08 * (1 - t * 0.45);
          for (const sd of [-1, 1]) { x.strokeStyle = hsl(128 + r() * 18, 45 + r() * 15, l0 + r() * 10); x.lineWidth = 2.2 + r() * 1.4; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + nl * 0.55, sd * nl); x.stroke(); }
        }
        x.restore();
      }
      return;
    }
    for (let b = 0; b < 5; b++) { const a = r() * 6.28; x.strokeStyle = hsl(30, 25, 32); x.lineWidth = 2.5; x.beginPath(); x.moveTo(C, C); x.lineTo(C + Math.cos(a) * S * 0.22, C + Math.sin(a) * S * 0.22); x.stroke(); }
    const n = kind === 'oak' ? 96 : 46;
    for (let i = 0; i < n; i++) {
      const t = i / n, a = r() * 6.28, d = Math.sqrt(r()) * S * 0.36, L = S * (0.09 + r() * 0.06);
      x.save(); x.translate(C + Math.cos(a) * d, C + Math.sin(a) * d); x.rotate(a + (r() - 0.5) * 3.2);
      x.translate(-L * 0.45, 0);
      const h = 96 + r() * 28, l = 30 + t * 26 + r() * 6;
      drawLeaf(x, L, L * (0.32 + r() * 0.1), hsl(h, 56, l * 0.82), hsl(h - 12, 62, l + 9), hsl(h - 14, 50, l + 15));
      x.restore();
    }
    if (kind === 'fleur') for (let i = 0; i < 40; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * S * 0.36, cx = C + Math.cos(a) * d, cy = C + Math.sin(a) * d, pr = S * (0.032 + r() * 0.018), pink = r() < 0.55;
      x.fillStyle = hsl(pink ? 335 : 210, pink ? 70 : 30, 88 + r() * 8 - (i < 15 ? 9 : 0));
      for (let k = 0; k < 5; k++) { const pa = k / 5 * 6.28 + a; x.beginPath(); x.ellipse(cx + Math.cos(pa) * pr * 0.9, cy + Math.sin(pa) * pr * 0.9, pr * 0.75, pr * 0.55, pa, 0, 6.28); x.fill(); }
      x.fillStyle = hsl(48, 90, 62); x.beginPath(); x.arc(cx, cy, pr * 0.32, 0, 6.28); x.fill();
    }
  });
}
function buildTextures2(){
  TEX.barkN = normalTex(256, (u, v) => { const n = fbm(u, v, 24, 3, 3); return n - (n < 0.32 ? 0.15 : 0); }, 7);
  TEX.mask = texFrom(256, (u, v) => gray(smooth(0.3, 0.7, fbm(u, v, 4, 4, 5))));
  TEX.fuzz = texFrom(256, (u, v, x, y) => gray(clamp(0.8 + 0.12 * fbm(u, v, 32, 32, 3) + (hashN(x, y) - 0.5) * 0.16, 0, 1)));
  TEX.knit = texFrom(256, (u, v) => {
    const cx = u * 8, cy = v * 16, fx = cx - Math.floor(cx) - 0.5, fy = cy - Math.floor(cy), sd = fx < 0 ? -1 : 1;
    const lx = fx - sd * 0.24, ly = fy - 0.5, ca = Math.cos(sd * 0.55), sa = Math.sin(sd * 0.55), ex = (lx * ca - ly * sa) / 0.2, ey = (lx * sa + ly * ca) / 0.62;
    return gray(clamp(0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey)), 0, 1));
  });
  TEX.weave = texFrom(256, (u, v, x, y) => {
    const a = u * 40, b = v * 40, ia = Math.floor(a), ib = Math.floor(b), fa = a - ia, fb = b - ib;
    const h = (ia + ib) & 1 ? Math.sin(fb * Math.PI) * (0.75 + 0.25 * Math.sin(fa * Math.PI)) : Math.sin(fa * Math.PI) * (0.75 + 0.25 * Math.sin(fb * Math.PI));
    return gray(clamp(0.62 + 0.3 * h + (hashN(x, y) - 0.5) * 0.08, 0, 1));
  });
  TEX.leaf1 = canvasTex(256, (x, S) => {
    const g = x.createLinearGradient(0, 0, S, 0); g.addColorStop(0, '#3f9a32'); g.addColorStop(1, '#93df5c'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = 'rgba(225,255,195,.6)'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke();
    x.lineWidth = 3; for (let k = 1; k < 7; k++) { const px = k / 7 * S * 0.92; for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(px, S / 2); x.quadraticCurveTo(px + S * 0.08, S / 2 + sd * S * 0.18, px + S * 0.17, S / 2 + sd * S * 0.42); x.stroke(); } }
  });
  // cercle de runes (sol des portails) et glyphes des clés de voûte
  TEX.runeRing = canvasTex(1024, (x, S) => {
    const C = S / 2, r = mulberry32(57); x.strokeStyle = '#fff'; x.lineCap = 'round'; x.lineJoin = 'round';
    x.lineWidth = 7; for (const k of [0.47, 0.36]) { x.beginPath(); x.arc(C, C, S * k, 0, 6.2832); x.stroke(); }
    x.lineWidth = 2.5; for (const k of [0.455, 0.375, 0.2, 0.185]) { x.beginPath(); x.arc(C, C, S * k, 0, 6.2832); x.stroke(); }
    x.lineWidth = 5; for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832; x.save(); x.translate(C + Math.cos(a) * S * 0.415, C + Math.sin(a) * S * 0.415); x.rotate(a + Math.PI / 2); glyph(x, S * 0.042, r); x.restore(); }
    x.lineWidth = 3; for (let k = 0; k < 72; k++) { const a = k / 72 * 6.2832, r0 = S * 0.36, r1 = S * (k % 3 ? 0.345 : 0.328); x.beginPath(); x.moveTo(C + Math.cos(a) * r0, C + Math.sin(a) * r0); x.lineTo(C + Math.cos(a) * r1, C + Math.sin(a) * r1); x.stroke(); }
    x.globalAlpha = 0.7; x.lineWidth = 3.5;
    for (const o of [0, Math.PI]) { x.beginPath(); for (let k = 0; k <= 3; k++) { const a = o + k / 3 * 6.2832 - Math.PI / 2, px = C + Math.cos(a) * S * 0.3, py = C + Math.sin(a) * S * 0.3; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
  }, false);
  TEX.glyphs = canvasTex(512, (x, S, H) => {
    const r = mulberry32(73); x.strokeStyle = '#fff'; x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = 11;
    for (let k = 0; k < 8; k++) { x.save(); x.translate((k % 4 + 0.5) * 128, (Math.floor(k / 4) + 0.5) * 256); glyph(x, 74, r); x.restore(); }
  }, false);
  // nuages : 4 volutes, densité (R), lumière reçue d'en haut (G), détail (B)
  { const S = 1024, H = 512, dens = new Float32Array(S * S), r = mulberry32(91);
    for (let c = 0; c < 4; c++) {
      const ox = (c % 2) * H, oy = Math.floor(c / 2) * H, nb = 7 + Math.floor(r() * 4), blobs = [];
      for (let i = 0; i < nb; i++) { const t = (i + 0.5) / nb, hm = Math.sin(t * Math.PI); blobs.push([0.2 + 0.6 * t + (r() - 0.5) * 0.08, 0.55 - hm * (0.1 + r() * 0.1) + (r() - 0.5) * 0.05, 0.1 + hm * 0.1 + r() * 0.05]); }
      for (let y = 0; y < H; y++) for (let x = 0; x < H; x++) {
        const u = x / H, v = y / H; let b = 0;
        for (const [bx, by, br] of blobs) { const dx = (u - bx) / br, dy = (v - by) / br; b += Math.exp(-(dx * dx + dy * dy) * 2.2); }
        const n = fbm(u + c * 0.37, v + c * 0.21, 6, 6, 4), win = smooth(0.5, 0.36, Math.hypot(u - 0.5, (v - 0.5) * 1.15));
        dens[(oy + y) * S + ox + x] = clamp(smooth(0.35, 0.95, b * (0.55 + 0.8 * n)) * smooth(0.72, 0.6, v) * win, 0, 1);
      }
    }
    TEX.cloud = texFrom(S, (u, v, x, y) => {
      const d = dens[y * S + x], cell = (y / H) | 0; let acc = 0;
      for (let k = 1; k <= 6; k++) { const yy = y - k * 9; if (yy >= 0 && ((yy / H) | 0) === cell) acc += dens[yy * S + x]; }
      return [d, Math.exp(-acc * 0.55), clamp(0.5 + (fbm(u, v, 24, 24, 2) - 0.5) * 1.4, 0, 1)];
    });
  }
  mossU.uMask.value = TEX.mask;
}
// mousse sur les faces tournées vers le ciel (pierres, rochers)
const mossU = { uMask: { value: null }, uMoss: { value: new THREE.Color('#4d8a33') } };
function mossy(m, amt = 0.85, thr = 0.5){
  m.onBeforeCompile = sh => {
    sh.uniforms.uMask = mossU.uMask; sh.uniforms.uMoss = mossU.uMoss;
    sh.vertexShader = 'varying vec3 vWN, vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { mat4 mm = modelMatrix;
        #ifdef USE_INSTANCING
        mm = modelMatrix * instanceMatrix;
        #endif
        vWP = (mm * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(mm) * objectNormal); }`);
    sh.fragmentShader = 'uniform sampler2D uMask; uniform vec3 uMoss; varying vec3 vWN, vWP;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      { float mk = texture2D(uMask, vWP.xz * 0.09 + vWP.y * 0.03).r, fine = texture2D(uMask, vWP.xz * 0.7).r;
        float mo = smoothstep(0.35, 0.85, normalize(vWN).y) * smoothstep(${thr.toFixed(2)}, ${(thr + 0.15).toFixed(2)}, mk + (fine - 0.5) * 0.25);
        diffuseColor.rgb = mix(diffuseColor.rgb, uMoss * (0.7 + 0.6 * fine), mo * ${amt.toFixed(2)}); }`);
  };
  m.customProgramCacheKey = () => 'moss' + amt + thr;
  return m;
}
// liseré lumineux (personnage)
const rimU = { c: { value: new THREE.Color('#cfe6ff') }, k: { value: 0.35 } };
function addRim(m, k = 1, pw = 2.5){
  m.onBeforeCompile = sh => {
    sh.uniforms.uRimC = rimU.c; sh.uniforms.uRimK = rimU.k;
    sh.fragmentShader = 'uniform vec3 uRimC; uniform float uRimK;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${pw.toFixed(2)}); totalEmissiveRadiance += uRimC * fr * uRimK * ${k.toFixed(2)}; }`);
  };
  m.customProgramCacheKey = () => 'rim' + k + pw;
  return m;
}
function texClone(key, rx = 1, ry = 1){ const t = TEX[key].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; }
function texMat(color, key, rep = [1, 1], bump = 1.5, o = {}){ const m = mat(color, o), t = texClone(key, rep[0], rep[1]); m.map = t; m.bumpMap = t; m.bumpScale = bump; return m; }
function applyTextures(){
  for (const [m, k, rep, b] of [[stoneMat, 'stone', [2, 1], 1.6], [stoneDark, 'stone', [2, 1], 1.6]]) { const t = texClone(k, rep[0], rep[1]); m.map = t; m.bumpMap = t; m.bumpScale = b; m.needsUpdate = true; }
}
function terrainMaterial(){
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, map: TEX.grass, bumpMap: TEX.grass, bumpScale: 1.3 });
  m.onBeforeCompile = sh => {
    sh.uniforms.uPebble = { value: TEX.pebble };
    sh.vertexShader = 'attribute float aPath;\nvarying float vPath;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvPath = aPath;');
    sh.fragmentShader = 'uniform sampler2D uPebble;\nvarying float vPath;\n' + sh.fragmentShader.replace('#include <map_fragment>', 'vec4 gD = texture2D(map, vMapUv); vec4 pD = texture2D(uPebble, vMapUv * 1.7); diffuseColor *= mix(gD, pD, vPath);');
  };
  return m;
}
// ombrage peint à la main : faces du bas plus sombres, faces du haut plus claires
function tintFaces(g, lo = 0.66, hi = 1.12, seed = 1){
  const r = mulberry32(seed), p = g.attributes.position; g.computeBoundingBox();
  const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 3) {
    const cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, t = (cy - y0) / (y1 - y0 || 1), k = (lo + (hi - lo) * t) * (0.93 + r() * 0.12);
    for (let q = 0; q < 3; q++) { c[(i + q) * 3] = k; c[(i + q) * 3 + 1] = k; c[(i + q) * 3 + 2] = k * 0.97; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}

/* ---------- arbres : cartes de feuilles, normales sphériques, vent, lumière traversante ---------- */
const foliageU = { uSunView: { value: new V3(0, 1, 0) }, uSunCol: { value: new THREE.Color() } };
function foliageMat(tex, trans = 0.5){
  const m = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide, vertexColors: true, roughness: 0.78, metalness: 0 });
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = uTime; sh.uniforms.uSunView = foliageU.uSunView; sh.uniforms.uSunCol = foliageU.uSunCol; sh.uniforms.uTrans = { value: trans };
    sh.vertexShader = 'uniform float uTime;\nattribute vec2 aWind;\n' + sh.vertexShader.replace('#include <project_vertex>', THREE.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', `
      { float ph = aWind.x + mvPosition.x * 0.21 + mvPosition.z * 0.17;
        float sw = sin(uTime * 1.25 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.3;
        mvPosition.x += sw * aWind.y * 0.1; mvPosition.z += cos(uTime * 1.05 + ph) * aWind.y * 0.07;
        mvPosition.y += sin(uTime * 6.0 + aWind.x * 9.0) * aWind.y * 0.025; }
      mvPosition = modelViewMatrix * mvPosition;`));
    sh.fragmentShader = 'uniform vec3 uSunView, uSunCol; uniform float uTrans;\n' + sh.fragmentShader
      .replace('#include <map_fragment>', `#include <map_fragment>
        { vec2 sz = vMapUv * 512.0; float lod = max(0.0, 0.5 * log2(max(dot(dFdx(sz), dFdx(sz)), dot(dFdy(sz), dFdy(sz))))); diffuseColor.a *= 1.0 + 0.28 * lod; }`)
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.split('normal *= faceDirection;').join(''))
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { float bl = pow(max(dot(-normalize(vViewPosition), uSunView), 0.0), 3.0); totalEmissiveRadiance += diffuseColor.rgb * uSunCol * uTrans * (0.12 + bl); }`);
  };
  m.customProgramCacheKey = () => 'foliage' + trans;
  return m;
}
const CARD = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
function finishGeo(pos, nor, uv, col, wnd, idx){
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('aWind', new THREE.Float32BufferAttribute(wnd, 2)); g.setIndex(idx); g.computeBoundingSphere(); return g;
}
function pushCard(A, c, ax, ay, s, n, ao, j, ph, wt, rot){
  const base = A.pos.length / 3;
  for (let k = 0; k < 4; k++) {
    const [sx, sy] = CARD[k], [u0, v0] = CARD[(k + rot) % 4];
    A.pos.push(c.x + (ax.x * sx + ay.x * sy) * s, c.y + (ax.y * sx + ay.y * sy) * s, c.z + (ax.z * sx + ay.z * sy) * s);
    A.nor.push(n.x, n.y, n.z); A.uv.push(u0 * 0.5 + 0.5, v0 * 0.5 + 0.5); A.col.push(ao * j[0], ao * j[1], ao * j[2]); A.wnd.push(ph, wt);
  }
  A.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}
function canopyGeo(blobs, cards, size, seed, up = 0.3){
  const r = mulberry32(seed), A = { pos: [], nor: [], uv: [], col: [], wnd: [], idx: [] };
  let gx = 0, gy = 0, gz = 0, W = 0, y0 = Infinity, y1 = -Infinity;
  for (const [x, y, z, rad] of blobs) { const w = rad * rad; gx += x * w; gy += y * w; gz += z * w; W += w; y0 = Math.min(y0, y - rad); y1 = Math.max(y1, y + rad); }
  gx /= W; gy /= W; gz /= W;
  const d = new V3(), c = new V3(), n = new V3(), m2 = new V3(), ax = new V3(), ay = new V3(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < cards; i++) {
    let t = r() * W, b = blobs[0]; for (const bb of blobs) { t -= bb[3] * bb[3]; if (t <= 0) { b = bb; break; } }
    d.set(r() * 2 - 1, r() * 2 - 1 + up, r() * 2 - 1); if (d.lengthSq() < 1e-4) d.set(0, 1, 0); d.normalize();
    const depth = Math.sqrt(r()), rad = b[3] * (0.3 + 0.7 * depth);
    c.set(b[0] + d.x * rad, b[1] + d.y * rad * 0.9, b[2] + d.z * rad);
    n.set(c.x - b[0], c.y - b[1], c.z - b[2]).normalize().multiplyScalar(0.6).add(m2.set(c.x - gx, c.y - gy, c.z - gz).normalize().multiplyScalar(0.4)).normalize();
    e.set(r() * 6.283, r() * 6.283, r() * 6.283); q.setFromEuler(e); ax.set(1, 0, 0).applyQuaternion(q); ay.set(0, 1, 0).applyQuaternion(q);
    const hN = (c.y - y0) / (y1 - y0), ao = clamp(0.4 + 0.42 * depth + 0.26 * hN + (n.y > 0 ? n.y * 0.08 : n.y * 0.08), 0.3, 1.15);
    pushCard(A, c, ax, ay, size * (0.7 + r() * 0.6) * 0.5, n, ao, [0.93 + r() * 0.14, 0.95 + r() * 0.1, 0.9 + r() * 0.12], r() * 6.283, clamp(Math.hypot(c.x, c.z) * 0.35 + hN * 0.6, 0.15, 1.3), (r() * 4) | 0);
  }
  return finishGeo(A.pos, A.nor, A.uv, A.col, A.wnd, A.idx);
}
function pineGeo(y0, H, R0, tiers, cards, size, seed){
  const r = mulberry32(seed), A = { pos: [], nor: [], uv: [], col: [], wnd: [], idx: [] };
  const c = new V3(), n = new V3(), ax = new V3(), ay = new V3(), q = new THREE.Quaternion();
  for (let i = 0; i < cards; i++) {
    const t = Math.pow(r(), 0.8), tf = (t * tiers) % 1, Rm = R0 * Math.pow(1 - t, 0.9) * (0.5 + 0.5 * (1 - tf)) + 0.15;
    const depth = Math.sqrt(r()), rad = Rm * (0.12 + 0.88 * depth), a = r() * 6.283, ca = Math.cos(a), sa = Math.sin(a);
    c.set(ca * rad, y0 + t * H - rad * 0.28, sa * rad); n.set(ca * 0.78, 0.62, sa * 0.78).normalize();
    ax.set(ca, -0.35 - r() * 0.3, sa).normalize(); ay.set(-sa, (r() - 0.5) * 0.5, ca).normalize(); q.setFromAxisAngle(ax, (r() - 0.5) * 1.2); ay.applyQuaternion(q);
    const ao = clamp(0.32 + 0.45 * depth + 0.32 * t + 0.08 * (1 - tf), 0.25, 1.15), j = 0.94 + r() * 0.12;
    pushCard(A, c, ax, ay, size * (0.65 + r() * 0.5) * (1 - t * 0.35) * 0.5, n, ao, [j, j, j * 0.98], r() * 6.283, clamp(rad * 0.4 + t * 0.7, 0.1, 1.2), (r() * 4) | 0);
  }
  return finishGeo(A.pos, A.nor, A.uv, A.col, A.wnd, A.idx);
}
function shadeByHeight(g, lo = 0.55, hi = 1.05){
  const p = g.attributes.position, cc = new Float32Array(p.count * 3); let y0 = Infinity, y1 = -Infinity;
  for (let i = 0; i < p.count; i++) { y0 = Math.min(y0, p.getY(i)); y1 = Math.max(y1, p.getY(i)); }
  for (let i = 0; i < p.count; i++) { const v = lo + (hi - lo) * (p.getY(i) - y0) / (y1 - y0 || 1); cc[i * 3] = cc[i * 3 + 1] = cc[i * 3 + 2] = v; }
  g.setAttribute('color', new THREE.BufferAttribute(cc, 3)); return g;
}
function coreGeo(blobs, seed){
  const parts = blobs.map(([x, y, z, rad]) => { const g = new THREE.SphereGeometry(rad * 0.34, 14, 10), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i), f = 1 + n2(vx * 1.3 + seed, vz * 1.3 + vy) * 0.18; p.setXYZ(i, vx * f + x, vy * f * 0.92 + y, vz * f + z); }
    return g; });
  const g = mergeGeometries(parts); g.computeVertexNormals(); return shadeByHeight(g, 0.82, 1.05);
}
function pineCoreGeo(y0, H, R0, tiers){
  const parts = [];
  for (let k = 0; k < tiers; k++) { const t0 = k / tiers, rb = R0 * Math.pow(1 - t0, 0.9) * 0.32 + 0.08, h = H / tiers * 1.2;
    const g = new THREE.ConeGeometry(rb, h, 10, 1); g.translate(0, y0 + t0 * H + h * 0.5 + 0.2, 0); parts.push(g); }
  return shadeByHeight(mergeGeometries(parts), 0.82, 1.05);
}
function trunkGeo(h, r0, r1, seed, targets = []){
  const r = mulberry32(seed), parts = [], bx = (r() - 0.5) * 0.6, bz = (r() - 0.5) * 0.6, bend = y => [bx * (y / h) ** 2, bz * (y / h) ** 2];
  const g = new THREE.CylinderGeometry(r1, r0, h, 12, 10, true); g.translate(0, h / 2, 0); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = y / h, a = Math.atan2(z, x);
    const k = (1 + Math.pow(1 - t, 7) * 1.1 * (0.7 + 0.3 * Math.sin(a * 5 + seed))) * (1 + n2(Math.cos(a) * 1.5 + seed, y * 0.9 + Math.sin(a) * 1.5) * 0.12);
    const [ox, oz] = bend(y); p.setXYZ(i, x * k + ox, y, z * k + oz); }
  g.computeVertexNormals(); parts.push(g);
  targets.forEach(([tx, ty, tz], i) => {
    const hb = h * (0.55 + 0.12 * i), [ox, oz] = bend(hb), from = new V3(ox, hb, oz), to = new V3(tx * 0.75, ty * 0.92, tz * 0.75);
    const dir = to.clone().sub(from), L = dir.length(); dir.normalize();
    const bg = new THREE.CylinderGeometry(r1 * 0.3, r1 * 0.75, L, 7, 2, true); bg.translate(0, L / 2, 0);
    bg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), dir)); bg.translate(from.x, from.y, from.z); parts.push(bg);
  });
  return mergeGeometries(parts);
}
let TREE = null;
const trees = [];
function buildTreeKit(){
  const leaf = { oak: foliageTex('oak'), pine: foliageTex('pine'), fleur: foliageTex('fleur') };
  const bark = new THREE.MeshStandardMaterial({ color: '#8a5d3b', map: texClone('bark', 2, 2.5), normalMap: texClone('barkN', 2, 2.5), normalScale: new THREE.Vector2(1.3, 1.3), roughness: 0.95 });
  const barkL = bark.clone(); barkL.color.set('#a68670');
  const lm = { oak: foliageMat(leaf.oak, 0.55), pine: foliageMat(leaf.pine, 0.4), fleur: foliageMat(leaf.fleur, 0.7) };
  const cm = { oak: new THREE.MeshStandardMaterial({ color: '#5a9a3c', roughness: 0.9, vertexColors: true }), pine: new THREE.MeshStandardMaterial({ color: '#3f7f40', roughness: 0.9, vertexColors: true }), fleur: new THREE.MeshStandardMaterial({ color: '#e6cdd8', roughness: 0.9, vertexColors: true }) };
  const OAK = [
    { h: 3.2, b: [[0, 3.2, 0, 1.7], [1.2, 2.8, 0.4, 1.25], [-1.1, 2.9, -0.45, 1.3], [0.2, 4.2, -0.15, 1.15], [-0.3, 2.7, 1.1, 1.1]], br: [1, 2, 4] },
    { h: 3.6, b: [[0, 3.6, 0, 1.45], [0.5, 4.9, 0.3, 1.1], [-0.95, 3.3, 0.5, 1.15], [0.95, 3.2, -0.6, 1.1]], br: [2, 3] },
    { h: 3.0, b: [[0, 3.0, 0, 1.75], [1.45, 2.7, 0.1, 1.2], [-1.4, 2.8, 0.2, 1.2], [0.1, 2.75, 1.4, 1.1], [0, 2.85, -1.4, 1.15], [0, 4.1, 0, 1.2]], br: [1, 2, 3, 4] }
  ];
  const V = [], by = { rond: [], pin: [], fleur: [] };
  OAK.forEach((o, i) => { by.rond.push(V.length); V.push({ trunk: trunkGeo(o.h, 0.36, 0.2, 5 + i, o.br.map(k => o.b[k])), leaves: canopyGeo(o.b, 420, 1.35, 40 + i, 0.08), core: coreGeo(o.b, 60 + i), lm: lm.oak, cm: cm.oak, tm: bark }); });
  [[6.8, 1.4, 6.0, 2.2, 5, 460], [5.6, 1.2, 5.0, 1.85, 4, 370]].forEach(([h, y0, H, R0, ti, n], i) => { by.pin.push(V.length);
    V.push({ trunk: trunkGeo(h, 0.3, 0.09, 15 + i), leaves: pineGeo(y0, H, R0, ti, n, 1.15, 70 + i), core: null, lm: lm.pine, cm: cm.pine, tm: bark }); });
  [[OAK[0], 0.92], [OAK[2], 0.85]].forEach(([o, k], i) => { const b = o.b.map(([x, y, z, r]) => [x * k, y * k, z * k, r * k]); by.fleur.push(V.length);
    V.push({ trunk: trunkGeo(o.h * k, 0.32, 0.18, 25 + i, o.br.map(j => b[j])), leaves: canopyGeo(b, 360, 1.3, 80 + i, 0.08), core: coreGeo(b, 90 + i), lm: lm.fleur, cm: cm.fleur, tm: barkL }); });
  TREE = { V, by };
}
const pickVariant = kind => { const l = TREE.by[kind] || TREE.by.rond; return l[Math.floor(rand() * l.length)]; };
function makeTree(kind, s){
  const v = TREE.V[pickVariant(kind)], g = new THREE.Group();
  g.add(mesh(v.trunk, v.tm), mesh(v.leaves, v.lm, { recv: true })); if (v.core) g.add(mesh(v.core, v.cm));
  g.scale.setScalar(s); return g;
}
function placeTrees(byV){
  for (const [vi, list] of byV) {
    const v = TREE.V[vi];
    for (const [geo, m, tint] of [[v.trunk, v.tm, false], [v.core, v.cm, true], [v.leaves, v.lm, true]]) {
      if (!geo) continue;
      const im = new THREE.InstancedMesh(geo, m, list.length);
      list.forEach((t, k) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, t.ry, 0); dummy.scale.setScalar(t.s); dummy.updateMatrix(); im.setMatrixAt(k, dummy.matrix);
        if (tint) im.setColorAt(k, tmpC.setRGB(0.88 + t.q * 0.2, 0.9 + t.q * 0.14, 0.86 + (1 - t.q) * 0.16));
      });
      im.castShadow = true; im.receiveShadow = m !== v.cm; scene.add(im);
    }
  }
}

/* ---------- portails ---------- */
const keyGeo = new THREE.BoxGeometry(0.95, 0.6, 1.08), runeGeo = new THREE.OctahedronGeometry(0.22, 0);
const GLSL_NOISE = `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }`;
// vortex : 3 couches en profondeur (parallaxe), filaments aspirés vers le centre, bord crépitant, étincelles
function vortexMat(col){
  return new THREE.ShaderMaterial({
    uniforms: { uTime, uColor: { value: col }, uBoost: { value: 0 }, uCamL: { value: new V3(0, 0, 10) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying vec3 vPos; void main(){ vUv = uv; vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uTime, uBoost; uniform vec3 uColor, uCamL; varying vec2 vUv; varying vec3 vPos;
      ${GLSL_NOISE}
      void main(){
        vec2 p = vUv * 2.0 - 1.0; float r = length(p); if (r > 1.0) discard;
        vec3 V = normalize(vPos - uCamL); float t = uTime * (1.0 + uBoost * 3.0);
        vec3 col = vec3(0.0);
        for (int L = 0; L < 3; L++) {
          float fl = float(L), dep = 0.12 + fl * 0.32;
          vec2 q = p + V.xy / max(abs(V.z), 0.3) * dep; float rq = length(q);
          float tw = (1.0 - smoothstep(0.0, 1.2, rq)) * (4.0 + fl * 1.5) + t * (0.45 + 0.18 * fl);
          float cs = cos(tw), sn = sin(tw); vec2 w = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);
          float ph = fract(t * 0.12 + fl * 0.37), wa = 1.0 - abs(ph * 2.0 - 1.0), sc = 2.2 + fl * 1.3;
          float n = fbm(w * sc * (1.0 + ph) + fl * 7.3) * wa + fbm(w * sc * (1.0 + fract(ph + 0.5)) + fl * 3.1 + 11.0) * (1.0 - wa);
          float fil = smoothstep(0.42, 0.85, n);
          col += mix(uColor * 0.3, mix(uColor, vec3(1.0), 0.18) * 2.1, fil) * (1.0 / (1.0 + fl * 0.9)) * smoothstep(1.05 + dep * 0.5, 0.2, rq);
        }
        col *= mix(0.6, 1.0, smoothstep(0.0, 0.7, r));
        col += mix(uColor, vec3(1.0), 0.6) * pow(max(1.0 - r, 0.0), 4.0) * (1.9 + uBoost * 6.0) + uColor * pow(max(1.0 - r, 0.0), 1.5) * 0.7;
        float a = atan(p.y, p.x); vec2 cr = vec2(cos(a), sin(a));
        col += mix(uColor, vec3(1.0), 0.3) * smoothstep(0.78, 0.985, r) * (1.0 + fbm(cr * 2.5 + vec2(t * 0.9, -t * 0.6)) * 2.4);
        float tw2 = t * 0.5 + (1.0 - r) * 3.0; vec2 w2 = vec2(cos(tw2) * p.x - sin(tw2) * p.y, sin(tw2) * p.x + cos(tw2) * p.y) * 9.0;
        float hs = h21(floor(w2));
        col += vec3(1.0) * step(0.9, hs) * smoothstep(0.22, 0.0, length(fract(w2) - 0.5)) * (0.5 + 0.5 * sin(t * 4.0 + hs * 50.0)) * 1.6 * smoothstep(1.0, 0.6, r);
        gl_FragColor = vec4(col, smoothstep(1.0, 0.965, r) * 0.97);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
// arcs d'énergie qui rampent sur le bord intérieur de l'anneau
function energyMat(col, boost){
  return new THREE.ShaderMaterial({
    uniforms: { uTime, uColor: { value: col }, uBoost: boost }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uTime, uBoost; uniform vec3 uColor; varying vec3 vPos;
      ${GLSL_NOISE}
      void main(){
        float r = length(vPos.xy), a = atan(vPos.y, vPos.x); vec2 cr = vec2(cos(a), sin(a));
        float t = uTime * (1.0 + uBoost * 3.0), rr = (r - 1.98) / 0.4, I = 0.0;
        for (int k = 0; k < 3; k++) { float fk = float(k);
          float off = 0.25 + 0.4 * vn(cr * (2.0 + fk) + vec2(t * (1.3 + fk * 0.5), fk * 4.0)) + 0.06 * sin(a * 9.0 + t * 4.0 + fk);
          float e = (rr - off) / 0.05; I += exp(-e * e) * (0.5 + 0.5 * vn(cr * 6.0 - t * 2.0 + fk)); }
        I *= smoothstep(0.0, 0.1, rr) * smoothstep(1.0, 0.75, rr);
        gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.4) * I * (1.8 + uBoost * 2.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
// cristal taillé : prisme hexagonal à pointes, légèrement irrégulier, facettes nettes
function gemGeo(r, h, sides = 6, seed = 1){
  const q = mulberry32(seed), pts = [new THREE.Vector2(0, -h / 2), new THREE.Vector2(r * 0.92, -h * 0.26), new THREE.Vector2(r, h * 0.24), new THREE.Vector2(0, h / 2)];
  const g = new THREE.LatheGeometry(pts, sides), p = g.attributes.position, jit = Array.from({ length: sides + 1 }, () => 0.86 + q() * 0.26);
  jit[sides] = jit[0];
  for (let i = 0; i < p.count; i++) { const k = i % (sides + 1), x = p.getX(i), z = p.getZ(i); p.setXYZ(i, x * jit[k], p.getY(i) + (p.getY(i) > h * 0.3 ? (q() - 0.5) * 0.02 : 0), z * jit[k]); }
  const ng = g.toNonIndexed(); ng.computeVertexNormals(); return ng;
}
// matériau de cristal : cœur profond, éclat intérieur qui bouge avec le regard (réfraction), reflets par facette, bord lumineux
function gemMat(glow = 1, core = false, see = false){
  return new THREE.ShaderMaterial({
    uniforms: { uTime, uGlow: { value: glow }, uDeep: { value: new THREE.Color(core ? '#9fe9ff' : '#032c4d') }, uMid: { value: new THREE.Color('#2fb9f5') }, uRim: { value: new THREE.Color('#d4f8ff') }, uL: { value: sunDir } },
    transparent: core || see, depthWrite: !core, blending: core ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `varying vec3 vN, vV, vON, vOP; void main(){ vON = normal; vOP = position; vec4 wp = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = wp.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform float uTime, uGlow; uniform vec3 uDeep, uMid, uRim, uL; varying vec3 vN, vV, vON, vOP;
      float h31(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      void main(){
        vec3 N = normalize(vN), V = normalize(vV);
        float ndv = clamp(abs(dot(N, -V)), 0.0, 1.0), fr = pow(max(1.0 - ndv, 0.0), 2.4);
        vec3 Rr = refract(V, N, 0.66);
        float veins = 0.0;
        for (int i = 0; i < 3; i++) { float fi = float(i); vec3 q = (vOP * vec3(1.0, 0.45, 1.0) + Rr * (0.5 + fi * 0.8)) * 1.5 + vec3(fi * 3.1, uTime * 0.12, 0.0); float n = n3(q) * 0.7 + n3(q * 2.3) * 0.3; veins += (smoothstep(0.46, 0.5, n) - smoothstep(0.5, 0.54, n)) / (1.0 + fi * 0.8); }
        float fh = h31(floor(vON * 9.0 + 4.0));
        vec3 col = mix(uDeep, uMid, 0.18 + fr * 0.82) * (0.65 + 0.7 * fh);
        col += mix(uMid, vec3(0.75, 0.95, 1.0), 0.25) * veins * 1.5;
        vec3 Rf = reflect(V, N); float sp = max(dot(Rf, uL), 0.0);
        col += vec3(1.0) * (pow(sp, 70.0) * 4.0 + pow(sp, 10.0) * step(0.8, fract(fh * 11.3 + uTime * 0.3)) * 1.4);
        col += uRim * fr * 2.0;
        gl_FragColor = vec4(col * uGlow, ${core ? 'fr * 0.4 + 0.25' : see ? 'mix(0.92, 1.0, fr)' : '1.0'});
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
// cascade : ruban qui s'écarte et tombe, écume qui descend, s'efface dans le vide
const fallMat = new THREE.ShaderMaterial({ uniforms: { uTime, uW: { value: 1 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform float uTime, uW; varying vec2 vUv;
    float h1(float i){ return fract(sin(i * 127.1) * 43758.5453); }
    float vn(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
    void main(){ float x = vUv.x, y = vUv.y, fw = 16.0 * mix(0.75, 1.0, uW);
      float st = vn(x * fw * 1.6 + y * 3.0 - uTime * 0.4), st2 = vn(x * fw * 3.4 - y * 6.0 + uTime * 0.9);
      float off = vn(x * fw + 3.1) * 0.9 + vn(x * fw * 2.7 + 11.0) * 0.4;
      float flow = fract(y * 9.0 / mix(1.0, 0.7, 1.0 - uW) - uTime * 1.6 + off);
      float foam = smoothstep(0.84, 1.0, flow) * smoothstep(0.25, 0.6, st2 * 0.6 + st * 0.5) * 0.8 + smoothstep(0.62, 1.0, st) * 0.32 + smoothstep(0.8, 1.0, st2) * 0.22;
      vec3 c = mix(vec3(0.16, 0.62, 0.78), vec3(0.92, 0.98, 1.0), clamp(foam + smoothstep(0.1, 0.0, y) * 0.7, 0.0, 1.0));
      float al = (0.8 + foam * 0.2) * smoothstep(1.0, 0.5, y) * smoothstep(0.0, 0.12, x) * smoothstep(1.0, 0.88, x);
      gl_FragColor = vec4(c * 1.12, al); }` });
function fallGeo(x0, y0, w0, w1, drop, o1, o2, N = 50){
  const pos = [], uv = [], idx = [];
  for (let k = 0; k <= N; k++) { const t = k / N, x = x0 + o1 * Math.sqrt(t) + o2 * t, y = y0 - drop * Math.pow(t, 1.6), w = w0 + (w1 - w0) * t; pos.push(x, y, -w, x, y, w); uv.push(0, t, 1, t); }
  for (let k = 0; k < N; k++) { const a = 2 * k; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
// eau stylisée : turquoise au bord, bleu profond au centre, écume animée sur les rives, courant vers la cascade
function waterMat(shallow = '#5fd4df', deep = '#1866b4'){
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.12, metalness: 0, transparent: true, normalMap: waterNormal, normalScale: new THREE.Vector2(0.45, 0.45), depthWrite: false });
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = uTime; sh.uniforms.uMask = { value: TEX.mask };
    sh.vertexShader = 'attribute vec2 aWater;\nvarying vec2 vWater; varying vec3 vWPw;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvWater = aWater; vWPw = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = 'uniform float uTime; uniform sampler2D uMask; varying vec2 vWater; varying vec3 vWPw;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        { float sh0 = vWater.x, fl = vWater.y;
          float n = texture2D(uMask, vWPw.xz * 0.28 + vec2(uTime * 0.03, uTime * 0.017)).r, n2 = texture2D(uMask, vWPw.xz * 0.9 - vec2(uTime * 0.05, 0.0)).r;
          float foam = smoothstep(0.13, 0.0, sh0 + (n - 0.5) * 0.12) + smoothstep(0.9, 1.0, sin(sh0 * 42.0 - uTime * 2.2 + n * 3.0)) * smoothstep(0.32, 0.06, sh0) * 0.45;
          float streak = smoothstep(0.55, 1.0, sin(vWPw.x * 3.2 - uTime * 3.4 + n2 * 5.0 + vWPw.z * 0.4)) * fl;
          float f = clamp(foam + streak * 0.7 + smoothstep(0.75, 1.0, fl) * 0.35, 0.0, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94, 0.99, 1.0), f * 0.88);
          diffuseColor.a = mix(mix(0.62, 0.9, smoothstep(0.0, 0.5, sh0)), 1.0, f); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.6, clamp(smoothstep(0.13, 0.0, vWater.x), 0.0, 1.0));');
  };
  m.customProgramCacheKey = () => 'eau'; m.userData.shallow = new THREE.Color(shallow); m.userData.deep = new THREE.Color(deep);
  return m;
}
function waterDisc(shore, cx, cz, y, mat, flowFn, open){
  const SEGW = shore.length, RINGS = 12, pos = [cx, y, cz], col = [], aw = [1, 0], idx = [];
  const sh = mat.userData.shallow, dp = mat.userData.deep, c0 = sh.clone().lerp(dp, 1); col.push(c0.r, c0.g, c0.b);
  for (let j = 1; j <= RINGS; j++) for (let i = 0; i < SEGW; i++) {
    const a = i / SEGW * Math.PI * 2, rr2 = shore[i] * j / RINGS, x = cx + Math.cos(a) * rr2, z = cz + Math.sin(a) * rr2, d = open && open[i] ? Math.max(1 - j / RINGS, 0.35) : 1 - j / RINGS;
    pos.push(x, y, z); const c = sh.clone().lerp(dp, smooth(0.0, 0.75, d)); col.push(c.r, c.g, c.b); aw.push(d, flowFn ? flowFn(a, j / RINGS) : 0);
  }
  for (let i = 0; i < SEGW; i++) idx.push(0, 1 + (i + 1) % SEGW, 1 + i);
  for (let j = 1; j < RINGS; j++) for (let i = 0; i < SEGW; i++) { const a = 1 + (j - 1) * SEGW + i, b = 1 + (j - 1) * SEGW + (i + 1) % SEGW, c = a + SEGW, d = b + SEGW; idx.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('aWater', new THREE.Float32BufferAttribute(aw, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, k) => k % 3 === 1 ? 1 : 0), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(pos.flatMap((v, k) => k % 3 === 0 ? [v * 0.18] : k % 3 === 2 ? [v * 0.18] : []), 2));
  g.setIndex(idx); const m = new THREE.Mesh(g, mat); m.renderOrder = 1; return m;
}
let PM = null;
function portalMats(){
  if (!PM) PM = { stone: mossy(texMat('#e2dccd', 'stone', [3, 1], 1.6), 0.7, 0.6), dark: mossy(texMat('#aca595', 'stone', [3, 1], 1.6), 0.8, 0.5),
    ring: mossy(texMat('#e2dccd', 'stone', [10, 1], 1.8, { flatShading: false }), 0.9, 0.42), key: mossy(texMat('#aca595', 'stone', [1, 1], 1.8), 0.9, 0.45) };
  return PM;
}
function makeLabel(nom, sous, couleur){
  const cv = document.createElement('canvas'); cv.width = 640; cv.height = 220; const x = cv.getContext('2d');
  const rect = (X, Y, W, H, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); };
  rect(14, 22, 612, 176, 88); x.fillStyle = 'rgba(8,30,62,.62)'; x.fill(); x.lineWidth = 9; x.strokeStyle = couleur; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffff';
  let fs = 78; do { x.font = `700 ${fs}px Fredoka, "Trebuchet MS", sans-serif`; fs -= 2; } while (x.measureText(nom).width > 520 && fs > 30);
  x.fillText(nom, 320, 94);
  x.font = '500 34px Fredoka, "Trebuchet MS", sans-serif'; x.fillStyle = 'rgba(255,255,255,.82)'; x.fillText(sous, 320, 156);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, color: 0xffffff }));
  s.scale.set(6.4, 2.2, 1);
  return s;
}
function makeProps(slug, col){
  const g = new THREE.Group();
  if (slug === 'minecraft') {
    const dirt = mat('#8b5a2b'), top = mat('#64c24b'), stone = mat('#8f8f8f');
    [[0, 0.5, 0, dirt], [1.05, 0.5, -0.3, stone], [0.3, 1.5, -0.1, dirt], [-0.6, 0.5, 0.9, dirt]].forEach(([x, y, z, m]) => {
      g.add(mesh(new THREE.BoxGeometry(1, 1, 1), m, { x, y, z, recv: true }));
      if (m === dirt) g.add(mesh(new THREE.BoxGeometry(1.04, 0.24, 1.04), top, { x, y: y + 0.4, z }));
    });
  } else if (slug === 'mario') {
    const brick = mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), mat('#c96a2c'), { y: 2.7 }); g.add(brick);
    const coinM = mat('#ffcf33', { emissive: '#b38600', emissiveIntensity: 0.8, metalness: 0.5, roughness: 0.3, flatShading: false });
    for (let k = 0; k < 3; k++) {
      const c = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 22), coinM, { x: (k - 1) * 0.95, y: 1.2 }); c.rotation.x = Math.PI / 2; g.add(c);
      anims.push(o => { c.rotation.z = o.t * 2.4 + k; c.position.y = 1.2 + Math.sin(o.t * 2 + k) * 0.18; });
    }
    anims.push(o => { brick.position.y = 2.7 + Math.sin(o.t * 1.3) * 0.12; });
  } else if (slug === 'rick-morty') {
    const goo = mesh(new THREE.CircleGeometry(1.4, 28), new THREE.MeshStandardMaterial({ color: '#97ce4c', emissive: '#6fbf2a', emissiveIntensity: 1.3, roughness: 0.15 }), { y: 0.05, cast: false }); goo.rotation.x = -Math.PI / 2; g.add(goo);
    g.add(mesh(new THREE.BoxGeometry(1.7, 0.9, 0.7), mat('#7c8b93'), { y: 0.45, z: -0.6, recv: true }));
    const glass = new THREE.MeshStandardMaterial({ color: '#e4f8ff', transparent: true, opacity: 0.35, roughness: 0.05 });
    for (let k = 0; k < 3; k++) {
      g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.0, 14), glass, { x: (k - 1) * 0.5, y: 1.4, z: -0.6, cast: false }));
      const liq = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.6, 12), new THREE.MeshBasicMaterial({ color: bright('#97ff4a', 2.2) }), { x: (k - 1) * 0.5, y: 1.2, z: -0.6, cast: false }); g.add(liq);
      anims.push(o => { liq.scale.y = 0.75 + Math.sin(o.t * 2.5 + k * 2) * 0.25; });
    }
  } else if (slug === 'backrooms') {
    g.add(mesh(new THREE.BoxGeometry(2.6, 2.9, 0.24), mat('#d8c46e', { flatShading: false }), { y: 1.45, recv: true }));
    for (let k = 0; k < 6; k++) g.add(mesh(new THREE.BoxGeometry(0.07, 2.8, 0.02), mat('#c2ad57'), { x: -1.05 + k * 0.42, y: 1.45, z: 0.13, cast: false }));
    g.add(mesh(new THREE.BoxGeometry(1.2, 2.0, 0.05), mat('#3b3320'), { x: 0, y: 1.0, z: 0.14, cast: false }));
    const tube = mesh(new THREE.BoxGeometry(1.7, 0.12, 0.2), new THREE.MeshBasicMaterial({ color: bright('#fffbe0', 3) }), { y: 2.8, z: 0.24, cast: false }); g.add(tube);
    anims.push(o => { tube.visible = !(Math.sin(o.t * 23) > 0.93 && Math.sin(o.t * 1.7) > 0.6); });
  } else if (slug === 'stranger-things') {
    const wood = mat('#6b4a2e');
    g.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 7), wood, { x: -1.3, y: 1.3 }), mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 7), wood, { x: 1.3, y: 1.3 }));
    const pts = []; const cols = ['#ff3b3b', '#ffd93b', '#3bb2ff', '#3bff6e', '#ff8a3d'];
    for (let k = 0; k <= 10; k++) { const s = k / 10; pts.push(new V3(-1.3 + 2.6 * s, 2.5 - Math.sin(s * Math.PI) * 0.5, 0)); }
    g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.018, 4), mat('#1d1d1d'), { cast: false }));
    for (let k = 1; k < 10; k++) {
      const base = bright(cols[k % 5], 2.6); const m = new THREE.MeshBasicMaterial({ color: base.clone() });
      const b = mesh(new THREE.SphereGeometry(0.11, 10, 8), m, { x: pts[k].x, y: pts[k].y - 0.14, cast: false }); g.add(b);
      anims.push(o => { m.color.copy(base).multiplyScalar(Math.sin(o.t * 3 + k * 1.7) > 0.1 ? 1 : 0.12); });
    }
  } else if (slug === 'totally-spies') {
    g.add(mesh(new THREE.CylinderGeometry(0.7, 0.85, 0.6, 12), mat('#f6e6f2', { flatShading: false }), { y: 0.3, recv: true }));
    const gm = mat('#ff6cc4', { emissive: '#ff2f9e', emissiveIntensity: 1.1, roughness: 0.2, metalness: 0.2 });
    [[0.5, 1.6, 0], [0.32, 2.4, 0.3], [0.24, 2.2, -0.35]].forEach(([s, y, z], k) => {
      const m = mesh(new THREE.OctahedronGeometry(s, 0), gm, { y, z }); m.scale.y = 1.4; g.add(m);
      anims.push(o => { m.rotation.y = o.t * (1 + k * 0.4); m.position.y = y + Math.sin(o.t * 1.6 + k) * 0.15; });
    });
  }
  return g;
}
// panneau de présentation, planté devant chaque portail (on le lit avec E / ✕ ou en cliquant dessus)
const panneauxU = [];
function makeSign(p){
  const g = new THREE.Group(), bois = mat('#8a5a32', { roughness: 0.85 }), bois2 = mat('#6e4526', { roughness: 0.9 });
  g.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.5, 10), bois2, { y: 0.75 }));
  g.add(mesh(new THREE.BoxGeometry(1.7, 1.0, 0.1), bois, { y: 1.62 }));
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 300; const x = cv.getContext('2d');
  x.fillStyle = '#f4ead2'; x.fillRect(0, 0, 512, 300); x.fillStyle = p.couleur; x.fillRect(0, 0, 512, 70);
  x.strokeStyle = 'rgba(80,50,20,.6)'; x.lineWidth = 10; x.strokeRect(5, 5, 502, 290);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffff'; x.font = '700 40px Fredoka, "Trebuchet MS", sans-serif'; x.fillText('Présentation', 256, 38);
  let fs = 60; do { x.font = `700 ${fs}px Fredoka, "Trebuchet MS", sans-serif`; fs -= 2; } while (x.measureText(p.nom).width > 460 && fs > 26);
  x.fillStyle = '#2b1d10'; x.fillText(p.nom, 256, 140);
  x.beginPath(); x.arc(256, 232, 34, 0, 7); x.fillStyle = p.couleur; x.fill(); x.fillStyle = '#ffffff'; x.font = '700 46px Georgia, serif'; x.fillText('i', 256, 236);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.25 }));
  face.position.set(0, 1.62, 0.052); g.add(face);
  const dos = face.clone(); dos.position.z = -0.052; dos.rotation.y = Math.PI; g.add(dos);   // lisible des deux côtés
  g.traverse(o => { if (o.isMesh) o.userData.panneau = true; });
  return g;
}
const portals = [];
function makePortal(p){
  const g = new THREE.Group(); const gy = terrainHeight(p.x, p.z);
  g.position.set(p.x, gy - 0.05, p.z); g.lookAt(0, g.position.y, 0);
  const col = new THREE.Color(p.couleur);
  const M = portalMats();
  g.add(mesh(new THREE.CylinderGeometry(4.0, 4.4, 0.35, 28), M.dark, { y: -0.02, recv: true }));
  g.add(mesh(new THREE.CylinderGeometry(3.5, 3.9, 0.7, 28), M.stone, { y: 0.25, recv: true }));
  const runeFloor = mesh(new THREE.CircleGeometry(3.3, 64), new THREE.MeshBasicMaterial({ map: TEX.runeRing, color: bright(p.couleur, 2.0), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), { y: 0.612, cast: false });
  runeFloor.rotation.x = -Math.PI / 2; g.add(runeFloor);
  const ringY = 3.25;
  g.add(mesh(new THREE.TorusGeometry(2.75, 0.42, 18, 96), M.ring, { y: ringY, recv: true }));
  const glyphGeos = [];
  for (let k = 0; k < 8; k++) {
    const a = k / 8 * Math.PI * 2 + Math.PI / 8; const b = mesh(keyGeo, M.key, { x: Math.cos(a) * 2.75, y: ringY + Math.sin(a) * 2.75, recv: true }); b.rotation.z = a; g.add(b);
    for (const sd of [1, -1]) {
      const pg = new THREE.PlaneGeometry(0.4, 0.4); const uv = pg.attributes.uv, gi = (k + (sd < 0 ? 3 : 0)) % 8;
      const row = Math.floor(gi / 4); for (let i = 0; i < uv.count; i++) uv.setXY(i, ((gi % 4) + uv.getX(i)) / 4, (uv.getY(i) + (row ? 0 : 1)) / 2);
      if (sd < 0) pg.rotateY(Math.PI);
      pg.rotateZ(-Math.PI / 2); pg.translate(0, 0, sd * 0.552); pg.rotateZ(a); pg.translate(Math.cos(a) * 2.75, ringY + Math.sin(a) * 2.75, 0); glyphGeos.push(pg);
    }
  }
  g.add(mesh(mergeGeometries(glyphGeos), new THREE.MeshBasicMaterial({ map: TEX.glyphs, color: bright(p.couleur, 2.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), { cast: false }));
  const glowMat = new THREE.MeshBasicMaterial({ color: bright(p.couleur, 3.2) });
  g.add(mesh(new THREE.TorusGeometry(2.32, 0.085, 8, 72), glowMat, { y: ringY, cast: false }));
  const vort = new THREE.Mesh(new THREE.CircleGeometry(2.32, 96), vortexMat(col)); vort.position.y = ringY; g.add(vort);
  const energy = new THREE.Mesh(new THREE.RingGeometry(1.98, 2.4, 128, 1), energyMat(col, vort.material.uniforms.uBoost)); energy.position.y = ringY; energy.renderOrder = 1; g.add(energy);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.16 })); halo.scale.setScalar(10.5); halo.position.set(0, ringY, -0.4); g.add(halo);
  const runes = new THREE.Group(); runes.position.y = ringY; g.add(runes);
  const runeMat = new THREE.MeshBasicMaterial({ color: bright(p.couleur, 2.4) });
  for (let k = 0; k < 5; k++) runes.add(new THREE.Mesh(runeGeo, runeMat));
  const PC = 80, parr = new Float32Array(PC * 3), pdata = [];
  for (let k = 0; k < PC; k++) pdata.push({ a: rand() * 6.28, r: rr(0.3, 4.8), z: rr(-1.2, 1.2), s: rr(0.6, 1.5) });
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(parr, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: bright(p.couleur, 1.4), size: 0.22, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; g.add(pts);
  const light = new THREE.PointLight(col, 45, 16, 2); light.position.set(0, ringY, 1.3); g.add(light);
  const label = makeLabel(p.nom, p.sous, p.couleur); label.position.set(0, ringY + 4.1, 0); g.add(label);
  const props = makeProps(p.slug, col); props.position.set(4.9, 0, 0.4); props.rotation.y = -0.5; g.add(props);
  const sign = makeSign(p); sign.position.set(-3.7, 0, 3.4); sign.rotation.y = 0.45; g.add(sign);
  scene.add(g); g.updateMatrixWorld(true);
  for (const lx of [-2.75, 2.75]) { const w = g.localToWorld(new V3(lx, 0, 0)); colliders.push({ x: w.x, z: w.z, r: 0.55 }); }
  const pw = g.localToWorld(new V3(4.9, 0, 0.4)); colliders.push({ x: pw.x, z: pw.z, r: 1.15 });
  const sw = g.localToWorld(new V3(-3.7, 0, 3.4)); colliders.push({ x: sw.x, z: sw.z, r: 0.3 }); panneauxU.push({ i: portals.length, g: sign, at: sw });
  portals.push({ ...p, g, gy, ringY, vort, runes, pts, pdata, light, label, col, glowMat, runeFloor });
}

/* ---------- personnage (le Voyageur, design original) ---------- */
// personnage commun à tout le multivers (js/commun/perso.js), habillé selon le skin choisi
const persoD = () => ({ THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX });
function makePlayer(){ return creerPerso(persoD(), lireSkin()); }

/* ---------- nuages : amas de volutes éclairées (une seule passe, mouvement calculé sur la carte graphique) ---------- */
const cloudU = { uTime: { value: 0 }, uMap: { value: null }, uTop: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uSunC: { value: new THREE.Color() }, uSunDir: { value: sunDir }, uFogC: { value: new THREE.Color() }, uFogN: { value: 150 }, uFogF: { value: 680 } };
let clouds = null, cloudT = 0;
function buildClouds(){
  cloudU.uMap.value = TEX.cloud;
  const P = [];
  for (let k = 0; k < 120; k++) {
    const u = rand(); let d;
    if (u < 0.58) d = { rad: rr(22, 430), y: rr(-47, -33), s: rr(1.5, 3.8) };
    else if (u < 0.85) d = { rad: rr(85, 300), y: rr(-14, 18), s: rr(0.8, 1.9) };
    else d = { rad: rr(170, 520), y: rr(38, 95), s: rr(1.6, 3.2) };
    const ang = rand() * 6.283, sp = rr(0.004, 0.012), ph = rand() * 6.283, ry = rand() * 6.283, cr = Math.cos(ry), sr = Math.sin(ry), n = 6 + Math.floor(rand() * 7), Wd = d.s * 9;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), hump = Math.sin(t * Math.PI), lx = (t - 0.5) * Wd * 2 + rr(-1, 1) * d.s, lz = rr(-1, 1) * Wd * 0.45, ly = hump * d.s * rr(1.5, 3.2) + rr(0, 0.6) * d.s;
      P.push({ ang, rad: d.rad, y: d.y, sp, ox: lx * cr - lz * sr, oy: ly, oz: lx * sr + lz * cr, size: d.s * rr(7, 11) * (0.7 + 0.5 * hump), cell: (rand() * 4) | 0, rot: rr(-0.25, 0.25), h: clamp(ly / (d.s * 3.5), 0, 1), ph, lo: k % 2 === 0 });
    }
  }
  const base = new THREE.PlaneGeometry(1, 1), geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index; geo.setAttribute('position', base.attributes.position); geo.setAttribute('uv', base.attributes.uv);
  const N = P.length, aOrb = new Float32Array(N * 4), aOff = new Float32Array(N * 4), aMisc = new Float32Array(N * 4);
  const attrs = [['iOrb', aOrb], ['iOff', aOff], ['iMisc', aMisc]].map(([nm, arr]) => { const a = new THREE.InstancedBufferAttribute(arr, 4); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(nm, a); return a; });
  const mat = new THREE.ShaderMaterial({
    uniforms: cloudU, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 iOrb, iOff, iMisc; uniform float uTime; uniform vec3 uSunDir;
      varying vec2 vUv, vQ; varying float vH, vSun, vFog; varying vec3 vView;
      void main(){
        float a = iOrb.x + iOrb.w * uTime;
        vec3 wp = vec3(cos(a) * iOrb.y, iOrb.z + sin(uTime * 0.3 + iMisc.w) * 0.6, sin(a) * iOrb.y) + iOff.xyz;
        vec4 mv = viewMatrix * vec4(wp, 1.0); float r = iMisc.y; vec2 q = position.xy;
        mv.xy += vec2(q.x * cos(r) - q.y * sin(r), q.x * sin(r) + q.y * cos(r)) * iOff.w;
        gl_Position = projectionMatrix * mv;
        vUv = (uv + vec2(mod(iMisc.x, 2.0), floor(iMisc.x / 2.0))) * 0.5; vQ = uv; vH = iMisc.z;
        vec3 od = iOff.xyz; od.y -= 2.0; vSun = dot(normalize(od + vec3(0.0001)), uSunDir);
        vView = normalize(wp - cameraPosition); vFog = -mv.z;
      }`,
    fragmentShader: `uniform sampler2D uMap; uniform vec3 uTop, uBot, uSunC, uSunDir, uFogC; uniform float uFogN, uFogF;
      varying vec2 vUv, vQ; varying float vH, vSun, vFog; varying vec3 vView;
      void main(){
        vec4 tx = texture2D(uMap, vUv); float d = tx.r; if (d < 0.004) discard;
        float h = clamp(vH * 0.55 + (vQ.y - 0.35) * 0.9, 0.0, 1.0);
        vec3 col = mix(uBot, uTop, smoothstep(0.05, 0.85, h)) * mix(0.78, 1.06, tx.g);
        col += uSunC * max(vSun, 0.0) * 0.22 * tx.g;
        col += uSunC * pow(max(dot(vView, uSunDir), 0.0), 10.0) * (1.0 - d) * 1.2;
        col *= 0.95 + 0.1 * tx.b;
        col = mix(col, uFogC, smoothstep(uFogN, uFogF, vFog));
        gl_FragColor = vec4(col, clamp(d * 1.15, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const cm = new THREE.Mesh(geo, mat); cm.frustumCulled = false; cm.renderOrder = -1; scene.add(cm);
  clouds = { P, geo, aOrb, aOff, aMisc, attrs, timer: 0 };
  sortClouds();
}
function sortClouds(){
  const C = clouds, hi = quality === 'qualite', cam = camera.position, list = [];
  for (let i = 0; i < C.P.length; i++) { const p = C.P[i]; if (!hi && !p.lo) continue; if (quality === 'performance' && i % 2) continue;
    const a = p.ang + p.sp * cloudT, x = Math.cos(a) * p.rad + p.ox - cam.x, y = p.y + p.oy - cam.y, z = Math.sin(a) * p.rad + p.oz - cam.z;
    list.push([x * x + y * y + z * z, i]); }
  list.sort((a, b) => b[0] - a[0]);
  list.forEach(([, i], k) => { const p = C.P[i], o = k * 4;
    C.aOrb[o] = p.ang; C.aOrb[o + 1] = p.rad; C.aOrb[o + 2] = p.y; C.aOrb[o + 3] = p.sp;
    C.aOff[o] = p.ox; C.aOff[o + 1] = p.oy; C.aOff[o + 2] = p.oz; C.aOff[o + 3] = p.size;
    C.aMisc[o] = p.cell; C.aMisc[o + 1] = p.rot; C.aMisc[o + 2] = p.h; C.aMisc[o + 3] = p.ph; });
  C.attrs.forEach(a => { a.needsUpdate = true; }); C.geo.instanceCount = list.length;
}
function updateClouds(dt){
  cloudT += dt * (reduceMotion ? 0.25 : 1); cloudU.uTime.value = cloudT;
  if (!clouds) return; clouds.timer -= dt; if (clouds.timer <= 0) { clouds.timer = 0.25; sortClouds(); }
}
const dummy = new THREE.Object3D();

/* ================= CONSTRUCTION ================= */
const floaters = [], vines = [], birds = [];
let grass, pollen, pollenData, mist, mistData, crystal, shards, player, waterNormal;
const GRASS_N = 34000;

async function build(){
  setLoad('Peinture des textures…', 8); await tick();
  buildTextures(); applyTextures();
  setLoad('Tissage des feuillages et des nuages…', 12); await tick();
  buildTextures2(); buildTreeKit();
  setLoad("Sculpture de l'île…", 20); await tick();
  ambSet(ambKey, true);
  const top = buildTop(), under = buildUnder();
  scene.add(top, under);

  setLoad("Plantation de l'herbe…", 30); await tick();
  { // herbe animée
    const bg = new THREE.PlaneGeometry(0.14, 1, 1, 3); bg.translate(0, 0.5, 0);
    const pa = bg.attributes.position; for (let i = 0; i < pa.count; i++) pa.setX(i, pa.getX(i) * (1 - pa.getY(i) * 0.85));
    const gm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, side: THREE.DoubleSide });
    gm.onBeforeCompile = sh => {
      sh.uniforms.uTime = uTime;
      sh.vertexShader = 'uniform float uTime;\nvarying float vH;\n' + sh.vertexShader
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(tangent.xyz);\n#endif')
        .replace('#include <project_vertex>', THREE.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;',
          `float hh = uv.y; vH = hh;
           float w = sin(uTime * 1.7 + mvPosition.x * 0.32 + mvPosition.z * 0.21) * 0.6 + sin(uTime * 2.9 + mvPosition.x * 0.8 - mvPosition.z * 0.5) * 0.25;
           mvPosition.x += w * hh * hh * 0.3; mvPosition.z += w * hh * hh * 0.18;
           mvPosition = modelViewMatrix * mvPosition;`));
      sh.fragmentShader = 'varying float vH;\n' + sh.fragmentShader
        .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.split('normal *= faceDirection;').join(''))
        .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= mix(0.45, 1.15, vH);');
    };
    grass = new THREE.InstancedMesh(bg, gm, GRASS_N); grass.frustumCulled = false; grass.receiveShadow = true;
    const gc = [C('#4caf3c'), C('#63c447'), C('#7fd659'), C('#3f9a36'), C('#a6d95a')];
    let n = 0, guard = 0;
    while (n < GRASS_N && guard++ < GRASS_N * 4) {
      const r = Math.sqrt(rand()) * 43, a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (r > edgeR(a) - 1.0 || pathDist(x, z) < 0.35 || inPond(x, z, 0.4)) continue;
      const tall = 0.55 + (n2(x * 0.15, z * 0.15) * 0.5 + 0.5) * 0.7;
      dummy.position.set(x, terrainHeight(x, z) - 0.05, z);
      dummy.rotation.set(rr(-0.15, 0.15), rand() * 6.28, rr(-0.15, 0.15));
      dummy.scale.set(1, rr(0.45, 1.0) * tall, 1); dummy.updateMatrix();
      grass.setMatrixAt(n, dummy.matrix);
      tmpC.copy(gc[Math.floor(rand() * 4)]); if (rand() < 0.08) tmpC.lerp(gc[4], 0.7);
      grass.setColorAt(n, tmpC); n++;
    }
    grass.count = quality === 'qualite' ? n : Math.floor(n * (quality === 'equilibre' ? 0.3 : 0.12)); grass.userData.max = n;
    scene.add(grass);
    // fleurs : têtes peintes (marguerite, bouton d'or, cosmos, campanule), tige et feuilles, bercées par le vent
    const flTex = canvasTex(512, (x, S, H) => {
      x.clearRect(0, 0, S, H); x.lineCap = 'round';
      const head = (cx, cy, n, pr, pw, c1, c2, cc, notch) => {
        for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; x.save(); x.translate(cx, cy); x.rotate(a);
          const g = x.createLinearGradient(0, 0, pr, 0); g.addColorStop(0, c2); g.addColorStop(1, c1); x.fillStyle = g;
          x.beginPath(); x.moveTo(6, 0); x.quadraticCurveTo(pr * 0.5, -pw, pr, notch ? -pw * 0.35 : 0); if (notch) x.lineTo(pr * 0.9, 0); x.lineTo(pr, notch ? pw * 0.35 : 0); x.quadraticCurveTo(pr * 0.5, pw, 6, 0); x.fill();
          x.strokeStyle = 'rgba(0,0,0,.08)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(10, 0); x.lineTo(pr * 0.8, 0); x.stroke(); x.restore(); }
        const cg = x.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, 14); cg.addColorStop(0, '#fff3a0'); cg.addColorStop(1, cc); x.fillStyle = cg; x.beginPath(); x.arc(cx, cy, 13, 0, 6.283); x.fill();
        x.fillStyle = 'rgba(120,70,0,.35)'; for (let k = 0; k < 10; k++) { const a = k * 2.4, d = 3 + (k % 3) * 3; x.beginPath(); x.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.4, 0, 6.283); x.fill(); }
      };
      head(64, 64, 14, 58, 9, '#ffffff', '#eef0f4', '#f2b51e', false);
      head(192, 64, 5, 50, 26, '#ffe14a', '#f7c21a', '#e98a12', false);
      head(320, 64, 8, 58, 20, '#ff9fd0', '#ff6fb3', '#f2c21e', true);
      head(448, 64, 6, 54, 17, '#9db8ff', '#6f86f2', '#f6f2e0', false);
      const sg = x.createLinearGradient(0, 256, 0, 128); sg.addColorStop(0, '#3f7f2a'); sg.addColorStop(1, '#6cbf45'); x.fillStyle = sg; x.fillRect(4, 128, 24, 128);
      x.save(); x.translate(40, 250); x.rotate(-1.15); const lg = x.createLinearGradient(0, 0, 150, 0); lg.addColorStop(0, '#3f8a2c'); lg.addColorStop(1, '#7fcf55'); x.fillStyle = lg;
      x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(70, -34, 150, 0); x.quadraticCurveTo(70, 34, 0, 0); x.fill(); x.strokeStyle = 'rgba(220,255,190,.5)'; x.lineWidth = 3; x.beginPath(); x.moveTo(4, 0); x.lineTo(140, 0); x.stroke(); x.restore();
    }, true, 256);
    const flMat = new THREE.MeshStandardMaterial({ map: flTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.7 });
    flMat.onBeforeCompile = sh => {
      sh.uniforms.uTime = uTime;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <project_vertex>', THREE.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', `
        { float hw = transformed.y * 1.4; mvPosition.x += sin(uTime * 1.8 + mvPosition.x * 0.35 + mvPosition.z * 0.27) * hw * 0.06; mvPosition.z += cos(uTime * 1.4 + mvPosition.x * 0.3) * hw * 0.045; }
        mvPosition = modelViewMatrix * mvPosition;`));
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.split('normal *= faceDirection;').join(''));
    };
    flMat.customProgramCacheKey = () => 'fleur';
    const flowerGeo = t => {
      const pos = [], uv = [], idx = [];
      const quad = (pts, uvs) => { const b = pos.length / 3; pts.forEach(q => pos.push(q[0], q[1], q[2])); uvs.forEach(q => uv.push(q[0], q[1])); idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
      const h = 0.82 + t * 0.06, sw = 0.024, S0 = [0.012, 0.0], S1 = [0.05, 0.48];
      for (const [dx, dz] of [[1, 0], [0, 1]]) quad([[-sw * dx, 0, -sw * dz], [sw * dx, 0, sw * dz], [sw * dx, h, sw * dz], [-sw * dx, h, -sw * dz]], [[S0[0], 0], [S1[0], 0], [S1[0], S1[1]], [S0[0], S1[1]]]);
      for (const sd of [1, -1]) quad([[0, 0.05, -0.045 * sd], [0, 0.05, 0.045 * sd], [0.26 * sd, 0.24, 0.045 * sd], [0.26 * sd, 0.24, -0.045 * sd]], [[0.08, 0.02], [0.08, 0.2], [0.33, 0.45], [0.33, 0.25]]);
      const r = t === 1 ? 0.15 : 0.19, tl = 0.45, u0 = t * 0.25;
      quad([[-r, h - r * tl, -r], [r, h - r * tl, -r], [r, h + r * tl, r], [-r, h + r * tl, r]], [[u0, 0.5], [u0 + 0.25, 0.5], [u0 + 0.25, 1], [u0, 1]]);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, k) => k % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx); return g;
    };
    const FL = [0, 1, 2, 3].map(t => { const im = new THREE.InstancedMesh(flowerGeo(t), flMat, 260); im.count = 0; im.castShadow = false; im.receiveShadow = true; scene.add(im); return im; });
    let f = 0; guard = 0; const patches = [];
    while (patches.length < 34 && guard++ < 2000) { const r = Math.sqrt(rand()) * 37, a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r; if (r > edgeR(a) - 2.5 || pathDist(x, z) < 1.4 || inPond(x, z, 1.5) || Math.hypot(x, z) < 6) continue; patches.push([x, z, Math.floor(rand() * 4), Math.floor(rand() * 4)]); }
    guard = 0; scene.userData.patches = patches;
    while (f < 1000 && guard++ < 9000) {
      const P0 = patches[Math.floor(rand() * patches.length)], rd = Math.sqrt(rand()) * 2.6, aa = rand() * 6.283, x = P0[0] + Math.cos(aa) * rd, z = P0[1] + Math.sin(aa) * rd, r = Math.hypot(x, z), a = Math.atan2(z, x);
      if (r > edgeR(a) - 1.5 || pathDist(x, z) < 0.6 || inPond(x, z, 0.6)) continue;
      const im = FL[rand() < 0.75 ? P0[2] : P0[3]]; if (im.count >= 260) continue;
      dummy.position.set(x, terrainHeight(x, z) - 0.02, z); dummy.rotation.set(rr(-0.12, 0.12), rand() * 6.283, rr(-0.12, 0.12)); dummy.scale.setScalar(rr(0.9, 1.3)); dummy.updateMatrix();
      im.setMatrixAt(im.count, dummy.matrix); im.setColorAt(im.count, tmpC.setHSL(0, 0, rr(0.88, 1.0))); im.count++; f++;
    }
  }

  setLoad('Pose des portails…', 48); await tick();
  try { await Promise.race([document.fonts.load('700 78px Fredoka'), new Promise(r => setTimeout(r, 1800))]); } catch (e) {}
  PORT.forEach(makePortal);

  // place centrale : cristal taillé, éclats en orbite, socle moussu, runes, faisceau
  { const cy = terrainHeight(0, 0), M = portalMats();
    scene.add(mesh(new THREE.CylinderGeometry(2.4, 2.75, 0.35, 36), M.dark, { y: cy + 0.02, recv: true }));
    scene.add(mesh(new THREE.CylinderGeometry(1.55, 1.95, 1.0, 36), M.stone, { y: cy + 0.55, recv: true }));
    const lip = mesh(new THREE.TorusGeometry(1.5, 0.13, 12, 64), M.ring, { y: cy + 1.05, recv: true }); lip.rotation.x = Math.PI / 2; scene.add(lip);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const b = mesh(keyGeo, M.key, { x: Math.cos(a) * 2.25, y: cy + 0.3, z: Math.sin(a) * 2.25, recv: true }); b.scale.set(0.55, 0.55, 0.55); b.rotation.y = -a; scene.add(b); }
    const runeC = mesh(new THREE.CircleGeometry(3.7, 72), new THREE.MeshBasicMaterial({ map: TEX.runeRing, color: bright('#7fe0ff', 2.0), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), { y: cy + 0.14, cast: false });
    runeC.rotation.x = -Math.PI / 2; scene.add(runeC);
    crystal = mesh(gemGeo(0.82, 3.3, 6, 11), gemMat(1.0, false, true), { y: cy + 3.3 }); crystal.renderOrder = 1;
    crystal.userData.y = cy + 3.3; crystal.userData.runes = runeC; scene.add(crystal);
    const inner = mesh(gemGeo(0.4, 1.9, 6, 12), gemMat(1.5, true), { cast: false }); inner.renderOrder = 0; crystal.add(inner); crystal.userData.inner = inner;
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: '#6fdcff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.22 })); halo.scale.setScalar(7.5); crystal.add(halo);
    // éclats en orbite : tailles, hauteurs et inclinaisons variées
    shards = new THREE.Group(); shards.position.y = cy + 3.0; scene.add(shards);
    const sMat = gemMat(1.35);
    for (let k = 0; k < 9; k++) { const sz = rr(0.14, 0.3), s = mesh(gemGeo(sz, sz * rr(4.5, 6.5), 6, 30 + k), sMat); s.userData = { a: k / 9 * Math.PI * 2 + rr(-0.2, 0.2), r: k % 2 ? 2.25 : 2.65, h: rr(-0.4, 0.9), sp: rr(1.2, 2.6) }; s.rotation.z = rr(-0.45, 0.45); s.rotation.x = rr(-0.3, 0.3); shards.add(s); }
    // grappe de cristaux qui sort du socle
    const cMat = gemMat(0.8);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + 0.4, rd = rr(0.75, 1.2), sz = rr(0.16, 0.32), g = mesh(gemGeo(sz, sz * rr(3.5, 5.5), 6, 50 + k), cMat, { x: Math.cos(a) * rd, y: cy + 1.0, z: Math.sin(a) * rd }); g.rotation.set(Math.sin(a) * rr(0.35, 0.7), rr(0, 6), -Math.cos(a) * rr(0.35, 0.7)); scene.add(g); }
    // faisceau vertical et particules qui montent vers le cristal
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.15, 16, 40, 1, true), new THREE.ShaderMaterial({
      uniforms: { uTime, uColor: { value: new THREE.Color('#6fdcff') } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uTime; uniform vec3 uColor; varying vec2 vUv; ${GLSL_NOISE}
        void main(){ float f = pow(clamp(1.0 - vUv.y, 0.0, 1.0), 2.2), n = vn(vec2(vUv.x * 14.0, vUv.y * 5.0 - uTime * 0.9)) * 0.6 + vn(vec2(vUv.x * 30.0, vUv.y * 11.0 - uTime * 1.6)) * 0.4;
          gl_FragColor = vec4(uColor * f * (0.25 + 0.75 * n) * 0.55, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` }));
    beam.position.y = cy + 1.1 + 8; beam.renderOrder = 1; scene.add(beam);
    const RC = 70, ra = new Float32Array(RC * 3), rdat = [];
    for (let k = 0; k < RC; k++) rdat.push({ a: rand() * 6.283, r: rr(0.3, 1.5), y: rr(0, 5), s: rr(0.5, 1.2) });
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(ra, 3));
    const rise = new THREE.Points(rg, new THREE.PointsMaterial({ color: '#bff2ff', size: 0.13, map: dotTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    rise.position.y = cy + 1.0; rise.frustumCulled = false; rise.userData.d = rdat; scene.add(rise); crystal.userData.rise = rise;
    const cl = new THREE.PointLight('#7fe0ff', 26, 18, 2); cl.position.set(0, cy + 3.2, 0); scene.add(cl); crystal.userData.light = cl;
    colliders.push({ x: 0, z: 0, r: 2.1 });
  }

  setLoad('Pousse des arbres…', 60); await tick();
  { // pierres de chemin
    const spots = [];
    for (const p of PORT) for (let d = 8.6; d < PR - 4.6; d += 1.55) { const s = d / PR; spots.push([p.x * s + Math.sin(d * 3) * 0.35, p.z * s + Math.cos(d * 3) * 0.35]); }
    for (let k = 0; k < 90; k++) { const a = k / 90 * Math.PI * 2; if (PORT.some(p => Math.abs(Math.atan2(Math.sin(a - p.a), Math.cos(a - p.a))) < 0.2)) continue; spots.push([Math.cos(a) * PR, Math.sin(a) * PR]); }
    const st = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.56, 0.14, 7), texMat('#ddd6c4', 'stone', [1, 1], 1.6), spots.length);
    spots.forEach(([x, z], i) => { dummy.position.set(x, terrainHeight(x, z) + 0.04, z); dummy.rotation.set(0, rand() * 3, 0); dummy.scale.set(rr(0.8, 1.15), 1, rr(0.8, 1.15)); dummy.updateMatrix(); st.setMatrixAt(i, dummy.matrix); });
    st.receiveShadow = true; scene.add(st);
    // lanternes
    const lampMat = new THREE.MeshBasicMaterial({ color: bright('#ffd98a', 2.2) });
    for (const p of PORT) { const s = 15 / PR, nx = -p.z / PR, nz = p.x / PR; const x = p.x * s + nx * 2.0, z = p.z * s + nz * 2.0, y = terrainHeight(x, z);
      scene.add(mesh(new THREE.CylinderGeometry(0.09, 0.13, 2.2, 6), mat('#5a4a3a'), { x, y: y + 1.1, z }));
      scene.add(mesh(new THREE.BoxGeometry(0.46, 0.08, 0.46), mat('#3e342a'), { x, y: y + 2.18, z }));
      scene.add(mesh(new THREE.ConeGeometry(0.42, 0.3, 4), mat('#3e342a'), { x, y: y + 2.68, z }));
      scene.add(mesh(new THREE.BoxGeometry(0.32, 0.4, 0.32), lampMat, { x, y: y + 2.4, z, cast: false }));
      colliders.push({ x, z, r: 0.35 }); }
    // arbres
    let placed = 0, guard = 0; const pts = [], byV = new Map();
    while (placed < 58 && guard++ < 1600) {
      const r = rr(10, 39), a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (r > edgeR(a) - 3 || pathDist(x, z) < 2.4 || inPond(x, z, 2.5)) continue;
      if (PORT.some(p => Math.hypot(x - p.x, z - p.z) < 7.2)) continue;
      if (pts.some(([px, pz]) => Math.hypot(px - x, pz - z) < 4.3)) continue;
      const u = rand(), kind = u < 0.55 ? 'rond' : u < 0.8 ? 'pin' : 'fleur', s = rr(0.85, 1.35) * (r > 30 ? 1.15 : 1);
      const vi = pickVariant(kind); if (!byV.has(vi)) byV.set(vi, []);
      byV.get(vi).push({ x, y: terrainHeight(x, z) - 0.1, z, s, ry: rand() * 6.283, q: rand() });
      trees.push({ position: new V3(x, 0, z), kind });
      colliders.push({ x, z, r: 0.5 * s }); pts.push([x, z]); placed++;
    }
    placeTrees(byV);
    // rochers
    const rm = mossy(texMat('#a8a49c', 'stone', [1, 1], 2.2));
    for (let k = 0, g2 = 0; k < 22 && g2 < 600; g2++) {
      const r = rr(8, 39), a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (r > edgeR(a) - 1.5 || pathDist(x, z) < 1.4 || PORT.some(p => Math.hypot(x - p.x, z - p.z) < 6.5) || inPond(x, z, 0.2)) continue;
      const s = rr(0.4, 1.3); const m = mesh(new THREE.DodecahedronGeometry(1, 0), rm, { x, y: terrainHeight(x, z) + s * 0.2, z, recv: true });
      m.scale.set(s * rr(0.9, 1.5), s * rr(0.6, 1), s * rr(0.9, 1.4)); m.rotation.set(rand(), rand() * 6, rand()); scene.add(m);
      if (s > 0.8) colliders.push({ x, z, r: s * 1.1 }); k++;
    }
  }

  setLoad("Mise en eau de la cascade…", 72); await tick();
  { // étang + cascade
    waterNormal = texClone('water', 3, 3);
    const ex = edgeR(0), SEGW = 160, shore = [], open = [];
    // le bord de l'eau suit la vraie cuvette ; côté vide, l'eau s'arrête à l'embouchure du ruisseau (ligne x = POND.xc)
    for (let i = 0; i < SEGW; i++) { const a = i / SEGW * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let rd = 0.6, op = 0;
      for (; rd < POND.r + 4; rd += 0.05) { const x = POND.x + ca * rd, z = POND.z + sa * rd;
        if (x > POND.xc) { op = 1; break; }
        if (Math.hypot(x, z) > edgeR(Math.atan2(z, x)) - 2 || terrainHeight(x, z) > POND.level + 0.03) break; }
      shore.push(op ? (POND.xc - POND.x) / ca : rd + 0.3); open.push(op); }
    const wm = waterMat();
    const water = waterDisc(shore, POND.x, POND.z, POND.level, wm, (a, k) => Math.pow(Math.max(0, Math.cos(a)), 6) * smooth(0.35, 1.0, k), open);
    scene.add(water);
    { // ruisseau : nappe qui épouse la pente du lit jusqu'au bord, rapides et écume sur les berges
      const NS = 26, NT = 12, pos = [], col = [], aw = [], uv = [], idx = [], sh = wm.userData.shallow, dp = wm.userData.deep;
      for (let i = 0; i <= NS; i++) for (let j = 0; j <= NT; j++) {
        const t = j / NT * 2 - 1, z = POND.z + t * POND.hw, er = edgeR(Math.atan2(z, ex)), xe = Math.sqrt(er * er - z * z), x = POND.xc + (xe + 0.15 - POND.xc) * i / NS, sv = clamp((x - POND.xc) / (xe - POND.xc), 0, 1);
        pos.push(x, streamWS(sv), z); const c = sh.clone().lerp(dp, 0.35 * (1 - t * t) * (1 - 0.6 * sv)); col.push(c.r, c.g, c.b);
        aw.push(clamp((1 - Math.abs(t)) * 1.6, 0, 1) * 0.65 + 0.35 * (1 - sv), 0.75 + 0.25 * sv); uv.push(x * 0.18, z * 0.18);
      }
      for (let i = 0; i < NS; i++) for (let j = 0; j < NT; j++) { const a = i * (NT + 1) + j, b = a + 1, c = a + NT + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      g.setAttribute('aWater', new THREE.Float32BufferAttribute(aw, 2)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const st = new THREE.Mesh(g, wm); st.renderOrder = 1; scene.add(st);
      const brM = mossy(texMat('#9a948a', 'stone', [1, 1], 2.0), 0.85, 0.42);
      for (let k = 0; k < 8; k++) { const sd = k % 2 ? 1 : -1, u = 0.12 + Math.floor(k / 2) * 0.27 + rr(-0.05, 0.05), z = POND.z + sd * rr(2.75, 3.25), er = edgeR(Math.atan2(z, ex)), xe = Math.sqrt(er * er - z * z), x = POND.xc + (xe - 0.5 - POND.xc) * u, sc = rr(0.35, 0.65);
        const rk = mesh(new THREE.DodecahedronGeometry(1, 0), brM, { x, y: terrainHeight(x, z) + sc * 0.15, z, recv: true }); rk.scale.set(sc * 1.15, sc * 0.7, sc); rk.rotation.y = rand() * 6; scene.add(rk); }
    }
    // nénuphars, rochers moussus, roseaux
    const padM = new THREE.MeshStandardMaterial({ color: '#4f9e3a', roughness: 0.55, side: THREE.DoubleSide }), padF = new THREE.MeshStandardMaterial({ color: '#ffb3d6', roughness: 0.5, emissive: '#ff6fb3', emissiveIntensity: 0.15 });
    for (let k = 0; k < 7; k++) { const a = 1.2 + k * 0.62 + rr(-0.2, 0.2), i = Math.floor((a / (Math.PI * 2)) * SEGW) % SEGW, rd = shore[i] * rr(0.35, 0.75);
      const pad = mesh(new THREE.CircleGeometry(rr(0.28, 0.42), 18, 0.35, Math.PI * 2 - 0.7), padM, { x: POND.x + Math.cos(a) * rd, y: POND.level + 0.03, z: POND.z + Math.sin(a) * rd, cast: false }); pad.rotation.set(-Math.PI / 2, 0, rand() * 6.283); scene.add(pad);
      if (k % 3 === 0) { const fl2 = mesh(new THREE.ConeGeometry(0.11, 0.14, 7), padF, { x: pad.position.x + 0.06, y: POND.level + 0.1, z: pad.position.z, cast: false }); fl2.rotation.x = Math.PI; scene.add(fl2); } }
    const rockM = mossy(texMat('#9a948a', 'stone', [1, 1], 2.0), 0.85, 0.42), pondRocks = [];
    for (let k = 0; k < 9; k++) { const a = 1.0 + k * 0.5 + rr(-0.15, 0.15), i = Math.floor((a / (Math.PI * 2)) * SEGW) % SEGW, rd = shore[i] + rr(-0.1, 0.5), x = POND.x + Math.cos(a) * rd, z = POND.z + Math.sin(a) * rd, sc = rr(0.35, 0.8);
      const rk = mesh(new THREE.DodecahedronGeometry(1, 0), rockM, { x, y: POND.level + sc * 0.25, z, recv: true }); rk.scale.set(sc * 1.2, sc * 0.6, sc); rk.rotation.y = rand() * 6; scene.add(rk); pondRocks.push(rk); }
    const reedM = new THREE.MeshStandardMaterial({ color: '#5f9b3c', roughness: 0.7 }), tipM = new THREE.MeshStandardMaterial({ color: '#6b4426', roughness: 0.8 });
    for (let c = 0; c < 4; c++) { const a = 2.0 + c * 0.75, i = Math.floor((a / (Math.PI * 2)) * SEGW) % SEGW, rd = shore[i] - 0.25;
      for (let q = 0; q < 6; q++) { const x = POND.x + Math.cos(a) * rd + rr(-0.35, 0.35), z = POND.z + Math.sin(a) * rd + rr(-0.35, 0.35), h = rr(1.0, 1.7);
        const rd2 = new THREE.Group(); rd2.position.set(x, POND.level - 0.1, z); rd2.rotation.set(rr(-0.12, 0.12), 0, rr(-0.12, 0.12));
        rd2.add(mesh(new THREE.CylinderGeometry(0.018, 0.025, h, 5), reedM, { y: h / 2, cast: false }));
        if (q % 2 === 0) rd2.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.28, 7), tipM, { y: h - 0.1, cast: false }));
        rd2.userData.ph = rand() * 6.28; scene.add(rd2); vines.push(rd2); } }
    const fall = new THREE.Mesh(fallGeo(ex + 0.1, streamWS(1) - 0.03, POND.hw - 0.1, 6.8, 58, 2.0, 3.4), fallMat);
    fall.frustumCulled = false; scene.add(fall);
    // tonneau avec une canne à pêche, au bord de l'étang
    { const barTex = canvasTex(256, (x, S, H) => {
        for (let k = 0; k < 12; k++) { const g = x.createLinearGradient(k * S / 12, 0, (k + 1) * S / 12, 0), b = ['#8a5a32', '#7c5030', '#966338', '#84562f'][k % 4]; g.addColorStop(0, '#5e3c20'); g.addColorStop(0.15, b); g.addColorStop(0.85, b); g.addColorStop(1, '#5e3c20'); x.fillStyle = g; x.fillRect(k * S / 12, 0, S / 12, H);
          x.strokeStyle = 'rgba(60,35,15,.35)'; x.lineWidth = 1; for (let q = 0; q < 4; q++) { const xx = k * S / 12 + 4 + q * 4.5; x.beginPath(); x.moveTo(xx, 0); x.bezierCurveTo(xx + 2, H * 0.3, xx - 2, H * 0.7, xx, H); x.stroke(); } }
        for (const yy of [0.15, 0.85]) { const g = x.createLinearGradient(0, yy * H - 10, 0, yy * H + 10); g.addColorStop(0, '#5b5f66'); g.addColorStop(0.5, '#3a3d42'); g.addColorStop(1, '#25272b'); x.fillStyle = g; x.fillRect(0, yy * H - 10, S, 20); x.fillStyle = '#9aa0a8'; for (let k = 0; k < 12; k++) { x.beginPath(); x.arc(k * S / 12 + 10, yy * H, 2.2, 0, 6.283); x.fill(); } }
      }, true, 256);
      const prof = []; for (let k = 0; k <= 12; k++) { const t = k / 12; prof.push(new THREE.Vector2(0.46 + Math.sin(t * Math.PI) * 0.08, t * 1.05)); }
      const cands = [2.3, 2.7, 1.95, 3.1, 3.6, 4.1, 1.6, 4.5, 1.3, 4.9], bar = new THREE.Group();
      let bx = POND.x, bz = POND.z + POND.r + 1.6, ba = Math.PI / 2;
      for (const a of cands) { const i = Math.floor((a / (Math.PI * 2)) * SEGW) % SEGW, rd = shore[i] + 1.5, x = POND.x + Math.cos(a) * rd, z = POND.z + Math.sin(a) * rd; if (pathDist(x, z) > 1.3 && Math.hypot(x, z) < edgeR(Math.atan2(z, x)) - 2) { bx = x; bz = z; ba = a; break; } }
      for (const rk of pondRocks) if (Math.hypot(rk.position.x - bx, rk.position.z - bz) < 2.4) rk.visible = false;
      bar.position.set(bx, terrainHeight(bx, bz) - 0.05, bz); bar.rotation.y = -ba + Math.PI;
      const barM = new THREE.MeshStandardMaterial({ map: barTex, roughness: 0.8, side: THREE.DoubleSide });
      bar.add(mesh(new THREE.LatheGeometry(prof, 22), barM, { recv: true }));
      bar.add(mesh(new THREE.CircleGeometry(0.47, 22).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#3a2614', roughness: 0.9 }), { y: 0.9, cast: false }));
      // canne : manche en liège, moulinet, scion en bambou, fil et bouchon qui pend
      const rod = new THREE.Group(); rod.position.set(0.1, 0.35, 0); rod.rotation.z = -0.42; bar.add(rod); peche.rodBar = rod; peche.bx = bx; peche.bz = bz;
      rod.add(mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.45, 10), new THREE.MeshStandardMaterial({ color: '#c49a6c', roughness: 0.9 }), { y: 0.2 }));
      const reel = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 16), new THREE.MeshStandardMaterial({ color: '#9aa3ad', metalness: 0.8, roughness: 0.35 }), { x: 0.07, y: 0.42 }); reel.rotation.z = Math.PI / 2; rod.add(reel);
      const bam = new THREE.MeshStandardMaterial({ color: '#d9b66a', roughness: 0.6 });
      rod.add(mesh(new THREE.CylinderGeometry(0.01, 0.028, 2.6, 8), bam, { y: 1.75 }));
      for (let q = 1; q < 6; q++) rod.add(mesh(new THREE.CylinderGeometry(0.032 - q * 0.004, 0.032 - q * 0.004, 0.025, 8), new THREE.MeshStandardMaterial({ color: '#b08a45' }), { y: 0.45 + q * 0.44, cast: false }));
      const tip = new V3(0, 3.05, 0), line = new THREE.Group(); line.position.copy(tip); rod.add(line);
      line.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.1, 4), new THREE.MeshBasicMaterial({ color: '#f2f2f2' }), { y: -0.55, cast: false }));
      const bob = new THREE.Group(); bob.position.y = -1.12; line.add(bob);
      bob.add(mesh(new THREE.SphereGeometry(0.06, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e8352f', roughness: 0.4 }), { cast: false }));
      bob.add(mesh(new THREE.SphereGeometry(0.06, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#f5f5f5', roughness: 0.4 }), { cast: false }));
      line.rotation.z = 0.42; line.userData.ph = 0; anims.push(o => { line.rotation.z = 0.42 + Math.sin(o.t * 1.3) * 0.06; line.rotation.x = Math.sin(o.t * 0.9) * 0.05; });
      scene.add(bar); colliders.push({ x: bx, z: bz, r: 0.65 });
    }
    const MC = 70, ma = new Float32Array(MC * 3); mistData = [];
    for (let k = 0; k < MC; k++) mistData.push({ life: rand() * 2, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 });
    const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(ma, 3));
    mist = new THREE.Points(mg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.55, map: dotTex, transparent: true, opacity: 0.75, depthWrite: false }));
    mist.frustumCulled = false; mist.userData.ex = ex; scene.add(mist);
  }

  setLoad('Lancement des îlots…', 82); await tick();
  { // lianes
    const vm = mat('#3d8c35', { flatShading: false }), vineLeaf = mat('#59bd47', { roughness: 0.8 });
    for (let k = 0; k < 24; k++) {
      const j = Math.floor(rand() * SEG), a = j / SEG * Math.PI * 2, er = ERS[j] * 0.985, x = Math.cos(a) * er, z = Math.sin(a) * er;
      if (x > 0 && Math.abs(z - POND.z) < POND.hw + 4.5) continue;
      const L = rr(2.5, 7.5), ox = Math.cos(a), oz = Math.sin(a);
      const curve = new THREE.CatmullRomCurve3([new V3(0, 0, 0), new V3(ox * 0.5, -L * 0.4, oz * 0.5), new V3(ox * 0.25, -L, oz * 0.25)]);
      const v = new THREE.Group(); v.position.set(x, terrainHeight(x, z) - 0.3, z);
      v.add(mesh(new THREE.TubeGeometry(curve, 12, 0.07, 5), vm));
      for (let q = 1; q < 4; q++) { const p = curve.getPoint(q / 4); const lf = mesh(new THREE.SphereGeometry(0.16, 6, 4), vineLeaf, { x: p.x, y: p.y, z: p.z, cast: false }); lf.scale.set(1.4, 0.4, 0.9); v.add(lf); }
      v.userData.ph = rand() * 6.28; scene.add(v); vines.push(v);
    }
    // îlots flottants
    for (let k = 0; k < 7; k++) {
      const fallIs = k === 3, s = fallIs ? 5.6 : rr(2.6, 5.8), a = k / 7 * Math.PI * 2 + rr(-0.3, 0.3), rad = fallIs ? 66 : rr(60, 98), y = fallIs ? 6 : rr(-9, 15);
      const g = new THREE.Group(); g.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad);
      const tg = mesh(new THREE.CylinderGeometry(1, 0.94, 0.45, 24), texMat('#66c24e', 'grass', [2, 2], 1.2), { recv: true }); tg.scale.set(s, 1, s); g.add(tg);
      const dg = mesh(new THREE.CylinderGeometry(0.95, 0.88, 0.4, 24), texMat('#7a5232', 'rock', [3, 0.6], 1.6), { y: -0.4 }); dg.scale.set(s, 1, s); g.add(dg);
      const cg = new THREE.ConeGeometry(0.88, 2.6, 11, 3); const cp = cg.attributes.position;
      for (let i = 0; i < cp.count; i++) { const vx = cp.getX(i), vy = cp.getY(i), vz = cp.getZ(i); const d = 1 + n2(vx * 1.7 + k, vz * 1.7 + vy) * 0.35; cp.setXYZ(i, vx * d, vy, vz * d); }
      cg.computeVertexNormals();
      const rock = mesh(cg, texMat('#8f8475', 'rock', [2, 1], 2.2), { y: -0.5 - 1.3 * s * 0.85 }); rock.rotation.x = Math.PI; rock.scale.set(s * 0.92, s * 0.85, s * 0.92); g.add(rock);
      if (k % 3 !== 2) { const t = makeTree(rand() < 0.5 ? 'rond' : 'pin', s * 0.2); t.position.y = 0.2; g.add(t); }
      else { const cm = new THREE.MeshStandardMaterial({ color: '#e9fbff', emissive: '#53d3ff', emissiveIntensity: 1.6, flatShading: true }); for (let q = 0; q < 3; q++) { const c = mesh(new THREE.OctahedronGeometry(0.5 + q * 0.2, 0), cm, { x: (q - 1) * 0.8, y: 0.8 + q * 0.2 }); c.scale.y = 1.7; g.add(c); } }
      if (fallIs) { // source + petite cascade tournée vers l'île principale
        const fw = new THREE.Group(); fw.rotation.y = Math.PI - a; g.add(fw);
        const ps = []; for (let i = 0; i < 48; i++) ps.push(s * (0.26 + 0.04 * Math.sin(i * 0.9)));
        const pool = waterDisc(ps, s * 0.45, 0, 0.24, waterMat('#6fdce6', '#1c74c0')); fw.add(pool);
        const strip = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.32, s * 0.28).rotateX(-Math.PI / 2), waterMat('#6fdce6', '#1c74c0'));
        { const g2 = strip.geometry, n = g2.attributes.position.count, col = [], aw = []; for (let q = 0; q < n; q++) { col.push(0.5, 0.85, 0.9); aw.push(0.5, 0.8); } g2.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g2.setAttribute('aWater', new THREE.Float32BufferAttribute(aw, 2)); }
        strip.position.set(s * 0.84, 0.235, 0); strip.renderOrder = 1; fw.add(strip);
        const sfm = fallMat.clone(); sfm.uniforms.uTime = uTime; sfm.uniforms.uW = { value: 0.6 };
        const sf = new THREE.Mesh(fallGeo(s * 0.98, 0.22, s * 0.13, s * 0.34, 30, 2.2, 2.0, 40), sfm); sf.frustumCulled = false; fw.add(sf);
        const rkM = mossy(texMat('#9a948a', 'stone', [1, 1], 2.0), 0.85, 0.42);
        for (let q = 0; q < 6; q++) { const aa = q / 6 * Math.PI * 2, rk = mesh(new THREE.DodecahedronGeometry(1, 0), rkM, { x: s * 0.45 + Math.cos(aa) * s * 0.3, y: 0.3, z: Math.sin(aa) * s * 0.3, recv: true }); const sc = rr(0.18, 0.32) * s * 0.35; rk.scale.set(sc * 1.3, sc * 0.7, sc); if (Math.cos(aa) < 0.6) fw.add(rk); }
      }
      g.userData = { y, ph: rand() * 6.28, amp: rr(0.5, 1.3) }; scene.add(g); floaters.push(g);
    }
    // rochers flottants sous l'île
    const fm = mossy(texMat('#9b8f80', 'rock', [1, 1], 2.2), 0.8, 0.45);
    for (let k = 0; k < 14; k++) {
      const a = rand() * 6.28, rad = rr(40, 56), y = rr(-22, -3), s = rr(0.7, 2.2);
      const m = mesh(new THREE.DodecahedronGeometry(1, 0), fm, { x: Math.cos(a) * rad, y, z: Math.sin(a) * rad }); m.scale.set(s, s * 0.8, s);
      m.userData = { y, ph: rand() * 6.28, amp: rr(0.3, 0.9), rs: rr(-0.2, 0.2) }; scene.add(m); floaters.push(m);
    }
    // oiseaux : corps profilé, ailes articulées en plumes peintes, vol en formation avec planés et virages inclinés
    const wingTex = canvasTex(512, (x, S, H) => {
      x.clearRect(0, 0, S, H); x.lineCap = 'round';
      // rémiges primaires (pointe) : longues plumes qui se chevauchent, bouts sombres
      for (let k = 10; k >= 0; k--) { const t = k / 10, bx = 252 + t * 190, by = 42 + t * 6, len = 145 - t * 72, ang = 1.05 - t * 0.7;
        x.save(); x.translate(bx, by); x.rotate(ang);
        const g = x.createLinearGradient(0, 0, len, 0); g.addColorStop(0, '#d3d9e1'); g.addColorStop(0.5, '#a9b2be'); g.addColorStop(0.68, '#3a414c'); g.addColorStop(1, '#1d222a');
        x.fillStyle = g; x.beginPath(); x.moveTo(0, -17); x.lineTo(len - 22, -13); x.quadraticCurveTo(len + 6, 0, len - 22, 13); x.lineTo(0, 17); x.closePath(); x.fill();
        x.strokeStyle = 'rgba(25,30,38,.35)'; x.lineWidth = 2; x.stroke();
        x.strokeStyle = 'rgba(240,244,248,.35)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(4, 0); x.lineTo(len - 16, 0); x.stroke();
        if (k >= 8) { x.fillStyle = '#f2f5f8'; x.beginPath(); x.ellipse(len - 26, 0, 9, 6, 0, 0, 6.283); x.fill(); }
        x.restore(); }
      // rémiges secondaires (partie intérieure) : bande continue, bouts arrondis et séparations discrètes
      const g2 = x.createLinearGradient(0, 30, 0, 175); g2.addColorStop(0, '#eef1f5'); g2.addColorStop(0.6, '#d3d9e1'); g2.addColorStop(1, '#b3bbc6');
      x.fillStyle = g2; x.beginPath(); x.moveTo(0, 12); x.quadraticCurveTo(150, 4, 290, 22); x.lineTo(290, 150); x.lineTo(0, 158); x.closePath(); x.fill();
      for (let k = 0; k < 13; k++) { const fx = 10 + k * 22.5, fy = 156 - k * 0.6; x.beginPath(); x.ellipse(fx, fy, 13, 14, 0, 0, Math.PI); x.fill(); }
      x.strokeStyle = 'rgba(95,105,120,.13)'; x.lineWidth = 1.5;
      for (let k = 1; k < 13; k++) { const fx = k * 22.5 - 1; x.beginPath(); x.moveTo(fx, 78); x.quadraticCurveTo(fx + 3, 130, fx, 166); x.stroke(); }
      // couvertures : rangées d'écailles douces le long du bord d'attaque
      const g3 = x.createLinearGradient(0, 0, 0, 80); g3.addColorStop(0, '#f6f8fa'); g3.addColorStop(1, '#e3e8ee');
      x.fillStyle = g3; x.beginPath(); x.moveTo(0, 8); x.quadraticCurveTo(200, -2, 470, 34); x.lineTo(440, 60); x.quadraticCurveTo(200, 66, 0, 76); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(150,160,175,.3)'; x.lineWidth = 1.2;
      for (let r = 0; r < 2; r++) for (let k = 0; k < 18; k++) { const fx = 12 + k * 24 + r * 12, fy = 40 + r * 18 + k * (r ? 0.4 : 0.9); if (fx > 440 - r * 40) continue; x.beginPath(); x.arc(fx, fy, 11, 0.15, Math.PI - 0.15); x.stroke(); }
    }, true, 192);
    const wingMat = addRim(new THREE.MeshStandardMaterial({ map: wingTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.85 }), 0.6);
    const bodyMat = addRim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }), 0.6);
    // aile : quad dont la texture couvre [u0,u1] ; racine en x = 0, envergure vers -x
    const wingPart = (span, c0, c1, u0, u1, sweep) => { const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, c0 * 0.35, 0, 0, -c0 * 0.65, -span, 0, -c1 * 0.65 - sweep, -span, 0, c1 * 0.35 - sweep], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([u0, 1, u0, 0, u1, 0, u1, 1], 2)); g.setIndex([0, 2, 1, 0, 3, 2]); g.computeVertexNormals(); return g; };
    const innerGeo = wingPart(0.72, 0.62, 0.55, 0, 0.5, 0.05), outerGeo = wingPart(0.9, 0.55, 0.12, 0.5, 1.0, 0.32);
    const tailGeo = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.07, 0, 0, 0.07, 0, 0, 0.2, 0, -0.42, -0.2, 0, -0.42], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0.05, 1, 0.12, 1, 0.12, 0.25, 0.05, 0.25], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g; })();
    const bodyGeo = (() => {
      const prof = [[0, -0.42], [0.06, -0.36], [0.12, -0.2], [0.15, 0], [0.13, 0.16], [0.09, 0.28], [0, 0.33]].map(([r, y]) => new THREE.Vector2(r, y));
      const body = new THREE.LatheGeometry(prof, 14); body.rotateX(Math.PI / 2);
      const head = new THREE.SphereGeometry(0.115, 14, 10); head.translate(0, 0.07, 0.34);
      const beak = new THREE.ConeGeometry(0.032, 0.14, 8); beak.rotateX(Math.PI / 2); beak.translate(0, 0.05, 0.49);
      const eyes = [-1, 1].map(sd => { const e = new THREE.SphereGeometry(0.02, 6, 4); e.translate(sd * 0.075, 0.1, 0.4); return e; });
      const paint = (g, fn) => { const p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = fn(p.getX(i), p.getY(i), p.getZ(i), n.getY(i)); c[i * 3] = k[0]; c[i * 3 + 1] = k[1]; c[i * 3 + 2] = k[2]; } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
      const grey = new THREE.Color('#9aa5b4'), white = new THREE.Color('#f3f5f8'), tmp = new THREE.Color();
      const shade = (x, y, z, ny) => { tmp.copy(white).lerp(grey, smooth(-0.15, 0.55, ny)); return [tmp.r, tmp.g, tmp.b]; };
      paint(body, shade); paint(head, (x, y, z, ny) => { tmp.copy(white).lerp(grey, smooth(0.1, 0.9, ny) * 0.5); return [tmp.r, tmp.g, tmp.b]; });
      const o = new THREE.Color('#f0a232'); paint(beak, () => [o.r, o.g, o.b]); eyes.forEach(e => paint(e, () => [0.03, 0.03, 0.04]));
      const g = mergeGeometries([body, head, beak, ...eyes]); return g;
    })();
    const FLOCKS = [{ n: 6, rad: 56, y: 20, sp: 0.11, a: 0 }, { n: 5, rad: 71, y: 27, sp: -0.085, a: 2.2 }, { n: 3, rad: 43, y: 15, sp: 0.14, a: 4.1 }];
    FLOCKS.forEach((f, fi) => { for (let k = 0; k < f.n; k++) {
      const b = new THREE.Group(); b.rotation.order = 'YXZ';
      b.add(new THREE.Mesh(bodyGeo, bodyMat));
      const tail = new THREE.Mesh(tailGeo, wingMat); tail.position.set(0, 0.02, -0.36); b.add(tail);
      const mk = sd => { const sh = new THREE.Group(); sh.position.set(sd * 0.07, 0.06, 0.06); sh.scale.x = sd; const inner = new THREE.Mesh(innerGeo, wingMat); const og = new THREE.Group(); og.position.x = -0.72; og.add(new THREE.Mesh(outerGeo, wingMat)); sh.add(inner, og); b.add(sh); return { sh, og }; };
      const L = mk(1), Rw = mk(-1), side = k % 2 ? 1 : -1, row = Math.ceil(k / 2);
      b.userData = { L, R: Rw, rad: f.rad + side * row * 1.1 + rr(-0.4, 0.4), y: f.y + row * 0.35 + rr(-0.5, 0.5), a: f.a - Math.sign(f.sp) * row * 0.055, sp: f.sp, ph: rand() * 6.283, gl: rand() * 6.283, prev: new V3(), bank: Math.sign(f.sp) };
      b.scale.setScalar(fi === 2 ? 1.0 : 1.15); scene.add(b); birds.push(b);
    } });
    // pollen / lucioles
    const PC = 380, pa = new Float32Array(PC * 3); pollenData = [];
    for (let k = 0; k < PC; k++) { const r = Math.sqrt(rand()) * 36, a = rand() * 6.28, x = Math.cos(a) * r, z = Math.sin(a) * r; pollenData.push({ x, z, y: terrainHeight(x, z) + rr(0.6, 8), ph: rand() * 6.28, sp: rr(0.2, 0.6) }); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
    pollen = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#fff6c6', size: 0.2, map: dotTex, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    pollen.frustumCulled = false; scene.add(pollen);
  }

  setLoad('Formation des nuages…', 92); await tick();
  buildClouds();
  player = makePlayer(); scene.add(player.g);
  initPeche();
  resetPlayer();
  buildMapStatic();
  buildSrNav();
  applyQuality();
  setLoad('Prêt !', 100); await tick();
}

/* ================= JEU ================= */
const P = { pos: new V3(), vel: new V3(), vy: 0, onGround: true, facing: Math.PI, walk: 0, squash: 0 };
let state = 'intro', camYaw = 0, camPitch = 0.4, camDist = 11, camLerp = 1, near = null, jumpQueued = false, warp = null, fov = 55;
const keys = new Set();

function groundAt(x, z){
  const r = Math.hypot(x, z); if (r > edgeR(Math.atan2(z, x)) - 0.25) return null;
  let h = terrainHeight(x, z);
  for (const p of portals) if (Math.hypot(x - p.g.position.x, z - p.g.position.z) < 3.75) h = Math.max(h, p.gy + 0.55);
  return h;
}
function resetPlayer(px = 0, pz = 6.5, face = Math.PI){
  P.pos.set(px, (groundAt(px, pz) ?? 0) + 0.02, pz); P.vel.set(0, 0, 0); P.vy = 0; P.onGround = true; P.facing = face;
  camYaw = face + Math.PI; player.g.scale.setScalar(1);
}
function collide(){
  for (const c of colliders) { const dx = P.pos.x - c.x, dz = P.pos.z - c.z, d = Math.hypot(dx, dz), m = c.r + 0.42; if (d < m && d > 1e-4) { P.pos.x = c.x + dx / d * m; P.pos.z = c.z + dz / d * m; } }
}
const lerpAngle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

// manette (js/commun/manette.js) et choix clavier / manette pour l'affichage des touches
let controle = store.controle === 'manette' ? 'manette' : 'clavier';
const manette = creerManette(() => { if (controle !== 'manette') setControle('manette', true); });
function setControle(c, auto){
  controle = c; store.controle = c; save(); promptKey = '';
  document.querySelectorAll('[data-ctl]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctl === c)));
  document.querySelectorAll('[data-liste]').forEach(l => { l.hidden = l.dataset.liste !== c; });
  if (auto) toast('Manette détectée : les touches affichées sont celles de la manette.');
}
// fenêtre ouverte (pilotée à la croix directionnelle) ou rien
function menuHall(){
  if (!$('#presU').hidden) return { el: $('#presU'), fermer: fermerPres, premier: '#presGo' };
  if (!$('#fin').hidden) return { el: $('#fin'), fermer: fermerFin, premier: '#finNon' };
  if (!$('#recap').hidden) return { el: $('#recap'), premier: '.rc-dl' };
  if (!$('#start').hidden) return { el: $('#start'), premier: '.mode[data-mode]' };
  if (!$('#arrive').hidden) return { el: $('#arrive'), fermer: backToHall };
  for (const id of ['skins', 'inventaire', 'settings']) if (!$('#' + id).hidden) return { el: $('#' + id), fermer: () => ouvrirPanneau(null) };
  return null;
}
function gererManette(dt){
  const menu = menuHall();
  piloterMenu(manette, menu, dt, controle === 'manette');
  if (state === 'play') {
    if (manette.appui(BTN.TRIANGLE)) ouvrirPanneau('inventaire', true);
    if (manette.appui(BTN.OPTIONS)) ouvrirPanneau('settings', true);
  }
  if (menu) return true;
  if (state !== 'play') return false;
  if (manette.appui(BTN.GAUCHE)) changerAmbiance();
  if (manette.appui(BTN.DROITE)) ouvrirPanneau('skins', true);
  if (manette.tenu(BTN.HAUT)) camDist = clamp(camDist - dt * 9, 5, 22);
  if (manette.tenu(BTN.BAS)) camDist = clamp(camDist + dt * 9, 5, 22);
  return false;
}

function updatePlayer(dt, t, menuPad){
  let ix = 0, iy = 0, run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (joy.actif) { ix += joy.x; iy -= joy.y; if (joy.force > 0.92) run = true; } // joystick tactile : à fond, on court
  if (manette.pad && !menuPad) { // stick gauche : marcher · stick droit : caméra · ✕ : agir ou sauter · □ : agir
    ix += manette.axe(0); iy -= manette.axe(1);
    camYaw -= manette.axe(2) * 2.6 * dt; camPitch = clamp(camPitch + manette.axe(3) * 1.8 * dt * (invertY ? -1 : 1), 0.06, 1.25);
    if (manette.tenu(BTN.R1) || manette.tenu(BTN.R2) || manette.tenu(BTN.L3)) run = true;
    if (manette.appui(BTN.CROIX)) { if (!agir(actionCourante())) jumpQueued = true; }
    if (manette.appui(BTN.CARRE)) agir(actionCourante());
  }
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw), rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
  let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const inWater = Math.hypot(P.pos.x - POND.x, P.pos.z - POND.z) < POND.r && terrainHeight(P.pos.x, P.pos.z) < POND.level;
  const spd = (run ? 9.5 : 5.6) * (inWater ? 0.6 : 1);
  const k = 1 - Math.exp(-(P.onGround ? 12 : 3) * dt);
  P.vel.x += (mx * spd - P.vel.x) * k; P.vel.z += (mz * spd - P.vel.z) * k;
  P.pos.x += P.vel.x * dt; P.pos.z += P.vel.z * dt;
  collide();
  if (len > 0.05) P.facing = lerpAngle(P.facing, Math.atan2(mx, mz), 1 - Math.exp(-14 * dt));
  if (jumpQueued && P.onGround) { P.vy = 9.2; P.onGround = false; ajouterStat('sauts'); }
  jumpQueued = false;
  P.vy -= 26 * dt; P.pos.y += P.vy * dt;
  const g = groundAt(P.pos.x, P.pos.z);
  if (g !== null && P.pos.y <= g && P.pos.y > g - 1.6) { if (!P.onGround && P.vy < -12) P.squash = 1; P.pos.y = g; P.vy = 0; P.onGround = true; }
  else if (g !== null && P.onGround && P.vy <= 0 && P.pos.y - g < 0.4) { P.pos.y = g; P.vy = 0; }
  else P.onGround = false;
  if (P.pos.y < -58) { resetPlayer(); toast('Oups, tu es tombé dans les nuages ! Retour au centre de l’île.'); }
  // animation du perso
  const sp = Math.hypot(P.vel.x, P.vel.z);
  P.walk += dt * sp * 2.4; P.squash = Math.max(0, P.squash - dt * 4);
  const bob = P.onGround ? Math.abs(Math.sin(P.walk)) * Math.min(1, sp / 5) * 0.12 : 0;
  player.g.position.copy(P.pos);
  player.g.rotation.y = P.facing;
  player.model.position.y = bob;
  player.model.scale.set(1 + P.squash * 0.18, 1 - P.squash * 0.22 + (P.onGround ? 0 : 0.05), 1 + P.squash * 0.18);
  player.fl.position.z = 0.04 + Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4);
  player.fr.position.z = 0.04 - Math.sin(P.walk) * 0.22 * Math.min(1, sp / 4);
  player.tail.rotation.x = -0.25 - Math.min(1.1, sp * 0.12) + Math.sin(t * 9) * 0.08 * Math.min(1, sp / 3);
  player.headG.rotation.z = Math.sin(P.walk * 0.5) * 0.05 * Math.min(1, sp / 4);
  player.sprout.rotation.z = 0.5 + Math.sin(t * 3 + P.walk) * 0.25;
  // portail proche / traversée
  near = null;
  for (const p of portals) {
    const d = Math.hypot(P.pos.x - p.g.position.x, P.pos.z - p.g.position.z);
    if (d < 5.2 && (!near || d < near.d)) near = { i: p.i, d };
    if (d < 3.2) { const l = p.g.worldToLocal(tmpV.copy(P.pos).setY(P.pos.y + 1)); if (Math.abs(l.z) < 0.45 && Math.hypot(l.x, l.y - p.ringY) < 2.25) { enterPortal(p.i); break; } }
  }
}

function enterPortal(i){
  ajouterStat('portails');
  if (peche.etat !== 'rangee') { peche.etat = 'rangee'; peche.rodBar.visible = true; peche.held.visible = false; peche.bob.visible = false; peche.ligne.visible = false; setOutil('canne', false); } // la canne reste sur l'île
  if (state !== 'play') return;
  const p = portals[i]; state = 'warp'; near = null; showPrompt(null);
  warp = { p, t: 0, from: P.pos.clone(), to: p.g.localToWorld(new V3(0, p.ringY - 1, 0)), done: false };
  $('#warp').style.setProperty('--c', p.couleur);
  store.dernier = p.slug; save(); entrerUnivers(p.slug, mode || 'guide', densite);
  window.dispatchEvent(new CustomEvent('multivers:portail', { detail: { slug: p.slug, nom: p.nom, mode, densite } }));
}
function updateWarp(dt){
  const w = warp; w.t += dt;
  const k = Math.min(1, w.t / 1.25), e = k * k * (3 - 2 * k);
  player.g.position.lerpVectors(w.from, w.to, e);
  player.g.rotation.y += dt * 14 * e;
  player.g.scale.setScalar(Math.max(0.05, 1 - e * 0.95));
  w.p.vort.material.uniforms.uBoost.value = e;
  fov = reduceMotion ? 55 : 55 + e * 30;
  if (w.t > 0.55) $('#warp').classList.add('on');
  if (w.t > 1.45 && !w.done) {
    w.done = true;
    const page = CONFIG.pages[w.p.slug];
    if (page) { const pc = loadParcours(); location.href = `${page}?mode=${mode || 'guide'}&densite=${densite}&entree=${encodeURIComponent(pc ? pc.entree : w.p.slug)}`; return; }
    if (CONFIG.redirection) { location.href = CONFIG.url(w.p.slug, mode || 'guide', densite); return; }
    state = 'arrive';
    $('#arrive').style.setProperty('--c', w.p.couleur);
    $('#arriveT').textContent = w.p.nom;
    $('#arriveTxt').textContent = `${w.p.sous}. La scène de cet univers se chargera ici avec ${densite === 'riche' ? '5 anecdotes' : '3 anecdotes'}. ${mode === 'exploration' ? 'Mode exploration : à chaque objet-portail, tu choisiras entre 2 univers.' : 'Mode guidé : le multivers choisira la suite de ton voyage pour toi.'}`;
    $('#arrive').hidden = false; $('#btnBack').focus();
  }
}
function backToHall(){
  const p = warp ? warp.p : portals[0];
  $('#arrive').hidden = true; $('#warp').classList.remove('on');
  p.vort.material.uniforms.uBoost.value = 0;
  const ux = -p.g.position.x / PR, uz = -p.g.position.z / PR;
  resetPlayer(p.g.position.x + ux * 6.2, p.g.position.z + uz * 6.2, Math.atan2(ux, uz));
  camera.position.set(P.pos.x - ux * 3, P.pos.y + 5, P.pos.z - uz * 3);
  fov = 55; warp = null; state = 'play'; camLerp = 2; $('#c').focus();
}

function updateCamera(dt, t){
  if (state === 'intro') {
    const a = t * 0.05;
    camera.position.set(Math.cos(a) * 84, 30 + Math.sin(t * 0.17) * 5, Math.sin(a) * 84);
    lookCur.set(0, -4, 0); camera.lookAt(lookCur);
    if (innerWidth > 900) camera.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.2, 0, innerWidth, innerHeight); else camera.clearViewOffset();
  } else {
    if (camera.view && camera.view.enabled) camera.clearViewOffset();
    const tg = tmpV2.copy(state === 'warp' ? warp.from : P.pos); tg.y += 1.5;
    const cp = Math.cos(camPitch);
    desired.set(tg.x + Math.sin(camYaw) * cp * camDist, tg.y + Math.sin(camPitch) * camDist + 0.4, tg.z + Math.cos(camYaw) * cp * camDist);
    const gh = groundAt(desired.x, desired.z); if (gh !== null) desired.y = Math.max(desired.y, gh + 0.9);
    camLerp = Math.min(8, camLerp + dt * 4);
    camera.position.lerp(desired, 1 - Math.exp(-camLerp * dt));
    lookCur.lerp(tg, 1 - Math.exp(-(camLerp + 3) * dt));
    camera.lookAt(lookCur);
  }
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov += (fov - camera.fov) * (1 - Math.exp(-6 * dt)); camera.updateProjectionMatrix(); }
  sky.position.copy(camera.position); stars.position.copy(camera.position);
}
const desired = new V3(), lookCur = new V3(0, -4, 0);

function updateAmb(dt){
  const k = 1 - Math.exp(-2.2 * dt);
  for (const c of ['top','mid','bot','fog','sun','hs','hg','ct','cb']) ambCur[c].lerp(ambTgt[c], k);
  for (const n of ['sunI','hI','exp','stars','ce','sg']) ambCur[n] += (ambTgt[n] - ambCur[n]) * k;
  skyMat.uniforms.top.value.copy(ambCur.top); skyMat.uniforms.mid.value.copy(ambCur.mid); skyMat.uniforms.bot.value.copy(ambCur.bot); skyMat.uniforms.sunGain.value = ambCur.sg;
  scene.fog.color.copy(ambCur.fog); sun.color.copy(ambCur.sun); sun.intensity = ambCur.sunI;
  hemi.color.copy(ambCur.hs); hemi.groundColor.copy(ambCur.hg); hemi.intensity = ambCur.hI;
  renderer.toneMappingExposure = ambCur.exp; starMat.opacity = ambCur.stars;
  const sf = ambCur.sunI / 3.1;
  cloudU.uTop.value.copy(ambCur.ct); cloudU.uBot.value.copy(ambCur.cb); cloudU.uSunC.value.copy(ambCur.sun).multiplyScalar(sf); cloudU.uFogC.value.copy(ambCur.fog);
  foliageU.uSunCol.value.copy(ambCur.sun).multiplyScalar(sf);
  rimU.c.value.copy(ambCur.hs); rimU.k.value = 0.32 + 0.25 * ambCur.stars;
}

function updateWorld(dt, t){
  const m = reduceMotion ? 0.3 : 1, tm = t * m;
  const o = { t: tm, dt };
  for (const f of anims) f(o);
  updateClouds(dt, t);
  for (const p of portals) {
    p.runes.children.forEach((r, k) => { const a = tm * 0.8 + k / 5 * Math.PI * 2; r.position.set(Math.cos(a) * 3.35, Math.sin(a) * 3.35, 0); r.rotation.y = tm * 2 + k; });
    p.light.intensity = 40 + Math.sin(t * 3 + p.i) * 8;
    const pa = p.pts.geometry.attributes.position.array, bo = 1 + p.vort.material.uniforms.uBoost.value * 3;
    p.pdata.forEach((d, k) => {
      d.r -= dt * d.s * (0.45 + 1.5 / (d.r + 0.4)) * m * bo; d.a += dt * (0.7 + 2.2 / (d.r + 0.3)) * m * bo;
      if (d.r < 0.12) { d.r = rr(3.0, 4.8); d.a = rand() * 6.28; d.z = rr(-1.2, 1.2); }
      pa[k * 3] = Math.cos(d.a) * d.r; pa[k * 3 + 1] = p.ringY + Math.sin(d.a) * d.r; pa[k * 3 + 2] = d.z * Math.min(1, d.r / 2.4); });
    p.runeFloor.rotation.z += dt * 0.12 * m; p.runeFloor.material.opacity = 0.75 + Math.sin(t * 2 + p.i) * 0.2;
    p.vort.worldToLocal(p.vort.material.uniforms.uCamL.value.copy(camera.position));
    p.pts.geometry.attributes.position.needsUpdate = true;
    const d = camera.position.distanceTo(p.g.position); p.label.material.opacity = clamp(1.6 - d / 80, 0.6, 1);
  }
  crystal.rotation.y = tm * 0.6; crystal.position.y = crystal.userData.y + Math.sin(tm * 1.4) * 0.25;
  shards.rotation.y = -tm * 0.45; shards.children.forEach((s, k) => { const d = s.userData; s.position.set(Math.cos(d.a) * d.r, d.h + Math.sin(tm * 1.6 + k * 1.3) * 0.3, Math.sin(d.a) * d.r); s.rotation.y = tm * d.sp; });
  { const cu = crystal.userData; cu.inner.rotation.y = -tm * 1.4; cu.runes.rotation.z += dt * 0.1 * m; cu.light.intensity = 24 + Math.sin(tm * 2.1) * 4;
    const ra = cu.rise.geometry.attributes.position;
    cu.rise.userData.d.forEach((d, k) => { d.y += dt * d.s * 0.9 * m; d.a += dt * 0.8 * m; if (d.y > 4.6) { d.y = 0; d.r = rr(0.3, 1.5); } const rr2 = d.r * (1 - d.y / 5.5); ra.setXYZ(k, Math.cos(d.a) * rr2, d.y, Math.sin(d.a) * rr2); });
    ra.needsUpdate = true; }
  foliageU.uSunView.value.copy(sunDir).transformDirection(camera.matrixWorldInverse);
  for (const v of vines) { v.rotation.x = Math.sin(tm * 0.9 + v.userData.ph) * 0.07; v.rotation.z = Math.cos(tm * 0.7 + v.userData.ph) * 0.07; }
  for (const f of floaters) { f.position.y = f.userData.y + Math.sin(tm * 0.5 + f.userData.ph) * f.userData.amp; if (f.userData.rs) f.rotation.y += f.userData.rs * dt * m; }
  for (const b of birds) {
    const u = b.userData; u.prev.copy(b.position); u.a += u.sp * dt * m;
    // battements par séries, puis planés
    const flapMix = smooth(0.25, 0.65, 0.5 + 0.5 * Math.sin(t * 0.45 * m + u.gl)), amp = 0.12 + 0.62 * flapMix, ph = t * (7.5 + flapMix * 2) * m + u.ph;
    const fl = Math.sin(ph) * amp, fo = Math.sin(ph - 0.7) * amp * 0.7;
    b.position.set(Math.cos(u.a) * u.rad, u.y + Math.sin(tm * 0.6 + u.ph) * 1.4 - Math.cos(ph) * 0.06 * amp, Math.sin(u.a) * u.rad);
    const vx = b.position.x - u.prev.x, vy = b.position.y - u.prev.y, vz = b.position.z - u.prev.z, hv = Math.hypot(vx, vz);
    if (hv > 1e-5) b.rotation.set(-Math.atan2(vy, hv) * 0.8, Math.atan2(vx, vz), u.bank * (0.32 + 0.08 * Math.sin(t * 0.7 + u.ph)));
    u.L.sh.rotation.z = -(fl + 0.1); u.R.sh.rotation.z = fl + 0.1; const ob = -fo + (1 - flapMix) * 0.06; u.L.og.rotation.z = ob; u.R.og.rotation.z = ob;
  }
  const pa = pollen.geometry.attributes.position.array;
  pollenData.forEach((d, k) => { pa[k * 3] = d.x + Math.sin(tm * d.sp + d.ph) * 1.4; pa[k * 3 + 1] = d.y + Math.sin(tm * d.sp * 1.7 + d.ph) * 0.8; pa[k * 3 + 2] = d.z + Math.cos(tm * d.sp + d.ph) * 1.4; });
  pollen.geometry.attributes.position.needsUpdate = true;
  pollen.material.size = 0.2 + ambCur.stars * 0.12;
  if (waterNormal) { waterNormal.offset.x += dt * 0.025 * m; waterNormal.offset.y += dt * 0.017 * m; }
  const ma = mist.geometry.attributes.position.array, ex = mist.userData.ex;
  mistData.forEach((d, k) => { d.life -= dt; if (d.life <= 0) { d.life = rr(1.2, 2.4); d.x = ex + rr(0, 1.5); d.y = streamWS(1) + rr(-0.4, 0.1); d.z = rr(-2.6, 2.6); d.vx = rr(0.6, 1.6); d.vy = rr(-0.6, 0.6); d.vz = rr(-0.5, 0.5); }
    d.vy -= 3 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; ma[k * 3] = d.x; ma[k * 3 + 1] = d.y; ma[k * 3 + 2] = d.z; });
  mist.geometry.attributes.position.needsUpdate = true;
}

/* ================= PÊCHE ================= */
// la canne est dans le tonneau au bord du lac : on la prend (E), on lance depuis la rive, on attend que ça morde et on ferre vite
const peche = { etat: 'rangee', t: 0, rodBar: null, bx: 0, bz: 0, held: null, bob: null, ligne: null, ronds: [], poisson: null, cible: new V3(), depart: new V3(), prise: null };
const PRISES = ['Un petit poisson argenté… tu le relâches.', 'Une vieille botte ! Tu la remets à l’eau.', 'Une algue toute molle. Raté !', 'Un poisson-lune minuscule. Il repart en nageant.'];
function makeCanne(){
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.42, 10), new THREE.MeshStandardMaterial({ color: '#c49a6c', roughness: 0.9 }), { y: 0.2, cast: false }));
  const reel = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 14), new THREE.MeshStandardMaterial({ color: '#9aa3ad', metalness: 0.8, roughness: 0.35 }), { x: 0.06, y: 0.38, cast: false }); reel.rotation.z = Math.PI / 2; g.add(reel);
  g.add(mesh(new THREE.CylinderGeometry(0.009, 0.026, 2.2, 8), new THREE.MeshStandardMaterial({ color: '#d9b66a', roughness: 0.6 }), { y: 1.5, cast: false }));
  g.userData.tip = new V3(0, 2.6, 0);
  return g;
}
function makeBouchon(){
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(0.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e8352f', roughness: 0.4 }), { cast: false }));
  g.add(mesh(new THREE.SphereGeometry(0.13, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#f5f5f5', roughness: 0.4 }), { cast: false }));
  return g;
}
function makePoisson(argent){ // poisson tout en cubes : l'objet venu de Minecraft
  const g = new THREE.Group(), m = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, flatShading: true });
  const B = argent ? ['#c9d3dc', '#e8eef3', '#8fa0ad'] : ['#b59a73', '#dccaa6', '#7a5f40'];
  g.add(mesh(new THREE.BoxGeometry(0.16, 0.2, 0.42), m(B[0]), { cast: false }));
  g.add(mesh(new THREE.BoxGeometry(0.165, 0.07, 0.36), m(B[1]), { y: -0.07, cast: false }));
  g.add(mesh(new THREE.BoxGeometry(0.06, 0.2, 0.12), m(B[2]), { z: -0.27, cast: false }));
  g.add(mesh(new THREE.BoxGeometry(0.04, 0.08, 0.16), m(B[2]), { y: 0.13, z: -0.02, cast: false }));
  for (const sd of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.02, 0.045, 0.045), m('#1b1b1b'), { x: sd * 0.083, y: 0.03, z: 0.15, cast: false }));
  return g;
}
function initPeche(){
  peche.held = makeCanne(); peche.held.visible = false; peche.held.position.set(-0.5, 0.62, 0.12); peche.held.rotation.set(0.75, 0, 0.12); player.g.add(peche.held);
  peche.bob = makeBouchon(); peche.bob.visible = false; scene.add(peche.bob);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 3), 3));
  peche.ligne = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: '#f4f4f4', transparent: true, opacity: 0.85 })); peche.ligne.frustumCulled = false; peche.ligne.visible = false; scene.add(peche.ligne);
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); r.userData.t = 9; r.renderOrder = 2; scene.add(r); peche.ronds.push(r); }
  peche.poisson = new THREE.Group(); peche.poisson.visible = false; scene.add(peche.poisson);
  if (lireInventaire().outils.canne) setOutil('canne', false); // la canne repart toujours du tonneau
}
const tipPos = new V3();
function rond(x, z, s = 1){ const r = peche.ronds.find(q => q.userData.t > 1) || peche.ronds[0]; r.position.set(x, POND.level + 0.03, z); r.userData.t = 0; r.userData.s = s; }
const presDuLac = (x, z) => pondQ(x, z) < 1.6;
function cibleLancer(){
  const f = P.facing; // loin devant, un peu du côté de la canne pour que le bouchon reste visible derrière le perso
  let x = P.pos.x + Math.sin(f) * 5.5 - Math.cos(f) * 0.7, z = P.pos.z + Math.cos(f) * 5.5 + Math.sin(f) * 0.7;
  for (let k = 0; k < 24 && pondQ(x, z) > 0.75; k++) { x += (POND.x - x) * 0.15; z += (POND.z - z) * 0.15; }
  return peche.cible.set(x, POND.level + 0.02, z);
}
function actionPeche(){
  const e = peche.etat, dB = Math.hypot(P.pos.x - peche.bx, P.pos.z - peche.bz);
  if (e === 'touche') return { id: 'pe-ferrer', txt: 'Ça mord ! Appuie vite pour ferrer', prio: true, fn: ferrer, c: '#ffd23a' };
  if (e === 'rangee') return dB < 2.4 ? { id: 'pe-prendre', txt: 'prendre la canne à pêche', fn: prendreCanne, c: '#d9b66a' } : null;
  if (e === 'equipee') {
    if (dB < 2.4) return { id: 'pe-ranger', txt: 'ranger la canne dans le tonneau', fn: rangerCanne, c: '#d9b66a' };
    return presDuLac(P.pos.x, P.pos.z) ? { id: 'pe-lancer', txt: 'lancer la ligne', fn: lancerLigne, c: '#43b8ff' } : null;
  }
  if (e === 'attente') return { id: 'pe-remonter', txt: 'remonter la ligne', fn: () => remonter(), c: '#43b8ff' };
  return null;
}
function prendreCanne(){ peche.etat = 'equipee'; peche.rodBar.visible = false; peche.held.visible = true; setOutil('canne', true); Sons.joue('prise', { vol: 0.35 }); toast('Canne à pêche récupérée ! Va au bord du lac et appuie sur E pour lancer.'); }
function rangerCanne(){ peche.etat = 'rangee'; peche.rodBar.visible = true; peche.held.visible = false; setOutil('canne', false); toast('La canne retourne dans le tonneau.'); }
function lancerLigne(){
  const c = cibleLancer(); P.facing = Math.atan2(c.x - P.pos.x, c.z - P.pos.z); player.g.rotation.y = P.facing;
  peche.etat = 'lancer'; peche.t = 0; peche.held.updateWorldMatrix(true, false); peche.depart.copy(peche.held.localToWorld(tipPos.copy(peche.held.userData.tip)));
  peche.bob.visible = true; peche.ligne.visible = true; Sons.joue('lancer', { vol: 0.6 });
}
function remonter(msg){ peche.etat = 'remonte'; peche.t = 0; peche.depart.copy(peche.bob.position); if (msg) toast(msg); }
function ferrer(){
  peche.etat = 'prise'; peche.t = 0; ajouterStat('peche'); const nouveau = !possede('poisson-cubique');
  peche.poisson.clear(); peche.poisson.add(makePoisson(!nouveau)); peche.poisson.visible = true; peche.poisson.position.copy(peche.bob.position);
  peche.prise = nouveau ? 'objet' : PRISES[Math.floor(Math.random() * PRISES.length)];
  peche.bob.visible = false; rond(peche.cible.x, peche.cible.z, 1.4); Sons.joue('plouf', { vol: 0.8 });
}
function updatePeche(dt, t){
  if (!peche.held) return;
  const e = peche.etat;
  if (peche.held.visible) { // canne tenue : coup de lancer, petits tremblements quand ça mord
    let rx = 0.75; // > 0 : la canne penche vers l'avant
    if (e === 'lancer') { const k = peche.t / 0.55; rx = k < 0.35 ? 0.75 - (k / 0.35) * 1.2 : -0.45 + Math.min(1, (k - 0.35) / 0.3) * 1.55; }
    else if (e === 'attente') rx = 1.05 + Math.sin(t * 1.7) * 0.02;
    else if (e === 'touche') rx = 1.15 + Math.sin(t * 40) * 0.06;
    else if (e === 'prise' || e === 'remonte') rx = 0.35;
    peche.held.rotation.x += (rx - peche.held.rotation.x) * Math.min(1, dt * (e === 'lancer' ? 30 : 10));
  }
  peche.held.updateWorldMatrix(true, false); const tip = peche.held.localToWorld(tipPos.copy(peche.held.userData.tip));
  if (e === 'lancer') {
    peche.t += dt; const k = Math.min(1, Math.max(0, (peche.t - 0.2) / 0.5));
    if (peche.t < 0.2) peche.bob.position.copy(tip); else { peche.bob.position.lerpVectors(peche.depart, peche.cible, k); peche.bob.position.y += Math.sin(k * Math.PI) * 2.2; }
    if (k >= 1) { peche.etat = 'attente'; peche.t = 2.5 + Math.random() * 4; rond(peche.cible.x, peche.cible.z); Sons.joue('plouf', { vol: 0.7 }); }
  } else if (e === 'attente') {
    peche.t -= dt; peche.bob.position.set(peche.cible.x, POND.level + 0.02 + Math.sin(t * 2.4) * 0.025, peche.cible.z);
    if (Math.random() < dt * 0.5) rond(peche.cible.x, peche.cible.z, 0.45);
    if (peche.t <= 0) { peche.etat = 'touche'; peche.t = 1.35; Sons.joue('touche'); rond(peche.cible.x, peche.cible.z, 1); }
    else if (Math.hypot(P.pos.x - peche.cible.x, P.pos.z - peche.cible.z) > 8) remonter('Tu t’es trop éloigné : la ligne est remontée.');
  } else if (e === 'touche') {
    peche.t -= dt; peche.bob.position.set(peche.cible.x, POND.level - 0.09 + Math.sin(t * 30) * 0.04, peche.cible.z);
    if (Math.random() < dt * 6) rond(peche.cible.x, peche.cible.z, 0.6);
    if (peche.t <= 0) remonter('Trop tard, il s’est échappé ! Relance la ligne.');
  } else if (e === 'remonte') {
    peche.t += dt; const k = Math.min(1, peche.t / 0.35); peche.bob.position.lerpVectors(peche.depart, tip, k); peche.bob.position.y += Math.sin(k * Math.PI) * 0.6;
    if (k >= 1) { peche.etat = 'equipee'; peche.bob.visible = false; peche.ligne.visible = false; }
  } else if (e === 'prise') {
    peche.t += dt; const k = Math.min(1, peche.t / 0.9), f = peche.poisson;
    tmpV2.set(P.pos.x, P.pos.y + 1.7, P.pos.z); f.position.lerpVectors(peche.cible, tmpV2, k); f.position.y += Math.sin(k * Math.PI) * 2.4;
    f.rotation.set(Math.sin(t * 18) * 0.4, t * 6, 0); f.scale.setScalar(k < 0.85 ? 1.7 : 1.7 * (1 - (k - 0.85) / 0.15) + 0.01);
    if (k >= 1) {
      f.visible = false; peche.etat = 'equipee'; peche.ligne.visible = false;
      if (peche.prise === 'objet') { if (ajouterObjet('poisson-cubique')) { Sons.joue('prise'); const c = compte(); toast(`Nouvel objet à collectionner : le Poisson en blocs, venu de Minecraft ! (${c.n} / ${c.total})`); } }
      else { Sons.joue('prise', { vol: 0.3 }); toast(peche.prise); }
    }
  }
  if (peche.ligne.visible) { // ligne molle entre le bout de la canne et le bouchon
    const a = peche.ligne.geometry.attributes.position, b = peche.bob.position, sag = e === 'attente' ? 0.55 : e === 'touche' ? 0.08 : 0.3;
    for (let i = 0; i < 16; i++) { const k = i / 15; a.setXYZ(i, tip.x + (b.x - tip.x) * k, tip.y + (b.y - tip.y) * k - Math.sin(k * Math.PI) * sag, tip.z + (b.z - tip.z) * k); }
    a.needsUpdate = true;
  }
  for (const r of peche.ronds) { if (r.userData.t > 1) { r.material.opacity = 0; continue; } r.userData.t += dt * 0.9; const k = r.userData.t; r.scale.setScalar((0.15 + k * 0.9) * (r.userData.s || 1)); r.material.opacity = (1 - k) * 0.7; }
}

/* ================= INTERFACE ================= */
let promptKey = '';
function actionCourante(){
  if (state !== 'play') return null;
  const pa = actionPeche();
  if (pa && pa.prio) return pa;
  const ps = panneauxU.find(s => Math.hypot(P.pos.x - s.at.x, P.pos.z - s.at.z) < 2.1);
  if (ps) { const pp = portals[ps.i]; return { id: 's' + ps.i, txt: `lire la présentation de <b>${pp.nom}</b>`, c: pp.couleur, fn: () => presenter(ps.i) }; }
  if (near) return { id: 'p' + near.i, portail: near.i };
  return pa;
}
function agir(a){ if (!a) return false; if (a.portail !== undefined) enterPortal(a.portail); else a.fn(); promptKey = ''; return true; }
function showPrompt(a){
  const padOn = controle === 'manette', el = $('#prompt'); const key = a ? a.id + (padOn ? 'g' : 'k') : '';
  if (key === promptKey) return; promptKey = key;
  if (!key) { el.classList.remove('on'); return; }
  if (a.portail !== undefined) {
    const p = portals[a.portail]; el.style.setProperty('--c', p.couleur);
    el.innerHTML = `<span class="dot"></span><span>${padOn ? G.croix : '<span class="k">Entrée</span>'} ou traverse le portail pour entrer dans <b>${p.nom}</b></span>`;
  } else { el.style.setProperty('--c', a.c || '#7fd0ff'); el.innerHTML = `<span class="dot"></span><span>${padOn ? G.croix : '<span class="k">E</span>'} ${a.txt}</span>`; }
  el.classList.add('on');
}
let toastTimer;
function toast(txt){ const el = $('#toast'); el.textContent = txt; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 3400); }

const mapCv = $('#map'), mctx = mapCv.getContext('2d'), mapStatic = document.createElement('canvas');
const MS = 336, MC = MS / 2, SC = (MC - 8) / 45;
const toM = (x, z) => [MC + x * SC, MC + z * SC];
function buildMapStatic(){
  mapStatic.width = mapStatic.height = MS; const c = mapStatic.getContext('2d');
  c.beginPath(); ERS.forEach((er, j) => { const a = j / SEG * Math.PI * 2; const [x, y] = toM(Math.cos(a) * er, Math.sin(a) * er); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
  c.fillStyle = '#5fbf4a'; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke();
  c.strokeStyle = '#efe0b4'; c.lineCap = 'round'; c.lineWidth = 2.4 * SC;
  c.beginPath(); c.arc(MC, MC, PR * SC, 0, Math.PI * 2); c.stroke();
  for (const p of PORT) { c.beginPath(); c.moveTo(MC, MC); c.lineTo(...toM(p.x, p.z)); c.stroke(); }
  c.fillStyle = '#f3ecd9'; c.beginPath(); c.arc(MC, MC, 7 * SC, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#43b8ff'; c.beginPath(); c.ellipse(...toM(POND.x, POND.z), POND.r / POND.kx * SC, POND.r * SC, 0, 0, Math.PI * 2); c.fill(); { const [ax, ay] = toM(POND.xc - 0.5, POND.z - 2.2); c.fillRect(ax, ay, (edgeR(0) - POND.xc + 0.5) * SC, 4.4 * SC); }
  c.fillStyle = '#2f7f34'; for (const t of trees) if (Math.hypot(t.position.x, t.position.z) < 45) { c.beginPath(); c.arc(...toM(t.position.x, t.position.z), 1.3 * SC, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = '#7fe0ff'; c.beginPath(); c.arc(MC, MC, 1.6 * SC, 0, Math.PI * 2); c.fill();
}
function drawMap(){
  const c = mctx; c.clearRect(0, 0, MS, MS);
  c.save(); c.beginPath(); c.arc(MC, MC, MC - 2, 0, Math.PI * 2); c.clip();
  c.fillStyle = 'rgba(170,215,255,.28)'; c.fillRect(0, 0, MS, MS);
  c.drawImage(mapStatic, 0, 0);
  for (const p of portals) { const [x, y] = toM(p.g.position.x, p.g.position.z), on = near && near.i === p.i;
    c.beginPath(); c.arc(x, y, on ? 15 : 11, 0, Math.PI * 2); c.fillStyle = p.couleur; c.fill(); c.lineWidth = on ? 4 : 3; c.strokeStyle = '#fff'; c.stroke(); }
  if (state !== 'intro') {
    const [px, py] = toM(P.pos.x, P.pos.z);
    c.save(); c.translate(px, py); c.rotate(-camYaw + Math.PI);
    const gr = c.createRadialGradient(0, 0, 0, 0, 0, 70); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gr; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 70, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5); c.closePath(); c.fill(); c.restore();
    c.save(); c.translate(px, py); c.rotate(-P.facing);
    c.beginPath(); c.moveTo(0, 15); c.lineTo(-10, -9); c.lineTo(0, -4); c.lineTo(10, -9); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#0c3a6c'; c.stroke(); c.restore();
  }
  c.restore();
}
function buildSrNav(){
  const nav = $('#srnav');
  nav.innerHTML = UNIVERS.map((u, i) => `<button class="btn" data-i="${i}">Entrer dans ${u.nom}</button>`).join('');
  nav.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || state === 'warp' || state === 'arrive') return;
    if (state === 'intro') { startGame(); if (state === 'intro') return; }
    const p = portals[+b.dataset.i]; const ux = -p.g.position.x / PR, uz = -p.g.position.z / PR;
    resetPlayer(p.g.position.x + ux * 4.5, p.g.position.z + uz * 4.5, Math.atan2(-ux, -uz)); enterPortal(p.i); });
}
function publishState(){
  window.MULTIVERS = { mode, densite, ambiance: ambKey };
  $('#brandSub').textContent = (mode ? MODES[mode] : 'Hall des portails') + ' · ' + (densite === 'riche' ? 'beaucoup d\u2019anecdotes' : 'peu d\u2019anecdotes');
  document.querySelectorAll('[data-mode-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modeSet === mode)));
  document.querySelectorAll('[data-dens]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dens === densite)));
  window.dispatchEvent(new CustomEvent('multivers:reglages', { detail: { ...window.MULTIVERS } }));
}
let densChoisie = false; // le nombre d'anecdotes se choisit aussi à chaque lancement
function majDepart(){
  const ok = !!mode && densChoisie; $('#btnPlay').disabled = !ok;
  const h = $('#modeHint'); h.classList.remove('warn');
  h.textContent = !mode && !densChoisie ? 'Choisis ton mode et la quantité d’anecdotes pour commencer.' : !mode ? 'Choisis encore ton mode de voyage.' : !densChoisie ? 'Choisis encore combien d’anecdotes tu veux.'
    : MODES[mode] + ' · ' + (densite === 'riche' ? 'beaucoup' : 'peu') + ' d’anecdotes. Tout reste modifiable dans les réglages.';
}
function chooseMode(m){
  mode = m; store.mode = m; save();
  document.querySelectorAll('.mode[data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.mode === m)));
  majDepart(); publishState();
}
function chooseDens(d){
  densite = d === 'riche' ? 'riche' : 'essentiel'; densChoisie = true; store.densite = densite; save();
  document.querySelectorAll('[data-dens-start]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.densStart === densite)));
  majDepart(); publishState();
}
function startGame(){
  if (state !== 'intro') return;
  if (!mode || !densChoisie) { const h = $('#modeHint'); h.textContent = !mode ? 'Choisis d\u2019abord ton mode de voyage pour entrer dans le multivers.' : 'Choisis d\u2019abord combien d\u2019anecdotes tu veux.'; h.classList.add('warn'); document.querySelector(!mode ? '.mode[data-mode]' : '[data-dens-start]').focus(); return; }
  state = 'play'; camLerp = 0.7; document.body.classList.remove('intro'); $('#start').hidden = true; $('#c').focus();
  // Nouveau parcours (pas un retour d'univers) : il est créé dans la base si l'API répond (RG01)
  if (!loadParcours()) creerParcoursApi(mode, densite, { ambiance: ambKey, graphismes: quality, sons: !!store.sons, animations_reduites: !!store.reduce, camera_inversee: !!store.invert, contraste: !!store.contraste, langue: store.langue === 'en' ? 'en' : 'fr', skin: (({ corps, couleur, sac, chapeau }) => [corps, couleur, sac, chapeau].join('/'))(lireSkin()).slice(0, 40) });
  if (!store.vu) { setTimeout(() => toast('Approche-toi d’un portail et traverse-le pour choisir ton univers d’entrée.'), 1600); store.vu = 1; save(); }
}
function applyQuality(){
  const hi = quality === 'qualite';
  renderer.setPixelRatio(pixelRatio()); renderer.setSize(innerWidth, innerHeight);
  if (hi) { ensureComposer(); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight); }
  sun.castShadow = hi && !PERF; useBloom = hi;
  if (grass) grass.count = hi ? grass.userData.max : Math.floor(grass.userData.max * (quality === 'equilibre' ? 0.3 : 0.12));
  if (clouds) sortClouds();
  document.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === quality)));
}

/* ---------- événements ---------- */
const GAME_CODES = new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight']);
addEventListener('keydown', e => {
  const tag = document.activeElement && document.activeElement.tagName;
  const uiFocus = tag === 'BUTTON' || tag === 'INPUT';
  if (e.code === 'Escape' && !$('#presU').hidden) { fermerPres(); return; }
  if (e.code === 'Escape') { if (state === 'fin') { if (!$('#fin').hidden) fermerFin(); return; } ouvrirPanneau(null); if (state === 'arrive') backToHall(); return; }
  if (state === 'intro' && (e.code === 'Enter' || e.code === 'Space') && !uiFocus) { e.preventDefault(); startGame(); return; }
  if (state !== 'play') return;
  if (uiFocus && (e.code === 'Enter' || e.code === 'Space')) return;
  if (GAME_CODES.has(e.code)) { e.preventDefault(); keys.add(e.code); }
  if (e.code === 'Space' && !e.repeat) jumpQueued = true;
  if ((e.code === 'Enter' || e.code === 'KeyE') && !e.repeat) { const a = actionCourante(); if (a) { e.preventDefault(); agir(a); } }
  if (e.code === 'KeyI' && !e.repeat && state === 'play') ouvrirInventaire();
  if (e.code === 'KeyH' && !e.repeat) reduireTouches();
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
// tactile (téléphone, tablette) : joystick à gauche pour marcher, Sauter et Agir à droite ; glisser le doigt ailleurs tourne la caméra
const joy = creerJoystick($('#joy'), $('#joyK'));
$('#tJump').addEventListener('click', () => { if (state === 'play') jumpQueued = true; });
$('#tAct').addEventListener('click', () => { if (state === 'play' && !agir(actionCourante())) toast('Approche-toi d’un portail, d’un panneau ou du lac pour agir.'); });
const cv = $('#c'); let drag = null;
cv.addEventListener('pointerdown', e => { if (state !== 'play') return; drag = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (err) {} cv.focus(); });
cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
  camYaw -= dx * 0.0055; camPitch = clamp(camPitch + dy * 0.004 * (invertY ? -1 : 1), 0.06, 1.25); });
const endDrag = () => { drag = null; };
// clic (sans glisser) sur un panneau de présentation
{ let d0 = null; const rc = new THREE.Raycaster(), ndc = new THREE.Vector2();
  cv.addEventListener('pointerdown', e => { d0 = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener('pointerup', e => { if (!d0 || state !== 'play' || Math.hypot(e.clientX - d0.x, e.clientY - d0.y) > 6) return; d0 = null;
    const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); rc.setFromCamera(ndc, camera);
    const h = rc.intersectObjects(panneauxU.map(s => s.g), true)[0]; if (h) { const s = panneauxU.find(s => { let o = h.object; while (o) { if (o === s.g) return true; o = o.parent; } return false; }); if (s) presenter(s.i); } });
  cv.addEventListener('pointermove', e => { if (state !== 'play' || drag) return; const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); rc.setFromCamera(ndc, camera); cv.style.cursor = rc.intersectObjects(panneauxU.map(s => s.g), true).length ? 'pointer' : ''; }); }
// présentation d'un univers (panneau devant son portail)
function presenter(i){
  if (state !== 'play') return;
  const p = portals[i], info = INFOS.find(u => u.slug === p.slug) || {}, n = (TOUTES[p.slug] || []).length, pc = pourcent(elements(p.slug)), vu = (loadParcours()?.visites || []).includes(p.slug);
  state = 'pres'; near = null; showPrompt(null);
  const d = $('#presU'); d.style.setProperty('--c', p.couleur);
  $('#presT').textContent = p.nom; $('#presSous').textContent = p.sous || info.sous || '';
  $('#presBody').innerHTML = `<p class="pres-titre">${info.titre || ''}</p><p>${info.description || ''}</p>
    <ul class="pres-faits"><li>Univers créé par ${info.auteur || 'l’équipe'}</li><li>${n} anecdotes en tout (3 ou 5 selon ton choix, avec leurs sources)</li><li>Un objet-portail à trouver pour passer à l’univers suivant</li>${vu ? `<li>Déjà visité : ${pc} % de cet univers terminé</li>` : '<li>Pas encore visité</li>'}</ul>`;
  $('#presGo').textContent = vu ? `Retourner dans ${p.nom}` : `Entrer dans ${p.nom}`; $('#presGo').dataset.i = i;
  d.hidden = false; $('#presT').focus();
}
function fermerPres(){ $('#presU').hidden = true; if (state === 'pres') state = 'play'; $('#c').focus(); }
$('#presClose').addEventListener('click', fermerPres);
$('#presGo').addEventListener('click', () => { const i = +$('#presGo').dataset.i; fermerPres(); enterPortal(i); });
cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);
cv.addEventListener('wheel', e => { e.preventDefault(); camDist = clamp(camDist + e.deltaY * 0.012, 5, 22); }, { passive: false });
addEventListener('gamepadconnected', () => { if (controle !== 'manette') setControle('manette'); toast('Manette connectée : stick gauche pour marcher, ✕ pour agir, △ inventaire, Options réglages, → personnage.'); });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); if (composer) composer.setSize(innerWidth, innerHeight); });
$('#btnPlay').addEventListener('click', startGame);
document.querySelectorAll('.mode[data-mode]').forEach(b => b.addEventListener('click', () => chooseMode(b.dataset.mode)));
document.querySelectorAll('[data-dens-start]').forEach(b => b.addEventListener('click', () => chooseDens(b.dataset.densStart)));
document.querySelectorAll('[data-mode-set]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.modeSet; store.mode = mode; save(); publishState(); toast(MODES[mode] + ' activé.'); }));
document.querySelectorAll('[data-dens]').forEach(b => b.addEventListener('click', () => { densite = b.dataset.dens; store.densite = densite; save(); publishState(); toast(densite === 'riche' ? 'Beaucoup d\u2019anecdotes : 5 par scène.' : 'Peu d\u2019anecdotes : 3 par scène.'); }));
$('#btnBack').addEventListener('click', backToHall);
function changerAmbiance(){ ambKey = AMB_KEYS[(AMB_KEYS.indexOf(ambKey) + 1) % AMB_KEYS.length]; ambSet(ambKey); store.amb = ambKey; save(); publishState(); }
$('#btnAmb').addEventListener('click', changerAmbiance);
const PANNEAUX = { settings: 'btnSet', inventaire: 'btnInv', skins: 'btnSkin' };
let apercu = null; // aperçu 3D du perso dans le panneau (créé à la première ouverture)
function ouvrirPanneau(id, bascule){
  const ouvert = Object.keys(PANNEAUX).find(k => !$('#' + k).hidden) || null;
  if (bascule && id === ouvert) id = null;
  if (id === 'inventaire') rendreInventaire($('#invBody'));
  if (id === 'skins') rendreSkins($('#skinBody'));
  for (const [k, b] of Object.entries(PANNEAUX)) { $('#' + k).hidden = k !== id; $('#' + b).setAttribute('aria-expanded', String(k === id)); }
  // personnage : la caméra se place face à lui pendant qu'on l'habille
  if (id === 'skins') { if (!apercu) apercu = creerApercu(persoD(), $('#skinApercu'), () => reduceMotion); apercu.maj(lireSkin()); }
  if (!id && state === 'play') $('#c').focus();
}
$('#btnSet').addEventListener('click', () => ouvrirPanneau('settings', true));
// fin du parcours (RG03) : confirmation, puis carte avec toutes les statistiques et nouveau parcours
function ouvrirFin(){
  if (state !== 'play') return;
  ouvrirPanneau(null); state = 'fin'; $('#prompt').classList.remove('on'); promptKey = '';
  $('#fin').hidden = false; $('#finNon').focus();
}
function fermerFin(){ $('#fin').hidden = true; state = 'play'; $('#c').focus(); }
function imagePerso(w, h){ // le skin du joueur, rendu à part pour la carte
  const ap = creerApercu(persoD(), document.createElement('canvas')); ap.maj(lireSkin());
  const img = ap.image(w, h), copie = document.createElement('canvas'); copie.width = w; copie.height = h;
  if (img) copie.getContext('2d').drawImage(img, 0, 0); ap.liberer(); return copie;
}
async function confirmerFin(){
  $('#fin').hidden = true; terminerParcours(CONFIG.api);
  $('#recap').hidden = false; $('#recapBody').innerHTML = ''; $('#recap').focus();
  await rendreRecap($('#recapBody'), { api: CONFIG.api, perso: imagePerso, recommencer: () => recommencer('index.html') });
  if (controle !== 'manette') $('#recapT').focus();
}
$('#btnFin').addEventListener('click', ouvrirFin);
$('#setFin').addEventListener('click', ouvrirFin);
$('#finNon').addEventListener('click', fermerFin);
$('#finOui').addEventListener('click', confirmerFin);
$('#btnSkin').addEventListener('click', () => ouvrirPanneau('skins', true));
$('#btnSkin').innerHTML = iconeSkin(40);
$('#skinClose').addEventListener('click', () => ouvrirPanneau(null));
addEventListener('multivers:skin', () => { if (player) changerPerso(persoD(), player, lireSkin()); if (apercu) apercu.maj(lireSkin()); });
document.querySelectorAll('[data-ctl]').forEach(b => b.addEventListener('click', () => setControle(b.dataset.ctl)));
setControle(controle);
// inventaire : objets à collectionner (communs à tout le multivers) et outils
function majBadge(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }
function ouvrirInventaire(on){
  const show = on ?? $('#inventaire').hidden;
  if (show) ouvrirPanneau('inventaire'); else if (!$('#inventaire').hidden) ouvrirPanneau(null);
}
$('#btnInv').addEventListener('click', () => ouvrirInventaire());
// encadré des touches : réductible, le choix est gardé (commun à toutes les pages)
function reduireTouches(on){
  const r = on ?? !$('#keys').classList.contains('reduit');
  $('#keys').classList.toggle('reduit', r); $('#keysList').hidden = r;
  const b = $('#keysTog'); b.setAttribute('aria-expanded', String(!r)); b.querySelector('.kt-txt').textContent = r ? 'Touches' : 'Réduire';
  if (on === undefined) { store.touches = r ? 'reduit' : 'ouvert'; save(); }
}
$('#keysTog').addEventListener('click', () => { reduireTouches(); $('#c').focus(); });
reduireTouches(store.touches === 'reduit');
$('#invClose').addEventListener('click', () => ouvrirInventaire(false));
addEventListener('multivers:inventaire', e => {
  majBadge(); if (!$('#inventaire').hidden) rendreInventaire($('#invBody'));
  if (e.detail && e.detail.quoi !== 'canne') { const b = $('#btnInv'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); }
});
majBadge();
$('#setClose').addEventListener('click', () => ouvrirPanneau(null));
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
  const q = b.dataset.q; if (q === quality || !QNOM[q]) return;
  quality = q; store.quality = q;
  if (q === 'performance' || PERF) { // textures et anticrénelage se règlent au chargement : on recharge en gardant la partie
    store.reprise = { t: Date.now(), play: state === 'play', mode, densite, x: P.pos.x, z: P.pos.z, face: P.facing }; save();
    document.querySelectorAll('[data-q]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.q === q)));
    toast('Rechargement pour passer en mode ' + QNOM[q] + '…'); setTimeout(() => location.reload(), 700); return; }
  save(); applyQuality(); toast('Mode ' + QNOM[q] + ' activé.');
}));
document.querySelectorAll('[data-snd]').forEach(b => b.addEventListener('click', () => { Sons.setActif(b.dataset.snd === 'on'); store.sons = Sons.actif; save(); majSons(); if (Sons.actif) Sons.joue('prise', { vol: 0.5 }); }));
function majSons(){ document.querySelectorAll('[data-snd]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.snd === 'on') === Sons.actif))); }
majSons();
$('#optReduce').checked = reduceMotion; $('#optInvert').checked = invertY;
$('#optReduce').addEventListener('change', e => { reduceMotion = e.target.checked; store.reduce = reduceMotion; save(); });
$('#optInvert').addEventListener('change', e => { invertY = e.target.checked; store.invert = invertY; save(); });

/* ---------- boucle ---------- */
const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  uTime.value = reduceMotion ? t * 0.35 : t;
  const menuPad = manette.lire() ? gererManette(dt) : false;
  updateAmb(dt);
  updateWorld(dt, t);
  if (state === 'play') { const ax = P.pos.x, az = P.pos.z; updatePlayer(dt, t, menuPad); const d = Math.hypot(P.pos.x - ax, P.pos.z - az); if (d < 2) ajouterStat('distance', d); } else if (state === 'warp') updateWarp(dt);
  updatePeche(dt, t);
  if (apercu && !$('#skins').hidden) apercu.rendre(dt);
  updateCamera(dt, t);
  if (state === 'play') showPrompt(actionCourante());
  drawMap();
  if (useBloom) composer.render(); else renderer.render(scene, camera);
}

try {
  await build();
  document.body.classList.add('ready');
  const retour = qs.get('retour'), pc = loadParcours();
  if (retour && pc && pc.mode) {
    // retour d'un univers : le parcours continue, pas de nouveau questionnaire
    chooseDens(pc.densite); chooseMode(pc.mode === 'exploration' ? 'exploration' : 'guide'); startGame();
    const nom = s => (UNIVERS.find(u => u.slug === s) || { nom: s }).nom, sv = qs.get('suivant');
    setTimeout(() => toast(sv && sv !== 'hall' && !CONFIG.pages[sv]
      ? `De retour de ${nom(retour)}. Le multivers t’envoie vers ${nom(sv)}, mais sa scène est encore en construction : choisis un autre portail.`
      : `De retour de ${nom(retour)}. Choisis ton prochain portail.`), 900);
    history.replaceState(null, '', location.pathname);
  } else if (store.reprise && Date.now() - store.reprise.t < 60000 && store.reprise.play && store.reprise.mode) {
    // rechargement après un changement de qualité : on reprend où on était
    const r = store.reprise; delete store.reprise; save();
    chooseDens(r.densite); chooseMode(r.mode); startGame(); resetPlayer(r.x, r.z, r.face);
    toast('Mode ' + QNOM[quality] + ' activé.');
  } else { delete store.reprise; save(); $('#start').hidden = false; majDepart(); publishState(); document.querySelector('.mode[data-mode]').focus(); }
  frame();
} catch (err) {
  console.error(err);
  setLoad('Le multivers n’a pas pu se charger. Recharge la page.', 100);
}

// outils communs : barre de progression du multivers, pages Progression et Anecdotes des réglages, langue
installerExtras({ slug: 'hall', hall: 'index.html', store, saveStore: save });
