/* Univers Mario · Multivers Escape (SAÉ 301) — version 0.8.0 : contenu et API
   En plus : les points d'intérêt (anecdotes), l'objet-portail, l'objet à collectionner et la connexion à l'API.
   Les fenêtres arrivent en v0.9.0 : en attendant, l'anecdote s'affiche dans la bulle d'aide et la console. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs } from './core/store.js';
import { on } from './core/events.js';
import { initRenderer, render } from './core/renderer.js';
import { input, bindPointer, pollInput, endInputFrame } from './core/input.js';
import { buildTextures } from './world/textures.js';
import { buildMaterials } from './world/materials.js';
import { buildSky, updateSky } from './world/sky.js';
import { buildIsland } from './world/terrain.js';
import { buildLevel, updateLevel } from './world/level.js';
import { buildBeach, updateBeach } from './world/beach.js';
import { buildWater, updateWater, waterAt } from './world/water.js';
import { updateCastle, insideCastle } from './world/castle.js';
import { buildGrass, updateGrass } from './world/grass.js';
import { buildAmbient, updateAmbient } from './world/ambient.js';
import { initEffects, updateEffects } from './gameplay/effects.js';
import { updateBlocks } from './gameplay/blocks.js';
import { buildCoins, updateCoins } from './gameplay/coins.js';
import { buildPowers, updatePowers } from './gameplay/powers.js';
import { P, PH, createPlayer, updatePlayer } from './gameplay/player.js';
import { updateCamera, snapCamera } from './gameplay/camera.js';
import { initMusic, updateMusic } from './core/music.js';
import { ajouterStat } from '../commun/stats.js';
import { buildMoons, updateMoons, checkMoonConditions, count as moonCount } from './gameplay/moons.js';
import { buildEnemies, updateEnemies } from './gameplay/enemies.js';
import { buildFlags, updateFlags } from './gameplay/flags.js';
import { celebrate, updateFireworks } from './gameplay/fireworks.js';
import { Api } from './core/api.js';
import { points, buildPoints, nearestPoint, pickPoint, updatePoints, allDone, markDone } from './gameplay/points.js';
import { buildPortal, pickPortal, nearPortal, updatePortal } from './gameplay/portal.js';
import { buildCollect, updateCollect, nearCollect, pickCollect, ramasserCollect } from './gameplay/collect.js';

const SPAWN = { x: 0, z: 38, facing: Math.PI };
function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

/* Provisoire : sans l'interface (v0.9.0), l'anecdote s'affiche dans la bulle d'aide et dans la console */
function lireAnecdote(p){ console.info('[v0.8.0] anecdote :', p); markDone(p); prompt(`✔ ${esc(p.libelle)}`); }
function ramasser(){ if (ramasserCollect()) console.info('[v0.8.0] objet à collectionner ramassé'); }
function prompt(html){ const el = $('#prompt'); if (!el) return; el.innerHTML = html; el.classList.toggle('on', !!html); }

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { scene, camera, renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Gonflage des nuages…', 25); await tick();
  buildSky();
  setLoad('L’île sort des nuages…', 40); await tick();
  buildIsland(); buildLevel(); buildBeach(); buildWater();
  setLoad('Les pièces, les lunes et les pouvoirs…', 60); await tick();
  buildCoins(); buildPowers(); buildMoons(); buildFlags();
  setLoad('L’herbe pousse, les papillons s’envolent…', 68); await tick();
  buildGrass(); buildAmbient();
  setLoad('Le Voyageur arrive…', 75); await tick();
  createPlayer(SPAWN.x, SPAWN.z, SPAWN.facing); snapCamera(P); buildEnemies(); buildCollect();
  setLoad('Les anecdotes s’installent…', 88); await tick();
  await buildPoints(); await buildPortal();
  Api.entrer();

  initMusic(); bindPointer(renderer.domElement);
  checkMoonConditions(allDone());
  on('moons:all', () => celebrate());
  on('moons', n => console.info(`[v0.8.0] lunes : ${n} / ${DATA.lunes.length}`));
  on('click3d', ndc => {
    if (pickCollect(ndc)) { ramasser(); return; }
    if (pickPortal(ndc)) { console.info('[v0.8.0] objet-portail touché (la fenêtre de voyage arrive en v0.9.0)'); return; }
    const p = pickPoint(ndc, P); if (p) lireAnecdote(p);
  });

  setLoad('C’est parti !', 100);
  renderer.compile(scene, camera);
  hideLoader(); game.mode = 'play'; renderer.domElement.focus();
  console.info(`[v0.8.0] prêt`);
  requestAnimationFrame(frame);
}

const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20), t = (game.time += dt), still = !!prefs.reduce;
  pollInput(dt);
  if (game.mode === 'play') {
    const near = nearCollect(P) ? 'collect' : nearPortal(P) ? 'portal' : nearestPoint(P);
    if (input.padCroix) { if (near) input.act = true; else input.jump = true; }
    const ax = P.pos.x, az = P.pos.z;
    updatePlayer(dt);
    { const d = Math.hypot(P.pos.x - ax, P.pos.z - az); if (d < 2) ajouterStat('distance', d); }
    prompt(near === 'collect' ? 'E : ramasser la gaufre' : near === 'portal' ? 'E : toucher l’objet étrange' : near ? `E : ${esc(near.libelle)}` : '');
    if (input.act && near) near === 'collect' ? ramasser() : near === 'portal' ? console.info('[v0.8.0] objet-portail') : lireAnecdote(near);
  }
  updateGrass(t, P); updateAmbient(dt, t, P); updateEnemies(dt, t, P, PH); updateFlags(dt, t, P); updateFireworks(dt, P);
  { const s = waterAt(P.pos.x, P.pos.z); updateMusic(s !== null && P.pos.y + 1.3 < s, insideCastle(P.pos.x, P.pos.y, P.pos.z)); }
  updateCoins(dt, t, P, PH); updateMoons(dt, t, P, PH); updatePowers(dt, P, PH);
  updateBlocks(dt, t); updateEffects(dt); updateLevel(dt, t, still); updateWater(dt, t, still); updateBeach(dt, t, still); updateCastle(dt, t, P); updatePoints(t, still); updatePortal(dt, t, still); updateCollect(dt, t, still);
  updateCamera(dt, P); updateSky(P.pos);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
