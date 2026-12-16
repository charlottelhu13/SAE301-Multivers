/* Univers Totally Spies · Multivers Escape (SAÉ 301) — version 2 : commandes et son
   Le cube de test se déplace au clavier (ZQSD / flèches), au tactile ou à la manette, et saute (Espace).
   La musique démarre au premier clic ou à la première touche. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs } from './core/store.js';
import { initRenderer, render } from './core/renderer.js';
import { input, bindPointer, pollInput, endInputFrame } from './core/input.js';
import { initMusic, updateMusic } from './core/music.js';

function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

let cube, vy = 0, yaw = 0;
async function start(){
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { scene, renderer } = game;
  setLoad('Préparation de la scène…', 50); await tick();
  scene.background = new THREE.Color('#ffd6ef');
  scene.add(new THREE.HemisphereLight('#ffffff', '#8a4a7a', 1.2));
  const sun = new THREE.DirectionalLight('#fff3d6', 2); sun.position.set(5, 10, 4); scene.add(sun);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(20, 64), new THREE.MeshStandardMaterial({ color: '#c9c3d6' }));
  sol.rotation.x = -Math.PI / 2; scene.add(sol);
  cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#ff4fb4' }));
  cube.position.y = 0.5; scene.add(cube);
  bindPointer(renderer.domElement); initMusic();
  console.info('[v2] commandes et musique branchées');
  setLoad('C’est parti !', 100); hideLoader(); game.mode = 'play'; renderer.domElement.focus();
  requestAnimationFrame(frame);
}
const clock = new THREE.Clock(), fwd = new THREE.Vector3(), right = new THREE.Vector3();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20), { camera } = game;
  game.time += dt;
  pollInput(dt);
  yaw -= input.lookX * 0.005;
  fwd.set(-Math.sin(yaw), 0, -Math.cos(yaw)); right.set(-fwd.z, 0, fwd.x);
  const v = input.run ? 9 : 5;
  cube.position.addScaledVector(fwd, input.z * v * dt).addScaledVector(right, input.x * v * dt);
  if (input.jump && cube.position.y <= 0.51) vy = 7;
  vy -= 20 * dt; cube.position.y = Math.max(0.5, cube.position.y + vy * dt);
  camera.position.copy(cube.position).addScaledVector(fwd, -8).y += 4;
  camera.lookAt(cube.position.x, cube.position.y + 0.8, cube.position.z);
  render();
  endInputFrame();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
