/* Univers Totally Spies · Multivers Escape (SAÉ 301) — version 9 : anecdotes, portail et API
   En plus : les points d'intérêt (anecdotes), l'objet-portail et la connexion à l'API.
   Les fenêtres arrivent en v10 : en attendant, l'anecdote s'affiche dans la console. */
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
import { buildSecurite, updateSecurite, nearCamera, cutCamera } from './gameplay/securite.js';
import { buildGadgets, updateGadgets, checkGadgetConditions, count as gadgetCount } from './gameplay/gadgets.js';
import { buildFlags, updateFlags } from './gameplay/flags.js';
import { celebrate, updateFireworks } from './gameplay/fireworks.js';
import { buildContacts, updateContacts, nearestContact, nearPlace } from './gameplay/contacts.js';
import { Api } from './core/api.js';
import { points, buildPoints, nearestPoint, pickPoint, updatePoints, allDone, markDone } from './gameplay/points.js';
import { buildPortal, pickPortal, nearPortal, updatePortal } from './gameplay/portal.js';

const V = 9;
const SPAWN = { x: 0, z: 36, facing: Math.PI };
function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }
/* Provisoire : sans l'interface (v10), les actions s'affichent dans la bulle d'aide et la console */
function prompt(html){ const el = $('#prompt'); if (!el) return; el.innerHTML = html; el.classList.toggle('on', !!html); }
function lireAnecdote(p){ console.info('[v9] anecdote :', p); markDone(p); }
function nearest(){
  if (nearPortal(P)) return { txt: 'toucher l’objet venu d’ailleurs', go: () => console.info('[v9] objet-portail (la fenêtre de voyage arrive en v10)') };
  const h = nearestContact(P);
  if (h) return { txt: `parler à ${h.nom}`, go: () => console.info(`[v${V}] contact :`, h.nom, '(la fenêtre de mission arrive en v10)') };
  const c = nearCamera(P);
  if (c) return { txt: 'couper la caméra', go: () => cutCamera(c) };
  const p = nearestPoint(P);
  if (p) return { txt: p.libelle, go: () => lireAnecdote(p) };
  return null;
}

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { scene, camera, renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Le soleil se lève sur la ville…', 22); await tick();
  buildSky();
  setLoad('Les rues de la ville se dessinent…', 38); await tick();
  buildIsland(); buildVille(); buildWater(); buildSecurite();
  setLoad('Les diamants et les gadgets…', 55); await tick();
  buildCoins(); buildGadgets(); buildFlags();
  setLoad('L’herbe pousse, les papillons s’envolent…', 66); await tick();
  buildGrass(); buildAmbient();
  setLoad('Le Voyageur débarque…', 74); await tick();
  createPlayer(SPAWN.x, SPAWN.z, SPAWN.facing); snapCamera(P);
  setLoad('Les contacts prennent position…', 82); await tick();
  buildContacts();
  setLoad('Les anecdotes s’installent…', 90); await tick();
  await buildPoints(); await buildPortal();
  Api.entrer();

  initMusic(); bindPointer(renderer.domElement);
  checkGadgetConditions(allDone());
  on('gadgets:all', () => celebrate());
  on('gadgets', n => console.info('[v9] gadgets :', n));
  on('click3d', ndc => {
    if (pickPortal(ndc)) { console.info('[v9] objet-portail touché'); return; }
    const p = pickPoint(ndc, P); if (p) lireAnecdote(p);
  });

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
    const n = nearest();
    prompt(n ? `E : ${esc(n.txt)}` : '');
    if (input.act && n) n.go();
  }
  updateGrass(t, P); updateAmbient(dt, t, P); updateContacts(dt, t, P); updateSecurite(dt, t); updateFlags(dt, t, P); updateFireworks(dt, P);
  { const s = waterAt(P.pos.x, P.pos.z); updateMusic(s !== null && P.pos.y + 1.3 < s, false); }
  updateCoins(dt, t, P, PH); updateGadgets(dt, t, P, PH);
  updateEffects(dt); updateVille(dt, t, still); updateWater(dt, t, still); updatePoints(t, still); updatePortal(dt, t, still);
  updateCamera(dt, P); updateSky(P.pos);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
