/* Le joueur : déplacements, sauts, pouvoirs, collisions et animation du Voyageur */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { input } from '../core/input.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { prefs } from '../core/store.js';
import { damp, angleDiff, lerp } from '../core/utils.js';
import { pushOut, supportBelow, ceilingAbove } from '../world/colliders.js';
import { insideIsland, insideBeach } from '../world/terrain.js';
import { squashMushroom } from '../world/level.js';
import { hasPower } from './powers.js';
import { hitBlock, poundBlock } from './blocks.js';
import { burst, dust, shockwave } from './effects.js';
import { buildPlayerTextures, makePlayer, persoD } from './voyageur.js';
import { changerPerso } from '../../commun/perso.js';
import { lireSkin } from '../../commun/skins.js';
import { ajouterStat } from '../../commun/stats.js';
import { cam } from './camera.js';
import { waterAt, GEYSER } from '../world/water.js';

export const PW = 0.32, PH = 1.7;
const WALK = 5.2, RUN = 8.6, ACC = 42, AIR_ACC = 18, JUMP = 10.2, JUMP2 = 9.2, G = 28, STEP = 0.55;
const SWIM = 4.4, SWIM_RUN = 6, FLOAT = 1.15, GLIDE_FALL = 1.1, GLIDE_SPEED = 9.5, DASH_V = 20, DASH_T = 0.28, POUND_HANG = 0.22, POUND_V = 32;

export const P = {
  pos: new THREE.Vector3(), vel: new THREE.Vector3(), vy: 0, facing: Math.PI,
  onGround: false, coyote: 0, buffer: 0, jumps: 0, cut: true,
  dashT: 0, dashCd: 0, dashUsed: false, dashDir: new THREE.Vector3(),
  pound: 0, poundT: 0, lock: 0, glide: 0, spin: 0, squash: 0, walk: 0,
  safe: new THREE.Vector3(), safeT: 0, hint: {}, swim: false, wade: 0, diveT: 0, strokeT: 0, hurtT: 0
};
let rig = null;

export function createPlayer(x, z, facing){
  buildPlayerTextures();
  rig = makePlayer(); rig.g.scale.setScalar(0.9); game.scene.add(rig.g);
  rig.sproutBase = { pos: rig.sprout.position.clone(), rz: rig.sprout.rotation.z };
  teleport(x, supportBelow(x, z, PW, 50).h, z, facing);
  return rig;
}
export const playerObject = () => rig.g;
// nouveau skin choisi : on remplace le modèle sans toucher au reste
export function changerSkin(){ if (!rig) return; changerPerso(persoD(), rig, lireSkin()); rig.sproutBase = { pos: rig.sprout.position.clone(), rz: rig.sprout.rotation.z }; }
export const modeleJoueur = () => rig && rig.model;

export function teleport(x, y, z, facing = P.facing){
  P.pos.set(x, y, z); P.vel.set(0, 0, 0); P.vy = 0; P.facing = facing; P.onGround = true; P.pound = 0; P.dashT = 0; P.glide = 0;
  P.safe.copy(P.pos);
}

const right = new THREE.Vector3(), fwd = new THREE.Vector3(), move = new THREE.Vector3();

export function updatePlayer(dt){
  // direction voulue, relative à la caméra
  fwd.set(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)); right.set(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  move.set(0, 0, 0).addScaledVector(right, input.x).addScaledVector(fwd, input.z);
  const mag = Math.min(1, move.length()); if (mag > 0.01) move.normalize();
  if (P.lock > 0) { P.lock -= dt; move.set(0, 0, 0); }
  if (P.hurtT > 0) P.hurtT -= dt;

  /* --- eau du lagon : nage, plongée, geyser --- */
  const surf = waterAt(P.pos.x, P.pos.z), depth = surf === null ? -1 : surf - P.pos.y;
  if (surf !== null && Math.hypot(P.pos.x - GEYSER.x, P.pos.z - GEYSER.z) < GEYSER.r && depth > -0.2 && P.vy < 12) {
    P.vy = GEYSER.v; P.swim = false; P.onGround = false; P.jumps = 1; P.cut = false; P.pound = 0; P.diveT = 0;
    sfx('geyser'); burst(P.pos.clone().setY(surf), '#dffcff', 30, 6, 4); emit('shake', 0.3);
  }
  const wasSwim = P.swim;
  P.swim = depth > FLOAT - 0.1 && P.vy < 6;
  P.wade = surf !== null && depth > 0.25 ? Math.min(1, depth / FLOAT) : 0;
  if (P.swim && !wasSwim) { if (P.vy < -6) { sfx('splash'); burst(P.pos.clone().setY(surf), '#dffcff', 22, 4, 3); shockwave(P.pos.clone().setY(surf), '#dffcff'); } P.vy *= 0.25; P.pound = 0; P.glide = 0; P.dashT = 0; P.jumps = 0; }

  /* --- actions --- */
  if (input.jump) P.buffer = P.swim ? 0 : 0.13;
  if (P.swim) {                                                       // brasse : remonte (et peut sauter hors de l'eau près du bord)
    if (input.jump) { P.vy = 7.4; P.strokeT = 0.35; P.diveT = 0; sfx('swim'); dust(P.pos.clone().setY(surf), 4, '#dffcff'); }
    if (input.pound) { P.diveT = 0.7; sfx('swim'); }                  // plongée
  }
  P.buffer -= dt; P.coyote -= dt; P.dashCd -= dt;
  if (P.buffer > 0 && P.pound === 0 && !P.swim) {
    if (P.onGround || P.coyote > 0) { P.vy = JUMP; P.onGround = false; P.coyote = 0; P.jumps = 1; P.cut = true; P.buffer = 0; sfx('jump'); dust(P.pos, 5); P.squash = -0.6; ajouterStat('sauts'); }
    else if (hasPower('ressort') && P.jumps < 2) { P.vy = JUMP2; P.jumps = 2; P.cut = false; P.buffer = 0; P.spin = 1; P.glide = 0; sfx('jump2'); burst(P.pos.clone().setY(P.pos.y + 0.3), '#7df09a', 14, 3, -1); }
    else if (!P.onGround && P.jumps >= 1 && !hasPower('ressort') && !P.hint.ressort) { P.hint.ressort = true; emit('hint', 'ressort'); }
  }
  if (!input.jumpHeld && P.cut && P.vy > 4) { P.vy = 4; P.cut = false; }            // saut court si on relâche tôt
  if (input.dash) {
    if (hasPower('turbo') && P.dashT <= 0 && P.dashCd <= 0 && !P.dashUsed && P.pound === 0) {
      P.dashT = DASH_T; P.dashCd = 0.45; P.dashUsed = !P.onGround; P.glide = 0;
      P.dashDir.copy(mag > 0.1 ? move : new THREE.Vector3(Math.sin(P.facing), 0, Math.cos(P.facing)));
      P.facing = Math.atan2(P.dashDir.x, P.dashDir.z); if (!P.onGround) P.vy = Math.max(P.vy, 1.5);
      sfx('dash'); dust(P.pos, 6);
    } else if (!hasPower('turbo') && !P.hint.turbo) { P.hint.turbo = true; emit('hint', 'turbo'); }
  }
  if (input.pound && !P.swim) {
    if (hasPower('pilonnage') && !P.onGround && P.pound === 0) { P.pound = 1; P.poundT = POUND_HANG; P.vel.set(0, 0, 0); P.vy = 0; P.dashT = 0; P.glide = 0; sfx('pound'); }
    else if (!hasPower('pilonnage') && !P.hint.pilon) { P.hint.pilon = true; emit('hint', 'pilonnage'); }
  }
  const gliding = !P.swim && hasPower('plume') && !P.onGround && P.vy < 0 && input.jumpHeld && P.pound === 0 && P.dashT <= 0;
  if (gliding && P.glide === 0) sfx('glide');
  P.glide = gliding ? Math.min(1, P.glide + dt * 5) : Math.max(0, P.glide - dt * 6);

  /* --- vitesse horizontale --- */
  if (P.dashT > 0) { P.dashT -= dt; P.vel.copy(P.dashDir).multiplyScalar(DASH_V); if (P.dashT <= 0) P.vel.multiplyScalar(RUN * 1.05 / DASH_V); }
  else if (P.pound) P.vel.set(0, 0, 0);
  else {
    const target = (P.swim ? (input.run ? SWIM_RUN : SWIM) : gliding ? GLIDE_SPEED : (input.run ? RUN : WALK) * (1 - P.wade * 0.35)) * mag;   // nage, vol plané, marche dans l'eau
    const tx = move.x * target, tz = move.z * target;
    const a = (P.onGround ? ACC : AIR_ACC) * dt;
    const dx = tx - P.vel.x, dz = tz - P.vel.z, d = Math.hypot(dx, dz);
    if (d <= a) { P.vel.x = tx; P.vel.z = tz; } else { P.vel.x += dx / d * a; P.vel.z += dz / d * a; }
  }
  if (mag > 0.1 && P.pound === 0 && P.dashT <= 0) P.facing += angleDiff(P.facing, Math.atan2(move.x, move.z)) * (1 - Math.exp(-(P.onGround ? 16 : 7) * dt));

  /* --- gravité --- */
  if (P.swim) {                                                       // flotte : la tête reste hors de l'eau
    P.strokeT -= dt;
    if (P.diveT > 0) { P.diveT -= dt; P.vy = -4.5; }
    else if (P.strokeT <= 0) P.vy += ((surf - FLOAT - P.pos.y) * 10 - P.vy * 3) * dt;
    else P.vy -= G * 0.5 * dt;
  }
  else if (P.pound === 1) { P.vy = 0; P.poundT -= dt; if (P.poundT <= 0) { P.pound = 2; P.vy = -POUND_V; } }
  else if (P.dashT > 0 && !P.onGround) P.vy = Math.max(P.vy - G * 0.15 * dt, 0);
  else { P.vy -= G * dt; if (gliding) P.vy = Math.max(P.vy, -GLIDE_FALL); P.vy = Math.max(P.vy, -40); }

  /* --- intégration avec collisions (sous-pas pour ne rien traverser) --- */
  const n = Math.ceil(dt / 0.01), h = dt / n;
  for (let i = 0; i < n; i++) step(h);

  // chute hors de l'île : retour au dernier endroit sûr
  if (P.pos.y < -40) { emit('respawn'); teleport(P.safe.x, P.safe.y + 0.05, P.safe.z); emit('hint', 'chute'); }
  P.safeT -= dt;
  if (P.onGround && !P.ground && P.safeT <= 0 && !P.wade && (insideIsland(P.pos.x, P.pos.z, 0.82) || insideBeach(P.pos.x, P.pos.z, 0.75))) { P.safe.copy(P.pos); P.safeT = 0.4; }

  animate(dt);
}

function step(h){
  // horizontal
  P.pos.x += P.vel.x * h; P.pos.z += P.vel.z * h;
  pushOut(P.pos, PW, P.pos.y, P.pos.y + PH, P.onGround ? P.pos.y + STEP : P.pos.y + 0.06);
  // vertical
  let ny = P.pos.y + P.vy * h;
  if (P.vy > 0) {
    const c = ceilingAbove(P.pos.x, P.pos.z, PW * 0.7, P.pos.y + PH, ny + PH);
    if (c) { ny = c.y0 - PH - 0.001; P.vy = -1.5; P.cut = false; if (c.block) hitBlock(c.block); else sfx('bonk'); }
  }
  const sup = supportBelow(P.pos.x, P.pos.z, PW * 0.75, P.pos.y + (P.onGround ? STEP : 0.06));
  if (P.vy <= 0 && ny <= sup.h) land(sup);
  else if (P.onGround && P.vy <= 0 && P.pos.y - sup.h < STEP) { P.pos.y = sup.h; P.ground = sup.ref; }  // colle aux pentes
  else {
    if (P.onGround) { P.onGround = false; P.coyote = 0.1; P.jumps = Math.max(P.jumps, 1); }
    P.pos.y = ny;
  }
}

function land(sup){
  const pounded = P.pound === 2, ref = sup.ref, fall = -P.vy;
  P.pos.y = sup.h;
  if (ref?.bounce) {                     // champignon : rebond (plus haut après un pilonnage)
    P.vy = pounded ? ref.bounce * 1.24 : ref.bounce; P.onGround = false; P.jumps = 1; P.pound = 0; P.dashUsed = false; P.cut = false;
    squashMushroom(ref.mushroom); sfx('bounce'); burst(P.pos, '#ffffff', 10, 3, 1); P.squash = 0.8; return;
  }
  if (pounded) {
    P.pound = 0; P.lock = 0.22; shockwave(P.pos); dust(P.pos, 14); sfx('impact'); emit('shake', 0.7);
    if (ref?.block) poundBlock(ref.block);
    if (ref?.starPad) emit('pound:star');
  } else if (fall > 9) { dust(P.pos, 6); P.squash = Math.min(1, fall / 22); }
  P.vy = 0; P.onGround = true; P.ground = ref; P.jumps = 0; P.dashUsed = false; P.glide = 0;
}

/* --- animation du modèle --- */
function animate(dt){
  const { g, model, fl, fr, tail, sprout, headG } = rig, still = prefs.reduce;
  g.position.copy(P.pos); g.rotation.y = P.facing;
  const sp = Math.hypot(P.vel.x, P.vel.z), k = P.onGround ? Math.min(1, sp / RUN) : 0;
  P.walk += dt * (4 + sp * 1.5);
  const sw = Math.sin(P.walk) * k;
  fl.position.z = 0.04 + sw * 0.22; fr.position.z = 0.04 - sw * 0.22;
  fl.position.y = 0.12 + Math.max(0, sw) * 0.1; fr.position.y = 0.12 + Math.max(0, -sw) * 0.1;
  model.position.y = Math.abs(Math.sin(P.walk)) * 0.07 * k;
  // écrasement à l'atterrissage, étirement au saut
  P.squash = damp(P.squash, 0, 10, dt);
  const sq = still ? 0 : P.squash; model.scale.set(1 + sq * 0.16, 1 - sq * 0.24, 1 + sq * 0.16);
  // vrille du double saut, salto du pilonnage, inclinaison du turbo
  P.spin = Math.max(0, P.spin - dt * 2.4);
  model.rotation.y = still ? 0 : (1 - P.spin) * Math.PI * 2 * (P.spin > 0 ? 1 : 0);
  model.rotation.x = P.swim ? 0.25 + Math.min(0.9, sp * 0.15) + Math.sin(P.walk * 1.5) * 0.05 : P.pound === 1 ? (1 - P.poundT / POUND_HANG) * Math.PI * 2 : P.dashT > 0 ? 0.55 : P.glide * 0.2 + (P.onGround ? sp * 0.012 : 0);
  // l'écharpe flotte avec la vitesse
  tail.rotation.x = -Math.min(1.1, sp * 0.09 + (P.onGround ? 0 : 0.4)) - Math.sin(P.walk * 0.5) * 0.08;
  // Plume : la pousse devient une grande feuille-parasol
  const gk = P.glide, s = lerp(1, 4.2, gk);
  sprout.scale.setScalar(s);
  sprout.rotation.z = lerp(rig.sproutBase.rz, 0, gk);
  sprout.rotation.y += dt * gk * 3;
  sprout.position.set(lerp(rig.sproutBase.pos.x, 0, gk), lerp(rig.sproutBase.pos.y, 0.85, gk), 0);
  if (rig.sproutCache) sprout.visible = gk > 0.02; // avec un chapeau, la feuille n'apparaît que pour planer
  headG.rotation.x = P.glide * -0.15;
  // clignote un instant après le choc avec une Bouboule
  g.visible = still || !(P.hurtT > 0.4 && Math.floor(P.hurtT * 16) % 2);
}
