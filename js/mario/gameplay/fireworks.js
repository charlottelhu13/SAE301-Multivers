/* Fête finale : quand toutes les lunes sont trouvées, des fusées partent autour du Voyageur */
import * as THREE from 'three';
import { prefs } from '../core/store.js';
import { sfx } from '../core/audio.js';
import { duck } from '../core/music.js';
import { applyAmb } from '../world/sky.js';
import { cam } from './camera.js';
import { firework, trail } from './effects.js';

const COLORS = ['#ffd23a', '#ff6a9a', '#5ad0ff', '#7df09a', '#c49bff', '#ff9a3c', '#ffffff'];
const rockets = [];
let left = 0, next = 0, n = 0, prevAmb = null;

/** lance la fête : la nuit tombe le temps du feu d'artifice, puis l'ambiance revient */
export function celebrate(sec = 10){
  left = sec; next = 0.3; sfx('fanfare'); duck(3);
  if (prefs.amb !== 'nuit' && prevAmb === null) { prevAmb = prefs.amb; prefs.amb = 'nuit'; applyAmb(); }
}
function endNight(){ if (prevAmb !== null) { if (prefs.amb === 'nuit') { prefs.amb = prevAmb; applyAmb(); } prevAmb = null; } }

export function updateFireworks(dt, P){
  if (left > 0) {
    left -= dt; next -= dt;
    if (left <= 0) setTimeout(endNight, 2500);
    if (next <= 0) {
      next = prefs.reduce ? 1.1 : 0.42;
      // les fusées partent devant la caméra, pour qu'on les voie bien
      const a = Math.atan2(-Math.cos(cam.yaw), -Math.sin(cam.yaw)) + (Math.random() - 0.5) * 2.2, r = 10 + Math.random() * 8;
      const from = new THREE.Vector3(P.pos.x + Math.cos(a) * r, P.pos.y + 0.5, P.pos.z + Math.sin(a) * r);
      rockets.push({ p: from, v: new THREE.Vector3((Math.random() - 0.5) * 2, 13 + Math.random() * 4, (Math.random() - 0.5) * 2), t: 0.8 + Math.random() * 0.35, c: COLORS[n++ % COLORS.length] });
    }
  }
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i]; r.t -= dt; r.v.y -= 9 * dt; r.p.addScaledVector(r.v, dt); trail(r.p, r.c);
    if (r.t <= 0) { firework(r.p, r.c); if (!prefs.reduce) firework(r.p, '#ffffff', 16, 4); sfx('firework'); rockets.splice(i, 1); }
  }
}
