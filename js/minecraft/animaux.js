/* Multivers Escape · Minecraft — animaux (mouton, vache, cochon)
   Modèles en pavés aux proportions du jeu (1 bloc = 16 pixels), textures pixel dessinées par le code.
   Ils se promènent autour de leur pâturage, sautent les marches d'un bloc et ne s'approchent jamais
   d'un vide, de l'eau ou du bord du monde : ils ne peuvent pas tomber de l'île. */
import * as THREE from 'three';
import { Sons } from '../commun/sons.js';

const PX = 1 / 16;

function mulberry(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- textures pixel ---------- */
let seed = 4242;
function tex(w, h, pal, extra){
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const x = cv.getContext('2d'), r = mulberry(seed++);
  const set = (px, py, c) => { if (px < 0 || py < 0 || px >= w || py >= h) return; x.fillStyle = c; x.fillRect(px, py, 1, 1); };
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) set(px, py, pal[Math.floor(r() * pal.length)]);
  if (extra) extra(set, w, h, r);
  const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// pavé de sx×sy×sz pixels ; f = { front, back, left, right, top, bottom } : [palette, dessin] (côtés par défaut : f.side)
function cube(sx, sy, sz, f){
  const face = (k, w, h) => { const d = f[k] || f.side; return new THREE.MeshLambertMaterial({ map: tex(w, h, d[0], d[1]) }); };
  const mats = [face('right', sz, sy), face('left', sz, sy), face('top', sx, sz), face('bottom', sx, sz), face('front', sx, sy), face('back', sx, sy)];
  return new THREE.Mesh(new THREE.BoxGeometry(sx * PX, sy * PX, sz * PX), mats);
}
const at = (m, x, y, z) => { m.position.set(x * PX, y * PX, z * PX); return m; };
// patte articulée en haut : le pivot est au niveau de la hanche
function leg(sx, sy, sz, f, x, y, z){ const p = new THREE.Group(); p.position.set(x * PX, y * PX, z * PX); const m = cube(sx, sy, sz, f); m.position.y = -sy * PX / 2; p.add(m); return p; }
const eyes = (yy, l, r) => (s, w) => { s(l, yy, '#ffffff'); s(l + 1, yy, '#1b1b1b'); s(r, yy, '#1b1b1b'); s(r + 1, yy, '#ffffff'); };

/* ---------- modèles ---------- */
const PINK = ['#efa3a0', '#ea9895', '#f3b0ad', '#e58f8c'];
const COWB = ['#3d2c22', '#33251c', '#47352a', '#2c2019'], COWW = '#e8e6e2';
const WOOL = ['#ececec', '#e3e3e3', '#f4f4f4', '#dadada'], SKIN = ['#d9c4ae', '#d0baa3', '#e1cdb8'];
const spots = (n, sz) => (s, w, h, r) => { for (let k = 0; k < n; k++) { const cx = Math.floor(r() * w), cy = Math.floor(r() * h), rr = 1 + Math.floor(r() * sz); for (let y = -rr; y <= rr; y++) for (let x = -rr; x <= rr; x++) if (x * x + y * y <= rr * rr + 0.5 && r() < 0.9) s(cx + x, cy + y, r() < 0.8 ? COWW : '#d6d4d0'); } };
const hoof = col => (s, w, h) => { for (let x = 0; x < w; x++) s(x, h - 1, col); };

function modeleCochon(){
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  body.add(at(cube(10, 8, 16, { side: [PINK] }), 0, 10, 0));
  const head = new THREE.Group(); head.position.set(0, 11 * PX, 7 * PX); body.add(head);
  head.add(at(cube(8, 8, 8, { side: [PINK], front: [PINK, eyes(3, 1, 5)] }), 0, 0, 4));
  head.add(at(cube(4, 3, 1, { side: [['#f2b4b1', '#f6bdba']], front: [['#f6bdba', '#f2b4b1'], s => { s(1, 1, '#9c5753'); s(2, 1, '#9c5753'); }] }), 0, -2.5, 8.5));
  const legs = [];
  for (const [x, z] of [[-3, 5], [3, 5], [-3, -5], [3, -5]]) { const l = leg(4, 6, 4, { side: [PINK, hoof('#b57a76')], bottom: [['#9c6a66']] }, x, 6, z); body.add(l); legs.push(l); }
  return { g, body, head, legs, r: 0.42, h: 0.95, son: 'cochon', nom: 'cochon' };
}
function modeleVache(){
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  body.add(at(cube(12, 10, 18, { side: [COWB, spots(4, 2)], top: [COWB, spots(3, 2)] }), 0, 17, 0));
  body.add(at(cube(4, 1, 6, { side: [['#e6a8a8', '#dc9c9c']] }), 0, 11.5, -4));
  const head = new THREE.Group(); head.position.set(0, 20 * PX, 8 * PX); body.add(head);
  head.add(at(cube(8, 8, 6, { side: [COWB], front: [COWB, (s, w, h, r) => {
    for (let y = 0; y < 3; y++) for (let x = 3; x < 5; x++) s(x, y, COWW);
    for (let y = 5; y < 8; y++) for (let x = 1; x < 7; x++) s(x, y, r() < 0.8 ? '#cdb6a0' : '#bfa68f');
    s(2, 6, '#5a4434'); s(5, 6, '#5a4434'); eyes(3, 1, 5)(s, w); }] }), 0, 0, 3));
  for (const sd of [-1, 1]) head.add(at(cube(1, 3, 1, { side: [['#dcd5c3', '#cfc7b2']], top: [['#8a8170']] }), sd * 4.5, 4.5, 2));
  const legs = [];
  for (const [x, z] of [[-4, 7], [4, 7], [-4, -7], [4, -7]]) { const l = leg(4, 12, 4, { side: [COWB, (s, w, h, r) => { spots(1, 1)(s, w, h, r); hoof('#2a2a2a')(s, w, h); }], bottom: [['#222222']] }, x, 12, z); body.add(l); legs.push(l); }
  return { g, body, head, legs, r: 0.5, h: 1.45, son: 'vache', nom: 'vache' };
}
function modeleMouton(){
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  body.add(at(cube(11.5, 9.5, 19, { side: [WOOL] }), 0, 17, 0));
  const head = new THREE.Group(); head.position.set(0, 19 * PX, 8 * PX); body.add(head);
  head.add(at(cube(6, 6, 7, { side: [SKIN], front: [SKIN, (s, w) => { eyes(2, 0, 4)(s, w); s(2, 4, '#c98f88'); s(3, 4, '#c98f88'); }] }), 0, 0, 4));
  head.add(at(cube(7.2, 3.2, 5, { side: [WOOL] }), 0, 2.2, 2.3));
  const legs = [];
  for (const [x, z] of [[-3, 7], [3, 7], [-3, -7], [3, -7]]) {
    const l = leg(4, 12, 4, { side: [SKIN, (s, w, h) => { for (let y = 0; y < 5; y++) for (let x2 = 0; x2 < w; x2++) s(x2, y, WOOL[(x2 + y) % 4]); hoof('#8d7b6a')(s, w, h); }], bottom: [['#8d7b6a']] }, x, 12, z);
    body.add(l); legs.push(l);
  }
  return { g, body, head, legs, r: 0.48, h: 1.35, son: 'mouton', nom: 'mouton' };
}
const MODELES = { mouton: modeleMouton, vache: modeleVache, cochon: modeleCochon };

/* ---------- comportement ----------
   ctx : { scene, get, groundY, SOLID, B, P, interdit(x, z), ecoute() → { x, z, rx, rz }, reduceMotion() } */
export function creerAnimaux(ctx, defs){
  const { scene, get, groundY, SOLID, B, P } = ctx;
  const blobMat = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.32, depthWrite: false });
  const LIM = { min: 3, max: 60 }, GRAV = 27, SAUT = 7.9;

  // hauteur du sol si l'animal peut s'y tenir (depuis la hauteur fromY), sinon null
  function sol(x, z, fromY){
    const cx = Math.floor(x), cz = Math.floor(z);
    if (cx < LIM.min || cz < LIM.min || cx > LIM.max || cz > LIM.max || ctx.interdit(cx, cz)) return null;
    const g = groundY(cx, cz), b = get(cx, g, cz);
    if (b === B.WATER || b === B.LAVA || get(cx, g - 1, cz) === B.LAVA) return null;
    if (SOLID[b] || SOLID[get(cx, g + 1, cz)]) return null;
    if (fromY !== undefined && Math.abs(g - fromY) > 1) return null; // ni marche de plus d'un bloc, ni vide
    return g;
  }
  // l'empreinte entière doit être praticable (évite de déborder au-dessus d'un vide ou dans un tronc)
  function empreinte(x, z, r, fromY){
    const c = sol(x, z, fromY); if (c === null) return null;
    for (const [dx, dz] of [[r, r], [-r, r], [r, -r], [-r, -r]]) { const g = sol(x + dx, z + dz, fromY); if (g === null || g < c - 1 || g > c + 1) return null; }
    return c;
  }

  const list = defs.map((d, i) => {
    const m = MODELES[d.type]();
    // point de départ praticable le plus proche du pâturage demandé
    let hx = d.x, hz = d.z;
    for (let k = 0; k < 200 && empreinte(hx, hz, m.r * 0.8) === null; k++) { const a = k * 2.4, rr = 0.5 + k * 0.08; hx = d.x + Math.cos(a) * rr; hz = d.z + Math.sin(a) * rr; }
    const y = groundY(Math.floor(hx), Math.floor(hz));
    m.g.position.set(hx, y, hz); scene.add(m.g);
    const blob = new THREE.Mesh(new THREE.CircleGeometry(m.r * 1.15, 18).rotateX(-Math.PI / 2), blobMat); scene.add(blob);
    return Object.assign(m, { type: d.type, home: { x: hx, z: hz }, x: hx, z: hz, y, vy: 0, sol: true, yaw: Math.random() * 6.28, etat: 'repos', t: 1 + Math.random() * 2,
      tx: hx, tz: hz, vit: d.vitesse || 1, phase: 0, mv: 0, cri: 3 + i * 2.5 + Math.random() * 5, panique: 0, broute: 0, regard: 0, blob });
  });

  function nouvelleCible(a, loin){
    for (let k = 0; k < 12; k++) {
      let ang = Math.random() * Math.PI * 2, dist = 2 + Math.random() * 5;
      const dh = Math.hypot(a.x - a.home.x, a.z - a.home.z);
      if (dh > 8) ang = Math.atan2(a.home.z - a.z, a.home.x - a.x) + (Math.random() - 0.5) * 0.8; // reste près de son pâturage
      if (loin) { ang = Math.atan2(a.z - P.pos.z, a.x - P.pos.x) + (Math.random() - 0.5) * 1.2; dist = 5 + Math.random() * 3; }
      const tx = a.x + Math.cos(ang) * dist, tz = a.z + Math.sin(ang) * dist;
      if (empreinte(tx, tz, a.r * 0.8) !== null) { a.tx = tx; a.tz = tz; a.etat = 'marche'; a.t = 8; return; }
    }
    a.etat = 'repos'; a.t = 1 + Math.random() * 2;
  }

  function crier(a, fort){
    const L = ctx.ecoute(), dx = a.x - L.x, dz = a.z - L.z, d = Math.hypot(dx, dz);
    const vol = fort ? 1 : Math.pow(Math.max(0, 1 - d / 20), 1.6);
    Sons.joue(a.son, { vol, pan: d > 0.01 ? (dx * L.rx + dz * L.rz) / d : 0 });
  }

  function update(dt, t, actif){
    const rm = ctx.reduceMotion();
    for (const a of list) {
      a.t -= dt; a.panique = Math.max(0, a.panique - dt); a.broute = Math.max(0, a.broute - dt);
      const dp = Math.hypot(P.pos.x - a.x, P.pos.z - a.z);
      if (a.etat === 'repos') {
        if (a.t <= 0) {
          if (a.type === 'mouton' && Math.random() < 0.35) { a.broute = 2.2; a.t = 2.4; }
          else nouvelleCible(a);
        }
      }
      let moving = false;
      if (a.etat === 'marche') {
        const dx = a.tx - a.x, dz = a.tz - a.z, dist = Math.hypot(dx, dz);
        if (dist < 0.25 || a.t <= 0) { a.etat = 'repos'; a.t = 1.5 + Math.random() * 4; }
        else if (dp < 1.3 && a.panique <= 0) { a.etat = 'repos'; a.t = 1 + Math.random() * 2; } // ne fonce pas sur le joueur
        else {
          const want = Math.atan2(dx, dz); let dy = want - a.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
          a.yaw += dy * Math.min(1, dt * 5);
          if (Math.abs(dy) < 0.9) {
            const sp = a.vit * (a.panique > 0 ? 2.2 : 1), fx = Math.sin(a.yaw), fz = Math.cos(a.yaw);
            const cur = Math.round(a.y), lead = empreinte(a.x + fx * (a.r + 0.15), a.z + fz * (a.r + 0.15), a.r * 0.7, cur);
            if (lead === null) { nouvelleCible(a, a.panique > 0); }
            else {
              if (lead > a.y + 0.05 && a.sol) { a.vy = SAUT; a.sol = false; } // marche d'un bloc : petit saut
              if (a.y >= lead - 0.4) {
                const nx = a.x + fx * sp * dt, nz = a.z + fz * sp * dt;
                if (empreinte(nx, nz, a.r * 0.7, cur) !== null) { a.x = nx; a.z = nz; moving = true; }
                else nouvelleCible(a, a.panique > 0);
              }
            }
          }
        }
      }
      // les animaux s'écartent les uns des autres
      for (const b of list) if (b !== a) { const ex = a.x - b.x, ez = a.z - b.z, e = Math.hypot(ex, ez), m = a.r + b.r; if (e > 0.001 && e < m) { const k = (m - e) * 0.5, nx = a.x + ex / e * k, nz = a.z + ez / e * k; if (empreinte(nx, nz, a.r * 0.7, Math.round(a.y)) !== null) { a.x = nx; a.z = nz; } } }
      // gravité et sol
      const g = groundY(Math.floor(a.x), Math.floor(a.z));
      a.vy -= GRAV * dt; a.y += a.vy * dt;
      if (a.y <= g) { a.y = g; a.vy = 0; a.sol = true; }
      // animation
      a.mv += ((moving ? 1 : 0) - a.mv) * Math.min(1, dt * 8);
      a.phase += dt * (a.panique > 0 ? 13 : 8) * a.mv;
      const sw = rm ? 0 : Math.sin(a.phase) * 0.62 * a.mv;
      a.legs[0].rotation.x = sw; a.legs[3].rotation.x = sw; a.legs[1].rotation.x = -sw; a.legs[2].rotation.x = -sw;
      // tête : broute (mouton), ou regarde le joueur quand il est proche
      let hp = a.broute > 0 ? 0.95 : 0, hy = 0;
      if (dp < 5 && a.broute <= 0 && !moving) { const ang = Math.atan2(P.pos.x - a.x, P.pos.z - a.z) - a.yaw; hy = Math.max(-0.8, Math.min(0.8, Math.atan2(Math.sin(ang), Math.cos(ang)))); }
      a.head.rotation.x += (hp - a.head.rotation.x) * Math.min(1, dt * 6) + (a.broute > 0 && !rm ? Math.sin(t * 18) * 0.02 : 0);
      a.head.rotation.y += (hy - a.head.rotation.y) * Math.min(1, dt * 4);
      a.g.position.set(a.x, a.y, a.z); a.g.rotation.y = a.yaw;
      a.blob.position.set(a.x, g + 0.02, a.z); a.blob.material.opacity = 0.32;
      // cris au hasard, comme dans le jeu
      a.cri -= dt;
      if (a.cri <= 0) { a.cri = 6 + Math.random() * 12; if (actif) crier(a); }
    }
  }

  // clic sur un animal : il crie, sursaute et s'éloigne en courant
  function toucher(ray){
    let best = null;
    for (const a of list) {
      const c = new THREE.Vector3(a.x, a.y + a.h * 0.55, a.z), d = ray.ray.distanceToPoint(c), far = c.distanceTo(P.pos);
      if (d < a.r + 0.25 && far < 10 && (!best || far < best.far)) best = { a, far };
    }
    if (!best) return false;
    const a = best.a; crier(a, true);
    if (a.sol) { a.vy = 5.5; a.sol = false; }
    a.panique = 2.5; nouvelleCible(a, true);
    return true;
  }

  // le joueur ne passe pas à travers les animaux
  function repousser(collides){
    for (const a of list) {
      if (P.pos.y > a.y + a.h || P.pos.y + 1.6 < a.y) continue;
      const dx = P.pos.x - a.x, dz = P.pos.z - a.z, d = Math.hypot(dx, dz), m = a.r + 0.32;
      if (d > 0.001 && d < m) { const k = m - d, nx = P.pos.x + dx / d * k, nz = P.pos.z + dz / d * k; if (!collides(nx, P.pos.y, nz)) { P.pos.x = nx; P.pos.z = nz; } }
    }
  }

  return { list, update, toucher, repousser };
}
