/* Vie de la ville : papillons au-dessus des fleurs, oiseaux qui tournent au loin,
   et poussières dorées (lucioles la nuit) qui flottent autour du Voyageur. Tout est décoratif. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { prefs } from '../core/store.js';
import { mulberry32 } from '../core/utils.js';
import { H, insideIsland } from './terrain.js';
import { T, canvasTex } from './textures.js';

const rnd = mulberry32(2017);
const butterflies = [], birds = [];
let motes = null, motePos = null, moteSeed = null;
const N_MOTES = 140;

function wingTex(c1, c2){
  return canvasTex(128, (x, S) => {
    x.clearRect(0, 0, S, S);
    x.fillStyle = c1; x.beginPath(); x.ellipse(S * 0.42, S * 0.36, S * 0.36, S * 0.26, -0.5, 0, 6.283); x.fill();
    x.beginPath(); x.ellipse(S * 0.36, S * 0.72, S * 0.22, S * 0.17, 0.4, 0, 6.283); x.fill();
    x.fillStyle = c2; x.beginPath(); x.arc(S * 0.46, S * 0.32, S * 0.08, 0, 6.283); x.fill();
    x.strokeStyle = 'rgba(40,30,60,0.6)'; x.lineWidth = 4; x.beginPath(); x.ellipse(S * 0.42, S * 0.36, S * 0.36, S * 0.26, -0.5, 0, 6.283); x.stroke();
  });
}

function makeButterfly(c1, c2){
  const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ map: wingTex(c1, c2), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide });
  const geo = new THREE.PlaneGeometry(0.34, 0.34); geo.translate(0.17, 0, 0); geo.rotateX(-Math.PI / 2);
  const L = new THREE.Mesh(geo, mat), R = new THREE.Mesh(geo, mat); R.scale.x = -1;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.16, 3, 6), new THREE.MeshBasicMaterial({ color: '#2a2233' })); body.rotation.x = Math.PI / 2;
  g.add(L, R, body); g.userData = { L, R };
  return g;
}

function makeBird(){
  const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: '#3a3550', side: THREE.DoubleSide });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.3, 0, 0, 0.35, 1.4, 0, 0.05], 3));
  const L = new THREE.Mesh(geo, mat), R = new THREE.Mesh(geo, mat); R.scale.x = -1;
  g.add(L, R); g.userData = { L, R }; g.scale.setScalar(1.3);
  return g;
}

export function buildAmbient(){
  const S = game.scene;
  const pal = [['#ffd23a', '#ff8a3a'], ['#7fd0ff', '#ffffff'], ['#ff8fc4', '#ffffff'], ['#c49bff', '#ffe066'], ['#ffffff', '#ff6a5a']];
  for (let i = 0; i < 12; i++) {
    let x, z; do { x = (rnd() * 2 - 1) * 28; z = (rnd() * 2 - 1) * 38; } while (!insideIsland(x, z, 0.75) || (x > -23 && x < 12 && z < -23));
    const [c1, c2] = pal[i % pal.length], m = makeButterfly(c1, c2); S.add(m);
    butterflies.push({ m, home: new THREE.Vector2(x, z), r: 1.5 + rnd() * 2.5, sp: 0.35 + rnd() * 0.35, ph: rnd() * 6.28, h: 0.7 + rnd() * 1.6 });
  }
  for (let i = 0; i < 6; i++) {
    const m = makeBird(); S.add(m);
    birds.push({ m, r: 55 + rnd() * 25, y: 24 + rnd() * 12, sp: 0.08 + rnd() * 0.05, ph: rnd() * 6.28, cx: 10 + (rnd() - 0.5) * 20 });
  }
  // poussières dorées : un nuage de points qui suit le Voyageur
  motePos = new Float32Array(N_MOTES * 3); moteSeed = new Float32Array(N_MOTES * 4);
  for (let i = 0; i < N_MOTES; i++) moteSeed.set([rnd() * 2 - 1, rnd(), rnd() * 2 - 1, rnd() * 6.28], i * 4);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  motes = new THREE.Points(g, new THREE.PointsMaterial({ map: T.glow, color: '#fff2b0', size: 0.22, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
  motes.frustumCulled = false; S.add(motes);
}

export function updateAmbient(dt, t, P){
  const still = prefs.reduce;
  for (const b of butterflies) {
    const a = t * b.sp + b.ph, x = b.home.x + Math.cos(a) * b.r + Math.sin(a * 2.3) * 0.6, z = b.home.y + Math.sin(a * 1.3) * b.r;
    const y = H(x, z) + b.h + Math.sin(t * 2.1 + b.ph) * 0.25;
    const dx = x - b.m.position.x, dz = z - b.m.position.z;
    b.m.position.set(x, y, z); if (dx * dx + dz * dz > 1e-6) b.m.rotation.y = Math.atan2(dx, dz);
    const f = still ? 0.4 : Math.sin(t * 18 + b.ph) * 1.1;
    b.m.userData.L.rotation.z = f; b.m.userData.R.rotation.z = -f;
  }
  for (const b of birds) {
    const a = t * b.sp + b.ph;
    b.m.position.set(b.cx + Math.cos(a) * b.r, b.y + Math.sin(a * 3) * 1.5, Math.sin(a) * b.r);
    b.m.rotation.y = -a; b.m.rotation.z = 0.25;
    const f = still ? 0.2 : Math.sin(t * 6 + b.ph) * 0.5;
    b.m.userData.L.rotation.z = f; b.m.userData.R.rotation.z = -f;
  }
  // poussières : boîte de 24 m centrée sur le Voyageur, qui « s'enroule » quand il se déplace
  const night = prefs.amb === 'nuit', R = 12;
  motes.material.color.set(night ? '#c8ff7a' : '#fff2b0'); motes.material.size = night ? 0.3 : 0.2;
  motes.material.opacity = night ? 0.95 : 0.55;
  for (let i = 0; i < N_MOTES; i++) {
    const sx = moteSeed[i * 4], sy = moteSeed[i * 4 + 1], sz = moteSeed[i * 4 + 2], ph = moteSeed[i * 4 + 3];
    const drift = still ? 0 : t;
    let x = sx * R + Math.sin(drift * 0.3 + ph) * 1.2, z = sz * R + Math.cos(drift * 0.25 + ph) * 1.2;
    x = ((x - P.pos.x) % (2 * R) + 3 * R) % (2 * R) - R + P.pos.x;
    z = ((z - P.pos.z) % (2 * R) + 3 * R) % (2 * R) - R + P.pos.z;
    const y = P.pos.y + 0.3 + sy * 4 + Math.sin(drift * 0.6 + ph * 2) * 0.4;
    motePos.set([x, y, z], i * 3);
  }
  motes.geometry.attributes.position.needsUpdate = true;
}
