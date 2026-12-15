/* Univers Mario · Multivers Escape (SAÉ 301) — version 0.5.0 : blocs et pièces
   Le niveau complet : tuyaux, champignons géants, blocs à frapper et pièces.
   Le château est maintenant posé par world/level.js. La caméra libre ramasse les pièces en passant. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs } from './core/store.js';
import { initRenderer, render } from './core/renderer.js';
import { input, bindPointer, pollInput, endInputFrame } from './core/input.js';
import { initMusic } from './core/music.js';
import { buildTextures } from './world/textures.js';
import { buildMaterials } from './world/materials.js';
import { buildSky, updateSky } from './world/sky.js';
import { buildIsland, H } from './world/terrain.js';
import { buildWater, updateWater } from './world/water.js';
import { buildGrass, updateGrass } from './world/grass.js';
import { buildAmbient, updateAmbient } from './world/ambient.js';
import { buildLevel, updateLevel } from './world/level.js';
import { updateCastle } from './world/castle.js';
import { buildBeach, updateBeach } from './world/beach.js';
import { initEffects, updateEffects } from './gameplay/effects.js';
import { updateBlocks } from './gameplay/blocks.js';
import { buildCoins, updateCoins } from './gameplay/coins.js';

function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

/* Visiteur provisoire : un point qui se promène sur l'île (remplacé par le vrai joueur en v0.6.0) */
const P = { pos: new THREE.Vector3(0, 0, 38), facing: Math.PI, swim: false };
const PH = 1.7; // hauteur du futur joueur (le vrai arrive en v0.6.0)
let yaw = 0, pitch = 0.35;

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Gonflage des nuages…', 25); await tick();
  buildSky();
  setLoad('L’île sort des nuages…', 40); await tick();
  buildIsland(); buildLevel(); buildBeach(); buildWater();
  setLoad('Les pièces…', 60); await tick();
  buildCoins();
  setLoad('L’herbe pousse, les papillons s’envolent…', 70); await tick();
  buildGrass(); buildAmbient();
  P.pos.y = H(P.pos.x, P.pos.z);
  bindPointer(renderer.domElement); initMusic();
  console.info(`[v0.5.0] ${DATA.scene.titre} construit`);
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
  P.pos.y = Math.max(H(P.pos.x, P.pos.z), -2); P.facing = yaw;
  const d = 14;
  camera.position.set(P.pos.x - fwd.x * d * Math.cos(pitch), P.pos.y + 2 + d * Math.sin(pitch), P.pos.z - fwd.z * d * Math.cos(pitch));
  camera.lookAt(P.pos.x, P.pos.y + 1.5, P.pos.z);
  updateGrass(t, P); updateAmbient(dt, t, P); updateCoins(dt, t, P, PH);
  updateBlocks(dt, t); updateEffects(dt); updateLevel(dt, t, still); updateWater(dt, t, still); updateBeach(dt, t, still); updateCastle(dt, t, P);
  updateSky(P.pos);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
