/* Liste accessible des points (touche Tab) : chaque bouton amène le Voyageur au point et l'ouvre */
import { $ } from '../core/utils.js';
import { on } from '../core/events.js';
import { points } from '../gameplay/points.js';
import { portal } from '../gameplay/portal.js';
import { P, teleport } from '../gameplay/player.js';
import { snapCamera } from '../gameplay/camera.js';
import { freeAt, supportBelow } from '../world/colliders.js';
import { openAnecdote } from './anecdote.js';
import { openPortal } from './portal.js';
import { openJournal } from './dossier.js';
import { contacts } from '../gameplay/contacts.js';
import { openContact } from './contacts.js';

function near(at){
  for (const [dx, dz] of [[0, 2], [2, 0], [-2, 0], [0, -2], [1.5, 1.5], [-1.5, 1.5], [1.5, -1.5], [-1.5, -1.5]]) {
    const x = at.x + dx, z = at.z + dz, s = supportBelow(x, z, 0.3, at.y + 0.5);
    if (s.h > -100 && freeAt(x, s.h, z, 0.32, 1.7)) { teleport(x, s.h, z, Math.atan2(at.x - x, at.z - z)); snapCamera(P); return; }
  }
}

function build(){
  const nav = $('#srnav'); nav.innerHTML = '';
  const add = (label, aria, fn) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = label; b.setAttribute('aria-label', aria); b.addEventListener('click', fn); nav.appendChild(b); };
  for (const p of points) add('Anecdote : ' + p.libelle, 'Anecdote. ' + p.texte_alt, () => { near(p.at); openAnecdote(p); });
  if (portal.pt) add('Objet-portail : ' + portal.pt.libelle, 'Objet-portail. ' + portal.pt.texte_alt, () => { near(portal.pt.at); openPortal(); });
  for (const h of contacts) add('Parler à ' + h.nom, `Contact : ${h.nom}. ${h.ok ? 'Mission réussie.' : h.bulle}`, () => { near(h.pos.clone().setY(h.pos.y + 0.5)); openContact(h); });
  add('Dossier des gadgets', 'Dossier des gadgets : indices et anecdotes des gadgets trouvés', openJournal);
}

export function bindSrNav(){ on('points', build); }
