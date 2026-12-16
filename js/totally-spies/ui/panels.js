/* Panneaux : noter l'univers (RG11 à RG13), sources de toutes les anecdotes, réglages */
import { $, $$, esc } from '../core/utils.js';
import { DATA } from '../data.js';
import { SLUG } from '../core/state.js';
import { prefs, savePrefs, parcours, saveParcours, uni, MODES } from '../core/store.js';
import { Api } from '../core/api.js';
import { applyQuality } from '../core/renderer.js';
import { applyAmb } from '../world/sky.js';
import { syncMusic } from '../core/music.js';
import { rebuildPoints } from '../gameplay/points.js';
import { refreshSuivants } from '../gameplay/portal.js';
import { openW } from './windows.js';
import { toast, updateChips } from './hud.js';

/* ---------- avis ---------- */
let note = 0;
export function openAvis(){
  const done = parcours.avis[SLUG];
  $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" class="star" role="radio" aria-checked="false" aria-label="${n} sur 5" data-n="${n}">★</button>`).join('');
  $('#stars').querySelectorAll('button').forEach(b => b.addEventListener('click', () => setNote(+b.dataset.n)));
  $('#stars').onkeydown = e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setNote(Math.min(5, note + 1)); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setNote(Math.max(1, note - 1)); e.preventDefault(); }
  };
  setNote(done ? done.note : 0);
  $('#avForm').querySelectorAll('textarea,input,button').forEach(x => { x.disabled = !!done; });
  $('#avTxt').value = done ? done.texte : ''; $('#avPseudo').value = done ? done.pseudo : ''; countAvis();
  $('#avMsg').innerHTML = done ? `<p class="msg">Tu as noté ${esc(DATA.univers.nom)} ${done.note}/5. Avis envoyé, visible après validation.</p>` : '';
  Api.listeAvis().then(list => { if (list && list.length) $('#avListTxt').outerHTML = '<ul>' + list.map(a => `<li><strong>${esc(a.pseudo || 'Anonyme')}</strong> · ${'★'.repeat(a.note)} — ${esc(a.texte || '')}</li>`).join('') + '</ul>'; });
  openW('#wAvis');
}
function setNote(n){
  note = n;
  $('#stars').querySelectorAll('button').forEach(b => { const v = +b.dataset.n; b.setAttribute('aria-checked', String(v === n)); b.classList.toggle('on', v <= n); b.tabIndex = v === (n || 1) ? 0 : -1; });
  if (n) $('#stars').querySelector(`[data-n="${n}"]`)?.focus();
}
const countAvis = () => { $('#avCount').textContent = `${$('#avTxt').value.length} / 500 caractères`; };

/* ---------- sources ---------- */
const li = s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`;
export function openSources(){
  $('#srBody').innerHTML = '<h3 class="sec">Anecdotes des points</h3>' + DATA.anecdotes.map(a => `<div class="srcs"><h3>${esc(a.titre)}${a.univers_entree ? ` <span class="small">(voyageurs entrés par ${esc(uni(a.univers_entree).nom)})</span>` : ''}</h3><ul>${a.sources.map(li).join('')}</ul></div>`).join('')
    + '<h3 class="sec">Faits des gadgets</h3>' + DATA.gadgets.map(m => `<div class="srcs"><h3>${esc(m.fait.titre)} <span class="small">(gadget « ${esc(m.nom)} »)</span></h3><ul>${m.fait.sources.map(li).join('')}</ul></div>`).join('');
  openW('#wSrc');
}

/* ---------- liaisons ---------- */
export function bindPanels(){
  $('#btnAvis').addEventListener('click', openAvis);
  $('#btnSrc').addEventListener('click', openSources);
  $('#btnSet').addEventListener('click', () => { updateChips(); openW('#wSet'); });
  $('#avTxt').addEventListener('input', countAvis);
  $('#avForm').addEventListener('submit', async e => {
    e.preventDefault();
    if (!note) { $('#avMsg').innerHTML = '<p class="msg warn">Choisis une note de 1 à 5 étoiles.</p>'; $('#stars button')?.focus(); return; }
    const texte = $('#avTxt').value.trim().slice(0, 500), pseudo = $('#avPseudo').value.trim().slice(0, 30);
    try { await Api.avis(note, texte, pseudo); } catch (err) { $('#avMsg').innerHTML = '<p class="msg warn">Envoi impossible pour le moment, réessaie plus tard.</p>'; return; }
    parcours.avis[SLUG] = { note, texte, pseudo, statut: 'en_attente', date: Date.now() }; saveParcours();
    $('#avForm').querySelectorAll('textarea,input,button').forEach(x => { x.disabled = true; });
    $('#avMsg').innerHTML = '<p class="msg">Avis envoyé, visible après validation.</p>';
  });
  $$('[data-amb]').forEach(b => b.addEventListener('click', () => { prefs.amb = b.dataset.amb; savePrefs(); applyAmb(); }));
  $$('[data-mode]').forEach(b => b.addEventListener('click', async () => { parcours.mode = b.dataset.mode; prefs.mode = parcours.mode; savePrefs(); saveParcours(); await refreshSuivants(); updateChips(); toast(MODES[parcours.mode] + ' activé.'); }));
  $$('[data-dens]').forEach(b => b.addEventListener('click', async () => {
    if (parcours.densite === b.dataset.dens) return;
    parcours.densite = b.dataset.dens; prefs.densite = parcours.densite; savePrefs(); saveParcours();
    await rebuildPoints(); updateChips();
    toast(parcours.densite === 'riche' ? 'Beaucoup d’anecdotes : jusqu’à 5 points dans la ville.' : 'Peu d’anecdotes : 3 points dans la ville.');
  }));
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { prefs.quality = b.dataset.q; savePrefs(); applyQuality(); updateChips(); }));
  $('#optReduce').addEventListener('change', e => { prefs.reduce = e.target.checked; savePrefs(); });
  $('#optInvert').addEventListener('change', e => { prefs.invert = e.target.checked; savePrefs(); });
  $('#optSound').addEventListener('change', e => { prefs.sound = e.target.checked; savePrefs(); syncMusic(); });
  $('#optMusic').addEventListener('change', e => { prefs.music = e.target.checked; savePrefs(); syncMusic(); });
}
