/* Lunes côté interface : bandeau « Lune obtenue ! », fenêtre « Le saviez-vous ? » et carnet des lunes */
import { $, esc } from '../core/utils.js';
import { on, emit } from '../core/events.js';
import { game } from '../core/state.js';
import { moons, count } from '../gameplay/moons.js';
import { banner, announce } from './hud.js';
import { openW, closeW, isOpen } from './windows.js';
import { sourcesHtml } from './anecdote.js';

function openFact(m){
  $('#luTag').textContent = 'Le saviez-vous ?';
  $('#luT').textContent = m.fait.titre;
  $('#luNom').textContent = `Lune « ${m.nom} »`;
  $('#luTxt').textContent = m.fait.texte;
  $('#luSrc').innerHTML = sourcesHtml(m.fait.sources);
  $('#wLune').style.setProperty('--c', m.couleur);
  openW('#wLune');
}

export function openJournal(){
  const c = count();
  $('#jrCount').textContent = `${c.got} lune${c.got > 1 ? 's' : ''} sur ${c.total}`;
  $('#jrList').innerHTML = moons.map((m, i) => m.got
    ? `<li class="got" style="--c:${m.couleur}"><span class="mn" aria-hidden="true"></span><div><b>${i + 1}. ${esc(m.nom)}</b><p>${esc(m.fait.titre)}</p><button class="btn alt small" data-fact="${m.id}">Relire l’anecdote</button></div></li>`
    : `<li><span class="mn" aria-hidden="true"></span><div><b>${i + 1}. ${esc(m.nom)}</b><p class="small">Indice : ${esc(m.indice)}</p></div></li>`).join('');
  $('#jrEnd').innerHTML = c.got === c.total ? '<strong>Royaume terminé : bravo !</strong> <button class="btn alt small" id="jrFete">Revoir le feu d’artifice</button>' : '';
  $('#jrFete')?.addEventListener('click', () => { closeW(); emit('moons:all'); });
  $('#jrList').querySelectorAll('[data-fact]').forEach(b => b.addEventListener('click', () => openFact(moons.find(m => m.id === b.dataset.fact))));
  openW('#wJournal');
}

export function bindLunes(){
  on('moon:get', m => {
    const c = count();
    banner('Lune obtenue !', `${m.nom} · ${c.got}/${c.total}`, m.couleur);
    announce(`Lune obtenue : ${m.nom}. ${c.got} sur ${c.total}.`);
    game.mode = 'cutscene';
    setTimeout(() => { if (game.mode === 'cutscene') game.mode = 'play'; if (!isOpen()) openFact(m); if (c.got === c.total) setTimeout(() => { banner('Toutes les lunes !', 'Le royaume n’a plus de secret pour toi', '#ffd23a'); announce('Toutes les lunes sont trouvées. Feu d’artifice !'); emit('moons:all'); }, 400); }, 1500);
  });
  $('#moons').addEventListener('click', openJournal); // le compteur de lunes ouvre le carnet
  addEventListener('keydown', e => { if (e.code === 'KeyL' && !e.repeat && game.mode === 'play' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) openJournal(); });
}
