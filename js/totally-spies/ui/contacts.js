/* Interface des contacts et des kiosques : fenêtre de mission (objet à rapporter, déguisement, caméras, escorte,
   code d'accès), kiosques du centre commercial (Chic & Secret, Smoothie Bar), sac de l'agent */
import { $, esc } from '../core/utils.js';
import { DATA } from '../data.js';
import { game } from '../core/state.js';
import { on } from '../core/events.js';
import { progress, saveProgress } from '../core/store.js';
import { inBag, buy, solve, suivre, remettre, byId } from '../gameplay/contacts.js';
import { countOff } from '../gameplay/securite.js';
import { openW, closeW } from './windows.js';
import { toast, announce, banner } from './hud.js';

const itemOf = id => DATA.objets_ville.find(o => o.id === id);
const BAVARDAGE = ['Reste discret, on ne sait jamais qui écoute.', 'Le Smoothie Bar fait le meilleur smoothie fraise de la ville.', 'Tu as vu le dirigeable rose ? Il tourne au-dessus de la mer depuis ce matin.', 'Un bon agent regarde toujours où sont les caméras.', 'Le soir, les vitres de l’Agence s’allument en rose.'];
const OU = {
  boutique: o => `Le kiosque « Chic & Secret », devant le centre commercial, en vend (${o.prix} diamants).`,
  smoothie: o => `Le Smoothie Bar en vend (${o.prix} diamants).`,
  lasers: () => 'Elle est sur un socle, tout au fond du couloir à lasers.',
  toits: () => 'Grimpe sur les caisses au bout de la rue des boutiques, puis saute de toit en toit.'
};

export function openContact(h){
  const body = $('#habBody');
  $('#habT').textContent = h.nom; $('#wHab').style.setProperty('--c', h.couleur);
  let html = '', actions = [];
  if (h.ok) html = `<p class="bulle">${esc(h.merci)}</p><p class="small">${esc(BAVARDAGE[(h.nom.length + Math.floor(game.time / 20)) % BAVARDAGE.length])}</p>`;
  else {
    html = `<p class="bulle">${esc(h.bulle)}</p>`;
    if (h.mission === 'escorte') {
      html += h.mode === 'suit' ? '<p class="small">Rio te suit. Emmène-le jusqu’au van rose garé devant l’Agence, au bout du boulevard.</p>' : '';
      if (h.mode !== 'suit') actions.push(['Je t’escorte !', () => { suivre(h); closeW(); toast('Rio te suit : direction le van de l’Agence, au nord du boulevard.', 4200); }]);
    } else if (h.mission === 'cameras') {
      const n = countOff();
      html += `<p class="small">Caméras coupées : <strong>${n} / 3</strong>. Approche-toi d’une caméra par derrière, hors de son cône rouge, et appuie sur E. Les caisses de la cour cachent du regard.</p>`;
      if (n >= 3) actions.push(['Les trois caméras sont coupées', () => { solve(h); openContact(h); }]);
    } else if (h.mission === 'code') {
      progress.etapes['demande-' + h.id] = true; saveProgress();
      if (inBag(h.veut)) actions.push([`Donner : ${itemOf(h.veut).nom}`, () => { solve(h); openContact(h); }]);
      else html += `<p class="small">${esc(byId(h.aupres)?.nom || 'Ton contact')} l’a. Va la voir.</p>`;
    } else if (h.veut && inBag(h.veut)) {
      actions.push([`Donner : ${itemOf(h.veut).nom}`, () => { solve(h); openContact(h); }]);
    } else if (h.veut) {
      const o = itemOf(h.veut);
      html += `<p class="small">${esc((OU[o.lieu] || (() => 'Cherche bien, ça doit briller quelque part.'))(o))}</p>`;
    }
  }
  // un contact peut remettre un objet à un autre (Nova donne son code d'accès pour Max)
  for (const other of DATA.contacts) {
    if (other.aupres !== h.id) continue;
    const o = byId(other.id);
    if (o && !o.ok && progress.etapes['demande-' + o.id] && !inBag(o.veut)) {
      html += `<p class="bulle">${esc(o.nom)} a besoin de mon code ? Tiens, le voici. Ne le perds pas !</p>`;
      actions.push([`Prendre : ${itemOf(o.veut).nom}`, () => { remettre(o.veut); toast(`Tu as reçu « ${itemOf(o.veut).nom} ». Apporte-le à ${o.nom}.`, 4200); openContact(h); }]);
    }
  }
  body.innerHTML = html + (actions.length ? `<div class="dest">${actions.map((a, i) => `<button class="btn${i ? ' alt' : ''}" data-a="${i}">${esc(a[0])}</button>`).join('')}</div>` : '');
  body.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => actions[+b.dataset.a][1]()));
  openW('#wHab');
}

const SHOPS = { boutique: ['Chic & Secret', 'Kiosque · déguisements'], smoothie: ['Smoothie Bar', 'Kiosque · boissons'] };
export function openShop(lieu){
  const list = DATA.objets_ville.filter(o => o.lieu === lieu);
  $('#shopT').textContent = SHOPS[lieu][0]; $('#shopTag').textContent = SHOPS[lieu][1];
  const draw = () => {
    $('#shopBody').innerHTML = `<p class="small">Tu as <strong>${game.coins}</strong> diamant${game.coins > 1 ? 's' : ''}.</p><ul class="shop">` + list.map(o => {
      const has = inBag(o.id), poor = game.coins < o.prix;
      return `<li><span class="ic" style="--c:${o.couleur}" aria-hidden="true"></span><b>${esc(o.nom)}</b><span class="prix">${o.prix} diamants</span>
        <button class="btn alt small" data-buy="${o.id}" ${has || poor ? 'disabled' : ''}>${has ? 'Dans ton sac' : poor ? 'Pas assez' : 'Acheter'}</button></li>`;
    }).join('') + '</ul>';
    $('#shopBody').querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => {
      const o = itemOf(b.dataset.buy); if (buy(o)) { announce(`${o.nom} ajouté à ton sac.`); draw(); }
    }));
  };
  draw(); openW('#wShop');
}

function renderBag(sac){
  $('#bag').innerHTML = sac.length ? sac.map(id => { const o = itemOf(id); return `<li style="--c:${o.couleur}" title="${esc(o.nom)}"><span class="ic"></span>${esc(o.nom)}</li>`; }).join('') : '<li class="vide">Sac vide</li>';
}

export function bindContacts(){
  on('sac', renderBag); renderBag(progress.sac);
  on('contact:ok', h => { banner('Mission réussie !', h.nom + ' te remercie', h.couleur); announce(`Mission réussie pour ${h.nom} : un gadget apparaît au-dessus de sa tête.`); });
  on('objet:trouve', o => toast(`Tu as récupéré : ${o.nom}. C’est dans ton sac.`, 3600));
  on('camera:off', n => { toast(n >= 3 ? 'Les trois caméras sont coupées ! Retourne voir la Dre Lina.' : `Caméra coupée (${n} / 3).`, 3600); announce(`Caméra coupée, ${n} sur 3.`); });
  on('alarme', msg => { banner('Alarme !', 'Retour au point de départ', '#ff2a55'); toast(msg, 3800); announce(msg); document.body.classList.add('alarme'); setTimeout(() => document.body.classList.remove('alarme'), 900); });
  on('vu', k => { const el = $('#vu'); if (!el) return; el.style.setProperty('--k', k); el.classList.toggle('on', k > 0.02); });
}
