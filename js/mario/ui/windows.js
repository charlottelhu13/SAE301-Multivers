/* Fenêtres modales : ouverture, fermeture, focus piégé dans la fenêtre, touche Échap */
import { $, $$ } from '../core/utils.js';
import { game } from '../core/state.js';
import { clearKeys } from '../core/input.js';
import { stopNotes } from '../core/audio.js';

let open = null, lastFocus = null;
export const isOpen = () => !!open;
export const openWin = () => open;

export function openW(sel){
  closeW(true);
  lastFocus = document.activeElement; open = $(sel); open.hidden = false;
  if (game.mode !== 'warp') game.mode = 'dialog';
  document.querySelector('#prompt')?.classList.remove('on');
  clearKeys();
  open.querySelector('h2')?.focus();
}
export function closeW(silent = false){
  if (!open) return;
  open.hidden = true; open = null; stopNotes();
  if (game.mode === 'dialog') game.mode = 'play';
  if (!silent && lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus();
  else game.renderer?.domElement.focus();
}

export function bindWindows(){
  $$('.win').forEach(w => {
    w.addEventListener('click', e => { if (w.id === 'wRecap') return; if (e.target === w || e.target.closest('[data-close]')) closeW(); }); // la carte de fin ne se ferme pas
    w.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = [...w.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),[tabindex="0"]')].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
    });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && open && open.id !== 'wRecap') { closeW(); e.preventDefault(); } });
}
