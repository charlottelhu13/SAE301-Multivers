/* Herbe vivante : des milliers de touffes (une seule géométrie instanciée) qui ondulent au vent
   et s'écartent au passage du Voyageur. Plus claire au bout des brins, plus sombre à la racine. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { prefs } from '../core/store.js';
import { mulberry32 } from '../core/utils.js';
import { IA, IB, H, sandAmount, insideIsland } from './terrain.js';
import { COL, overlapXZ } from './colliders.js';

const MAX = 7000, LOW = 2200;
const U = { uTime: { value: 0 }, uPlayer: { value: new THREE.Vector3(0, -99, 0) } };
let mesh = null;

/** une touffe = 3 brins effilés croisés en étoile */
function tuft(){
  const pos = [], uv = [], idx = [];
  for (let k = 0; k < 3; k++) {
    const a = k * Math.PI / 3 + 0.3, c = Math.cos(a), s = Math.sin(a), w = 0.07, h = 0.42 + k * 0.05, lean = (k - 1) * 0.06;
    const b = pos.length / 3;
    // base gauche, base droite, milieu gauche, milieu droit, pointe
    pos.push(-w * c, 0, -w * s,  w * c, 0, w * s,  -w * 0.6 * c + lean, h * 0.55, -w * 0.6 * s,  w * 0.6 * c + lean, h * 0.55, w * 0.6 * s,  lean * 1.8, h, 0);
    uv.push(0, 0, 1, 0, 0, 0.55, 1, 0.55, 0.5, 1);
    idx.push(b, b + 1, b + 3, b, b + 3, b + 2, b + 2, b + 3, b + 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  // normales tournées vers le ciel : l'herbe est éclairée comme le sol, sans faces sombres
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  return g;
}

function material(){
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'uniform float uTime; uniform vec3 uPlayer; varying float vH;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vH = uv.y;
      vec4 wp = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float k = uv.y * uv.y;
      float gust = sin(uTime * 1.7 + wp.x * 0.31 + wp.z * 0.23) + 0.5 * sin(uTime * 3.1 + wp.x * 0.9);
      transformed.x += gust * 0.09 * k;
      transformed.z += gust * 0.05 * k;
      vec2 away = wp.xz - uPlayer.xz; float d = length(away);
      float push = (1.0 - smoothstep(0.3, 1.25, d)) * step(abs(wp.y - uPlayer.y), 1.2);
      transformed.xz += normalize(away + 1e-4) * push * 0.32 * k;
      transformed.y -= push * 0.18 * k;`);
    // les deux faces des brins gardent la normale « vers le ciel » (sinon le dos des brins devient noir)
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
    sh.fragmentShader = 'varying float vH;\n' + sh.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      diffuseColor.rgb *= mix(0.5, 1.08, vH);`);
  };
  m.customProgramCacheKey = () => 'herbe-v2';
  return m;
}

export function buildGrass(){
  const rnd = mulberry32(77), mat4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const greens = ['#6fd04f', '#5cc444', '#86dc5e', '#4fb83c', '#9be26a'].map(c => new THREE.Color(c));
  mesh = new THREE.InstancedMesh(tuft(), material(), MAX);
  mesh.receiveShadow = true; mesh.castShadow = false; mesh.frustumCulled = false;
  let n = 0, tries = 0;
  while (n < MAX && tries++ < MAX * 6) {
    const x = (rnd() * 2 - 1) * IA, z = (rnd() * 2 - 1) * IB;
    if (!insideIsland(x, z, 0.9) || sandAmount(x, z) > 0.2) continue;
    if (x > -9 && x < 9 && z > -43 && z < -27) continue;                       // château
    const y = H(x, z);
    if (COL.some(c => !c.off && c.y0 < y + 0.4 && c.y1 > y + 0.05 && overlapXZ(c, x, z, 0.15))) continue;   // pas sous un objet
    const sc = 0.75 + rnd() * 0.7;
    e.set(0, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.25); q.setFromEuler(e); s.set(sc, sc * (0.8 + rnd() * 0.5), sc); p.set(x, y - 0.02, z);
    mat4.compose(p, q, s); mesh.setMatrixAt(n, mat4);
    mesh.setColorAt(n, greens[Math.floor(rnd() * greens.length)].clone().multiplyScalar(0.92 + rnd() * 0.16));
    n++;
  }
  mesh.userData.total = n; mesh.count = n;
  mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
  game.scene.add(mesh);
}

export function updateGrass(t, P){
  if (!mesh) return;
  U.uTime.value = prefs.reduce ? 0 : t;
  U.uPlayer.value.copy(P.pos);
  mesh.count = prefs.quality === 'qualite' ? mesh.userData.total : prefs.quality === 'equilibre' ? Math.min(LOW, mesh.userData.total) : Math.min(LOW >> 1, mesh.userData.total);
}
