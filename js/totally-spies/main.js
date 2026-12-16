/* Univers Totally Spies · Multivers Escape (SAÉ 301) — version 5 : effets et diamants
   En plus : les effets (étincelles, poussière) et les diamants à ramasser. La caméra libre les ramasse en passant. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs } from './core/store.js';
import { initRenderer, render } from './core/renderer.js';
import { input, bindPointer, pollInput, endInputFrame } from './core/input.js';
import { initMusic, updateMusic } from './core/music.js';
import { buildTextures } from './world/textures.js';
import { buildMaterials } from './world/materials.js';
import { buildSky, updateSky } from './world/sky.js';
import { buildIsland, groundAt } from './world/terrain.js';
import { buildWater, updateWater, waterAt } from './world/water.js';
import { buildGrass, updateGrass } from './world/grass.js';
import { buildAmbient, updateAmbient } from './world/ambient.js';
import { buildVille, updateVille } from './world/ville.js';
import { initEffects, updateEffects } from './gameplay/effects.js';
import { buildCoins, updateCoins } from './gameplay/coins.js';

function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

/* Visiteur provisoire : un point qui se promène dans la ville (remplacé par le vrai joueur en v6) */
const P = { pos: new THREE.Vector3(0, 0, 36), facing: Math.PI, swim: false };
const PH = 1.7;
let yaw = 0, pitch = 0.35;

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Le soleil se lève sur la ville…', 25); await tick();
  buildSky();
  setLoad('L’île sort de l’eau…', 45); await tick();
  buildIsland(); buildVille(); buildCoins(); buildWater();
  setLoad('L’herbe pousse, les papillons s’envolent…', 70); await tick();
  buildGrass(); buildAmbient();
  P.pos.y = groundAt(P.pos.x, P.pos.z);
  bindPointer(renderer.domElement); initMusic();
  console.info('[v5] scène construite');
  setLoad('C’est parti !', 100);
  renderer.compile(game.scene, game.camera);
  hideLoader(); game.mode = 'play'; renderer.domElement.focus();
  requestAnimationFrame(frame);
}

const clock = new THREE.Clock(), fwd = new THREE.Vector3(), right = new THREE.Vector3();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20), t = (game.time += dt), still = !!prefs.reduce, { camera } = game;
  pollInput(dt);
  yaw -= input.lookX * 0.005; pitch = Math.min(1.2, Math.max(0.05, pitch + input.lookY * 0.004));
  fwd.set(-Math.sin(yaw), 0, -Math.cos(yaw)); right.set(-fwd.z, 0, fwd.x);
  const v = input.run ? 22 : 10;
  P.pos.addScaledVector(fwd, input.z * v * dt).addScaledVector(right, input.x * v * dt);
  P.pos.y = Math.max(groundAt(P.pos.x, P.pos.z), -2); P.facing = yaw;
  const d = 14;
  camera.position.set(P.pos.x - fwd.x * d * Math.cos(pitch), P.pos.y + 2 + d * Math.sin(pitch), P.pos.z - fwd.z * d * Math.cos(pitch));
  camera.lookAt(P.pos.x, P.pos.y + 1.5, P.pos.z);
  updateGrass(t, P); updateAmbient(dt, t, P); updateWater(dt, t, still); updateVille(dt, t, still); updateCoins(dt, t, P, PH); updateEffects(dt);
  { const s = waterAt(P.pos.x, P.pos.z); updateMusic(s !== null && P.pos.y + 1.3 < s, false); }
  updateSky(P.pos);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
