/* Le château : on y entre par la grande porte en arc.
   Dedans : une salle d'apparat (tapis rouge, colonnes, lustre, vitrail) et quatre tableaux d'autres univers
   qui ondulent quand on s'en approche, comme les tableaux-portails des jeux en 3D. Les voir tous fait apparaître une lune. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { emit } from '../core/events.js';
import { sfx } from '../core/audio.js';
import { mulberry32 } from '../core/utils.js';
import { M } from './materials.js';
import { canvasTex, rrect, star } from './textures.js';
import { addBox, addCyl } from './colliders.js';
import { mesh, box } from './build.js';

/* dimensions du donjon */
export const KEEP = { x0: -6, x1: 6, z0: -40, z1: -30, top: 6, t: 0.6, door: 1.2, doorH: 2.3 };
const IN = { x0: KEEP.x0 + KEEP.t, x1: KEEP.x1 - KEEP.t, z0: KEEP.z0 + KEEP.t, z1: KEEP.z1 - KEEP.t, y1: KEEP.top - KEEP.t };
export const insideCastle = (x, y, z) => x > IN.x0 && x < IN.x1 && z > IN.z0 && z < IN.z1 + 0.3 && y < IN.y1;

const paintings = [];
let chandelier = null;
const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.6 }, o));

/* ---------- textures de l'intérieur ---------- */
function floorTex(){ return canvasTex(128, (x, S) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#f3e6cf' : '#fbf4e6'; x.fillRect(i * 64, j * 64, 64, 64); }
  x.strokeStyle = '#d2b06a'; x.lineWidth = 2; x.strokeRect(0, 0, S, S); x.beginPath(); x.moveTo(64, 0); x.lineTo(64, S); x.moveTo(0, 64); x.lineTo(S, 64); x.stroke();
  x.fillStyle = '#c99a3a'; x.beginPath(); x.moveTo(64, 54); x.lineTo(74, 64); x.lineTo(64, 74); x.lineTo(54, 64); x.fill();
}, { repeat: true }); }
function wallTex(){ return canvasTex(256, (x, S) => {
  x.fillStyle = '#fde8e4'; x.fillRect(0, 0, S, S);
  x.fillStyle = 'rgba(214,150,140,.35)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const cx = i * 64 + 32, cy = j * 52 + 30; x.beginPath(); x.moveTo(cx, cy - 10); x.lineTo(cx + 8, cy); x.lineTo(cx, cy + 10); x.lineTo(cx - 8, cy); x.fill(); }
  x.fillStyle = '#c99a3a'; x.fillRect(0, S * 0.66, S, 6);
  const g = x.createLinearGradient(0, S * 0.68, 0, S); g.addColorStop(0, '#a8643a'); g.addColorStop(1, '#7a4422'); x.fillStyle = g; x.fillRect(0, S * 0.68, S, S * 0.32);
  x.strokeStyle = 'rgba(255,220,170,.35)'; x.lineWidth = 3; for (let i = 0; i < 4; i++) x.strokeRect(i * 64 + 8, S * 0.72, 48, S * 0.22);
}, { repeat: true }); }
function ceilTex(){ return canvasTex(128, (x, S) => { x.fillStyle = '#23306e'; x.fillRect(0, 0, S, S); const r = mulberry32(8); x.fillStyle = '#ffd86a'; for (let i = 0; i < 14; i++) { star(x, r() * S, r() * S, 4 + r() * 3, 1.6); x.fill(); } }, { repeat: true }); }
function carpetTex(){ return canvasTex(64, (x, S, H) => { x.fillStyle = '#c4202c'; x.fillRect(0, 0, S, H); x.fillStyle = '#ffcf4a'; x.fillRect(4, 0, 4, H); x.fillRect(S - 8, 0, 4, H); x.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < H; i += 16) x.fillRect(10, i, S - 20, 6); }, { H: 256, repeat: true }); }
function glassTex(){ return canvasTex(256, (x, S) => {
  const c = S / 2, cols = ['#ff5a7a', '#ffd23a', '#3fa9ff', '#7df09a', '#b98bff', '#ff8a3a'];
  for (let i = 0; i < 12; i++) { x.fillStyle = cols[i % 6]; x.beginPath(); x.moveTo(c, c); x.arc(c, c, c, i / 12 * 6.283, (i + 1) / 12 * 6.283); x.fill(); }
  x.strokeStyle = '#2a2233'; x.lineWidth = 6; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(i / 12 * 6.283) * c, c + Math.sin(i / 12 * 6.283) * c); x.stroke(); }
  x.fillStyle = '#fff8dc'; x.beginPath(); x.arc(c, c, 62, 0, 6.283); x.fill(); x.stroke();
  x.fillStyle = '#ffcf3a'; x.beginPath(); x.arc(c - 8, c, 40, 0, 6.283); x.fill(); x.fillStyle = '#fff8dc'; x.beginPath(); x.arc(c + 8, c - 6, 34, 0, 6.283); x.fill();
  star(x, c + 30, c + 18, 14, 5, 4, 0); x.fillStyle = '#ffcf3a'; x.fill();
  x.lineWidth = 10; x.beginPath(); x.arc(c, c, c - 5, 0, 6.283); x.stroke();
}); }
/* tableaux : des paysages d'autres univers du multivers (dessins originaux) */
const ART = [
  { titre: 'Le monde en blocs', draw(x, W, H){ x.fillStyle = '#7fc8ff'; x.fillRect(0, 0, W, H); x.fillStyle = '#ffe680'; x.fillRect(W * 0.72, 22, 34, 34); const r = mulberry32(4); for (let i = 0; i < W / 16; i++) { const h = 4 + Math.floor(r() * 4 + Math.sin(i * 0.5) * 2); for (let j = 0; j < h; j++) { x.fillStyle = j === h - 1 ? ['#5d9b34', '#6aa83c'][i % 2] : ['#86603f', '#79553a'][(i + j) % 2]; x.fillRect(i * 16, H - (j + 1) * 16, 16, 16); } } } },
  { titre: 'Les couloirs jaunes', draw(x, W, H){ x.fillStyle = '#d8c46e'; x.fillRect(0, 0, W, H); x.strokeStyle = '#a8944a'; x.lineWidth = 3; const cx = W / 2, cy = H / 2; for (const [a, b] of [[0, 0], [W, 0], [0, H], [W, H]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(cx + (a - cx) * 0.25, cy + (b - cy) * 0.25); x.stroke(); } x.fillStyle = '#c2ae5c'; x.fillRect(cx - W * 0.125, cy - H * 0.125, W * 0.25, H * 0.25); x.fillStyle = '#ffffff'; x.fillRect(cx - 40, 18, 80, 8); x.fillRect(cx - 20, cy - H * 0.11, 40, 4); } },
  { titre: 'La nuit de 1983', draw(x, W, H){ const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0f2a'); g.addColorStop(0.7, '#5a1020'); g.addColorStop(1, '#1a0810'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = '#05060f'; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 30, H); x.lineTo(i * 30 + 14, H - 70 - (i % 3) * 18); x.lineTo(i * 30 + 28, H); x.fill(); } const cols = ['#ff3b3b', '#3bff6a', '#3b8bff', '#ffd83b']; x.strokeStyle = '#222'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, 40); x.quadraticCurveTo(W / 2, 80, W, 40); x.stroke(); for (let i = 0; i < 12; i++) { const t = i / 11, px = t * W, py = 40 + Math.sin(t * Math.PI) * 30; x.fillStyle = cols[i % 4]; x.beginPath(); x.arc(px, py + 4, 5, 0, 6.283); x.fill(); } } },
  { titre: 'Le tourbillon vert', draw(x, W, H){ x.fillStyle = '#071018'; x.fillRect(0, 0, W, H); const r = mulberry32(9); x.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) x.fillRect(r() * W, r() * H, 1.5, 1.5); const cx = W / 2, cy = H / 2; for (let i = 0; i < 260; i++) { const a = i * 0.13, d = i * 0.32; x.fillStyle = i % 3 ? '#7ee04b' : '#d4ff9a'; x.beginPath(); x.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 3.2, 0, 6.283); x.fill(); } } }
];

/** matériau qui ondule comme une surface d'eau quand on s'approche (déformation dans le shader) */
function rippleMat(map){
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.5, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.15 });
  const u = { uT: { value: 0 }, uA: { value: 0 } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = 'uniform float uT; uniform float uA;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float d = length(position.xy); transformed.z += sin(d * 9.0 - uT * 7.0) * 0.06 * uA * (1.0 - smoothstep(0.0, 1.2, d));`);
  };
  m.userData.u = u;
  return m;
}

export function buildCastle(animated){
  const { x0, x1, z0, z1, top, t, door, doorH } = KEEP, cam = { cam: true };
  /* --- murs, toit et façade percée d'une porte en arc --- */
  box(x0, 0, z0, x1, top, z0 + t, M.castle, cam, 3);                       // mur du fond
  box(x0, 0, z0 + t, x0 + t, top, z1 - t, M.castle, cam, 3);               // mur ouest
  box(x1 - t, 0, z0 + t, x1, top, z1 - t, M.castle, cam, 3);               // mur est
  box(x0 + t, IN.y1, z0 + t, x1 - t, top, z1 - t, M.castle, cam, 3);       // toit (on marche dessus)
  // façade : un seul contour en U (le passage de la porte fait partie du contour, pas un trou)
  const facade = (xa, xb, h) => { const sh = new THREE.Shape(); sh.moveTo(xa, 0); sh.lineTo(-door, 0); sh.lineTo(-door, doorH); sh.absarc(0, doorH, door, Math.PI, 0, true); sh.lineTo(door, 0); sh.lineTo(xb, 0); sh.lineTo(xb, h); sh.lineTo(xa, h); sh.closePath(); return sh; };
  const fg = new THREE.ExtrudeGeometry(facade(x0, x1, top), { depth: t, bevelEnabled: false, curveSegments: 24 });
  const uv = fg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 3, uv.getY(i) / 3);
  mesh(fg, M.castle, 0, 0, z1 - t);
  addBox(x0, 0, z1 - t, -door, top, z1, cam); addBox(door, 0, z1 - t, x1, top, z1, cam); addBox(-door, doorH + door, z1 - t, door, top, z1, cam);
  // encadrement doré de la porte
  const R = door + 0.12, pts = [new THREE.Vector3(-R, 0, 0), new THREE.Vector3(-R, doorH * 0.5, 0)];
  for (let i = 0; i <= 16; i++) { const a = Math.PI - i / 16 * Math.PI; pts.push(new THREE.Vector3(Math.cos(a) * R, doorH + Math.sin(a) * R, 0)); }
  pts.push(new THREE.Vector3(R, doorH * 0.5, 0), new THREE.Vector3(R, 0, 0));
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), 80, 0.1, 8), M.gold, 0, 0, z1 + 0.04);
  // battants ouverts vers l'intérieur
  const doorMat = std({ color: '#8a4a26', roughness: 0.8 });
  for (const s of [-1, 1]) {
    const hinge = new THREE.Group(); hinge.position.set(s * door, 0, z1 - t); hinge.rotation.y = -s * 1.2; game.scene.add(hinge);
    const leaf = mesh(new THREE.BoxGeometry(door, doorH + 0.6, 0.12), doorMat, -s * door / 2, (doorH + 0.6) / 2, 0, { parent: hinge });
    mesh(new THREE.SphereGeometry(0.07, 8, 6), M.gold, -s * door * 0.8, 1.2, -0.08, { parent: hinge });
    leaf.castShadow = false;
  }
  // fenêtres de façade
  for (const x of [-4.2, 4.2]) mesh(new THREE.CircleGeometry(0.55, 20), std({ color: '#2a3a6a', emissive: '#ffd27a', emissiveIntensity: 0.35 }), x, 4, z1 + 0.02, { cast: false });

  /* --- intérieur --- */
  const W = IN.x1 - IN.x0, D = IN.z1 - IN.z0, cx = (IN.x0 + IN.x1) / 2, cz = (IN.z0 + IN.z1) / 2;
  const ft = floorTex(); ft.repeat.set(W / 1.6, D / 1.6);
  mesh(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), std({ map: ft, roughness: 0.25, metalness: 0.05 }), cx, 0.02, cz, { cast: false });
  const ct = ceilTex(); ct.repeat.set(W / 2, D / 2);
  mesh(new THREE.PlaneGeometry(W, D).rotateX(Math.PI / 2), std({ map: ct, roughness: 0.8 }), cx, IN.y1 - 0.01, cz, { cast: false });
  const wt = wallTex(), wallM = std({ map: wt, roughness: 0.85 });
  const lining = (w, x, z, ry) => { const tx = wt.clone(); tx.repeat.set(w / 3, 1); tx.needsUpdate = true; const m = mesh(new THREE.PlaneGeometry(w, IN.y1), std({ map: tx, roughness: 0.85 }), x, IN.y1 / 2, z, { cast: false }); m.rotation.y = ry; };
  lining(W, cx, IN.z0 + 0.01, 0); lining(D, IN.x0 + 0.01, cz, Math.PI / 2); lining(D, IN.x1 - 0.01, cz, -Math.PI / 2);
  const ig = new THREE.ShapeGeometry(facade(IN.x0, IN.x1, IN.y1), 24), iuv = ig.attributes.uv;
  for (let i = 0; i < iuv.count; i++) iuv.setXY(i, (iuv.getX(i) - IN.x0) / 3, iuv.getY(i) / IN.y1);
  const front = mesh(ig, wallM, 0, 0, IN.z1 - 0.01, { cast: false }); front.rotation.y = Math.PI;   // face à la salle (contour symétrique)
  // tapis rouge
  const carpet = carpetTex(); carpet.repeat.set(1, 2);
  mesh(new THREE.PlaneGeometry(2.4, IN.z1 - (IN.z0 + 2.6)).rotateX(-Math.PI / 2), std({ map: carpet, roughness: 0.95 }), 0, 0.035, (IN.z1 + IN.z0 + 2.6) / 2, { cast: false });
  // estrade du fond, vitrail et bannières
  box(-3, 0, IN.z0, 3, 0.8, IN.z0 + 1.8, M.red, {}, 2);
  box(-2.2, 0, IN.z0 + 1.8, 2.2, 0.4, IN.z0 + 2.5, M.red, {}, 2);
  mesh(new THREE.BoxGeometry(6.1, 0.08, 1.9), M.gold, 0, 0.82, IN.z0 + 0.9, { cast: false });
  const glass = mesh(new THREE.CircleGeometry(1.15, 48), new THREE.MeshStandardMaterial({ map: glassTex(), emissive: '#ffffff', emissiveMap: null, emissiveIntensity: 0.0, roughness: 0.3 }), 0, 3.5, IN.z0 + 0.03, { cast: false });
  glass.material.emissiveMap = glass.material.map; glass.material.emissiveIntensity = 0.9;
  mesh(new THREE.TorusGeometry(1.15, 0.08, 8, 48), M.gold, 0, 3.5, IN.z0 + 0.05, { cast: false });
  const banner = canvasTex(64, (x, S, H) => { x.fillStyle = '#c4202c'; x.fillRect(0, 0, S, H); x.fillStyle = '#ffcf4a'; x.fillRect(0, 0, S, 6); x.beginPath(); x.moveTo(0, H - 20); x.lineTo(S / 2, H); x.lineTo(S, H - 20); x.lineTo(S, H); x.lineTo(0, H); x.fillStyle = '#fde8e4'; x.fill(); x.fillStyle = '#ffcf4a'; x.beginPath(); x.arc(S / 2 - 3, H / 2 - 10, 14, 0, 6.283); x.fill(); x.fillStyle = '#c4202c'; x.beginPath(); x.arc(S / 2 + 3, H / 2 - 13, 12, 0, 6.283); x.fill(); }, { H: 160 });
  for (const s of [-1, 1]) mesh(new THREE.PlaneGeometry(0.9, 2.3), std({ map: banner, side: THREE.DoubleSide }), s * 2.6, 3.4, IN.z0 + 0.04, { cast: false });
  // colonnes
  const marble = std({ color: '#fbf6ee', roughness: 0.3 });
  for (const [x, z] of [[-3.6, -33.2], [3.6, -33.2], [-3.6, -36.6], [3.6, -36.6]]) {
    mesh(new THREE.CylinderGeometry(0.32, 0.36, IN.y1, 20), marble, x, IN.y1 / 2, z);
    for (const y of [0.15, IN.y1 - 0.15]) mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.3, 20), M.gold, x, y, z);
    addCyl(x, z, 0.4, 0, IN.y1);
  }
  // lustre et sa lumière chaude
  chandelier = new THREE.Group(); chandelier.position.set(0, 4.1, -34.6); game.scene.add(chandelier);
  mesh(new THREE.TorusGeometry(1.0, 0.07, 8, 32).rotateX(Math.PI / 2), M.gold, 0, 0, 0, { parent: chandelier });
  mesh(new THREE.CylinderGeometry(0.03, 0.03, IN.y1 - 4.1, 6), M.gold, 0, (IN.y1 - 4.1) / 2, 0, { parent: chandelier });
  const flame = new THREE.SpriteMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff6d0'); g.addColorStop(0.4, 'rgba(255,190,80,.8)'); g.addColorStop(1, 'rgba(255,150,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx; })(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), M.white, Math.cos(a), 0.18, Math.sin(a), { parent: chandelier, cast: false }); const f = new THREE.Sprite(flame); f.scale.setScalar(0.4); f.position.set(Math.cos(a), 0.42, Math.sin(a)); chandelier.add(f); }
  const lamp = new THREE.PointLight('#ffc47a', 14, 14, 1.5); lamp.position.set(0, 3.6, -34.6); game.scene.add(lamp);
  const lamp2 = new THREE.PointLight('#ffd9a8', 5, 9, 1.6); lamp2.position.set(0, 2.5, IN.z0 + 1.5); game.scene.add(lamp2);
  // tableaux des autres univers
  const spots = [[IN.x0 + 0.04, -33.0, Math.PI / 2], [IN.x0 + 0.04, -36.9, Math.PI / 2], [IN.x1 - 0.04, -33.0, -Math.PI / 2], [IN.x1 - 0.04, -36.9, -Math.PI / 2]];
  ART.forEach((art, i) => {
    const [x, z, ry] = spots[i], g = new THREE.Group(); g.position.set(x, 2.55, z); g.rotation.y = ry; game.scene.add(g);
    const tex = canvasTex(256, (c, w, h) => art.draw(c, w, h), { H: 192 });
    const mat = rippleMat(tex);
    mesh(new THREE.PlaneGeometry(1.9, 1.42, 28, 22), mat, 0, 0, 0.04, { parent: g, cast: false });
    const frame = new THREE.Shape(); frame.moveTo(-1.1, -0.86); frame.lineTo(1.1, -0.86); frame.lineTo(1.1, 0.86); frame.lineTo(-1.1, 0.86); frame.closePath();
    const fh = new THREE.Path(); fh.moveTo(-0.95, -0.71); fh.lineTo(0.95, -0.71); fh.lineTo(0.95, 0.71); fh.lineTo(-0.95, 0.71); fh.closePath(); frame.holes.push(fh);
    mesh(new THREE.ExtrudeGeometry(frame, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), M.gold, 0, 0, 0, { parent: g, cast: false });
    const plaque = canvasTex(128, (c, w, h) => { c.fillStyle = '#c99a3a'; rrect(c, 0, 0, w, h, 8); c.fill(); c.fillStyle = '#2a2233'; c.font = '600 15px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(art.titre, w / 2, h / 2 + 1); }, { H: 24 });
    mesh(new THREE.PlaneGeometry(0.9, 0.17), std({ map: plaque, metalness: 0.4, roughness: 0.4 }), 0, -1.05, 0.03, { parent: g, cast: false });
    const n = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
    paintings.push({ ...art, mat, at: new THREE.Vector3(x, 0, z).addScaledVector(n, 1.0), seen: false, amp: 0 });
  });
}

/** proximité des tableaux : ils ondulent, et les quatre vus font apparaître la lune de la salle */
export function updateCastle(dt, t, P){
  for (const p of paintings) {
    const near = Math.hypot(P.pos.x - p.at.x, P.pos.z - p.at.z) < 1.9 && P.pos.y < 3;
    p.amp += ((near ? 1 : 0) - p.amp) * Math.min(1, dt * 3);
    p.mat.userData.u.uT.value = t; p.mat.userData.u.uA.value = p.amp;
    if (near && !p.seen) {
      p.seen = true; sfx('ripple');
      const n = paintings.filter(x => x.seen).length;
      emit('tableau', { titre: p.titre, n, total: paintings.length });
      if (n === paintings.length) emit('tableaux:all');
    }
  }
  if (chandelier) chandelier.rotation.y = Math.sin(t * 0.4) * 0.05;
}
