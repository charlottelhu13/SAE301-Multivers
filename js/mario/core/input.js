/* Commandes : clavier (AZERTY et QWERTY), souris, écran tactile et manette.
   Tout est traduit en un seul objet `input`, lu à chaque image par le joueur et la caméra. */
import { game } from './state.js';
import { emit } from './events.js';
import { $ } from './utils.js';
import { creerManette, BTN } from '../../commun/manette.js';

export const input = {
  x: 0, z: 0,            // déplacement voulu (-1..1), z positif = vers l'avant de la caméra
  run: false,
  jump: false, jumpHeld: false, dash: false, pound: false, act: false,
  lookX: 0, lookY: 0, zoom: 0,
  usingPad: false,
  padCroix: false        // ✕ de la manette : interagir si quelque chose est proche, sinon sauter (décidé dans main.js)
};
// manette commune à tout le site (js/commun/manette.js) : lue une seule fois par image
export const manette = creerManette(() => { input.usingPad = true; emit('pad:actif'); });

const keys = new Set();
const KEYMAP = {
  fwd: ['KeyW', 'KeyZ', 'ArrowUp'], back: ['KeyS', 'ArrowDown'], left: ['KeyA', 'KeyQ', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
  run: ['ShiftLeft', 'ShiftRight'], jump: ['Space'], dash: ['KeyF'], pound: ['KeyC', 'ControlLeft', 'ControlRight'], act: ['KeyE', 'Enter']
};
const down = a => KEYMAP[a].some(k => keys.has(k));
const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);

addEventListener('keydown', e => {
  if (typing() || game.mode !== 'play') return;
  if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
  if (e.repeat) return;
  keys.add(e.code);
  if (KEYMAP.jump.includes(e.code)) input.jump = true;
  if (KEYMAP.dash.includes(e.code)) input.dash = true;
  if (KEYMAP.pound.includes(e.code)) input.pound = true;
  if (KEYMAP.act.includes(e.code) && document.activeElement === game.renderer?.domElement || e.code === 'KeyE') input.act = true;
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
export const clearKeys = () => { keys.clear(); input.jump = input.dash = input.pound = input.act = input.padCroix = false; };

/* ---------- souris et doigt sur la scène : faire tourner la caméra, cliquer sur un objet ---------- */
let drag = null;
export function bindPointer(canvas){
  canvas.addEventListener('pointerdown', e => {
    if (e.target !== canvas) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
    canvas.setPointerCapture(e.pointerId); canvas.focus();
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const k = e.pointerType === 'touch' ? 1.6 : 1;
    input.lookX += (e.clientX - drag.x) * k; input.lookY += (e.clientY - drag.y) * k;
    drag.x = e.clientX; drag.y = e.clientY;
  });
  const up = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy), quick = performance.now() - drag.t < 350;
    if (moved < 7 && quick && game.mode === 'play') emit('click3d', { x: e.clientX / innerWidth * 2 - 1, y: -(e.clientY / innerHeight) * 2 + 1 });
    drag = null;
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { input.zoom += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  bindTouch();
}

/* ---------- commandes tactiles : joystick à gauche, boutons à droite ---------- */
const joy = { id: null, x: 0, y: 0 };
function bindTouch(){
  const pad = $('#joy'), knob = $('#joyK');
  if (!pad) return;
  const setKnob = (dx, dy) => { knob.style.transform = `translate(${dx}px, ${dy}px)`; };
  pad.addEventListener('pointerdown', e => { joy.id = e.pointerId; pad.setPointerCapture(e.pointerId); move(e); });
  const move = e => {
    if (e.pointerId !== joy.id) return;
    const r = pad.getBoundingClientRect(), R = r.width / 2;
    let dx = e.clientX - r.left - R, dy = e.clientY - r.top - R; const d = Math.hypot(dx, dy);
    if (d > R) { dx *= R / d; dy *= R / d; }
    joy.x = dx / R; joy.y = dy / R; setKnob(dx, dy);
  };
  pad.addEventListener('pointermove', move);
  const end = e => { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; setKnob(0, 0); };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
  const hold = (id, onDown, onUp) => { const b = $(id); if (!b) return; b.addEventListener('pointerdown', e => { e.preventDefault(); onDown(); }); b.addEventListener('pointerup', () => onUp && onUp()); b.addEventListener('pointerleave', () => onUp && onUp()); };
  hold('#tJump', () => { input.jump = true; touchJump = true; }, () => { touchJump = false; });
  hold('#tDash', () => { input.dash = true; });
  hold('#tPound', () => { input.pound = true; });
  hold('#tAct', () => { input.act = true; });
}
let touchJump = false;

/* ---------- manette (en jeu ; les fenêtres sont pilotées dans ui/multivers.js) ----------
   ✕ interagir ou sauter · □ turbo · ○ ou L2 pilonnage / plonger · R1, R2 ou L3 courir
   △ inventaire, Options réglages, pavé tactile voyage, R3 vue épurée, croix : ↑↓ zoom, ← ambiance, → personnage */
function pollPad(){
  const gp = manette.lire();
  if (!gp || game.mode !== 'play') return null;
  const s = { x: manette.axe(0), y: manette.axe(1), rx: manette.axe(2), ry: manette.axe(3) };
  if (manette.appui(BTN.CROIX)) input.padCroix = true;
  if (manette.appui(BTN.CARRE)) input.dash = true;
  if (manette.appui(BTN.ROND) || manette.appui(BTN.L2)) input.pound = true;
  s.jumpHeld = manette.tenu(BTN.CROIX); s.run = manette.tenu(BTN.R1) || manette.tenu(BTN.R2) || manette.tenu(BTN.L3);
  return s;
}

/** À appeler une fois par image, avant la mise à jour du joueur */
export function pollInput(dt){
  let x = (down('right') ? 1 : 0) - (down('left') ? 1 : 0), z = (down('fwd') ? 1 : 0) - (down('back') ? 1 : 0);
  let held = down('jump') || touchJump, run = down('run');
  if (joy.id !== null) { x = joy.x; z = -joy.y; run = Math.hypot(joy.x, joy.y) > 0.85; }
  const pad = pollPad();
  if (pad && (pad.x || pad.y)) { x = pad.x; z = -pad.y; run = run || pad.run || Math.hypot(pad.x, pad.y) > 0.9; }
  if (pad) { held = held || pad.jumpHeld; input.lookX += pad.rx * 520 * dt; input.lookY += pad.ry * 360 * dt; }
  const m = Math.hypot(x, z); if (m > 1) { x /= m; z /= m; }
  input.x = x; input.z = z; input.run = run; input.jumpHeld = held;
}

/** À appeler en fin d'image : les appuis ponctuels ne comptent qu'une fois */
export function endInputFrame(){
  input.jump = input.dash = input.pound = input.act = input.padCroix = false;
  input.lookX = input.lookY = input.zoom = 0;
}
