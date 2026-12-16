/* Fenêtre d'anecdote : texte, quiz, voix de synthèse à régler, avant/après, objet à ouvrir. Réaction : nul, bien, incroyable */
import { $, $$, esc, clamp } from '../core/utils.js';
import { on } from '../core/events.js';
import { parcours, saveParcours, uni } from '../core/store.js';
import { Api } from '../core/api.js';
import { markDone } from '../gameplay/points.js';
import { openW } from './windows.js';

const TYPES = { texte: 'Anecdote', quiz: 'Quiz', voix: 'Voix', avant_apres: 'Avant / après', objet: 'Objet à ouvrir' };
let cur = null;

/** lit une phrase avec la synthèse vocale du navigateur (hauteur et vitesse réglables, comme l'éditeur de voix du jeu) */
function speak(txt, pitch, rate){
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt); u.lang = 'fr-FR'; u.pitch = pitch; u.rate = rate;
  const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.startsWith('fr')); if (v) u.voice = v;
  speechSynthesis.speak(u); return true;
}
export const sourcesHtml = list => `<h3>Sources</h3><ul>${list.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.titre)}</a></li>`).join('')}</ul>`;

export function openAnecdote(p){
  const a = p.anec; cur = a;
  $('#anTags').innerHTML = `<span class="tag">${TYPES[a.type]}</span>` + (a.univers_entree ? `<span class="tag cond">Parce que tu es entré par ${esc(uni(a.univers_entree).nom)}</span>` : '');
  $('#anT').textContent = a.titre;
  const body = $('#anBody'), d = a.donnees_interaction || {};
  if (a.type === 'quiz') {
    body.innerHTML = `<p>${esc(d.question)}</p><div class="quiz" role="group" aria-label="Choix de réponse">${d.choix.map((c, i) => `<button class="btn alt" data-i="${i}">${esc(c)}</button>`).join('')}</div><p class="verdict" id="qzV" role="status"></p><div id="qzE" hidden><p>${esc(a.contenu)}</p></div>`;
    body.querySelectorAll('.quiz .btn').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, good = i === d.bonne;
      body.querySelectorAll('.quiz .btn').forEach(x => { x.disabled = true; if (+x.dataset.i === d.bonne) { x.classList.add('good'); x.textContent = '✓ ' + x.textContent; } });
      if (!good) { b.classList.add('bad'); b.textContent = '✗ ' + b.textContent; }
      $('#qzV').textContent = good ? 'Bonne réponse !' : 'Pas tout à fait…'; $('#qzE').hidden = false; markDone(p);
    }));
  } else if (a.type === 'voix') {
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="voix">
      <label for="vxP">Hauteur</label><input type="range" id="vxP" min="0.2" max="2" step="0.1" value="1.3">
      <label for="vxR">Vitesse</label><input type="range" id="vxR" min="0.5" max="1.8" step="0.1" value="1.1">
      <button class="btn" id="vxGo">▶ Écouter la voix</button></div>
      <p class="trans" id="vxT"><strong>Transcription :</strong> ${esc(d.transcription)}</p>`;
    $('#vxGo').addEventListener('click', () => {
      const ok = speak(d.phrase, +$('#vxP').value, +$('#vxR').value);
      if (!ok) $('#vxT').insertAdjacentHTML('afterbegin', '<span class="small">Ton navigateur ne propose pas de synthèse vocale : lis la transcription. </span>');
      markDone(p);
    });
  } else if (a.type === 'avant_apres') {
    const card = (k, o) => `<div class="bacard ${k}" id="ba_${k}"><span class="yr">${esc(o.titre)}</span><span>${esc(o.texte)}</span></div>`;
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="ba"><div class="bacards">${card('av', d.avant)}${card('ap', d.apres)}</div>
      <label class="lb" for="baR">Glisse de « ${esc(d.avant.titre)} » à « ${esc(d.apres.titre)} »</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p></div>`;
    const R = $('#baR'), upd = () => {
      const k = R.value / 100, o = k >= 0.5 ? d.apres : d.avant;
      $('#ba_av').style.opacity = String(clamp(1 - k * 1.6, 0, 1)); $('#ba_ap').style.opacity = String(clamp((k - 0.375) * 1.6, 0, 1));
      $('#baV').textContent = `${o.titre} : ${o.texte}`; R.setAttribute('aria-valuetext', $('#baV').textContent);
    };
    R.addEventListener('input', () => { upd(); if (R.value > 90) markDone(p); }); upd();
  } else if (a.type === 'objet') {
    body.innerHTML = (a.consigne ? `<p class="small">${esc(a.consigne)}</p>` : '') + `<button class="btn" id="obGo">${esc(d.action || 'Ouvrir')}</button><div id="obTxt" hidden><p>${esc(a.contenu)}</p></div>`;
    $('#obGo').addEventListener('click', () => { $('#obTxt').hidden = false; $('#obGo').remove(); markDone(p); });
  } else {
    body.innerHTML = `<p>${esc(a.contenu)}</p>`;
    markDone(p);
  }
  $('#anSrc').innerHTML = sourcesHtml(a.sources);
  const r = parcours.reactions[a.id];
  $$('#wAnec [data-r]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.r === r)));
  openW('#wAnec');
}

export function bindAnecdote(){
  $$('#wAnec [data-r]').forEach(b => b.addEventListener('click', () => {
    if (!cur) return;
    parcours.reactions[cur.id] = b.dataset.r; saveParcours(); Api.reaction(cur.id, b.dataset.r);
    $$('#wAnec [data-r]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
  on('anecdote:open', openAnecdote);
}
