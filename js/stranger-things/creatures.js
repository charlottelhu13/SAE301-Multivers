/* Multivers Escape · Stranger Things — les Rôdeurs du Monde à l'envers
   Créatures inventées pour cette scène : de grandes silhouettes de fumée, capuche vide, deux braises pour yeux,
   bras en vrilles. Elles errent, s'approchent quand on passe près d'elles, et fuient le faisceau de la lampe torche.
   Un contact fait une frayeur (on est repoussé, l'écran rougit) : personne n'est blessé. Elles disparaissent en Hawkins normal. */
import * as THREE from 'three';
import { mulberry32, clamp, U } from './outils.js';

const PI = Math.PI;
export function creerRodeurs(ctx){
  const { scene, sol, qualite, dansIle, eviter } = ctx, PERF = qualite === 'performance', rnd = mulberry32(666);
  const n = PERF ? 4 : qualite === 'equilibre' ? 5 : 7;
  // texture : manteau sombre fendu de veines rougeoyantes, bas déchiqueté
  const tex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d'), r = mulberry32(13);
    x.fillStyle = '#0b0a0f'; x.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 4000; i++) { const v = (r() * 30) | 0; x.fillStyle = `rgb(${v + 8},${v + 6},${v + 12})`; x.fillRect(r() * 256, r() * 512, 2, 2 + r() * 6); }
    const glow = document.createElement('canvas'); glow.width = 256; glow.height = 512; const y = glow.getContext('2d'); y.fillStyle = '#000'; y.fillRect(0, 0, 256, 512);
    y.strokeStyle = '#ff4a1a'; y.shadowColor = '#ff2a0a'; y.shadowBlur = 8;
    for (let k = 0; k < 16; k++) { let px = r() * 256, py = 60 + r() * 380; y.lineWidth = 1 + r() * 2; y.beginPath(); y.moveTo(px, py); for (let s = 0; s < 9; s++) { px += (r() - 0.5) * 30; py += 10 + r() * 22; y.lineTo(px, py); } y.stroke(); }
    const t = new THREE.CanvasTexture(c), e = new THREE.CanvasTexture(glow); t.colorSpace = e.colorSpace = THREE.SRGBColorSpace;
    const a = document.createElement('canvas'); a.width = 64; a.height = 256; const z = a.getContext('2d'); z.fillStyle = '#fff'; z.fillRect(0, 0, 64, 256); z.fillStyle = '#000';
    for (let i = 0; i < 64; i++) { const h = 6 + r() * 34; z.fillRect(i, 256 - h, 1, h); }
    const am = new THREE.CanvasTexture(a); return { t, e, a: am }; })();
  const lathe = (() => { const pts = [[0.02, 2.82], [0.2, 2.74], [0.3, 2.55], [0.27, 2.32], [0.22, 2.2], [0.46, 1.98], [0.42, 1.55], [0.36, 1.15], [0.48, 0.6], [0.7, 0.05]].reverse().map(([r, y]) => new THREE.Vector2(r, y)); const g = new THREE.LatheGeometry(pts, 26); return g; })();
  const brasG = (() => { const p = []; for (let i = 0; i <= 8; i++) p.push(new THREE.Vector3(Math.sin(i * 0.7) * 0.08, -i * 0.24, Math.cos(i * 0.5) * 0.05)); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 16, 0.04, 5); })();
  const oeilG = new THREE.SphereGeometry(0.045, 10, 8);
  const rodeurs = [];
  function nouveauMat(){
    const m = new THREE.MeshStandardMaterial({ map: tex.t, emissiveMap: tex.e, emissive: '#ffffff', emissiveIntensity: 1.2, alphaMap: tex.a, alphaTest: 0.5, transparent: true, roughness: 0.9, side: THREE.DoubleSide, depthWrite: true });
    m.onBeforeCompile = sh => { sh.uniforms.uT = U.uTemps; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float ph = modelMatrix[3].x * 0.37 + modelMatrix[3].z * 0.21; float k = (2.9 - position.y) / 2.9;
      transformed.x += sin(uT * 1.6 + position.y * 2.2 + ph) * 0.09 * k * k * 2.0; transformed.z += cos(uT * 1.3 + position.y * 1.7 + ph) * 0.08 * k * k * 2.0;
      transformed.xz *= 1.0 + sin(uT * 2.0 + position.y * 5.0 + ph) * 0.05 * k;`); };
    m.customProgramCacheKey = () => 'rodeur'; return m;
  }
  function errance(loinDe){ for (let k = 0; k < 60; k++) { const x = -110 + rnd() * 220, z = -115 + rnd() * 220; if (!dansIle(x, z, 8) || eviter(x, z)) continue; if (loinDe && Math.hypot(x - loinDe.x, z - loinDe.z) < 38) continue; return { x, z }; } return { x: 0, z: -20 }; }
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group(), mat = nouveauMat(), corps = new THREE.Mesh(lathe, mat); corps.castShadow = false; g.add(corps);
    const om = new THREE.MeshBasicMaterial({ color: '#ff6a2a', transparent: true }); for (const s of [-1, 1]) { const o = new THREE.Mesh(oeilG, om); o.position.set(s * 0.08, 2.5, 0.22); g.add(o); }
    const bras = []; for (const s of [-1, 1]) { const b = new THREE.Group(); b.position.set(s * 0.4, 1.95, 0.05); const me = new THREE.Mesh(brasG, mat); b.add(me); g.add(b); bras.push(b); }
    // fumée qui s'échappe
    const nP = PERF ? 10 : 22, pos = new Float32Array(nP * 3), vit = []; for (let k = 0; k < nP; k++) { pos.set([(rnd() - 0.5) * 0.8, rnd() * 2.6, (rnd() - 0.5) * 0.8], k * 3); vit.push(0.3 + rnd() * 0.5); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pm = new THREE.PointsMaterial({ color: '#160c10', size: 0.28, transparent: true, opacity: 0.6, depthWrite: false }); const pts = new THREE.Points(pg, pm); g.add(pts);
    const dep = i === 0 ? { x: -6, z: 52 } : errance({ x: 0, z: 90 });
    g.position.set(dep.x, 0, dep.z); scene.add(g);
    rodeurs.push({ g, mat, om, pm, pts, vit, bras, x: dep.x, z: dep.z, y: 0, cap: rnd() * 6, but: errance(), etat: 'errer', t: 0, eclaire: 0, fade: 1, cri: 0 });
  }
  const lum = null; // plus de lumière ponctuelle : les yeux brillent déjà (bloom), et chaque lumière coûte sur toute la scène

  function maj(dt, t, envers, joueur, lampe, frayeur, son){
    let plusProche = null, pd = 1e9;
    for (const r of rodeurs) {
      r.t -= dt; const dx = joueur.x - r.x, dz = joueur.z - r.z, d = Math.hypot(dx, dz);
      const actif = envers > 0.6;
      // la lampe torche les repousse
      let eclaire = false;
      if (lampe.on && actif && r.etat !== 'disparu') { const lx = r.x - lampe.x, lz = r.z - lampe.z, ld = Math.hypot(lx, lz); if (ld < 21 && ld > 0.1) { const ca = (lx * lampe.dx + lz * lampe.dz) / ld; if (ca > Math.cos(0.36)) eclaire = true; } }
      r.eclaire = eclaire ? r.eclaire + dt : Math.max(0, r.eclaire - dt * 2);
      if (r.etat !== 'disparu' && r.etat !== 'fuite' && r.eclaire > 0.3) { r.etat = 'fuite'; r.t = 2.6; son && son('sifflement', r); }
      let vx = 0, vz = 0, vmax = 1.1;
      if (r.etat === 'disparu') { r.fade = Math.max(0, r.fade - dt * 1.5); if (r.t <= 0) { const p = errance(joueur); r.x = p.x; r.z = p.z; r.etat = 'errer'; r.but = errance(); } }
      else if (r.etat === 'fuite') { vx = -dx; vz = -dz; vmax = 6.5; r.fade = Math.max(0.15, r.fade - dt * 0.8); if (r.t <= 0) { r.etat = 'disparu'; r.t = 6 + rnd() * 6; } }
      else {
        r.fade = Math.min(1, r.fade + dt * 0.6);
        if (actif && d < 17 && !joueur.dedans) { r.etat = 'traque'; vx = dx; vz = dz; vmax = d < 6 ? 4.6 : 3.2; if (r.cri <= 0) { son && son('grognement', r); r.cri = 5 + rnd() * 4; } }
        else { r.etat = 'errer'; vx = r.but.x - r.x; vz = r.but.z - r.z; if (Math.hypot(vx, vz) < 2) r.but = errance(); }
        if (actif && d < 1.25 && r.fade > 0.7) { frayeur(r); r.etat = 'disparu'; r.t = 9 + rnd() * 6; }
      }
      r.cri -= dt;
      const l = Math.hypot(vx, vz); if (l > 0.01 && actif) { const v = Math.min(vmax, l * 3); r.x += vx / l * v * dt; r.z += vz / l * v * dt; r.cap = Math.atan2(vx, vz); }
      if (!dansIle(r.x, r.z, 6)) { r.x *= 0.98; r.z = r.z * 0.98 - 0.2; }
      r.y = sol(r.x, r.z, 3) + 0.25 + Math.sin(t * 1.4 + r.x) * 0.12;
      r.g.position.set(r.x, r.y, r.z); r.g.rotation.y = r.cap + (r.etat === 'traque' ? 0 : Math.sin(t * 0.5 + r.z) * 0.2);
      for (let k = 0; k < 2; k++) { r.bras[k].rotation.x = Math.sin(t * 1.8 + k * 2 + r.x) * 0.25 + (r.etat === 'traque' ? -0.6 : 0); r.bras[k].rotation.z = (k ? 1 : -1) * (0.15 + Math.sin(t * 1.2 + k) * 0.08); }
      const vis = clamp((envers - 0.55) / 0.35, 0, 1) * r.fade;
      r.g.visible = vis > 0.02; r.mat.opacity = vis; r.mat.alphaTest = 0.5 * (1.0 - vis) + 0.2; r.mat.emissiveIntensity = 0.9 + Math.sin(t * 3 + r.z) * 0.4 + (r.etat === 'traque' ? 0.8 : 0); r.om.opacity = vis; r.pm.opacity = 0.55 * vis;
      const a = r.pts.geometry.attributes.position; for (let k = 0; k < r.vit.length; k++) { let y = a.getY(k) + r.vit[k] * dt; if (y > 3.2) { y = 0.2; a.setX(k, (rnd() - 0.5) * 0.9); a.setZ(k, (rnd() - 0.5) * 0.9); } a.setY(k, y); } a.needsUpdate = true;
      if (r.g.visible && d < pd) { pd = d; plusProche = r; }
    }
    if (lum) { if (plusProche && pd < 25) { lum.position.set(plusProche.x, plusProche.y + 2.3, plusProche.z); lum.intensity = 6 * plusProche.mat.opacity * (0.8 + Math.sin(t * 9) * 0.2); } else lum.intensity = 0; }
    return { plusProche, distance: pd };
  }
  return { rodeurs, maj };
}
