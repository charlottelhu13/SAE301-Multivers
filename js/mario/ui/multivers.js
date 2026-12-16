/* Fonctions communes à tout Multivers Escape, branchées dans l'univers Mario :
   inventaire et objet caché, skins, fin du parcours et carte, manette dans les fenêtres, encadré des touches, statistiques. */
import { $, $$ } from '../core/utils.js';
import { on } from '../core/events.js';
import { game } from '../core/state.js';
import { prefs, savePrefs, parcours, saveParcours } from '../core/store.js';
import { CONFIG } from '../config.js';
import { manette } from '../core/input.js';
import { sfx } from '../core/audio.js';
import { BTN, piloterMenu, G } from '../../commun/manette.js';
import { rendreInventaire, compte, ajouterObjet } from '../../commun/inventaire.js';
import { rendreSkins, iconeSkin, lireSkin } from '../../commun/skins.js';
import { creerApercu } from '../../commun/apercu.js';
import { terminerParcours, rendreRecap, recommencer } from '../../commun/recap.js';
import { ajouterStat } from '../../commun/stats.js';
import { changerSkin } from '../gameplay/player.js';
import { persoD } from '../gameplay/voyageur.js';
import { cam } from '../gameplay/camera.js';
import { burst } from '../gameplay/effects.js';
import { collect, ramasserCollect } from '../gameplay/collect.js';
import { applyAmb } from '../world/sky.js';
import { openW, closeW, openWin } from './windows.js';
import { toast, banner, announce, updateChips } from './hud.js';
import { openVoyage } from './voyage.js';
import { openJournal } from './lunes.js';
import { openAvis } from './panels.js';
import { creerVueEpuree } from '../../commun/epure.js';
let epure = null;

/* ---------- clavier ou manette : touches affichées ---------- */
export let controle = prefs.controle === 'manette' ? 'manette' : 'clavier';
export const cle = (k = 'E') => controle === 'manette' ? G.croix : `<span class="k">${k}</span>`;
function setControle(c, auto){
  controle = c; prefs.controle = c; savePrefs();
  $$('[data-ctl]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctl === c)));
  $$('[data-liste]').forEach(l => { l.hidden = l.dataset.liste !== c; });
  if (auto) toast('Manette détectée : les touches affichées sont celles de la manette.');
}
function reduireTouches(r){
  r ??= !$('#keys').classList.contains('reduit');
  $('#keys').classList.toggle('reduit', r); $('#keysList').hidden = r;
  const b = $('#keysTog'); b.setAttribute('aria-expanded', String(!r)); b.querySelector('.kt-txt').textContent = r ? 'Touches' : 'Réduire';
  prefs.touches = r ? 'reduit' : 'ouvert'; savePrefs();
}

/* ---------- inventaire et objet caché ---------- */
export function ouvrirInventaire(){ rendreInventaire($('#invBody')); openW('#wInv'); }
function majBadge(){ const c = compte(); $('#invBadge').textContent = c.n + '/' + c.total; }
export function ramasser(){
  if (!ramasserCollect()) return;
  burst(collect.at.clone(), '#dff8ff', 26, 4, 2); sfx('appear');
  ajouterObjet('gaufre'); const c = compte();
  banner('Objet à collectionner !', 'Une gaufre surgelée, venue de Stranger Things', '#7fd8ff');
  toast(`Objet à collectionner trouvé : une gaufre surgelée, venue de Stranger Things (${c.n} / ${c.total}). Touche I pour l’inventaire.`, 6000);
  announce(`Objet à collectionner trouvé : gaufre surgelée, venue de Stranger Things. ${c.n} sur ${c.total}.`);
}

/* ---------- skins ---------- */
let apercu = null;
export function ouvrirSkins(){
  rendreSkins($('#skinBody')); openW('#wSkin');
  if (!apercu) apercu = creerApercu(persoD(), $('#skinApercu'), () => !!prefs.reduce);
  apercu.maj(lireSkin());
}
export function rendreApercu(dt){ if (apercu && openWin()?.id === 'wSkin') apercu.rendre(dt); }

/* ---------- fin du parcours (RG03) ---------- */
function ouvrirFin(){ openW('#wFin'); $('#finNon').focus(); }
function imagePerso(w, h){
  const ap = creerApercu(persoD(), document.createElement('canvas')); ap.maj(lireSkin());
  const img = ap.image(w, h), copie = document.createElement('canvas'); copie.width = w; copie.height = h;
  if (img) copie.getContext('2d').drawImage(img, 0, 0); ap.liberer(); return copie;
}
async function confirmerFin(){
  closeW(true); saveParcours(); const p = terminerParcours(CONFIG.api);
  Object.assign(parcours, { statut: p.statut, fin: p.fin, profil: p.profil });
  $('#recapBody').innerHTML = ''; openW('#wRecap');
  await rendreRecap($('#recapBody'), { api: CONFIG.api, perso: imagePerso, recommencer: () => recommencer(CONFIG.hall) });
  if (controle !== 'manette') $('#recapT')?.focus();
}

/* ---------- ambiance ---------- */
const AMB = ['jour', 'aurore', 'nuit'], AMB_NOM = { jour: 'Jour', aurore: 'Coucher de soleil', nuit: 'Nuit' };
function changerAmbiance(){ prefs.amb = AMB[(AMB.indexOf(prefs.amb) + 1) % 3]; savePrefs(); applyAmb(); updateChips(); toast('Ambiance : ' + AMB_NOM[prefs.amb]); }

/* ---------- manette : fenêtres (croix pour choisir, ✕ valider, ○ retour) et raccourcis en jeu ---------- */
export function gererManette(dt){
  if (!manette.pad) return false;
  const w = openWin();
  if (w) {
    const recap = w.id === 'wRecap';
    piloterMenu(manette, { el: w.querySelector('.panel') || w, fermer: recap ? null : () => closeW(), premier: w.id === 'wFin' ? '#finNon' : recap ? '.rc-dl' : null }, dt, controle === 'manette');
    if (!recap) {
      if (manette.appui(BTN.TRIANGLE)) { if (w.id === 'wInv') closeW(); else ouvrirInventaire(); }
      if (manette.appui(BTN.OPTIONS)) { if (w.id === 'wSet') closeW(); else { updateChips(); openW('#wSet'); } }
      if (manette.appui(BTN.SHARE)) { if (w.id === 'wJournal') closeW(); else openJournal(); }
      if (manette.appui(BTN.PAVE)) { if (w.id === 'wVoyage') closeW(); else openVoyage(); }
    }
    return true;
  }
  piloterMenu(manette, null);
  if (game.mode !== 'play') return false;
  if (manette.appui(BTN.TRIANGLE)) ouvrirInventaire();
  if (manette.appui(BTN.OPTIONS)) { updateChips(); openW('#wSet'); }
  if (manette.appui(BTN.PAVE)) openVoyage(); // pavé tactile
  if (manette.appui(BTN.R3)) epure.basculer();
  if (manette.appui(BTN.SHARE)) openJournal();
  if (manette.appui(BTN.GAUCHE)) changerAmbiance();
  if (manette.appui(BTN.DROITE)) ouvrirSkins();
  if (manette.tenu(BTN.HAUT)) cam.dist = Math.max(3.5, cam.dist - dt * 7);
  if (manette.tenu(BTN.BAS)) cam.dist = Math.min(15, cam.dist + dt * 7);
  return false;
}

export function bindMultivers(){
  $('#btnSkin').innerHTML = iconeSkin(38);
  $('#btnSkin').addEventListener('click', ouvrirSkins);
  $('#btnInv').addEventListener('click', ouvrirInventaire);
  $('#btnFin').addEventListener('click', ouvrirFin);
  $('#setFin').addEventListener('click', ouvrirFin);
  $('#finNon').addEventListener('click', () => closeW());
  $('#finOui').addEventListener('click', confirmerFin);
  // raccourcis des réglages (accessibles à la manette avec Options)
  $('#setLunes').addEventListener('click', openJournal);
  $('#setVoyage').addEventListener('click', openVoyage);
  $('#setAvis').addEventListener('click', openAvis);
  $('#setInv').addEventListener('click', ouvrirInventaire);
  $$('[data-ctl]').forEach(b => b.addEventListener('click', () => setControle(b.dataset.ctl)));
  $('#keysTog').addEventListener('click', () => { reduireTouches(); game.renderer.domElement.focus(); });
  setControle(controle); reduireTouches(prefs.touches === 'reduit');
  // vue épurée (bouton œil, V, R3) : seulement la carte, les lunes, les pièces et les anecdotes
  epure = creerVueEpuree({ bouton: $('#btnVue'), option: $('#optEpure'), prefs, sauver: savePrefs, toast, apres: () => game.renderer.domElement.focus() });
  on('pad:actif', () => { if (controle !== 'manette') setControle('manette', true); });
  addEventListener('keydown', e => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || e.repeat) return;
    if (e.code === 'KeyI') { const w = openWin(); if (w && w.id === 'wInv') closeW(); else if (game.mode === 'play') ouvrirInventaire(); }
    if (e.code === 'KeyH' && game.mode === 'play') reduireTouches();
    if (e.code === 'KeyV' && game.mode === 'play') epure.basculer();
  });
  addEventListener('multivers:inventaire', () => { majBadge(); const b = $('#btnInv'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); });
  addEventListener('multivers:skin', () => { changerSkin(); if (apercu) apercu.maj(lireSkin()); });
  on('moon:get', () => ajouterStat('lunes'));
  majBadge();
}
