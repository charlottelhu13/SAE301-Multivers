/* Voyage rapide : la liste des balises réveillées, pour s'y téléporter */
import { $, esc } from '../core/utils.js';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { FLAGS, isOn, landing } from '../gameplay/flags.js';
import { P, teleport } from '../gameplay/player.js';
import { snapCamera } from '../gameplay/camera.js';
import { openW, closeW } from './windows.js';
import { toast } from './hud.js';

export function openVoyage(){
  const n = FLAGS.filter(isOn).length;
  $('#voCount').textContent = n ? `${n} balise${n > 1 ? 's' : ''} réveillée${n > 1 ? 's' : ''} sur ${FLAGS.length}` : 'Aucune balise réveillée pour l’instant : touche un mât à fanion pour le réveiller.';
  $('#voList').innerHTML = FLAGS.map(f => isOn(f)
    ? `<li style="--c:${f.couleur}"><span class="fl" aria-hidden="true"></span><button class="btn alt" data-go="${f.id}">${esc(f.nom)}</button></li>`
    : `<li class="off"><span class="fl" aria-hidden="true"></span><span class="small">Balise endormie</span></li>`).join('');
  $('#voList').querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(FLAGS.find(f => f.id === b.dataset.go))));
  openW('#wVoyage');
}

function go(f){
  closeW(true);
  const l = landing(f);
  emit('respawn'); sfx('warp');
  setTimeout(() => { teleport(l.x, l.y, l.z, l.face); P.swim = false; snapCamera(P); game.renderer?.domElement.focus(); toast(`Arrivée : ${f.nom}`, 2200); }, 180);
}

export function bindVoyage(){
  $('#btnVoyage').addEventListener('click', openVoyage);
  addEventListener('keydown', e => { if (e.code === 'KeyT' && game.mode === 'play' && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) openVoyage(); });
}
