/* Univers Totally Spies · Multivers Escape (SAÉ 301) — version 1 : la base
   Le moteur de rendu démarre et affiche une scène de test (sol + cube rose).
   Les versions suivantes remplacent cette scène par la ville, puis ajoutent le joueur, les gadgets et l'interface. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, esc, tick } from './core/utils.js';
import { game } from './core/state.js';
import { prefs } from './core/store.js';
import { initRenderer, render } from './core/renderer.js';

function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

let cube;
async function start(){
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { scene, camera } = game;
  setLoad('Préparation de la scène…', 50); await tick();
  scene.background = new THREE.Color('#ffd6ef');
  scene.add(new THREE.HemisphereLight('#ffffff', '#8a4a7a', 1.2));
  const sun = new THREE.DirectionalLight('#fff3d6', 2); sun.position.set(5, 10, 4); scene.add(sun);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(12, 48), new THREE.MeshStandardMaterial({ color: '#c9c3d6' }));
  sol.rotation.x = -Math.PI / 2; scene.add(sol);
  cube = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshStandardMaterial({ color: '#ff4fb4' }));
  cube.position.y = 1.5; scene.add(cube);
  camera.position.set(0, 5, 10); camera.lookAt(0, 1, 0);
  console.info(`[v1] données chargées : ${DATA.anecdotes.length} anecdotes, ${DATA.gadgets.length} gadgets, ${DATA.contacts.length} contacts`);
  setLoad('C’est parti !', 100); hideLoader(); game.mode = 'play';
  requestAnimationFrame(frame);
}
const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20);
  game.time += dt;
  cube.rotation.y += dt; cube.position.y = 1.5 + Math.sin(game.time * 2) * 0.3;
  render();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
