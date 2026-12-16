/* La ville des espionnes : boulevard bordé de palmiers, rond-point, l'Agence (escalier de secours jusqu'au toit),
   couloir à lasers, laboratoire et sa cour, centre commercial et ses kiosques, villa avec piscine,
   rue des boutiques (on saute de toit en toit), antenne sur la colline, port avec ponton et petit phare.
   Tous les bâtiments sont des créations originales, aux couleurs de la charte de l'équipe (#E22384, #FE98C1, #F7E528, #55873A). */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { prefs } from '../core/store.js';
import { mulberry32 } from '../core/utils.js';
import { M } from './materials.js';
import { T, canvasTex, rrect } from './textures.js';
import { addBox, addCyl } from './colliders.js';
import { groundAt, H, sandAmount, rho, SEA } from './terrain.js';
const r = mulberry32(2013), rr = (a, b) => a + r() * (b - a);
const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.6 }, o));
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = game.scene, cast = true){ const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; }
/** boîte visible + collision */
function block(x0, y0, z0, x1, y1, z1, mat, extra = {}){ mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return addBox(x0, y0, z0, x1, y1, z1, extra); }
const stripes = (a, b, n = 8) => canvasTex(128, (x, S) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect(i * S / n, 0, S / n + 1, S); } });
const label = (txt, bg, fg, W = 512, Hh = 128, font = 64, fam = 'Fredoka, "Arial Rounded MT Bold", sans-serif') => canvasTex(W, (x, S, h) => {
  x.fillStyle = bg; rrect(x, 4, 4, S - 8, h - 8, 26); x.fill(); x.lineWidth = 8; x.strokeStyle = 'rgba(42,34,51,.85)'; x.stroke();
  x.fillStyle = fg; x.font = `700 ${font}px ${fam}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, S / 2, h / 2 + 4);
}, { H: Hh });

const SERIF = '"Libre Baskerville", Georgia, serif';

/* lieux utiles au gameplay */
export const PLACES = {
  agence: { x0: -8, x1: 8, z0: -42, z1: -30, top: 6.6 },
  lasers: { x0: -21, x1: -13, z0: -41, z1: -27, entree: { x: -17, z: -25 } },
  labo: { x0: 15, x1: 27, z0: -36, z1: -27, cour: { x0: 12, x1: 29, z0: -27, z1: -15 }, entree: { x: 10, z: -14 } },
  mall: { x0: -27, x1: -13, z0: -7, z1: 7 },
  boutique: { x: -11.2, z: -3.2, r: 2.6 },
  smoothie: { x: -11.2, z: 3.8, r: 2.4 },
  villa: { x0: 14, x1: 25, z0: 9, z1: 17 },
  van: { x: 6.5, z: -21.5, r: 4.6 },
  boutiques: { x0: -23, x1: -16 },
  antenne: { x: 24, z: -8 },
  lighthouse: { x: 14, z: 50 }
};
/* escalier de secours de l'Agence (façade est) : 4 paliers, 1,3 m plus haut à chaque fois, séparés par un vide de 0,8 m */
export const ESCALIER = [-31.4, -33.8, -36.2, -38.6].map((z, i) => ({ x0: 8, x1: 10.5, z0: z - 0.8, z1: z + 0.8, top: +(1.3 * (i + 1)).toFixed(2), x: 9.25, z }));
/* toits de la rue des boutiques : 5 boutiques, toits de plus en plus hauts (1,2 m d'écart), ruelles de 0,8 m */
export const TOITS = [0, 1, 2, 3, 4].map(i => ({ x0: -23, x1: -16, z0: 10 + i * 4.8, z1: 14 + i * 4.8, top: +(3 + i * 1.2).toFixed(2), x: -19.5, z: 12 + i * 4.8 }));
export const insideCastle = () => false;          // pas d'intérieur : la caméra reste dehors
const glows = [], windows = [], anim = [];
const PINK = '#e22384', ROSE = '#fe98c1', JAUNE = '#f7e528', VERT = '#55873a', INK = '#2a2233';
const inRect = (x, z, R, m = 0) => x > R.x0 - m && x < R.x1 + m && z > R.z0 - m && z < R.z1 + m;
/** zones bâties : ni fleurs ni arbres */
const busy = (x, z) => [PLACES.agence, PLACES.lasers, PLACES.labo, PLACES.labo.cour, PLACES.mall, PLACES.villa, { x0: 14, x1: 25, z0: 18, z1: 28 }, { x0: -24, x1: -15, z0: 9, z1: 35 }].some(R => inRect(x, z, R, 1.5));

/* ---------- petits décors ---------- */
const frondGeo = (() => {
  const s = new THREE.Shape(), L = 2.6; s.moveTo(0, 0);
  for (let i = 0; i <= 10; i++) { const t = i / 10; s.lineTo(t * L, Math.sin(t * Math.PI) * 0.42 + (i % 2 ? 0.12 : 0)); }
  for (let i = 10; i >= 0; i--) { const t = i / 10; s.lineTo(t * L, -Math.sin(t * Math.PI) * 0.42 - (i % 2 ? 0.12 : 0)); }
  const g = new THREE.ShapeGeometry(s, 3), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x, -0.12 * x * x, y); }
  g.computeVertexNormals(); return g;
})();
function palm(x, z, s = 1, lean = 0.4){
  const y = groundAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rr(0, 6.28); game.scene.add(g);
  const trunk = std({ color: '#b88a58', roughness: 0.9 }), ring = std({ color: '#9a6e42', roughness: 0.9 });
  let px = 0, py = 0; const n = 9, seg = 0.62 * s;
  for (let i = 0; i < n; i++) { const k = i / n, ang = lean * k * k, rad = (0.26 - k * 0.08) * s; const m = mesh(new THREE.CylinderGeometry(rad * 0.92, rad, seg, 10), i % 2 ? ring : trunk, px, py + seg / 2, 0, g); m.rotation.z = -ang; px += Math.sin(ang) * seg; py += Math.cos(ang) * seg; }
  const leaf = std({ color: '#3fbf4f', side: THREE.DoubleSide }), leaf2 = std({ color: '#5fd65a', side: THREE.DoubleSide });
  for (let i = 0; i < 8; i++) { const f = mesh(frondGeo, i % 2 ? leaf : leaf2, px, py, 0, g); f.rotation.set(0, i / 8 * 6.283, 0.25); f.scale.setScalar(s); }
  addCyl(x, z, 0.3 * s, y, y + 2.2 * s);
}
function tree(x, z, s = 1){
  const y = groundAt(x, z);
  mesh(new THREE.CylinderGeometry(0.22 * s, 0.32 * s, 2.2 * s, 10), M.trunk, x, y + 1.1 * s, z);
  const c = mesh(new THREE.SphereGeometry(1.5 * s, 24, 16), r() < 0.5 ? M.leaf : M.leaf2, x, y + 3.1 * s, z); c.scale.y = 0.9;
  mesh(new THREE.SphereGeometry(0.9 * s, 18, 12), M.leaf2, x + 0.7 * s, y + 3.7 * s, z + 0.4 * s);
  addCyl(x, z, 0.32 * s, y, y + 2.2 * s); addCyl(x, z, 1.25 * s, y + 2.4 * s, y + 4.25 * s);
}
function bench(x, z, rot = 0){
  const y = groundAt(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; game.scene.add(g);
  const wood = std({ color: '#c98d52', roughness: 0.8 }), iron = std({ color: '#3a3550', roughness: 0.5 });
  mesh(new THREE.BoxGeometry(2.2, 0.1, 0.6), wood, 0, 0.5, 0, g); mesh(new THREE.BoxGeometry(2.2, 0.5, 0.08), wood, 0, 0.85, -0.28, g);
  for (const s of [-0.95, 0.95]) mesh(new THREE.BoxGeometry(0.08, 0.5, 0.55), iron, s, 0.25, 0, g);
  const c = Math.abs(Math.cos(rot)) > 0.5; addBox(x - (c ? 1.1 : 0.35), y, z - (c ? 0.35 : 1.1), x + (c ? 1.1 : 0.35), y + 0.55, z + (c ? 0.35 : 1.1));
}
function lamp(x, z){
  const y = groundAt(x, z);
  mesh(new THREE.CylinderGeometry(0.07, 0.1, 3, 8), std({ color: '#3a3550', roughness: 0.4, metalness: 0.4 }), x, y + 1.5, z);
  const bulb = mesh(new THREE.SphereGeometry(0.26, 14, 10), std({ color: '#fff4c8', emissive: '#ffd27a', emissiveIntensity: 0.2 }), x, y + 3.1, z, game.scene, false);
  const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: '#ffd27a', transparent: true, opacity: 0, depthWrite: false })); gl.scale.setScalar(2.4); gl.position.set(x, y + 3.1, z); game.scene.add(gl);
  glows.push({ bulb, gl }); addCyl(x, z, 0.12, y, y + 3);
}
function flowers(){
  const head = new THREE.SphereGeometry(0.12, 8, 6), stem = new THREE.CylinderGeometry(0.02, 0.02, 0.3, 4);
  const per = 60, m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  const stems = new THREE.InstancedMesh(stem, M.leaf, per * M.flowers.length); let si = 0;
  M.flowers.forEach(mat => {
    const im = new THREE.InstancedMesh(head, mat, per); let k = 0, tries = 0;
    while (k < per && tries++ < 4000) {
      const x = rr(-34, 34), z = rr(-44, 44);
      if (rho(x, z) > 0.74 || sandAmount(x, z) > 0.1 || busy(x, z)) continue;
      const y = H(x, z); v.set(x, y + 0.32, z); m4.compose(v, q, s); im.setMatrixAt(k, m4);
      v.set(x, y + 0.15, z); m4.compose(v, q, s); stems.setMatrixAt(si++, m4); k++;
    }
    im.count = k; game.scene.add(im);
  });
  stems.count = si; game.scene.add(stems);
}


/* ---------- verre teinté avec reflets, façades vitrées qui s'allument la nuit ---------- */
function glassTex(base, band){
  return canvasTex(256, (x, S) => {
    const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, base); g.addColorStop(0.5, '#6d7aa8'); g.addColorStop(1, base);
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 3;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * S / 4, 0); x.lineTo(i * S / 4, S); x.stroke(); }
    x.fillStyle = band; x.fillRect(0, S - 26, S, 26);
    x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.moveTo(30, 0); x.lineTo(90, 0); x.lineTo(20, S - 26); x.lineTo(-40, S - 26); x.fill();
  });
}
function litMat(map){ const m = std({ map, roughness: 0.15, metalness: 0.3, emissive: '#ffd2e6', emissiveMap: map, emissiveIntensity: 0 }); windows.push(m); return m; }

/* ---------- l'Agence : siège secret, toit-hélipad, escalier de secours ---------- */
function agence(){
  const A = PLACES.agence, H0 = 6.2, cx = (A.x0 + A.x1) / 2, cz = (A.z0 + A.z1) / 2;
  const glass = glassTex('#2c3150', PINK); glass.wrapS = THREE.RepeatWrapping; glass.repeat.set(4, 1);
  const side = glassTex('#2c3150', PINK); side.wrapS = THREE.RepeatWrapping; side.repeat.set(3, 1);
  const gm = litMat(glass), sm = litMat(side), white = std({ color: '#f7f4fa', roughness: 0.4 });
  mesh(new THREE.BoxGeometry(A.x1 - A.x0, H0, A.z1 - A.z0), [sm, sm, white, white, gm, gm], cx, H0 / 2, cz);
  addBox(A.x0, 0, A.z0, A.x1, A.top, A.z1, { cam: true });
  block(A.x0 - 0.3, H0, A.z0 - 0.3, A.x1 + 0.3, A.top, A.z1 + 0.3, white);                         // dalle du toit
  for (const k of [0.33, 0.66]) mesh(new THREE.BoxGeometry(A.x1 - A.x0 + 0.08, 0.18, A.z1 - A.z0 + 0.08), std({ color: PINK, roughness: 0.4 }), cx, H0 * k, cz);
  // rebord du toit (ouvert à l'est, côté nord : c'est là qu'arrive l'escalier de secours)
  const par = std({ color: '#ffffff', roughness: 0.5 });
  block(A.x0 - 0.3, A.top, A.z0 - 0.3, A.x1 + 0.3, A.top + 0.5, A.z0, par);
  block(A.x0 - 0.3, A.top, A.z1, A.x1 + 0.3, A.top + 0.5, A.z1 + 0.3, par);
  block(A.x0 - 0.3, A.top, A.z0, A.x0, A.top + 0.5, A.z1, par);
  block(A.x1, A.top, -36.6, A.x1 + 0.3, A.top + 0.5, A.z1, par);
  // hélipad
  const pad = canvasTex(256, (x, S) => { x.fillStyle = '#3a3550'; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 4, 0, 6.283); x.fill(); x.strokeStyle = JAUNE; x.lineWidth = 12; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 22, 0, 6.283); x.stroke(); x.fillStyle = '#ffffff'; x.font = '700 120px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('H', S / 2, S / 2 + 6); });
  mesh(new THREE.CircleGeometry(3, 40), std({ map: pad, transparent: true }), -2.5, A.top + 0.02, cz, game.scene, false).rotation.x = -Math.PI / 2;
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), M.ink, 5.5, A.top + 1.3, -40.5);
  const dish = mesh(new THREE.SphereGeometry(0.7, 16, 8, 0, 6.283, 0, 1.2), par, 5.5, A.top + 2.4, -40.5); dish.rotation.x = 2.3;
  anim.push(t => { dish.rotation.z = Math.sin(t * 0.5) * 0.6; });
  // entrée : grande porte ronde façon coffre-fort, emblème et enseigne
  const emb = canvasTex(256, (x, S) => {
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 4, 0, 6.283); x.fill();
    x.fillStyle = PINK; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 18, 0, 6.283); x.fill();
    x.strokeStyle = '#ffffff'; x.lineWidth = 14; x.beginPath(); x.ellipse(S / 2, S / 2, 78, 44, 0, 0, 6.283); x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(S / 2, S / 2, 26, 0, 6.283); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(S / 2, S / 2, 12, 0, 6.283); x.fill();
  });
  const door = mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.3, 40), std({ color: '#cfd2de', metalness: 0.8, roughness: 0.25 }), cx, 1.6, A.z1 + 0.1); door.rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(1.15, 40), std({ map: emb }), cx, 1.6, A.z1 + 0.27, game.scene, false);
  mesh(new THREE.PlaneGeometry(6, 1.3), std({ map: label('L’AGENCE', '#ffffff', PINK, 768, 160, 96, SERIF), transparent: true }), cx, 4.4, A.z1 + 0.04, game.scene, false);
  block(cx - 2.4, 0, A.z1, cx + 2.4, 0.22, A.z1 + 1.6, std({ color: '#e8e4ee' }));
  for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.9, 12), std({ color: PINK }), cx + s * 3.4, 0.45, A.z1 + 0.9); mesh(new THREE.SphereGeometry(0.55, 14, 10), M.leaf2, cx + s * 3.4, 1.2, A.z1 + 0.9); addCyl(cx + s * 3.4, A.z1 + 0.9, 0.4, 0, 0.9); }
  // escalier de secours métallique
  const grate = std({ color: '#4a4566', roughness: 0.5, metalness: 0.5 }), rail = std({ color: PINK, roughness: 0.4 });
  for (const b of ESCALIER) {
    block(b.x0, b.top - 0.22, b.z0, b.x1, b.top, b.z1, grate);
    block(b.x1 - 0.12, b.top, b.z0, b.x1, b.top + 0.8, b.z1, rail);
    for (const k of [0.15, 0.85]) mesh(new THREE.BoxGeometry(0.06, b.top, 0.06), grate, b.x1 - 0.1, b.top / 2, b.z0 + (b.z1 - b.z0) * k);
  }
}

/* ---------- le couloir à lasers (les rayons sont gérés dans gameplay/securite.js) ---------- */
function couloir(){
  const C = PLACES.lasers, h = 4.6, wall = std({ color: '#3a3550', roughness: 0.5, metalness: 0.3 }), trim = std({ color: PINK, emissive: PINK, emissiveIntensity: 0.4 });
  block(C.x0 - 0.4, 0, C.z0, C.x0, h, C.z1, wall, { cam: true }); block(C.x1, 0, C.z0, C.x1 + 0.4, h, C.z1, wall, { cam: true });
  block(C.x0 - 0.4, 0, C.z0 - 0.4, C.x1 + 0.4, h, C.z0, wall, { cam: true });
  for (const x of [C.x0 - 0.2, C.x1 + 0.2]) mesh(new THREE.BoxGeometry(0.46, 0.12, C.z1 - C.z0), trim, x, h + 0.06, (C.z0 + C.z1) / 2, game.scene, false);
  const grid = canvasTex(128, (x, S) => { x.fillStyle = '#26223a'; x.fillRect(0, 0, S, S); x.strokeStyle = 'rgba(226,35,132,.35)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, S); x.moveTo(0, i * 32); x.lineTo(S, i * 32); x.stroke(); } });
  grid.wrapS = grid.wrapT = THREE.RepeatWrapping; grid.repeat.set(2, 3.5);
  mesh(new THREE.PlaneGeometry(C.x1 - C.x0, C.z1 - C.z0), std({ map: grid, roughness: 0.3, metalness: 0.4 }), (C.x0 + C.x1) / 2, 0.03, (C.z0 + C.z1) / 2, game.scene, false).rotation.x = -Math.PI / 2;
  // portique d'entrée et panneau
  block(C.x0 - 0.4, h - 0.6, C.z1, C.x1 + 0.4, h, C.z1 + 0.4, wall);
  mesh(new THREE.PlaneGeometry(6.4, 0.9), std({ map: label('ZONE SÉCURISÉE', JAUNE, INK, 768, 112, 64), transparent: true }), (C.x0 + C.x1) / 2, h - 1.1, C.z1 + 0.42, game.scene, false);
  // socle de la puce volée
  block(-17.6, 0, -40.9, -16.4, 0.6, -39.7, std({ color: '#cfd2de', metalness: 0.7, roughness: 0.3 }));
  mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.05, 24), trim, -17, 0.63, -40.3, game.scene, false);
}

/* ---------- le laboratoire et sa cour (les caméras sont dans gameplay/securite.js) ---------- */
function labo(){
  const L = PLACES.labo, h = 5, white = std({ color: '#f6f8f4', roughness: 0.5 }), green = std({ color: VERT, roughness: 0.5 });
  const win = canvasTex(256, (x, S) => { x.fillStyle = '#f6f8f4'; x.fillRect(0, 0, S, S); for (let i = 0; i < 3; i++) { x.fillStyle = '#9fd8ef'; rrect(x, 18 + i * 80, 70, 60, 110, 8); x.fill(); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(26 + i * 80, 78, 12, 50); } x.fillStyle = VERT; x.fillRect(0, S - 24, S, 24); });
  win.wrapS = THREE.RepeatWrapping; win.repeat.set(4, 1); const wm = litMat(win);
  mesh(new THREE.BoxGeometry(L.x1 - L.x0, h, L.z1 - L.z0), [wm, wm, white, white, wm, wm], (L.x0 + L.x1) / 2, h / 2, (L.z0 + L.z1) / 2);
  addBox(L.x0, 0, L.z0, L.x1, h, L.z1, { cam: true });
  const dome = mesh(new THREE.SphereGeometry(2.6, 28, 14, 0, 6.283, 0, Math.PI / 2), std({ color: '#cfe8f0', metalness: 0.5, roughness: 0.2 }), 23, h, -31.5);
  mesh(new THREE.BoxGeometry(0.5, 3, 0.5), white, 23, h + 3.2, -31.5).rotation.z = 0.5;
  mesh(new THREE.PlaneGeometry(5, 1.1), std({ map: label('LABORATOIRE', '#ffffff', VERT, 640, 128, 70), transparent: true }), 21, 3.9, L.z1 + 0.03, game.scene, false);
  block(19.6, 0, L.z1, 22.4, 2.5, L.z1 + 0.08, std({ color: '#cfe8f0', metalness: 0.4, roughness: 0.2 }));
  // barrière de la cour (ouverte côté ouest, vers la Dre Lina)
  const fence = std({ color: '#ffffff', roughness: 0.5 });
  for (let x = L.cour.x0 + 2; x <= L.cour.x1; x += 1.0) mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), fence, x, 0.45, L.cour.z1);
  block(L.cour.x0 + 2, 0.75, L.cour.z1 - 0.05, L.cour.x1, 0.85, L.cour.z1 + 0.05, fence);
  addBox(L.cour.x0 + 2, 0, L.cour.z1 - 0.1, L.cour.x1, 0.95, L.cour.z1 + 0.1);
  for (let z = L.cour.z0; z <= L.cour.z1; z += 1.0) mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), fence, L.cour.x1, 0.45, z);
  block(L.cour.x1 - 0.05, 0.75, L.cour.z0, L.cour.x1 + 0.05, 0.85, L.cour.z1, fence);
  addBox(L.cour.x1 - 0.1, 0, L.cour.z0, L.cour.x1 + 0.1, 0.95, L.cour.z1);
  // caisses dans la cour : de quoi se cacher des caméras
  const crate = std({ map: T.wood, color: '#c9d6b0' });
  for (const [x, z, s] of [[17, -21, 1.3], [21.5, -18.5, 1.1], [24, -22.5, 1.4], [18.5, -24.5, 1.0]]) block(x - s / 2, 0, z - s / 2, x + s / 2, s, z + s / 2, crate);
}

/* ---------- le centre commercial et ses kiosques ---------- */
function mall(){
  const Mx = PLACES.mall, h = 7, cz = (Mx.z0 + Mx.z1) / 2;
  const wall = canvasTex(256, (x, S) => { x.fillStyle = '#fffafc'; x.fillRect(0, 0, S, S); x.fillStyle = ROSE; for (let i = 0; i < 8; i++) x.fillRect(i * 32, 0, 14, S); x.fillStyle = PINK; x.fillRect(0, S - 30, S, 30); });
  wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(3, 1);
  const wm = std({ map: wall, roughness: 0.6 });
  mesh(new THREE.BoxGeometry(Mx.x1 - Mx.x0, h, Mx.z1 - Mx.z0), wm, (Mx.x0 + Mx.x1) / 2, h / 2, cz);
  addBox(Mx.x0, 0, Mx.z0, Mx.x1, h, Mx.z1, { cam: true });
  block(Mx.x0 - 0.3, h, Mx.z0 - 0.3, Mx.x1 + 0.3, h + 0.4, Mx.z1 + 0.3, std({ color: '#ffffff' }));
  // grande verrière d'entrée côté est
  const gl = canvasTex(128, (x, S) => { x.fillStyle = '#8fd8ff'; x.fillRect(0, 0, S, S); x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.strokeRect(0, 0, S, S); x.beginPath(); x.moveTo(S / 2, 0); x.lineTo(S / 2, S); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(14, 10, 18, 60); });
  const glm = litMat(gl);
  mesh(new THREE.PlaneGeometry(4.4, 4.6), glm, Mx.x1 + 0.03, 2.3, cz, game.scene, false).rotation.y = Math.PI / 2;
  const arch = mesh(new THREE.TorusGeometry(2.4, 0.18, 10, 30, Math.PI), std({ color: PINK }), Mx.x1 + 0.1, 4.5, cz); arch.rotation.y = Math.PI / 2;
  mesh(new THREE.PlaneGeometry(9, 1.5), std({ map: label('Centre commercial', '#ffffff', PINK, 1024, 170, 96, SERIF), transparent: true }), Mx.x1 + 0.05, 6.1, cz, game.scene, false).rotation.y = Math.PI / 2;
  // kiosque mode : « Chic & Secret »
  kiosk(PLACES.boutique, 'Chic & Secret', PINK, (g, y) => {
    for (const [dz, c] of [[-1.1, ROSE], [1.1, JAUNE]]) {           // deux mannequins
      const mx = PLACES.boutique.x - 1.3, mz = PLACES.boutique.z + dz;
      mesh(new THREE.CylinderGeometry(0.22, 0.36, 0.9, 16), std({ color: c }), mx, y + 1.5, mz);          // robe
      mesh(new THREE.SphereGeometry(0.17, 12, 10), std({ color: '#f4f0ec' }), mx, y + 2.12, mz);         // tête de mannequin
      mesh(new THREE.BoxGeometry(0.06, 0.07, 0.3), M.ink, mx + 0.16, y + 2.14, mz, game.scene, false);  // lunettes noires
    }
  });
  // kiosque à smoothies
  kiosk(PLACES.smoothie, 'Smoothie Bar', VERT, (g, y) => {
    const S = PLACES.smoothie, fr = std({ color: '#ff4f7a', roughness: 0.4 });
    const straw = mesh(new THREE.SphereGeometry(0.75, 18, 14), fr, S.x - 1.3, y + 4.2, S.z); straw.scale.y = 1.2;
    const leaf = mesh(new THREE.ConeGeometry(0.5, 0.4, 6), M.leaf2, S.x - 1.3, y + 5.15, S.z); leaf.rotation.x = Math.PI;
    anim.push(t => { straw.rotation.y = t * 0.8; });
  });
}
/** petit kiosque adossé au centre commercial : comptoir face à l'est, auvent rayé, enseigne */
function kiosk(P, name, col, extra){
  const y = groundAt(P.x, P.z), x0 = PLACES.mall.x1, xc = P.x - 0.6;
  block(x0, y, P.z - 1.7, xc + 0.4, y + 1.05, P.z + 1.7, std({ color: '#ffffff' }));
  mesh(new THREE.BoxGeometry(xc + 0.6 - x0, 0.1, 3.6), std({ color: col }), (x0 + xc + 0.6) / 2, y + 1.1, P.z);
  for (const dz of [-1.6, 1.6]) mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 8), std({ color: '#ffffff' }), xc + 0.35, y + 2.1, P.z + dz);
  const aw = mesh(new THREE.BoxGeometry(2.2, 0.12, 3.8), std({ map: stripes(col, '#ffffff', 10) }), (x0 + xc + 0.6) / 2 + 0.2, y + 3.2, P.z); aw.rotation.z = 0.22;
  mesh(new THREE.PlaneGeometry(3.4, 0.8), std({ map: label(name, col, '#ffffff', 512, 120, 60), transparent: true }), xc + 0.42, y + 1.62, P.z, game.scene, false).rotation.y = Math.PI / 2;
  extra(null, y);
}

/* ---------- la villa avec piscine ---------- */
function villa(){
  const V = PLACES.villa, white = std({ color: '#ffffff', roughness: 0.45 }), wood = std({ color: '#c9935e', roughness: 0.7 });
  const glassT = canvasTex(128, (x, S) => { x.fillStyle = '#9fdcff'; x.fillRect(0, 0, S, S); x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(10, 0, 18, S); x.fillRect(50, 0, 6, S); x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.strokeRect(0, 0, S, S); });
  glassT.wrapS = THREE.RepeatWrapping; glassT.repeat.set(4, 1); const glm = litMat(glassT);
  block(V.x0, 0, V.z0, V.x1, 3.2, V.z1, white, { cam: true });
  mesh(new THREE.PlaneGeometry(V.x1 - V.x0 - 2, 2.6), glm, (V.x0 + V.x1) / 2, 1.5, V.z1 + 0.02, game.scene, false);
  block(V.x0 + 2, 3.2, V.z0, V.x1, 6.0, V.z1 - 2.5, white, { cam: true });
  mesh(new THREE.PlaneGeometry(V.x1 - V.x0 - 4, 2.2), glm, (V.x0 + V.x1) / 2 + 1, 4.6, V.z1 - 2.48, game.scene, false);
  block(V.x0 - 0.4, 6.0, V.z0 - 0.4, V.x1 + 0.4, 6.3, V.z1 - 2.1, std({ color: ROSE }));
  block(V.x0 - 0.4, 3.2, V.z0 - 0.4, V.x1 + 0.4, 3.45, V.z1 + 0.4, std({ color: ROSE }));
  block(V.x0 + 2, 3.45, V.z1 - 0.15, V.x1, 4.2, V.z1 + 0.05, std({ color: '#cfeaff', transparent: true, opacity: 0.5 }));   // garde-corps vitré
  mesh(new THREE.BoxGeometry(1.2, 2.4, 0.08), wood, V.x0 + 1.2, 1.2, V.z1 + 0.04);
  // terrasse en bois et piscine
  const deckT = canvasTex(128, (x, S) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#d8a46a' : '#cc9a60'; x.fillRect(0, i * 16, S, 15); } }); deckT.wrapS = deckT.wrapT = THREE.RepeatWrapping; deckT.repeat.set(3, 3);
  mesh(new THREE.BoxGeometry(12, 0.12, 10.5), std({ map: deckT, roughness: 0.8 }), 19.5, 0.06, 23, game.scene, false);
  const rim = std({ color: '#f4f1ea' });
  block(15, 0, 20, 24, 0.3, 20.4, rim); block(15, 0, 25.6, 24, 0.3, 26, rim); block(15, 0, 20.4, 15.4, 0.3, 25.6, rim); block(23.6, 0, 20.4, 24, 0.3, 25.6, rim);
  const tiles = canvasTex(64, (x, S) => { x.fillStyle = '#4fc8e8'; x.fillRect(0, 0, S, S); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 2; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 16, 0); x.lineTo(i * 16, S); x.moveTo(0, i * 16); x.lineTo(S, i * 16); x.stroke(); } });
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(6, 4);
  mesh(new THREE.PlaneGeometry(8.2, 5.2), std({ map: tiles }), 19.5, 0.13, 23, game.scene, false).rotation.x = -Math.PI / 2;
  const water = mesh(new THREE.PlaneGeometry(8.2, 5.2), new THREE.MeshPhysicalMaterial({ color: '#5fe0ff', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.55, emissive: '#d8fbff', emissiveMap: T.caustic, emissiveIntensity: 0.3 }), 19.5, 0.26, 23, game.scene, false);
  water.rotation.x = -Math.PI / 2;
  anim.push(t => { water.material.emissiveMap.offset.set(t * 0.03, Math.sin(t * 0.4) * 0.05); });
  // transats et parasol
  for (const [z, c] of [[21.5, ROSE], [24.5, JAUNE]]) {
    const g = new THREE.Group(); g.position.set(26, 0, z); game.scene.add(g);
    mesh(new THREE.BoxGeometry(1.8, 0.12, 0.7), std({ color: c }), 0, 0.4, 0, g); const back = mesh(new THREE.BoxGeometry(0.7, 0.12, 0.7), std({ color: c }), 0.95, 0.65, 0, g); back.rotation.z = 0.7;
    for (const dx of [-0.7, 0.7]) mesh(new THREE.BoxGeometry(0.06, 0.4, 0.6), M.ink, dx, 0.2, 0, g);
    addBox(25, 0, z - 0.4, 27.2, 0.5, z + 0.4);
  }
  mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), white, 27.2, 1.3, 23); mesh(new THREE.ConeGeometry(1.7, 0.6, 12), std({ map: stripes(PINK, '#ffffff', 12) }), 27.2, 2.7, 23);
  for (const [x, z, s] of [[13, 19, 1.05], [26, 9, 1.1], [12.5, 27, 0.95]]) palm(x, z, s, 0.4);
}

/* ---------- la rue des boutiques : on saute de toit en toit ---------- */
function rueBoutiques(){
  const cols = [ROSE, '#fff1a8', '#cdeccb', '#e7d6ff', '#ffd7c2'], acc = [PINK, '#d6a800', VERT, '#8b5cf6', '#ff7a45'];
  const names = ['Bijoux', 'Café', 'Fleurs', 'Disques', 'Glaces'];
  TOITS.forEach((b, i) => {
    const wall = std({ color: cols[i], roughness: 0.7 });
    block(b.x0, -1, b.z0, b.x1, b.top, b.z1, wall, { cam: true });
    block(b.x0 - 0.15, b.top - 0.25, b.z0 - 0.15, b.x1 + 0.15, b.top, b.z1 + 0.15, std({ color: acc[i] }));      // corniche
    mesh(new THREE.PlaneGeometry(3.2, 2.0), litMat(canvasTex(128, (x, S) => { x.fillStyle = '#9fdcff'; x.fillRect(0, 0, S, S); x.fillStyle = 'rgba(255,255,255,.45)'; x.fillRect(12, 0, 16, S); x.strokeStyle = '#ffffff'; x.lineWidth = 8; x.strokeRect(0, 0, S, S); })), b.x1 + 0.03, 1.3, b.z - 0.3, game.scene, false).rotation.y = Math.PI / 2;
    mesh(new THREE.PlaneGeometry(3.4, 0.7), std({ map: label(names[i], '#ffffff', acc[i], 512, 104, 64, SERIF), transparent: true }), b.x1 + 0.04, 2.6, b.z, game.scene, false).rotation.y = Math.PI / 2;
    if (i > 0) { const aw = mesh(new THREE.BoxGeometry(1.1, 0.08, 3.4), std({ map: stripes(acc[i], '#ffffff', 10) }), b.x1 + 0.5, 2.25, b.z - 0.3, game.scene, false); aw.rotation.z = 0.35; }
    // petites boîtes d'aération sur les toits
    mesh(new THREE.BoxGeometry(0.8, 0.5, 0.8), std({ color: '#cfd2de', metalness: 0.5 }), b.x0 + 1, b.top + 0.25, b.z1 - 0.8);
    addBox(b.x0 + 0.6, b.top, b.z1 - 1.2, b.x0 + 1.4, b.top + 0.5, b.z1 - 0.4);
  });
  // caisses pour grimper sur le premier toit
  const crate = std({ map: T.wood, color: '#d8a46a' });
  block(-15.6, 0, 10.6, -14.4, 1.5, 11.8, crate);
}

/* ---------- le van de l'Agence (escorte du témoin) ---------- */
function van(){
  const V = PLACES.van, g = new THREE.Group(); g.position.set(V.x, 0, V.z); g.rotation.y = 0; game.scene.add(g);
  const body = std({ color: '#f7f4fa', roughness: 0.35, metalness: 0.2 }), pink = std({ color: PINK, roughness: 0.35 }), dark = std({ color: '#2c3150', roughness: 0.2, metalness: 0.4 });
  mesh(new THREE.BoxGeometry(2.2, 1.9, 4.6), body, 0, 1.35, 0, g);
  mesh(new THREE.BoxGeometry(2.24, 0.3, 4.64), pink, 0, 1.1, 0, g);
  mesh(new THREE.BoxGeometry(2.0, 0.8, 1.2), dark, 0, 1.75, 2.0, g);
  for (const s of [-1, 1]) for (const z of [-1.5, 1.5]) { const w = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18), M.ink, s * 1.05, 0.42, z, g); w.rotation.z = Math.PI / 2; }
  const roofBar = mesh(new THREE.BoxGeometry(1.4, 0.15, 0.3), pink, 0, 2.38, 0.8, g);
  const siren = mesh(new THREE.SphereGeometry(0.16, 12, 8), std({ color: '#ff3b6b', emissive: '#ff3b6b', emissiveIntensity: 0.8 }), 0, 2.52, 0.8, g, false);
  anim.push(t => { siren.material.emissiveIntensity = 0.4 + Math.max(0, Math.sin(t * 6)) * 1.2; });
  addBox(V.x - 1.1, 0, V.z - 2.3, V.x + 1.1, 2.3, V.z + 2.3);
}

/* ---------- arbres et palmiers du boulevard ---------- */
function boulevard(){
  for (const z of [27, 19]) for (const s of [-1, 1]) palm(s * 4.8, z, 1.05, 0.25);
  for (const z of [-12, -19]) palm(-4.8, z, 1.0, 0.2);
  for (const [x, z, s] of [[-28, -14, 1.1], [-30, 14, 1], [28, -18, 1], [30, 4, 1.1], [-8, 30, 0.9], [9, 32, 1], [-30, -30, 1.1], [-8, -46 + 4, 0.9]]) tree(x, z, s);
  for (const [x, z] of [[-6, 20], [6, 20]]) lamp(x, z);
  bench(-5, 14.5, 0.6); bench(5, 14.5, -0.6);
}

/* ---------- le rond-point et sa fontaine ---------- */
function rondpoint(){
  const water = new THREE.MeshPhysicalMaterial({ color: '#ff9cc8', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.8, emissive: '#ffe0ef', emissiveMap: T.caustic, emissiveIntensity: 0.35 });
  const stone = std({ color: '#f4ecdf', roughness: 0.6 }), trim = std({ color: '#e22384', roughness: 0.4 });
  mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.7, 40), stone, 0, 0.35, 0);
  mesh(new THREE.TorusGeometry(3.3, 0.14, 8, 40), trim, 0, 0.7, 0).rotation.x = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(3.05, 3.05, 0.05, 40), water, 0, 0.62, 0, game.scene, false);
  mesh(new THREE.CylinderGeometry(0.45, 0.6, 2.6, 16), stone, 0, 1.3, 0);
  mesh(new THREE.CylinderGeometry(1.5, 0.6, 0.4, 28), stone, 0, 2.2, 0); mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.05, 28), water, 0, 2.4, 0, game.scene, false);
  mesh(new THREE.CylinderGeometry(0.8, 0.35, 0.3, 24), stone, 0, 3.0, 0);
  const jet = mesh(new THREE.SphereGeometry(0.35, 14, 10), std({ color: '#ffffff', emissive: '#bff6ff', emissiveIntensity: 0.6, transparent: true, opacity: 0.85 }), 0, 3.35, 0, game.scene, false);
  anim.push(t => { jet.scale.set(1, 1 + Math.sin(t * 6) * 0.25, 1); });
  addCyl(0, 0, 3.5, 0, 0.7); addCyl(0, 0, 0.6, 0.7, 2.4); addCyl(0, 0, 1.5, 2.0, 2.4);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + 0.26; lamp(Math.cos(a) * 8.6, Math.sin(a) * 8.6); }
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + Math.PI / 4; bench(Math.cos(a) * 6, Math.sin(a) * 6, -a + Math.PI / 2); }
}

/* ---------- l'antenne de l'Agence sur la colline : escalier en spirale ---------- */
function antenne(){
  const { x, z } = PLACES.antenne, g0 = H(x, z), stone = std({ color: '#f4ecdf', roughness: 0.7 }), teal = std({ color: '#3a3550', roughness: 0.4, metalness: 0.4 });
  const top = g0 + 0.68 * 13;
  mesh(new THREE.CylinderGeometry(1.35, 1.6, top - g0, 24), stone, x, (top + g0) / 2, z); addCyl(x, z, 1.5, g0 - 1, top);
  mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.25, 32), teal, x, top + 0.12, z); addCyl(x, z, 1.9, top, top + 0.25);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; mesh(new THREE.BoxGeometry(0.08, 0.8, 0.08), teal, x + Math.cos(a) * 1.85, top + 0.65, z + Math.sin(a) * 1.85); }
  mesh(new THREE.TorusGeometry(1.85, 0.05, 6, 40), teal, x, top + 1.05, z).rotation.x = Math.PI / 2;
  const step = std({ color: '#e22384', roughness: 0.5 });
  for (let i = 0; i < 12; i++) {
    const a = i * 0.56 + 1.9, sx = x + Math.cos(a) * 2.35, sz = z + Math.sin(a) * 2.35, h = g0 + 0.68 * (i + 1);
    const m = mesh(new THREE.BoxGeometry(1.1, 0.22, 0.9), step, sx, h - 0.11, sz); m.rotation.y = -a;
    addBox(sx - 0.5, h - 0.3, sz - 0.5, sx + 0.5, h, sz + 0.5);
  }
  PLACES.antenne.top = top + 0.25;
}

/* ---------- le port : ponton, bateaux, petit phare sur un rocher ---------- */
function port(){
  const wood = M.wood, post = std({ color: '#7a5a3a' });
  block(-1.8, 0.2, 38, 1.8, 0.5, 66, wood);
  for (let z = 40; z <= 66; z += 4) for (const x of [-1.6, 1.6]) mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.4, 8), post, x, -0.7, z);
  block(-1.4, 0.5, 62, 1.4, 0.55, 65, std({ color: '#ffd43b' }));                    // socle de l'objet-portail
  block(1.8, 0.2, 49, 11.6, 0.5, 51, wood);                                          // passerelle vers le phare
  const L = PLACES.lighthouse, rock = std({ color: '#9aa0aa', roughness: 0.95 });
  mesh(new THREE.CylinderGeometry(3.2, 3.8, 3.6, 20), rock, L.x, -1.3, L.z); addCyl(L.x, L.z, 3.2, -3, 0.5);
  const white = std({ color: '#ffffff' }), red = std({ color: '#e22384' });
  for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(1.15 - i * 0.05, 1.2 - i * 0.05, 0.95, 20), i % 2 ? red : white, L.x, 0.5 + 0.475 + i * 0.95, L.z);
  addCyl(L.x, L.z, 1.2, 0.5, 4.0);
  mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.25, 28), M.ink, L.x, 4.12, L.z); addCyl(L.x, L.z, 1.9, 4.0, 4.25);
  const lant = mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.2, 16), std({ color: '#fff6c0', emissive: '#ffd27a', emissiveIntensity: 0.6, transparent: true, opacity: 0.9 }), L.x, 4.85, L.z, game.scene, false);
  mesh(new THREE.ConeGeometry(1.0, 0.7, 16), red, L.x, 5.8, L.z); addCyl(L.x, L.z, 0.95, 4.25, 6.0);
  const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: '#ffe8a0', transparent: true, opacity: 0.5, depthWrite: false })); gl.scale.setScalar(5); gl.position.set(L.x, 4.85, L.z); game.scene.add(gl);
  glows.push({ bulb: lant, gl, always: true });
  // caisses pour grimper jusqu'à la galerie du phare
  const crate = std({ map: T.wood, color: '#d8a46a' });
  block(16.6, 0.5, 49.2, 17.8, 1.7, 50.4, crate);
  block(16.6, 0.5, 50.6, 17.8, 2.9, 51.8, crate);
  // bateaux qui tanguent
  for (const [x, z, c, rot] of [[-7, 54, '#ff7bac', 0.4], [7, 60, '#35c6d6', -0.2], [-12, 46, '#ffd43b', 1.2]]) {
    const b = new THREE.Group(); b.position.set(x, SEA, z); b.rotation.y = rot; game.scene.add(b);
    const hull = mesh(new THREE.CylinderGeometry(1.0, 0.7, 0.7, 16, 1, false, 0, Math.PI), std({ color: c }), 0, 0, 0, b); hull.rotation.set(Math.PI, 0, Math.PI / 2); hull.scale.set(1, 2.6, 1);
    mesh(new THREE.BoxGeometry(0.06, 2.4, 0.06), post, 0, 1.3, 0, b);
    const sail = mesh(new THREE.PlaneGeometry(1.2, 1.6), std({ color: '#ffffff', side: THREE.DoubleSide }), 0.62, 1.5, 0, b); sail.rotation.y = Math.PI / 2;
    anim.push(t => { b.position.y = SEA + Math.sin(t * 1.3 + x) * 0.08; b.rotation.z = Math.sin(t * 1.1 + z) * 0.06; });
  }
  for (const [x, z, s, l] of [[-10, 38, 1, 0.5], [10, 37, 1.1, 0.4], [-26, 36, 0.9, 0.6], [26, 36, 1.05, 0.45], [-33, 14, 1, 0.35], [33, 10, 1.15, 0.55], [-33, -20, 0.95, 0.4], [32, -28, 0.9, 0.5], [-18, 41, 1, 0.45], [18, 42, 0.95, 0.5]]) palm(x, z, s, l);
  // parasols et serviettes sur la plage
  for (const [x, z, c] of [[-6, 41, '#ff7bac'], [8, 42, '#35c6d6'], [-22, 39, '#ffd43b']]) {
    const y = groundAt(x, z);
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), M.white, x, y + 1.2, z);
    mesh(new THREE.ConeGeometry(1.5, 0.6, 12), std({ map: stripes(c, '#ffffff', 12) }), x, y + 2.5, z);
    mesh(new THREE.BoxGeometry(1, 0.03, 1.9), std({ color: c }), x + 1.1, y + 0.03, z + 0.4, game.scene, false);
  }
}


/* ---------- arche d'accueil et dirigeable publicitaire ---------- */
function welcome(){
  const y = groundAt(0, 33), pink = std({ color: PINK, roughness: 0.4 });
  for (const x of [-2.8, 2.8]) block(x - 0.3, y, 32.7, x + 0.3, y + 4.2, 33.3, pink);
  mesh(new THREE.BoxGeometry(7.2, 1.1, 0.3), std({ map: label('Boulevard des Espionnes', '#ffffff', PINK, 1024, 150, 76, SERIF), transparent: true }), 0, y + 4.5, 33);
  const bal = new THREE.Group(); bal.position.set(-30, 26, -44); game.scene.add(bal);
  const env = mesh(new THREE.SphereGeometry(3, 24, 18), std({ map: stripes(PINK, '#ffffff', 12) }), 0, 0, 0, bal); env.scale.set(2.2, 1, 1);
  for (const s of [-1, 1]) { const f = mesh(new THREE.BoxGeometry(1.6, 0.1, 1.8), std({ color: ROSE }), -5.6, s * 0.9, 0, bal); f.rotation.x = s * 0.6; }
  mesh(new THREE.BoxGeometry(1.6, 0.6, 0.9), std({ color: '#3a3550' }), 0, -3.2, 0, bal);
  anim.push(t => { bal.position.y = 26 + Math.sin(t * 0.4) * 1.2; bal.position.x = -30 + Math.sin(t * 0.07) * 14; bal.rotation.y = Math.cos(t * 0.07) > 0 ? 0 : Math.PI; });
}

export function buildVille(){
  agence(); couloir(); labo(); mall(); villa(); rueBoutiques(); van(); rondpoint(); boulevard(); antenne(); port(); welcome(); flowers();
}

let lastAmb = null;
export function updateVille(dt, t, still){
  if (!still) for (const f of anim) f(t);
  if (prefs.amb !== lastAmb) {
    lastAmb = prefs.amb; const night = prefs.amb === 'nuit', dusk = prefs.amb === 'aurore';
    for (const m of windows) m.emissiveIntensity = night ? 0.75 : dusk ? 0.3 : 0;
    for (const g of glows) { g.gl.material.opacity = night ? 0.85 : dusk ? 0.45 : g.always ? 0.3 : 0; g.bulb.material.emissiveIntensity = night ? 1.4 : dusk ? 0.8 : 0.3; }
  }
}
