/* Multivers Escape · Totally Spies — gadgets d'espion (inventés pour le projet, dans l'esprit des séries d'action des années 2000)
   On les prend sur les présentoirs du labo, au QG. G (ou L1) utilise le gadget choisi, R (ou L2) passe au suivant. */
export const GADGETS = [
  { id: 'lunettes', nom: 'Lunettes à rayons X', court: 'Rayons X', desc: 'Voir à travers les murs : passages secrets, objets cachés et anecdotes brillent en rose.', recharge: 0.4 },
  { id: 'grappin', nom: 'Sèche-cheveux grappin', court: 'Grappin', desc: 'Vise un anneau rose sur un toit : le câble te hisse jusqu’en haut.', recharge: 0.8 },
  { id: 'bottes', nom: 'Bottes à réaction', court: 'Bottes', desc: 'Super saut et double saut. En l’air, garde la touche de saut enfoncée pour voler (comme avec le sac à dos Fusée).', recharge: 1.2 },
  { id: 'laser', nom: 'Rouge à lèvres laser', court: 'Laser', desc: 'Un rayon rose qui touche les sbires de loin et brise les cristaux de la machine.', recharge: 0.5 },
  { id: 'parfum', nom: 'Parfum endormant', court: 'Parfum', desc: 'Un nuage rose qui étourdit les sbires autour de toi pendant 4 secondes.', recharge: 6 }
];

// icônes de la barre des gadgets (SVG inventés)
export const ICONES = {
  lunettes: '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M4 12 Q24 6 44 12" fill="none" stroke="#2a1638" stroke-width="3"/><path d="M5 14 h14 q3 0 3 4 q-1 8 -9 8 q-7 0 -8 -8 z M27 14 h14 q3 0 2 4 q-1 8 -9 8 q-7 0 -8 -8 z" fill="#ff4fb4" stroke="#2a1638" stroke-width="2.5"/><path d="M9 17 l4 -2 M31 17 l4 -2" stroke="#fff" stroke-width="2"/></svg>',
  grappin: '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="8" y="6" width="22" height="13" rx="6" fill="#c69bff" stroke="#2a1638" stroke-width="2.5"/><rect x="28" y="8" width="10" height="9" fill="#ffe05a" stroke="#2a1638" stroke-width="2.5"/><rect x="14" y="17" width="7" height="12" rx="2" fill="#c69bff" stroke="#2a1638" stroke-width="2.5"/><path d="M38 12 h8" stroke="#2a1638" stroke-width="2.5" stroke-dasharray="2 2"/></svg>',
  bottes: '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M12 3 h10 v16 l12 2 q4 1 4 5 v2 h-26 z" fill="#ff4fb4" stroke="#2a1638" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 28 l-3 4 M22 28 l0 4 M30 28 l3 4" stroke="#ff9a4a" stroke-width="3"/></svg>',
  laser: '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="10" y="14" width="16" height="12" rx="2" fill="#ffd24a" stroke="#2a1638" stroke-width="2.5"/><rect x="11" y="9" width="14" height="6" fill="#e8e2f4" stroke="#2a1638" stroke-width="2.5"/><path d="M12 9 l0 -6 l12 3 l0 3 z" fill="#ff2f5a" stroke="#2a1638" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 6 h18" stroke="#ff4fb4" stroke-width="3"/></svg>',
  parfum: '<svg viewBox="0 0 48 32" aria-hidden="true"><circle cx="20" cy="20" r="10" fill="#8ff0c8" stroke="#2a1638" stroke-width="2.5"/><rect x="16" y="5" width="8" height="6" fill="#ff4fb4" stroke="#2a1638" stroke-width="2.5"/><circle cx="36" cy="12" r="3" fill="#ffb3e6"/><circle cx="42" cy="8" r="2" fill="#ffb3e6"/><circle cx="40" cy="16" r="2.5" fill="#ffb3e6"/></svg>'
};

// petits modèles 3D posés sur les présentoirs du labo
export function modeleGadget(THREE, T, id){
  const g = new THREE.Group(), PI = Math.PI;
  const m = c => new THREE.MeshToonMaterial({ color: c, gradientMap: T.degrade }), co = new THREE.MeshBasicMaterial({ color: '#2a1638', side: THREE.BackSide });
  const add = (geo, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const a = new THREE.Mesh(geo, m(c)); a.position.set(x, y, z); a.rotation.set(rx, ry, rz); g.add(a); const o = new THREE.Mesh(geo, co); o.position.copy(a.position); o.rotation.copy(a.rotation); o.scale.setScalar(1.12); g.add(o); return a; };
  if (id === 'lunettes') { for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.13, 0.035, 8, 20), '#ff4fb4', s * 0.17, 0, 0); add(new THREE.BoxGeometry(0.1, 0.03, 0.03), '#ff4fb4'); for (const s of [-1, 1]) add(new THREE.CircleGeometry(0.12, 16), '#9fe8ff', s * 0.17, 0, 0.005); }
  else if (id === 'grappin') { add(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 14), '#c69bff', 0, 0.1, 0, 0, 0, PI / 2); add(new THREE.CylinderGeometry(0.06, 0.06, 0.32, 10), '#c69bff', -0.08, -0.12, 0); add(new THREE.CylinderGeometry(0.09, 0.07, 0.12, 12), '#ffe05a', 0.26, 0.1, 0, 0, 0, PI / 2); }
  else if (id === 'bottes') { for (const s of [-1, 1]) { add(new THREE.BoxGeometry(0.12, 0.32, 0.14), '#ff4fb4', s * 0.1, 0.06, 0); add(new THREE.BoxGeometry(0.12, 0.1, 0.26), '#ff4fb4', s * 0.1, -0.12, 0.06); add(new THREE.ConeGeometry(0.05, 0.12, 8), '#ff9a4a', s * 0.1, -0.22, -0.03, PI); } }
  else if (id === 'laser') { add(new THREE.CylinderGeometry(0.07, 0.07, 0.2, 14), '#ffd24a', 0, -0.06, 0); add(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 14), '#e8e2f4', 0, 0.09, 0); add(new THREE.CylinderGeometry(0.0, 0.055, 0.12, 14), '#ff2f5a', 0, 0.2, 0, 0, 0, 0.3); }
  else if (id === 'parfum') { add(new THREE.SphereGeometry(0.15, 16, 12), '#8ff0c8', 0, -0.02, 0); add(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), '#ff4fb4', 0, 0.16, 0); add(new THREE.SphereGeometry(0.05, 10, 8), '#ff9ad5', 0.12, 0.18, 0); }
  return g;
}
