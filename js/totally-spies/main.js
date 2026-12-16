/* Univers Totally Spies · Multivers Escape (SAÉ 301)
   Point d'entrée : charge les données, construit la ville des espionnes, branche l'interface, puis lance la boucle de jeu.
   Hommage non officiel : ville, contacts, gadgets, musique et sons sont des créations originales de l'équipe
   (aucun personnage, logo ni son de la série n'est utilisé). */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs, savePrefs, parcours } from './core/store.js';
import { on, emit } from './core/events.js';
import { Api } from './core/api.js';
import { initRenderer, render } from './core/renderer.js';
import { input, bindPointer, pollInput, endInputFrame } from './core/input.js';
import { initMusic, updateMusic } from './core/music.js';
import { buildTextures } from './world/textures.js';
import { buildMaterials } from './world/materials.js';
import { buildSky, updateSky } from './world/sky.js';
import { buildIsland } from './world/terrain.js';
import { buildVille, updateVille, PLACES } from './world/ville.js';
import { buildWater, updateWater, waterAt } from './world/water.js';
import { buildGrass, updateGrass } from './world/grass.js';
import { buildAmbient, updateAmbient } from './world/ambient.js';
import { initEffects, updateEffects } from './gameplay/effects.js';
import { buildCoins, updateCoins } from './gameplay/coins.js';
import { buildGadgets, updateGadgets, checkGadgetConditions, count as gadgetCount } from './gameplay/gadgets.js';
import { buildContacts, updateContacts, nearestContact, nearPlace } from './gameplay/contacts.js';
import { buildSecurite, updateSecurite, nearCamera, cutCamera } from './gameplay/securite.js';
import { P, PH, createPlayer, updatePlayer } from './gameplay/player.js';
import { buildFlags, updateFlags } from './gameplay/flags.js';
import { celebrate, updateFireworks } from './gameplay/fireworks.js';
import { updateCamera, snapCamera } from './gameplay/camera.js';
import { points, buildPoints, nearestPoint, pickPoint, updatePoints, allDone } from './gameplay/points.js';
import { buildPortal, pickPortal, nearPortal, updatePortal } from './gameplay/portal.js';
import { bindWindows } from './ui/windows.js';
import { setLoad, hideLoader, toast, prompt, updateChips, bindHud } from './ui/hud.js';
import { bindAnecdote, openAnecdote } from './ui/anecdote.js';
import { bindCarnet } from './ui/dossier.js';
import { bindContacts, openContact, openShop } from './ui/contacts.js';
import { openPortal, updateWarp } from './ui/portal.js';
import { bindPanels } from './ui/panels.js';
import { buildMap, drawMap } from './ui/map.js';
import { bindSrNav } from './ui/srnav.js';
import { bindVoyage } from './ui/voyage.js';

const SPAWN = { x: 0, z: 36, facing: Math.PI };
const SHOPS = [['boutique', 'acheter un déguisement'], ['smoothie', 'commander un smoothie']];

/* ---------- sans WebGL : version texte des anecdotes et des gadgets ---------- */
function noWebGL(){
  $('#loader')?.remove();
  const box = $('#nogl'); box.hidden = false;
  const li = s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`;
  $('#noglList').innerHTML = DATA.anecdotes.filter(a => !a.univers_entree || a.univers_entree === parcours.entree).map(a => `<article><h3>${esc(a.titre)}</h3><p>${esc(a.contenu)}</p><ul>${a.sources.map(li).join('')}</ul></article>`).join('')
    + DATA.gadgets.map(m => `<article><h3>Gadget : ${esc(m.fait.titre)}</h3><p>${esc(m.fait.texte)}</p><ul>${m.fait.sources.map(li).join('')}</ul></article>`).join('');
}

/** ce qu'on peut faire avec E à l'endroit où l'on se trouve (par ordre de priorité) */
function nearest(){
  if (nearPortal(P)) return { k: 'portal', txt: 'toucher l’objet venu d’ailleurs', go: openPortal };
  const h = nearestContact(P);
  if (h) return { k: 'hab', txt: `parler à ${h.nom}`, go: () => openContact(h) };
  const c = nearCamera(P);
  if (c) return { k: 'cam', txt: 'couper la caméra', go: () => cutCamera(c) };
  for (const [lieu, txt] of SHOPS) if (nearPlace(P, PLACES[lieu])) return { k: lieu, txt, go: () => openShop(lieu) };
  const p = nearestPoint(P);
  if (p) return { k: p.id, txt: p.libelle, go: () => openAnecdote(p) };
  return null;
}

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { noWebGL(); return; }
  const { scene, camera, renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Le soleil se lève sur la ville…', 22); await tick();
  try { await Promise.race([document.fonts.load('700 64px "Libre Baskerville"'), new Promise(r => setTimeout(r, 1500))]); } catch (e) { /* police de secours */ }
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

  // interface
  bindWindows(); bindHud(); bindAnecdote(); bindCarnet(); bindContacts(); bindPanels(); bindSrNav(); bindVoyage(); initMusic();
  bindPointer(renderer.domElement); buildMap(); updateChips();
  emit('points', points); emit('coins', game.coins); emit('gadgets', gadgetCount());
  checkGadgetConditions(allDone());
  on('gadgets:all', () => celebrate());
  on('click3d', ndc => {
    if (pickPortal(ndc)) { openPortal(); return; }
    const p = pickPoint(ndc, P); if (p) openAnecdote(p);
  });

  setLoad('C’est parti !', 100);
  renderer.compile(scene, camera);
  hideLoader(); game.mode = 'play'; renderer.domElement.focus();
  toast(parcours.decouvertes.length || prefs.visiteSpies ? 'Bon retour en mission, agent !'
    : `Bienvenue sur le Boulevard des Espionnes ! ${DATA.contacts.length} contacts ont une mission pour toi. Chaque mission réussie donne un gadget : ${DATA.gadgets.length} gadgets en tout. Attention aux lasers et aux caméras !`, 6200);
  prefs.visiteSpies = true; savePrefs();
  requestAnimationFrame(frame);
}

/* ---------- boucle de jeu ---------- */
const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20), t = (game.time += dt), still = !!prefs.reduce;
  pollInput(dt);
  if (game.mode === 'play') {
    updatePlayer(dt);
    const n = nearest();
    prompt(n ? `<span class="k">E</span> ${esc(n.txt)}` : '');
    if (input.act && n) n.go();
  } else prompt('');
  if (game.mode === 'warp') updateWarp(dt);
  updateGrass(t, P); updateAmbient(dt, t, P); updateContacts(dt, t, P); updateSecurite(dt, t); updateFlags(dt, t, P); updateFireworks(dt, P);
  { const s = waterAt(P.pos.x, P.pos.z); updateMusic(s !== null && P.pos.y + 1.3 < s, false); }
  updateCoins(dt, t, P, PH); updateGadgets(dt, t, P, PH);
  updateEffects(dt); updateVille(dt, t, still); updateWater(dt, t, still); updatePoints(t, still); updatePortal(dt, t, still);
  updateCamera(dt, P); updateSky(P.pos);
  drawMap(P, P.facing);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
