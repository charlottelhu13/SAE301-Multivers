/* Ciel, lumières, mer de nuages et îles lointaines. Trois ambiances : jour, coucher de soleil, nuit */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { prefs } from '../core/store.js';
import { mulberry32 } from '../core/utils.js';
import { M, rimU } from './materials.js';
import { T } from './textures.js';
import { setBloom } from '../core/renderer.js';

const AMB = {
  jour:   { top: '#2f8cff', hor: '#bfe8ff', fog: '#cfeeff', sun: '#fff3d6', sunI: 2.6, hemiS: '#cfe9ff', hemiG: '#7bc46a', hemiI: 1.15, cloud: '#ffffff', rim: '#e4f2ff', rimK: 0.3, stars: 0, bloom: 0.42, exp: 1.08 },
  aurore: { top: '#4a4fb8', hor: '#ffb27a', fog: '#ffc8a0', sun: '#ffc48a', sunI: 2.2, hemiS: '#ffd0b0', hemiG: '#8a7a5a', hemiI: 0.95, cloud: '#ffe2d0', rim: '#ffd2a8', rimK: 0.42, stars: 0.25, bloom: 0.55, exp: 1.05 },
  nuit:   { top: '#070c2e', hor: '#27306a', fog: '#1c2350', sun: '#a9bcff', sunI: 0.9, hemiS: '#5a6ad0', hemiG: '#1a2a3a', hemiI: 0.75, cloud: '#9aa6d8', rim: '#7f9cff', rimK: 0.55, stars: 1, bloom: 0.75, exp: 1.15 }
};
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
let hemi, sun, sunSprite, stars, cloudSea;
const sunDir = new THREE.Vector3(0.45, 0.8, 0.35).normalize();

export function buildSky(){
  const { scene } = game;
  // dôme dégradé
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float h = clamp(vP.y * 1.6 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(hor, top, pow(h, 0.8)), 1.0); }'
  }));
  dome.renderOrder = -10; scene.add(dome);
  scene.fog = new THREE.Fog('#cfeeff', 90, 420);

  hemi = new THREE.HemisphereLight('#cfe9ff', '#7bc46a', 1.1); scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff3d6', 2.6);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 220 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: '#fff6dc', fog: false, depthWrite: false, transparent: true }));
  sunSprite.scale.setScalar(110); scene.add(sunSprite);

  // étoiles (visibles la nuit)
  const r = mulberry32(42), N = 900, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u); pos.set([Math.cos(a) * s * 800, Math.abs(u) * 800 + 40, Math.sin(a) * s * 800], i * 3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  scene.add(stars);

  // mer de nuages sous l'île : boules blanches instanciées
  const puff = new THREE.IcosahedronGeometry(1, 2), n = 260;
  cloudSea = new THREE.InstancedMesh(puff, M.cloud, n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = 60 + Math.pow(r(), 0.7) * 300, s = 10 + r() * 22;
    v.set(Math.cos(a) * d, -22 - r() * 10 + (d > 200 ? 6 : 0), Math.sin(a) * d); sc.set(s * 1.6, s * 0.55, s * 1.3);
    m4.compose(v, q, sc); cloudSea.setMatrixAt(i, m4);
  }
  cloudSea.userData.n = n; scene.add(cloudSea);

  // nuages d'altitude et îles lointaines (silhouettes)
  const hi = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const g = new THREE.Group(), a = r() * 6.283, d = 140 + r() * 220;
    for (let k = 0; k < 4 + (r() * 4 | 0); k++) { const m = new THREE.Mesh(puff, M.cloud); m.scale.set(6 + r() * 6, 3 + r() * 3, 5 + r() * 5); m.position.set(k * 7 - 10, r() * 2, r() * 5); g.add(m); }
    g.position.set(Math.cos(a) * d, 25 + r() * 60, Math.sin(a) * d); g.rotation.y = r() * 6; hi.add(g);
  }
  const islandMat = new THREE.MeshStandardMaterial({ color: '#6fd05e', roughness: 1 }), rockMat = new THREE.MeshStandardMaterial({ color: '#e0a46c', roughness: 1 });
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * 6.283 + 0.4, d = 190 + r() * 110, s = 9 + r() * 12, g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.SphereGeometry(s, 24, 10, 0, 6.283, 0, Math.PI / 2), islandMat); top.scale.y = 0.22; g.add(top);
    const rock = new THREE.Mesh(new THREE.ConeGeometry(s * 0.95, s * 0.9, 16), rockMat); rock.rotation.x = Math.PI; rock.position.y = -s * 0.45; g.add(rock);
    for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(puff, M.cloud), b = k / 5 * 6.283; c.scale.set(s * 0.45, s * 0.2, s * 0.35); c.position.set(Math.cos(b) * s * 0.8, -s * 0.15, Math.sin(b) * s * 0.8); g.add(c); }
    if (r() < 0.7) { const t = new THREE.Mesh(new THREE.SphereGeometry(s * 0.22, 12, 8), islandMat); t.position.set(s * 0.3, s * 0.25, 0); g.add(t); }
    g.position.set(Math.cos(a) * d, 10 + r() * 40, Math.sin(a) * d); hi.add(g);
  }
  scene.add(hi);
  applyAmb();
}

export function applyAmb(){
  const a = AMB[prefs.amb] || AMB.jour, { scene, renderer } = game;
  skyU.top.value.set(a.top); skyU.hor.value.set(a.hor); scene.fog.color.set(a.fog);
  hemi.color.set(a.hemiS); hemi.groundColor.set(a.hemiG); hemi.intensity = a.hemiI;
  sun.color.set(a.sun); sun.intensity = a.sunI; sunSprite.material.color.set(a.sun);
  const d = prefs.amb === 'aurore' ? new THREE.Vector3(0.8, 0.28, 0.3).normalize() : prefs.amb === 'nuit' ? new THREE.Vector3(-0.4, 0.75, -0.3).normalize() : sunDir;
  sunSprite.userData.dir = d.clone();
  stars.material.opacity = a.stars; M.cloud.color.set(a.cloud);
  rimU.c.value.set(a.rim); rimU.k.value = a.rimK;
  renderer.toneMappingExposure = a.exp; setBloom(a.bloom);
  document.querySelectorAll('[data-amb]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.amb === prefs.amb)));
}

/** la lumière du soleil suit le joueur pour garder des ombres nettes autour de lui */
export function updateSky(focus){
  const d = sunSprite.userData.dir;
  sun.position.copy(focus).addScaledVector(d, 90); sun.target.position.copy(focus);
  sunSprite.position.copy(game.camera.position).addScaledVector(d, 700);
  stars.position.copy(game.camera.position);
  cloudSea.count = prefs.quality === 'qualite' ? cloudSea.userData.n : prefs.quality === 'equilibre' ? cloudSea.userData.n >> 1 : cloudSea.userData.n >> 2;
}
