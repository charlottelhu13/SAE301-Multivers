/* Fenêtre de l'objet-portail et téléportation.
   Mode guidé : un univers proposé ; mode exploration : deux au choix (RG04 à RG08).
   Tant que CONFIG.pages ne contient pas l'univers choisi, la traversée ramène à l'île principale (CONFIG.hall). */
import { $, esc } from '../core/utils.js';
import { CONFIG } from '../config.js';
import { DATA } from '../data.js';
import { game, SLUG } from '../core/state.js';
import { parcours, saveParcours, progress, saveProgress, uni } from '../core/store.js';
import { sfx } from '../core/audio.js';
import { portal } from '../gameplay/portal.js';
import { P, playerObject } from '../gameplay/player.js';
import { openW, closeW } from './windows.js';
import { announce } from './hud.js';
import { openAvis } from './panels.js';

export function openPortal(){
  const body = $('#poBody'), ex = parcours.mode === 'exploration', noted = !!parcours.avis[SLUG], S = portal.suivants;
  const obj = DATA.objets[portal.cible] || 'Un objet venu d’ailleurs';
  if (!S.length) body.innerHTML = `<p>Tu as déjà visité tous les univers de ce parcours.</p><div class="dest"><button class="btn big" data-go="hall">Retourner à l’île principale</button></div>`;
  else if (ex) body.innerHTML = `<p><strong>${esc(obj)}.</strong> Deux mondes t’appellent à travers lui. Choisis ta destination :</p>
      <div class="dest">${S.map(s => `<button class="btn alt" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button>`).join('')}</div>`;
  else { const s = S[0]; body.innerHTML = `<p><strong>${esc(obj)}.</strong> Il vient de l’univers <strong>${esc(s.nom)}</strong>. Le multivers l’a choisi pour toi, d’après les voyageurs entrés comme toi par ${esc(uni(parcours.entree).nom)}.</p>
      <div class="dest"><button class="btn big" data-go="${s.slug}"><span class="sw" style="background:${s.couleur}"></span>${esc(s.nom)}</button></div>`; }
  const ready = S.some(s => CONFIG.pages[s.slug]);
  body.insertAdjacentHTML('beforeend', (ready ? '' : `<p class="small">Cet univers est encore en construction : pour l’instant, toucher l’objet te ramène sur l’île principale, au hall des portails.</p>`)
    + (noted ? '' : `<p class="small">Avant de partir : <button class="btn alt small" id="poAvis">Noter Mario</button></p>`));
  body.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => partir(b.dataset.go)));
  $('#poAvis')?.addEventListener('click', () => { closeW(true); openAvis(); });
  openW('#wPortal');
  announce('Objet-portail : un objet venu d’un autre univers.');
}

let warp = null;
export function partir(slug){
  closeW(true); game.mode = 'warp';
  $('#warp').style.setProperty('--c', slug === 'hall' ? '#ffffff' : uni(slug).couleur);
  warp = { t: 0, slug, y: P.pos.y };
  if (slug !== 'hall') { parcours.dernierChoix = slug; saveParcours(); }
  progress.pouvoirs = []; saveProgress(); // on quitte Mario : les pouvoirs restent ici
  sfx('warp');
  announce(CONFIG.pages[slug] ? `Téléportation vers ${uni(slug).nom}…` : 'Retour à l’île principale.');
  window.dispatchEvent(new CustomEvent('multivers:portail', { detail: { depuis: SLUG, slug, mode: parcours.mode, densite: parcours.densite } }));
}

export function updateWarp(dt){
  if (!warp) return;
  const g = playerObject(); warp.t += dt; const k = Math.min(1, warp.t / 1.2);
  g.rotation.y += dt * 14 * k; g.scale.setScalar(Math.max(0.05, 0.9 * (1 - k * 0.95))); g.position.y = warp.y + k * 1.2;
  if (warp.t > 0.45) $('#warp').classList.add('on');
  if (warp.t > 1.4 && !warp.done) {
    warp.done = true;
    const page = CONFIG.pages[warp.slug] || CONFIG.hall, sep = page.includes('?') ? '&' : '?';
    location.href = `${page}${sep}retour=${SLUG}&suivant=${encodeURIComponent(warp.slug)}&mode=${parcours.mode}&densite=${parcours.densite}`;
  }
}
