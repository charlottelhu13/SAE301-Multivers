/* Multivers Escape · Stranger Things — les habitants de Hawkins en 1983
   Des personnages inventés (aucun personnage de la série) : passants sur les trottoirs, enfants à vélo.
   Modèle articulé (hanches, genoux, épaules, coudes), vêtements des années 80, visage dessiné.
   En Hawkins normal ils marchent et parlent ; dans le Monde à l'envers on ne voit que leur écho, bleu et translucide. */
import * as THREE from 'three';
import { mulberry32, clamp, envers, angleProche } from './outils.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { creerVelo } from './vehicules.js';

const PI = Math.PI, H = PI / 2;
const PEAUX = ['#f1c9a5', '#e0ac85', '#c68b62', '#8d5a3b', '#5e3a26', '#f5d7bd'];
const CHEVEUX = ['#2a1e16', '#4a3020', '#7a5230', '#b88a4a', '#1a1a1a', '#8a3a1e', '#c8b08a'];
const HAUTS = ['#3a5a8a', '#8a2a2a', '#d8c8a0', '#2f5a3a', '#a85a2a', '#5a3a6a', '#e8e4da', '#c8a02a', '#2a2a3a', '#6a8aa8'];
const BAS = ['#2c3e5a', '#3a4a6a', '#5a4a3a', '#2a2a2a', '#6a5a44', '#4a5a7a'];
const REPLIQUES = [
  'Tu as vu les lumières dans la forêt hier soir ?', 'Il paraît que le labo fait encore des essais cette semaine…', 'Le cinéma passe un double programme ce soir.',
  'Mon fils ne quitte plus la salle d’arcade.', 'Les lampadaires grésillent depuis ce matin. Bizarre.', 'Le diner sert les meilleures gaufres de la ville.',
  'Quelqu’un a encore laissé son vélo devant le collège.', 'On dit que la carrière est hantée. Moi, je n’y crois pas.', 'Mon talkie-walkie capte des bruits étranges la nuit.',
  'La station-service ferme à 22 heures.', 'Tu n’es pas d’ici, toi. Bienvenue à Hawkins !', 'Ne traîne pas près de la clôture du laboratoire.'
];

export function creerGens(ctx){
  const { scene, sol, qualite, trottoirs, chemin } = ctx, PERF = qualite === 'performance', rnd = mulberry32(1983);
  const pick = a => a[(rnd() * a.length) | 0];
  // textures : visage, rayures, toile de jean
  const visage = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 128); const cx = 64, cy = 66;
    x.fillStyle = 'rgba(255,170,150,.35)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 13, cy + 8, 6, 3.5, 0, 0, 6.283); x.fill(); }
    x.fillStyle = '#f4f0ea'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 8.5, cy - 4, 3.6, 2.4, 0, 0, 6.283); x.fill(); }
    x.fillStyle = '#2a1e16'; for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * 8.5, cy - 4, 1.9, 0, 6.283); x.fill(); x.fillRect(cx + s * 8.5 - 4, cy - 10.5, 8, 1.6); }
    x.strokeStyle = 'rgba(120,60,50,.8)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(cx - 5, cy + 11); x.quadraticCurveTo(cx, cy + 13.5, cx + 5, cy + 11); x.stroke();
    x.strokeStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.moveTo(cx, cy - 2); x.lineTo(cx - 1.5, cy + 5); x.lineTo(cx + 1, cy + 6); x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const fantome = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOp: { value: 1 }, uT: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; vY = (modelMatrix * vec4(position,1.0)).y; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float uOp; uniform float uT; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2); float b = 0.75 + 0.25 * sin(vY * 14.0 - uT * 3.0); vec3 c = vec3(0.42, 0.62, 1.0) * (0.12 + f * 1.1) * b; gl_FragColor = vec4(c, (0.06 + f * 0.55) * uOp); }' });

  // un habitant = un seul maillage articulé (os : hanches, tête, épaules, coudes, hanches, genoux) et un matériau partagé :
  // les couleurs des vêtements sont portées par les sommets, le visage vient d'une petite texture
  const matGens = envers(new THREE.MeshStandardMaterial({ vertexColors: true, map: visage, roughness: 0.82 }), { veines: false, force: 0.9 });
  const fantomeS = new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#5a7fff', emissiveIntensity: 1, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  fantomeS.onBeforeCompile = sh => { sh.uniforms.uT = fantome.uniforms.uT; sh.uniforms.uOp = fantome.uniforms.uOp; sh.fragmentShader = 'uniform float uT; uniform float uOp;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
    { float f = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2); totalEmissiveRadiance *= (0.1 + f * 1.2) * (0.8 + 0.2 * sin(vViewPosition.y * 9.0 - uT * 3.0)); }`).replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.a *= uOp;'); };
  const caps = new Map(); const C = (r, l) => { const k = r + ':' + l; if (!caps.has(k)) caps.set(k, new THREE.CapsuleGeometry(r, l, 3, 9)); return caps.get(k); };
  const sph = new THREE.SphereGeometry(1, 16, 12), chevG = new THREE.SphereGeometry(1, 14, 8, 0, PI * 2, 0, PI * 0.56), piedG = new THREE.BoxGeometry(0.11, 0.08, 0.26);
  const meshes = [], col3 = new THREE.Color();
  function humain({ enfant = false } = {}){
    const s = enfant ? 0.76 : 0.95 + rnd() * 0.12;
    const peau = pick(PEAUX), cheveux = pick(CHEVEUX), veste = rnd() < 0.45, haut = pick(HAUTS), manche = veste ? pick(HAUTS) : haut, bas = pick(BAS), chaussure = rnd() < 0.5 ? '#e8e4da' : '#4a3020';
    // os (position de repos)
    const os = {}, B = (nom, parent, x, y, z) => { const b = new THREE.Bone(); b.position.set(x, y, z); if (parent) os[parent].add(b); os[nom] = b; return b; };
    B('racine', null, 0, 0, 0); B('hanches', 'racine', 0, 0.92, 0); B('tete', 'hanches', 0, 0.72, 0);
    for (const [sd, c] of [[-1, 'G'], [1, 'D']]) { B('ep' + c, 'hanches', sd * 0.215, 0.5, 0); B('co' + c, 'ep' + c, 0, -0.29, 0); B('ha' + c, 'hanches', sd * 0.09, 0, 0); B('ge' + c, 'ha' + c, 0, -0.44, 0); }
    const liste = Object.values(os), idx = b => liste.indexOf(os[b]);
    os.racine.updateMatrixWorld(true);
    const parts = [];
    const part = (geo, bone, hex, m, visageUV = false) => {
      const g = geo.clone().toNonIndexed(); g.applyMatrix4(m); g.applyMatrix4(os[bone].matrixWorld);
      const n = g.attributes.position.count, c = new Float32Array(n * 3), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); col3.set(hex);
      for (let i = 0; i < n; i++) { c[i * 3] = col3.r; c[i * 3 + 1] = col3.g; c[i * 3 + 2] = col3.b; si[i * 4] = idx(bone); sw[i * 4] = 1; }
      if (!visageUV) { const uv = g.attributes.uv; for (let i = 0; i < n; i++) uv.setXY(i, 0.97, 0.04); }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      parts.push(g);
    };
    const M4 = (x, y, z, sx = 1, sy = 1, sz = 1, rx = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, 0)), new THREE.Vector3(sx, sy, sz));
    part(C(0.15, 0.12), 'hanches', bas, M4(0, 0.02, 0, 1.15, 1, 0.8));
    part(C(0.16, 0.26), 'hanches', veste ? manche : haut, M4(0, 0.3, 0, 1.18, 1, 0.74));
    if (veste) part(C(0.155, 0.2), 'hanches', haut, M4(0, 0.32, 0.012, 0.7, 1, 0.76));
    part(C(0.05, 0.06), 'hanches', peau, M4(0, 0.6, 0));
    part(sph, 'tete', peau, M4(0, 0, 0, 0.105, 0.125, 0.11), true);
    part(chevG, 'tete', cheveux, M4(0, 0.018, -0.008, 0.118, 0.13, 0.122, -0.25));
    const coupe = rnd();
    if (coupe < 0.25) part(new THREE.BoxGeometry(0.22, 0.2, 0.08), 'tete', cheveux, M4(0, -0.06, -0.07, 1, 1, 1, 0.1));
    else if (coupe < 0.4) part(sph, 'tete', cheveux, M4(0, 0.05, -0.02, 0.14, 0.1, 0.14));
    else if (coupe < 0.55) { const cas = pick(['#c8302a', '#2a4a8a', '#e8e4da', '#2a6a3a']); part(chevG, 'tete', cas, M4(0, 0.03, 0, 0.125, 0.11, 0.128)); part(new THREE.BoxGeometry(0.16, 0.015, 0.12), 'tete', cas, M4(0, 0.035, 0.12, 1, 1, 1, 0.15)); }
    const avantBras = veste || rnd() < 0.3 ? manche : peau;
    for (const c of ['G', 'D']) {
      part(C(0.052, 0.2), 'ep' + c, manche, M4(0, -0.14, 0)); part(C(0.045, 0.18), 'co' + c, avantBras, M4(0, -0.13, 0)); part(sph, 'co' + c, peau, M4(0, -0.27, 0, 0.048, 0.048, 0.048));
      part(C(0.072, 0.3), 'ha' + c, bas, M4(0, -0.22, 0)); part(C(0.06, 0.32), 'ge' + c, bas, M4(0, -0.21, 0)); part(piedG, 'ge' + c, chaussure, M4(0, -0.44, 0.05));
    }
    const geo = mergeGeometries(parts, false); parts.forEach(g => g.dispose());
    const me = new THREE.SkinnedMesh(geo, matGens); me.castShadow = !PERF; me.add(os.racine); me.bind(new THREE.Skeleton(liste)); me.scale.setScalar(s);
    me.userData.mat = matGens; meshes.push(me);
    const g = new THREE.Group(); g.add(me);
    return { g, hanches: os.hanches, tete: os.tete, bras: ['G', 'D'].map(c => ({ ep: os['ep' + c], coude: os['co' + c] })), jambes: ['G', 'D'].map(c => ({ hanche: os['ha' + c], genou: os['ge' + c] })), s };
  }
  // pose : marche (phase, vitesse) ou vélo
  function poseMarche(h, ph, k){
    const a = Math.sin(ph) * 0.55 * k;
    h.jambes[0].hanche.rotation.x = a; h.jambes[1].hanche.rotation.x = -a;
    h.jambes[0].genou.rotation.x = Math.max(0, -Math.sin(ph + 0.6)) * 0.9 * k + 0.05; h.jambes[1].genou.rotation.x = Math.max(0, Math.sin(ph + 0.6)) * 0.9 * k + 0.05;
    h.bras[0].ep.rotation.x = -a * 0.75; h.bras[1].ep.rotation.x = a * 0.75; h.bras[0].coude.rotation.x = -0.25 - k * 0.2; h.bras[1].coude.rotation.x = -0.25 - k * 0.2;
    h.bras[0].ep.rotation.z = -0.06; h.bras[1].ep.rotation.z = 0.06;
    h.hanches.position.y = 0.92 + Math.abs(Math.cos(ph)) * 0.025 * k; h.hanches.rotation.y = Math.sin(ph) * 0.06 * k;
  }
  function poseVelo(h, ph){
    for (let i = 0; i < 2; i++) { const p = ph + i * PI; h.jambes[i].hanche.rotation.x = -1.15 + Math.sin(p) * 0.35; h.jambes[i].genou.rotation.x = 1.25 + Math.cos(p) * 0.3; }
    for (const b of h.bras) { b.ep.rotation.x = -1.05; b.coude.rotation.x = -0.3; } h.bras[0].ep.rotation.z = -0.25; h.bras[1].ep.rotation.z = 0.25;
    h.hanches.rotation.x = 0.25; h.hanches.position.y = 0.92;
  }

  /* passants sur les trottoirs */
  const nbP = PERF ? 7 : qualite === 'equilibre' ? 12 : 17, passants = [];
  const longueurs = trottoirs.map(p => { let L = 0; for (let i = 0; i < p.length - 1; i++) L += Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); return L; });
  const surChemin = (p, L, s) => { s = clamp(s, 0, L); for (let i = 0; i < p.length - 1; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); if (s <= l || i === p.length - 2) { const t = l ? Math.min(1, s / l) : 0; return { x: p[i][0] + (p[i + 1][0] - p[i][0]) * t, z: p[i][1] + (p[i + 1][1] - p[i][1]) * t, cap: Math.atan2(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) }; } s -= l; } return { x: p[0][0], z: p[0][1], cap: 0 }; };
  for (let i = 0; i < nbP; i++) {
    const enfant = rnd() < 0.25, h = humain({ enfant }), k = i % trottoirs.length;
    const o = { h, k, L: longueurs[k], s: rnd() * longueurs[k], dir: rnd() < 0.5 ? 1 : -1, v: enfant ? 1.5 : 1.15 + rnd() * 0.35, pause: 0, ph: rnd() * 6, cap: 0, x: 0, z: 0, dec: (rnd() - 0.5) * 0.8, replique: pick(REPLIQUES), arret: 0 };
    scene.add(h.g); passants.push(o);
  }
  /* enfants à vélo qui font le tour du quartier (près du trottoir) */
  const nbV = PERF ? 1 : qualite === 'equilibre' ? 2 : 3, cyclistes = [];
  for (let i = 0; i < nbV; i++) {
    const h = humain({ enfant: true }), v = creerVelo(THREE, { couleur: ['#c8302a', '#2a5aa8', '#e0b02c'][i % 3] }), g = new THREE.Group();
    g.add(v.g); g.add(h.g); h.g.position.set(0, 0.2, -0.16); scene.add(g);
    v.g.traverse(o => { if (o.isMesh) { meshes.push(o); o.userData.mat = o.material; } });
    cyclistes.push({ h, v, g, s: chemin.total * (i + 0.5) / nbV + 10, vit: 5 + i * 0.6, ph: 0 });
  }

  let echo = -1;
  function modeEcho(on){ if (echo === +on) return; echo = +on; for (const me of meshes) { me.material = on ? (me.isSkinnedMesh ? fantomeS : fantome) : me.userData.mat; me.castShadow = !on && !PERF; } }
  function maj(dt, t, envers, joueur, cam = null, loin = 1e9){
    const L2 = loin * loin, vu = (x, z) => !cam || (x - cam.x) ** 2 + (z - cam.z) ** 2 < L2;
    modeEcho(envers > 0.5); fantome.uniforms.uT.value = t; fantome.uniforms.uOp.value = clamp((envers - 0.5) * 2, 0, 1);
    const lent = envers > 0.5 ? 0.35 : 1;
    for (const o of passants) {
      const p = trottoirs[o.k];
      let marche = 1;
      if (o.pause > 0) { o.pause -= dt; marche = 0; }
      const dj = joueur ? Math.hypot(joueur.x - o.x, joueur.z - o.z) : 99;
      if (dj < 2.2 && envers < 0.5) { marche = 0; o.cap = angleProche(o.cap, Math.atan2(joueur.x - o.x, joueur.z - o.z), 1 - Math.exp(-5 * dt)); }
      if (marche) {
        o.s += o.dir * o.v * dt * lent;
        if (o.s > o.L || o.s < 0) { o.s = clamp(o.s, 0, o.L); o.dir *= -1; o.pause = 1 + rnd() * 3; }
        if (rnd() < dt * 0.04) o.pause = 1.5 + rnd() * 3;
      }
      const q = surChemin(p, o.L, o.s), cap = o.dir > 0 ? q.cap : q.cap + PI;
      const nx = Math.cos(q.cap), nz = -Math.sin(q.cap);
      o.x = q.x + nx * o.dec; o.z = q.z + nz * o.dec;
      if (marche) o.cap = angleProche(o.cap, cap, 1 - Math.exp(-6 * dt));
      o.ph += dt * o.v * 4.2 * marche * lent;
      o.h.g.visible = vu(o.x, o.z); if (!o.h.g.visible) continue; // trop loin : ni affiché ni animé
      o.h.g.position.set(o.x, sol(o.x, o.z, 1), o.z); o.h.g.rotation.y = o.cap;
      poseMarche(o.h, o.ph, marche ? 1 : 0.0);
      if (!marche) o.h.tete.rotation.y = Math.sin(t * 0.7 + o.k) * 0.3;
    }
    for (const c of cyclistes) {
      const v = envers > 0.5 ? c.vit * 0.4 : c.vit;
      let ralenti = 1; if (joueur) { const p = chemin.at(c.s), dx = joueur.x - p.x, dz = joueur.z - p.z, f = [Math.sin(p.cap), Math.cos(p.cap)], av = dx * f[0] + dz * f[1]; if (av > 0 && av < 6 && Math.abs(dx * f[1] - dz * f[0]) < 2.5) ralenti = clamp((av - 2) / 4, 0, 1); }
      c.s += v * dt * ralenti;
      const p = chemin.at(c.s), p2 = chemin.at(c.s + 1.5), cap = Math.atan2(p2.x - p.x, p2.z - p.z), dx = Math.cos(cap) * -1.6, dz = Math.sin(cap) * 1.6; // un peu à droite de la voie
      const x = p.x + dx, z = p.z + dz;
      c.g.visible = vu(x, z); if (!c.g.visible) continue;
      c.g.position.set(x, sol(x, z, 0.5), z); c.g.rotation.y = cap;
      c.ph += v * ralenti * dt / c.v.R * 0.5;
      c.v.pedalier.rotation.x = c.ph; for (const w of c.v.roues) w.rotation.x = c.ph * 2;
      poseVelo(c.h, c.ph);
    }
  }
  // passant le plus proche (pour lui parler)
  function proche(x, z, r = 2.2){ let b = null, bd = r; for (const o of passants) { const d = Math.hypot(o.x - x, o.z - z); if (d < bd) { bd = d; b = o; } } return b; }
  return { passants, cyclistes, maj, proche, REPLIQUES };
}
