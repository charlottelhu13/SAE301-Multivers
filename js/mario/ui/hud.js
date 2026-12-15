/* Affichage tête haute : lunes, pièces, anecdotes, pouvoirs, messages et bandeaux */
import { $, esc } from '../core/utils.js';
import { on } from '../core/events.js';
import { parcours, uni, MODES, prefs } from '../core/store.js';
import { DATA } from '../data.js';
import { hasPower } from '../gameplay/powers.js';

export function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
export function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

let toastT = 0;
export function toast(msg, ms = 4200){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
export function announce(msg){ const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 50); }

/** grand bandeau animé (« Lune obtenue ! », « Nouveau pouvoir ! ») */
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
  on('moons', c => { $('#moonTxt').textContent = `${c.got} / ${c.total}`; });
  on('points', pts => {
    const n = pts.filter(p => p.done).length;
    $('#progTxt').textContent = `Anecdotes ${n}/${pts.length}`;
    $('#gems').innerHTML = pts.map(p => `<i class="gem${p.done ? ' on' : ''}"></i>`).join('');
  });
  on('powers', renderPowers);
  on('power:get', p => { banner('Nouveau pouvoir !', p.nom, p.couleur); announce(`Nouveau pouvoir : ${p.nom}. Clavier : ${p.touches}. Manette : ${PAD_POUVOIR[p.id] || ''}. ${p.description}`); });
  on('moon:appear', m => { toast(`Une lune est apparue : « ${m.nom} »`); announce(`Une lune est apparue : ${m.nom}.`); });
  on('tableau', e => { toast(e.n < e.total ? `« ${e.titre} » ondule… Tableau ${e.n} sur ${e.total}.` : 'Les quatre tableaux ont ondulé : quelque chose apparaît au milieu de la salle !', 4200); announce(`Tableau ${e.n} sur ${e.total} : ${e.titre}.`); });
  on('enemy:stomp', n => { if (n < 5) toast(`Bouboule éclatée ! ${n} sur 5`, 2400); else if (n === 5) toast('Cinq Bouboules éclatées : une lune apparaît près de l’arrivée !', 4200); });
  on('flag:on', f => { banner('Balise réveillée !', f.nom, f.couleur); announce(`Balise réveillée : ${f.nom}. Tu peux y revenir avec le bouton Voyage ou la touche T.`); });
  on('respawn', () => { const w = $('#fade'); w.classList.remove('on'); void w.offsetWidth; w.classList.add('on'); });
  const HINTS = {
    brick: 'Ces briques résistent aux coups de tête. Il faudrait les écraser par au-dessus…',
    ressort: 'Un second saut en l’air ? Il te faut le pouvoir Ressort (près de l’arrivée).',
    turbo: 'La ruée vers l’avant demande le pouvoir Turbo (à l’est de l’île).',
    pilonnage: 'Pour t’écraser au sol, trouve le pouvoir Pilonnage (à l’ouest).',
    chute: 'Oups ! Retour sur la terre ferme.',
    bouboule: 'Aïe ! Les Bouboules n’aiment pas qu’on les touche de côté. Saute-leur sur la tête !'
  };
  const seen = new Set();
  on('hint', k => { if (k !== 'chute' && seen.has(k)) return; seen.add(k); toast(HINTS[k] || k, 4600); });
}

// commande de chaque pouvoir à la manette (affichée après la touche du clavier)
export const PAD_POUVOIR = { ressort: '✕ en l’air', pilonnage: '○ ou L2 en l’air', turbo: '□', plume: 'maintenir ✕' };
const commandes = p => `${p.touches} / ${PAD_POUVOIR[p.id] || ''}`;
export function renderPowers(){
  const bar = $('#powers');
  bar.innerHTML = DATA.pouvoirs.map(p => {
    const ok = hasPower(p.id);
    return `<li class="pw${ok ? ' on' : ''}" style="--c:${p.couleur}" title="${esc(p.nom)} : clavier ${esc(p.touches)}, manette ${esc(PAD_POUVOIR[p.id] || '')}"><b>${esc(p.nom)}</b><span>${ok ? esc(commandes(p)) : 'à trouver'}</span></li>`;
  }).join('');
}
