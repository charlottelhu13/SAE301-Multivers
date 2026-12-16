/* Objet-portail : un objet venu d'un autre univers, posé au bout du ponton. On le touche (clic ou touche E) pour voyager.
   L'univers cible est choisi par les règles RG05 à RG08 ; pour l'instant, la traversée ramène à l'île principale. */
import * as THREE from 'three';
import { game } from '../core/state.js';
import { DATA } from '../data.js';
import { Api } from '../core/api.js';
import { mulberry32, rr } from '../core/utils.js';
import { T, canvasTex } from '../world/textures.js';

export const portal = { pt: null, g: null, cible: null, suivants: [], spin: null, light: null, pts: null };
const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.6 }, o));
const mesh = (geo, mat, y = 0) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = true; return m; };

/** un objet par univers cible (dessins originaux, simples et reconnaissables) */
function objectFor(cible){
  const g = new THREE.Group(); let spin = null, color = '#ffffff';
  if (cible === 'minecraft') {
    const pix = top => canvasTex(16, x => { for (let yy = 0; yy < 16; yy++) for (let xx = 0; xx < 16; xx++) { const r = mulberry32(yy * 16 + xx + (top ? 999 : 0))(); x.fillStyle = top || yy < 4 + (r < 0.4 ? 1 : 0) ? ['#5d9b34', '#6aa83c', '#78b446'][(r * 3) | 0] : ['#86603f', '#79553a', '#946b49'][(r * 3) | 0]; x.fillRect(xx, yy, 1, 1); } }, { nearest: true });
    const sm = std({ map: pix(false) }), tm = std({ map: pix(true) }), dm = std({ color: '#79553a' });
    spin = mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), [sm, sm, tm, dm, sm, sm], 1.1); g.add(spin); color = '#b8ff9a';
  } else if (cible === 'backrooms') {
    spin = new THREE.Group(); spin.position.y = 1.1; g.add(spin);
    spin.add(mesh(new THREE.BoxGeometry(0.9, 1.3, 0.25), std({ color: '#d8c46e', roughness: 0.95 })));
    spin.add(mesh(new THREE.BoxGeometry(0.8, 0.08, 0.2), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0.72));
    color = '#fff6c0';
  } else if (cible === 'stranger-things') {
    spin = new THREE.Group(); spin.position.y = 1.1; g.add(spin);
    const cols = ['#ff3b3b', '#3bff6a', '#3b8bff', '#ffd83b'];
    const wire = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.015, 6, 48), std({ color: '#2a2a2a' })); wire.rotation.x = Math.PI / 2; spin.add(wire);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, b = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshStandardMaterial({ color: cols[i % 4], emissive: cols[i % 4], emissiveIntensity: 1.5 })); b.position.set(Math.cos(a) * 0.5, -0.05, Math.sin(a) * 0.5); spin.add(b); }
    color = '#ff9a7a';
  } else if (cible === 'rick-morty') {
    const t = canvasTex(128, x => { for (let r = 64; r > 0; r -= 4) { x.fillStyle = r % 8 ? '#7ee04b' : '#d4ff9a'; x.beginPath(); x.arc(64 + Math.sin(r) * 3, 64 + Math.cos(r) * 3, r, 0, 6.283); x.fill(); } });
    spin = new THREE.Mesh(new THREE.CircleGeometry(0.7, 40), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, transparent: true })); spin.position.y = 1.2; g.add(spin); color = '#9bff6a';
  } else if (cible === 'mario') {
    // une grosse pièce dorée (dessin original : une étoile gravée au centre)
    const coin = new THREE.Group(); coin.position.y = 1.1; g.add(coin); spin = coin;
    const gold = std({ color: '#ffd23a', metalness: 0.85, roughness: 0.22, emissive: '#c07a00', emissiveIntensity: 0.7 });
    const disc = mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.14, 40), gold); disc.rotation.x = Math.PI / 2; coin.add(disc);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.05, 8, 40), gold); rim.position.z = 0.07; coin.add(rim);
    const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? 0.12 : 0.3; i ? st.lineTo(Math.cos(a) * d, Math.sin(a) * d) : st.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(st, { depth: 0.04, bevelEnabled: false }), gold); star.position.z = 0.07; coin.add(star);
    color = '#ffe680';
  } else {
    spin = new THREE.Group(); spin.position.y = 1.0; g.add(spin);
    spin.add(mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 32), std({ color: '#ff5fb3', metalness: 0.4, roughness: 0.3 })));
    const lid = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 32), std({ color: '#ff8fd0', metalness: 0.4, roughness: 0.3 })); lid.position.set(0, 0.25, -0.3); lid.rotation.x = -1.1; spin.add(lid);
    color = '#ff9ad0';
  }
  return { g, spin, color };
}

export async function buildPortal(){
  const p = DATA.points.find(x => x.type === 'portail');
  portal.suivants = await Api.suivant();
  portal.cible = portal.suivants[0]?.slug || 'minecraft';
  const o = objectFor(portal.cible);
  o.g.position.set(p.x, p.y, p.z); game.scene.add(o.g);
  portal.light = new THREE.PointLight(o.color, 8, 9, 1.6); portal.light.position.set(p.x, p.y + 1.6, p.z); game.scene.add(portal.light);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glow, color: o.color, transparent: true, opacity: 0.6, depthWrite: false })); glow.scale.setScalar(3.2); glow.position.y = 1.1; o.g.add(glow);
  // étincelles qui tournent autour de l'objet
  const n = 36, sp = new Float32Array(n * 3); for (let i = 0; i < n; i++) sp.set([rr(-0.9, 0.9), rr(0.2, 2.2), rr(-0.9, 0.9)], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  portal.pts = new THREE.Points(pg, new THREE.PointsMaterial({ map: T.spark, color: o.color, size: 0.25, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); o.g.add(portal.pts);
  Object.assign(portal, { pt: { ...p, at: new THREE.Vector3(p.x, p.y + 1, p.z) }, g: o.g, spin: o.spin });
}

/** nouvelle cible si le mode change (guidé ou exploration) */
export async function refreshSuivants(){ portal.suivants = await Api.suivant(); }

const ray = new THREE.Raycaster();
export const pickPortal = ndc => { ray.setFromCamera(ndc, game.camera); return ray.intersectObject(portal.g, true).some(h => h.object.type !== 'Points'); };
export const nearPortal = P => portal.pt && Math.hypot(portal.pt.at.x - P.pos.x, portal.pt.at.z - P.pos.z) < 2.6 && Math.abs(portal.pt.at.y - (P.pos.y + 1)) < 2.2;

export function updatePortal(dt, t, still){
  if (!portal.g) return;
  if (portal.spin && !still) { portal.spin.rotation.y += dt * 1.2; portal.spin.position.y = 1.1 + Math.sin(t * 2) * 0.12; }
  if (portal.pts && !still) portal.pts.rotation.y += dt * 0.8;
  portal.light.intensity = 7 + Math.sin(t * 3) * 1.5;
}
