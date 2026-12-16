/* Affichage tête haute : gadgets, diamants, anecdotes, messages et bandeaux */
import { $ } from '../core/utils.js';
import { on } from '../core/events.js';
import { parcours, uni, MODES, prefs } from '../core/store.js';

export function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
export function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

let toastT = 0;
export function toast(msg, ms = 4200){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
export function announce(msg){ const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 50); }

/** grand bandeau animé (« Gadget obtenu ! », « Mission réussie ! ») */
let bannerT = 0;
export function banner(title, sub, color = '#ffd23a'){
  const b = $('#banner'); b.style.setProperty('--c', color);
  b.querySelector('strong').textContent = title; b.querySelector('span').textContent = sub || '';
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
  clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove('on'), 2300);
}

let promptOn = '';
export function prompt(html){ if (html === promptOn) return; promptOn = html; const p = $('#prompt'); p.innerHTML = html; p.classList.toggle('on', !!html); }

export function updateChips(){
  $('#chipEntree').textContent = 'Entrée : ' + uni(parcours.entree).nom;
  $('#chipMode').textContent = MODES[parcours.mode];
  $('#chipDens').textContent = parcours.densite === 'riche' ? 'Beaucoup d’anecdotes (5)' : 'Peu d’anecdotes (3)';
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === parcours.mode)));
  document.querySelectorAll('[data-dens]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dens === parcours.densite)));
  document.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === prefs.quality)));
  $('#optReduce').checked = !!prefs.reduce; $('#optInvert').checked = !!prefs.invert; $('#optSound').checked = prefs.sound; $('#optMusic').checked = prefs.music;
}

export function bindHud(){
  on('coins', n => { $('#coinTxt').textContent = n; const el = $('#coins'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); });
  on('gadgets', c => { $('#moonTxt').textContent = `${c.got} / ${c.total}`; });
  on('points', pts => {
    const n = pts.filter(p => p.done).length;
    $('#progTxt').textContent = `Anecdotes ${n}/${pts.length}`;
    $('#gems').innerHTML = pts.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  });
  on('gadget:appear', m => { toast(`Un gadget est apparu : « ${m.nom} »`); announce(`Un gadget est apparu : ${m.nom}.`); });
  on('flag:on', f => { banner('Balise réveillée !', f.nom, f.couleur); announce(`Balise réveillée : ${f.nom}. Tu peux y revenir avec le bouton Voyage ou la touche T.`); });
  on('respawn', () => { const w = $('#fade'); w.classList.remove('on'); void w.offsetWidth; w.classList.add('on'); });
  const HINTS = {
    chute: 'Oups ! Retour sur la terre ferme.',
    courant: 'Le courant te ramène vers la ville : on ne peut pas nager plus loin.'
  };
  const seen = new Set();
  on('hint', k => { if (k !== 'chute' && seen.has(k)) return; seen.add(k); toast(HINTS[k] || k, 4600); });
}
