/* Gadgets côté interface : bandeau « Gadget obtenu ! », fenêtre « Le saviez-vous ? » et dossier des gadgets */
import { $, esc } from '../core/utils.js';
import { on, emit } from '../core/events.js';
import { game } from '../core/state.js';
import { gadgets, count } from '../gameplay/gadgets.js';
import { banner, announce } from './hud.js';
import { openW, closeW, isOpen } from './windows.js';
import { sourcesHtml } from './anecdote.js';

function openFact(m){
  $('#luTag').textContent = 'Le saviez-vous ?';
  $('#luT').textContent = m.fait.titre;
  $('#luNom').textContent = `Gadget « ${m.nom} »`;
  $('#luTxt').textContent = m.fait.texte;
  $('#luSrc').innerHTML = sourcesHtml(m.fait.sources);
  $('#wLune').style.setProperty('--c', m.couleur);
  openW('#wLune');
}

export function openJournal(){
  const c = count();
  $('#jrCount').textContent = `${c.got} gadget${c.got > 1 ? 's' : ''} sur ${c.total}`;
  $('#jrList').innerHTML = gadgets.map((m, i) => m.got
    ? `<li class="got" style="--c:${m.couleur}"><span class="mn" aria-hidden="true"></span><div><b>${i + 1}. ${esc(m.nom)}</b><p>${esc(m.fait.titre)}</p><button class="btn alt small" data-fact="${m.id}">Relire l’anecdote</button></div></li>`
    : `<li><span class="mn" aria-hidden="true"></span><div><b>${i + 1}. ${esc(m.nom)}</b><p class="small">Indice : ${esc(m.indice)}</p></div></li>`).join('');
  $('#jrEnd').innerHTML = c.got === c.total ? '<strong>Ville sécurisée : toutes les missions sont réussies !</strong> <button class="btn alt small" id="jrFete">Revoir le feu d’artifice</button>' : '';
  $('#jrFete')?.addEventListener('click', () => { closeW(); emit('gadgets:all'); });
  $('#jrList').querySelectorAll('[data-fact]').forEach(b => b.addEventListener('click', () => openFact(gadgets.find(m => m.id === b.dataset.fact))));
  openW('#wJournal');
}

export function bindCarnet(){
  on('gadget:get', m => {
    const c = count();
    banner('Gadget obtenu !', `${m.nom} · ${c.got}/${c.total}`, m.couleur);
    announce(`Gadget obtenu : ${m.nom}. ${c.got} sur ${c.total}.`);
    game.mode = 'cutscene';
    setTimeout(() => { if (game.mode === 'cutscene') game.mode = 'play'; if (!isOpen()) openFact(m); if (c.got === c.total) setTimeout(() => { banner('Tous les gadgets !', 'Mission accomplie, agent : la ville n’a plus de secret pour toi', '#e22384'); announce('Tous les gadgets sont trouvés. Feu d’artifice !'); emit('gadgets:all'); }, 400); }, 1500);
  });
  $('#btnLunes').addEventListener('click', openJournal);
}
