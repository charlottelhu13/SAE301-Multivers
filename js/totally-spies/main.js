/* Univers Totally Spies · Multivers Escape (SAÉ 301) — version 6 : le joueur
   Le Voyageur est jouable : marche, course, sauts, nage et caméra qui le suit. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs } from './core/store.js';
import { on } from './core/events.js';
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
import { buildVille, updateVille, PLACES } from './world/ville.js';
import { initEffects, updateEffects } from './gameplay/effects.js';
import { buildCoins, updateCoins } from './gameplay/coins.js';
import { P, PH, createPlayer, updatePlayer } from './gameplay/player.js';
import { updateCamera, snapCamera } from './gameplay/camera.js';

const V = 6;
const SPAWN = { x: 0, z: 36, facing: Math.PI };
function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { scene, camera, renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Le soleil se lève sur la ville…', 22); await tick();
  buildSky();
  setLoad('Les rues de la ville se dessinent…', 38); await tick();
  buildIsland(); buildVille(); buildWater();
  setLoad('Les diamants…', 55); await tick();
  buildCoins();
  setLoad('L’herbe pousse, les papillons s’envolent…', 66); await tick();
  buildGrass(); buildAmbient();
  setLoad('Le Voyageur débarque…', 74); await tick();
  createPlayer(SPAWN.x, SPAWN.z, SPAWN.facing); snapCamera(P);

  initMusic(); bindPointer(renderer.domElement);

  setLoad('C’est parti !', 100);
  renderer.compile(scene, camera);
  hideLoader(); game.mode = 'play'; renderer.domElement.focus();
  console.info(`[v${V}] prêt`);
  requestAnimationFrame(frame);
}

const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20), t = (game.time += dt), still = !!prefs.reduce;
  pollInput(dt);
  if (game.mode === 'play') {
    updatePlayer(dt);
  }
  updateGrass(t, P); updateAmbient(dt, t, P);
  { const s = waterAt(P.pos.x, P.pos.z); updateMusic(s !== null && P.pos.y + 1.3 < s, false); }
  updateCoins(dt, t, P, PH);
  updateEffects(dt); updateVille(dt, t, still); updateWater(dt, t, still);
  updateCamera(dt, P); updateSky(P.pos);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
