/* Univers Mario · Multivers Escape (SAÉ 301)
   Point d'entrée : charge les données, construit le monde, branche l'interface, puis lance la boucle de jeu.
   Hommage non officiel : décor, personnage, lunes et sons sont des créations originales de l'équipe. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs, savePrefs, parcours, saveParcours } from './core/store.js';
import { CONFIG } from './config.js';
import { installerExtras } from '../commun/extras.js';
import { on, emit } from './core/events.js';
import { Api } from './core/api.js';
import { initRenderer, render } from './core/renderer.js';
import { input, bindPointer, pollInput, endInputFrame } from './core/input.js';
import { buildTextures } from './world/textures.js';
import { buildMaterials } from './world/materials.js';
import { buildSky, updateSky } from './world/sky.js';
import { buildIsland } from './world/terrain.js';
import { buildLevel, updateLevel } from './world/level.js';
import { buildBeach, updateBeach } from './world/beach.js';
import { buildWater, updateWater } from './world/water.js';
import { updateCastle, insideCastle } from './world/castle.js';
import { buildGrass, updateGrass } from './world/grass.js';
import { buildAmbient, updateAmbient } from './world/ambient.js';
import { initEffects, updateEffects } from './gameplay/effects.js';
import { updateBlocks } from './gameplay/blocks.js';
import { buildCoins, updateCoins } from './gameplay/coins.js';
import { buildMoons, updateMoons, checkMoonConditions, count as moonCount } from './gameplay/moons.js';
import { buildPowers, updatePowers } from './gameplay/powers.js';
import { P, PH, createPlayer, updatePlayer, teleport } from './gameplay/player.js';
import { buildCollect, updateCollect, nearCollect, pickCollect } from './gameplay/collect.js';
import { buildEnemies, updateEnemies } from './gameplay/enemies.js';
import { buildFlags, updateFlags } from './gameplay/flags.js';
import { celebrate, updateFireworks } from './gameplay/fireworks.js';
import { initMusic, updateMusic } from './core/music.js';
import { waterAt } from './world/water.js';
import { updateCamera, snapCamera, cam } from './gameplay/camera.js';
import { points, buildPoints, nearestPoint, pickPoint, updatePoints, allDone } from './gameplay/points.js';
import { portal, buildPortal, pickPortal, nearPortal, updatePortal } from './gameplay/portal.js';
import { bindWindows, openW, closeW } from './ui/windows.js';
import { setLoad, hideLoader, toast, prompt, updateChips, bindHud, renderPowers } from './ui/hud.js';
import { bindAnecdote, openAnecdote } from './ui/anecdote.js';
import { bindLunes } from './ui/lunes.js';
import { openPortal, updateWarp, partir } from './ui/portal.js';
import { bindPanels } from './ui/panels.js';
import { buildMap, drawMap } from './ui/map.js';
import { bindMultivers, gererManette, rendreApercu, ramasser, cle } from './ui/multivers.js';
import { ajouterStat } from '../commun/stats.js';
import { bindVoyage } from './ui/voyage.js';

const SPAWN = { x: 0, z: 38, facing: Math.PI };

/* ---------- sans WebGL : version texte des anecdotes et des lunes ---------- */
function noWebGL(){
  $('#loader')?.remove();
  const box = $('#nogl'); box.hidden = false;
  const li = s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`;
  $('#noglList').innerHTML = DATA.anecdotes.filter(a => !a.univers_entree || a.univers_entree === parcours.entree).map(a => `<article><h3>${esc(a.titre)}</h3><p>${esc(a.contenu)}</p><ul>${a.sources.map(li).join('')}</ul></article>`).join('')
    + DATA.lunes.map(m => `<article><h3>Lune : ${esc(m.fait.titre)}</h3><p>${esc(m.fait.texte)}</p><ul>${m.fait.sources.map(li).join('')}</ul></article>`).join('');
}

async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { noWebGL(); return; }
  const { scene, camera, renderer } = game;
  setLoad('Peinture des textures…', 10); await tick();
  buildTextures(); buildMaterials(); initEffects();
  setLoad('Gonflage des nuages…', 25); await tick();
  buildSky();
  setLoad('L’île sort des nuages…', 40); await tick();
  buildIsland(); buildLevel(); buildBeach(); buildWater();
  setLoad('Les pièces, les lunes et les pouvoirs…', 60); await tick();
  buildCoins(); buildMoons(); buildPowers(); buildFlags();
  setLoad('L’herbe pousse, les papillons s’envolent…', 68); await tick();
  buildGrass(); buildAmbient();
  setLoad('Le Voyageur arrive…', 75); await tick();
  createPlayer(SPAWN.x, SPAWN.z, SPAWN.facing); snapCamera(P); buildEnemies(); buildCollect();
  // retour après un changement de qualité graphique : on reprend au même endroit
  const rep = prefs.repriseMario; prefs.repriseMario = null;
  if (rep && Date.now() - rep.t < 60000) { teleport(rep.x, rep.y, rep.z, rep.f); snapCamera(P); cam.yaw = rep.yaw; }
  setLoad('Les anecdotes s’installent…', 88); await tick();
  await buildPoints(); await buildPortal();
  Api.entrer();

  // interface
  bindWindows(); bindHud(); bindAnecdote(); bindLunes(); bindPanels(); bindVoyage(); bindMultivers(); initMusic();
  // outils communs : bouton de retour à l'île, barre de progression, pages Progression et Anecdotes des réglages, langue
  installerExtras({ slug: 'mario', hall: CONFIG.hall, store: prefs, saveStore: savePrefs, parcours: () => parcours, saveParcours, ouvrir: s => openW(s), fermer: silencieux => closeW(silencieux), partir: () => partir('hall') });
  bindPointer(renderer.domElement); buildMap(); updateChips(); renderPowers();
  emit('points', points); emit('coins', game.coins); emit('moons', moonCount());
  checkMoonConditions(allDone());
  on('moons:all', () => celebrate());
  on('click3d', ndc => {
    if (pickCollect(ndc)) { ramasser(); return; }
    if (pickPortal(ndc)) { openPortal(); return; }
    const p = pickPoint(ndc, P); if (p) openAnecdote(p);
  });

  setLoad('C’est parti !', 100);
  renderer.compile(scene, camera);
  hideLoader(); game.mode = 'play'; renderer.domElement.focus();
  toast(parcours.decouvertes.length || prefs.visiteMario ? 'Bon retour au royaume des lunes !' : `Bienvenue au royaume des lunes : ${DATA.lunes.length} lunes et ${DATA.pouvoirs.length} pouvoirs sont cachés. Réveille les balises pour voyager vite, et gare aux Bouboules !`, 5200);
  prefs.visiteMario = true; savePrefs();
  requestAnimationFrame(frame);
}

/* ---------- boucle de jeu ---------- */
const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20), t = (game.time += dt), still = !!prefs.reduce;
  pollInput(dt);
  const menuPad = gererManette(dt); // fenêtres pilotées à la manette, raccourcis (inventaire, réglages, zoom…)
  if (game.mode === 'play') {
    // interaction de proximité (touche E, ✕ de la manette)
    const near = nearCollect(P) ? 'collect' : nearPortal(P) ? 'portal' : nearestPoint(P);
    if (input.padCroix && !menuPad) { if (near) input.act = true; else input.jump = true; }
    const ax = P.pos.x, az = P.pos.z;
    updatePlayer(dt);
    { const d = Math.hypot(P.pos.x - ax, P.pos.z - az); if (d < 2) ajouterStat('distance', d); }
    prompt(near === 'collect' ? `${cle()} ramasser la gaufre (objet à collectionner)` : near === 'portal' ? `${cle()} toucher l’objet étrange` : near ? `${cle()} ${esc(near.libelle)}` : '');
    if (input.act && near) near === 'collect' ? ramasser() : near === 'portal' ? openPortal() : openAnecdote(near);
  } else prompt('');
  if (game.mode === 'warp') updateWarp(dt);
  updateGrass(t, P); updateAmbient(dt, t, P); updateEnemies(dt, t, P, PH); updateFlags(dt, t, P); updateFireworks(dt, P);
  { const s = waterAt(P.pos.x, P.pos.z); updateMusic(s !== null && P.pos.y + 1.3 < s, insideCastle(P.pos.x, P.pos.y, P.pos.z)); }
  updateCoins(dt, t, P, PH); updateMoons(dt, t, P, PH); updatePowers(dt, P, PH);
  updateBlocks(dt, t); updateEffects(dt); updateLevel(dt, t, still); updateWater(dt, t, still); updateBeach(dt, t, still); updateCastle(dt, t, P); updatePoints(t, still); updatePortal(dt, t, still); updateCollect(dt, t, still);
  updateCamera(dt, P); updateSky(P.pos);
  drawMap(P, P.facing);
  render();
  rendreApercu(dt);
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
