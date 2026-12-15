/* Fenêtre d'anecdote : texte, quiz, son jouable, avant/après, objet à trouver. Réaction : nul, bien, incroyable */
import { $, $$, esc, clamp, mulberry32 } from '../core/utils.js';
import { on } from '../core/events.js';
import { parcours, saveParcours, uni } from '../core/store.js';
import { Api } from '../core/api.js';
import { playChannel, playAll } from '../core/audio.js';
import { markDone } from '../gameplay/points.js';
import { openW } from './windows.js';

const TYPES = { texte: 'Anecdote', quiz: 'Quiz', son: 'Son', avant_apres: 'Avant / après', objet: 'Objet à trouver' };
let cur = null;

/** petite forme d'onde dessinée en SVG pour chaque canal sonore */
const waveSvg = ch => {
  let d = '';
  if (ch.type === 'pulse') { const w = 20; for (let i = 0; i < 4; i++) { const x0 = i * w, hi = w * ch.duty; d += `${i ? 'L' : 'M'}${x0} 22 L${x0} 4 L${x0 + hi} 4 L${x0 + hi} 22 L${x0 + w} 22 `; } }
  else if (ch.type === 'triangle') { for (let i = 0; i <= 8; i++) d += `${i ? 'L' : 'M'}${i * 10} ${i % 2 ? 4 : 22} `; }
  else { const r = mulberry32(3); for (let i = 0; i <= 40; i++) d += `${i ? 'L' : 'M'}${i * 2} ${r() < 0.5 ? 4 : 22} `; }
  return `<svg viewBox="0 0 80 26" aria-hidden="true"><path d="${d}" fill="none" stroke="#2a2233" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
};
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
  } else if (a.type === 'son') {
    body.innerHTML = `<p>${esc(a.contenu)}</p><p><strong>Écoute chaque canal :</strong></p>
      <div class="chan" role="group" aria-label="Canaux sonores">${d.canaux.map(c => `<button class="btn alt" data-ch="${c.id}">${waveSvg(c)}<span>${esc(c.nom)}</span></button>`).join('')}<button class="btn all" data-all>▶ Tous ensemble</button></div>
      <p class="trans"><strong>Transcription :</strong> ${esc(d.transcription)}</p>`;
    body.querySelectorAll('[data-ch]').forEach(b => b.addEventListener('click', () => { playChannel(d.canaux.find(c => c.id === b.dataset.ch)); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 650); markDone(p); }));
    body.querySelector('[data-all]').addEventListener('click', () => { playAll(d.canaux); markDone(p); });
  } else if (a.type === 'avant_apres') {
    const card = (k, o) => `<div class="bacard ${k}" id="ba_${k}"><span class="yr">${o.annee}</span><b>Jeu</b><span>${esc(o.jeu)}</span><b>Nom</b><span>${esc(o.nom)}</span><b>Métier</b><span>${esc(o.metier)} · ${esc(o.lieu)}</span></div>`;
    body.innerHTML = `<p>${esc(a.contenu)}</p><div class="ba"><div class="bacards">${card('av', d.avant)}${card('ap', d.apres)}</div>
      <label class="lb" for="baR">Glisse de ${d.avant.annee} à ${d.apres.annee}</label><input type="range" id="baR" min="0" max="100" value="0"><p class="vals" id="baV" aria-live="polite"></p></div>`;
    const R = $('#baR'), upd = () => {
      const k = R.value / 100, o = k >= 0.5 ? d.apres : d.avant;
      $('#ba_av').style.opacity = String(clamp(1 - k * 1.6, 0, 1)); $('#ba_ap').style.opacity = String(clamp((k - 0.375) * 1.6, 0, 1));
      $('#baV').textContent = `${o.annee} : ${o.metier.toLowerCase()} dans ${o.jeu}, appelé ${o.nom}`; R.setAttribute('aria-valuetext', $('#baV').textContent);
    };
    R.addEventListener('input', () => { upd(); if (R.value > 90) markDone(p); }); upd();
  } else {
    body.innerHTML = (a.type === 'objet' && a.consigne ? `<p class="small">${esc(a.consigne)}</p>` : '') + `<p>${esc(a.contenu)}</p>`;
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
