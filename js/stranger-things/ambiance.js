/* Multivers Escape · Stranger Things — ciel, lumières, brouillard, éclairs, spores, écrans et post-traitement
   Deux mondes mélangés en continu par U.uEnvers : le Monde à l'envers (ciel d'orage rouge, brouillard bleu-noir, spores)
   et le Hawkins normal (jour, coucher de soleil ou nuit selon l'ambiance choisie). */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';
import { mulberry32, clamp, lerp, U } from './outils.js';

export const AMB = {
  jour: { nom: 'Jour', haut: '#6c98c8', hor: '#c9d5dd', bas: '#e4e9ec', nuage: '#f2f4f6', sol: [0.48, 0.58, 0.36], solC: '#fff0d4', hc: '#d4e3f2', hs: '#5a5040', hi: 1.15, dc: '#fff1da', di: 2.6, fog: '#c6d1d9', fd: 0.0042, nuit: 0.08 },
  aurore: { nom: 'Coucher de soleil', haut: '#3c4c82', hor: '#f09c64', bas: '#d8987a', nuage: '#ffc296', sol: [0.86, 0.12, 0.36], solC: '#ff9a48', hc: '#ffcaa0', hs: '#4a3a40', hi: 0.85, dc: '#ffb06e', di: 2.0, fog: '#d69e7e', fd: 0.0058, nuit: 0.65 },
  nuit: { nom: 'Nuit', haut: '#040914', hor: '#152036', bas: '#0a0f1c', nuage: '#1c283e', sol: [-0.45, 0.62, -0.3], solC: '#a8b8ff', hc: '#3c4c72', hs: '#0a0a10', hi: 0.38, dc: '#8ea2ff', di: 0.5, fog: '#0d1525', fd: 0.0085, nuit: 1 }
};
const ENVERS = { // le Monde à l'envers, nuancé par l'ambiance choisie
  jour: { haut: '#0e0a12', hor: '#34101a', bas: '#140608', hc: '#5a4a6a', hs: '#100608', hi: 0.6, dc: '#a6acd4', di: 0.55, fog: '#16111a', fd: 0.017 },
  aurore: { haut: '#120a0e', hor: '#3e1612', bas: '#180806', hc: '#6a4a4a', hs: '#120606', hi: 0.55, dc: '#c8a0a0', di: 0.5, fog: '#1c1014', fd: 0.018 },
  nuit: { haut: '#06040c', hor: '#220a12', bas: '#0c0306', hc: '#3a3058', hs: '#08040a', hi: 0.42, dc: '#8890c8', di: 0.38, fog: '#0c0a12', fd: 0.022 }
};

export function creerAmbiance(ctx){
  const { scene, renderer, camera, qualite, elec } = ctx, DRAW = ctx.distance || 200, PERF = qualite === 'performance', HI = qualite === 'qualite', rnd = mulberry32(31);
  const c = (h) => new THREE.Color(h);
  /* ciel */
  const SU = { uHaut: { value: c('#000') }, uHor: { value: c('#000') }, uBas: { value: c('#000') }, uNuage: { value: c('#fff') }, uSolDir: { value: new THREE.Vector3(0.5, 0.5, 0.3).normalize() }, uSolC: { value: c('#fff') }, uEtoiles: { value: 0 }, uEclair: { value: 0 }, uEnvers: U.uEnvers, uTemps: U.uTemps, uEH: { value: c('#000') }, uEHor: { value: c('#000') }, uEB: { value: c('#000') } };
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 20), new THREE.ShaderMaterial({ uniforms: SU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform vec3 uHaut, uHor, uBas, uNuage, uSolDir, uSolC, uEH, uEHor, uEB; uniform float uEtoiles, uEclair, uEnvers, uTemps; varying vec3 vD;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * n2(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }
      void main(){
        vec3 d = normalize(vD); float h = d.y;
        vec3 cn = h > 0.0 ? mix(uHor, uHaut, pow(clamp(h, 0.0, 1.0), 0.55)) : mix(uHor, uBas, smoothstep(0.0, -0.25, h));
        vec3 cu = h > 0.0 ? mix(uEHor, uEH, pow(clamp(h, 0.0, 1.0), 0.45)) : mix(uEHor, uEB, smoothstep(0.0, -0.2, h));
        vec2 uv = d.xz / max(h + 0.22, 0.06);
        float n = fbm(uv * 0.9 + vec2(uTemps * 0.006, uTemps * 0.002)), n3 = fbm(uv * 2.4 - vec2(uTemps * 0.015, 0.0));
        float haut = smoothstep(-0.04, 0.22, h);
        cn = mix(cn, uNuage, smoothstep(0.52, 0.9, n) * 0.75 * haut);
        float orage = smoothstep(0.32, 0.78, n * 0.7 + n3 * 0.3) * haut;
        cu = mix(cu, vec3(0.025, 0.018, 0.03), orage * 0.88);
        cu += vec3(0.5, 0.05, 0.04) * pow(1.0 - abs(h), 9.0) * 0.2;
        cu += vec3(0.9, 0.12, 0.1) * smoothstep(0.55, 0.9, n3) * orage * 0.18;
        cu += vec3(1.0, 0.42, 0.36) * uEclair * (0.25 + orage) * haut;
        float s = max(dot(d, normalize(uSolDir)), 0.0);
        cn += uSolC * (pow(s, 1400.0) * 6.0 + pow(s, 14.0) * 0.22) * haut;
        float st = step(0.9975, h2(floor(d.xz / max(h, 0.05) * 160.0))) * uEtoiles * haut;
        cn += vec3(st);
        vec3 col = mix(cn, cu, uEnvers);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  ciel.renderOrder = -10; ciel.frustumCulled = false; scene.add(ciel);

  /* lumières */
  const hemi = new THREE.HemisphereLight('#fff', '#444', 1); scene.add(hemi);
  const soleil = new THREE.DirectionalLight('#fff', 2); scene.add(soleil, soleil.target);
  if (!PERF) { soleil.castShadow = true; const s = HI ? 2048 : 1024; soleil.shadow.mapSize.set(s, s); const cam = soleil.shadow.camera; cam.left = cam.bottom = -30; cam.right = cam.top = 30; cam.near = 1; cam.far = 200; soleil.shadow.bias = -0.0006; soleil.shadow.normalBias = 0.06; }
  scene.fog = new THREE.FogExp2('#000', 0.01);
  // ombres recalculées toutes les 2 ou 3 images (et dès que le joueur s'est déplacé) plutôt qu'à chaque image
  if (!PERF) renderer.shadowMap.autoUpdate = false;
  const pasOmbre = HI ? 2 : 3; let nOmbre = 0; const derOmbre = new THREE.Vector3(1e9, 0, 0);
  // une seule vraie lumière ponctuelle (l'intérieur où l'on se trouve) ; les lampadaires sont des halos peints au sol
  const interieur = new THREE.PointLight('#ffd6a0', 0, 16, 1.4); scene.add(interieur);

  /* spores (Monde à l'envers) et feuilles mortes (Hawkins normal) autour de la caméra */
  const nS = PERF ? 500 : HI ? 2600 : 1300, B = 46;
  const sp = new Float32Array(nS * 3), r = mulberry32(8); for (let i = 0; i < nS; i++) sp.set([r() * B, r() * 22, r() * B], i * 3);
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const SPU = { uT: U.uTemps, uE: U.uEnvers, uCam: { value: new THREE.Vector3() }, uB: { value: B }, uPR: { value: 1 }, uFeuilles: { value: 0 } };
  const spores = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: SPU, transparent: true, depthWrite: false, fog: false,
    vertexShader: `uniform float uT, uE, uB, uPR, uFeuilles; uniform vec3 uCam; varying float vA; varying float vK;
      void main(){ vec3 p = position; float ph = p.x * 0.37 + p.z * 0.21;
        vec3 up = vec3(sin(uT * 0.31 + ph) * 1.2, uT * 0.22 + sin(uT * 0.5 + ph) * 0.3, cos(uT * 0.27 + ph * 1.3) * 1.2);
        vec3 dn = vec3(sin(uT * 0.6 + ph) * 2.0 + uT * 0.4, -uT * 0.9, cos(uT * 0.5 + ph) * 1.5);
        p += mix(dn, up, uE);
        p.xz = mod(p.xz - uCam.xz + uB * 0.5, uB) - uB * 0.5 + uCam.xz; p.y = mod(p.y - uCam.y + 8.0, 22.0) - 8.0 + uCam.y;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float sz = mix(0.09, 0.05, uE) * uPR; gl_PointSize = sz * 520.0 / max(-mv.z, 0.5);
        float fond = smoothstep(uB * 0.5, uB * 0.3, length(p.xz - uCam.xz));
        vA = fond * mix(uFeuilles * step(0.82, fract(ph * 7.13)), 1.0, uE); vK = fract(ph * 3.7); }`,
    fragmentShader: `uniform float uE; uniform float uT; varying float vA; varying float vK; void main(){ vec2 q = gl_PointCoord - 0.5; float an = vK * 6.283 + uT * (0.6 + vK);
      vec2 r = mat2(cos(an), -sin(an), sin(an), cos(an)) * q; float e = length(r * vec2(1.0, mix(2.4, 1.0, uE))); float d = mix(e, length(q), uE); if (d > 0.5) discard;
      vec3 spore = mix(vec3(0.85, 0.83, 0.9), vec3(1.0, 0.75, 0.7), step(0.85, vK)); vec3 feuille = mix(vec3(0.85, 0.42, 0.12), vec3(0.75, 0.25, 0.1), vK);
      float a = mix(step(d, 0.42) * 0.9, smoothstep(0.5, 0.0, d) * 0.75, uE) * vA; gl_FragColor = vec4(mix(feuille, spore, uE), a); }` }));
  spores.frustumCulled = false; spores.renderOrder = 5; scene.add(spores);

  /* écrans : téléviseurs et bornes d'arcade (images originales) */
  const ecranTV = document.createElement('canvas'); ecranTV.width = 96; ecranTV.height = 72; const xtv = ecranTV.getContext('2d'), texTV = new THREE.CanvasTexture(ecranTV); texTV.colorSpace = THREE.SRGBColorSpace;
  const ecranA = document.createElement('canvas'); ecranA.width = 96; ecranA.height = 120; const xa = ecranA.getContext('2d'), texA = new THREE.CanvasTexture(ecranA); texA.colorSpace = THREE.SRGBColorSpace; texA.magFilter = THREE.NearestFilter;
  const matTV = new THREE.MeshBasicMaterial({ map: texTV, toneMapped: false }), matA = new THREE.MeshBasicMaterial({ map: texA, toneMapped: false });
  for (const t of ctx.tvs) { const s = t.s || 1, m = new THREE.Mesh(new THREE.PlaneGeometry(0.62 * s, 0.46 * s), matTV); m.position.set(t.x + Math.sin(t.ry) * 0.01, t.y, t.z + Math.cos(t.ry) * 0.01); m.rotation.y = t.ry; scene.add(m); }
  for (const e of ctx.ecrans) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.62), matA); m.position.set(e.x, e.y, e.z); m.rotation.y = e.ry; m.rotation.x = -0.18; scene.add(m); }
  let tEcr = 0, frame = 0;
  const posEcrans = [...ctx.tvs, ...ctx.ecrans].map(e => [e.x, e.z]);
  const ecransProches = p => posEcrans.some(([x, z]) => (x - p.x) ** 2 + (z - p.z) ** 2 < 900);
  function dessinerEcrans(envers){
    frame++;
    if (envers > 0.5) { const im = xtv.createImageData(96, 72); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 200; im.data[i] = v; im.data[i + 1] = v * 0.7; im.data[i + 2] = v * 0.75; im.data[i + 3] = 255; } xtv.putImageData(im, 0, 0); }
    else { const bandes = ['#e8e8e8', '#e8e02a', '#2ae0e0', '#2ae02a', '#e02ae0', '#e02a2a', '#2a2ae0']; bandes.forEach((b, i) => { xtv.fillStyle = b; xtv.fillRect(i * 96 / 7, 0, 96 / 7 + 1, 50); }); xtv.fillStyle = '#101010'; xtv.fillRect(0, 50, 96, 22); xtv.fillStyle = '#f0f0f0'; xtv.font = '10px monospace'; xtv.fillText('CANAL 6 · 20:00', 6, 64); }
    texTV.needsUpdate = true;
    // borne : petit jeu de vaisseaux inventé (étoiles qui défilent, vaisseau, ennemis)
    xa.fillStyle = envers > 0.5 ? '#100000' : '#05060f'; xa.fillRect(0, 0, 96, 120);
    for (let i = 0; i < 30; i++) { const y = (i * 37 + frame * (1 + i % 3)) % 120; xa.fillStyle = i % 4 ? '#5a6a9a' : '#ffffff'; xa.fillRect((i * 53) % 96, y, 1, 1); }
    const col = envers > 0.5 ? ['#ff3a2a', '#7a0a0a'] : ['#2ee6ff', '#ff2fa0'];
    for (let k = 0; k < 6; k++) { const x = 10 + k * 14 + Math.sin(frame * 0.1) * 6, y = 18 + (k % 2) * 10; xa.fillStyle = col[1]; xa.fillRect(x, y, 8, 5); xa.fillRect(x + 2, y + 5, 4, 2); }
    const px = 48 + Math.sin(frame * 0.07) * 30; xa.fillStyle = col[0]; xa.fillRect(px - 4, 104, 9, 4); xa.fillRect(px - 1, 100, 3, 4);
    if (frame % 6 < 3) { xa.fillStyle = '#ffe23a'; xa.fillRect(px, 90 - (frame % 12) * 6, 1, 4); }
    xa.fillStyle = '#ffffff'; xa.font = '8px monospace'; xa.fillText('SCORE ' + String(1200 + frame * 10 % 9000).padStart(5, '0'), 4, 9);
    texA.needsUpdate = true;
  }

  /* post-traitement (mode Qualité) : bloom des néons, grain et vignette de pellicule */
  let composer = null, bloom = null, grade = null, fxaa = null;
  if (HI) {
    composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.55, 0.85); composer.addPass(bloom);
    grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uE: U.uEnvers, uT: U.uTemps, uFrayeur: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uE, uT, uFrayeur; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uT * 37.0) * 43758.5453); }
        void main(){ vec2 d = vUv - 0.5; float ab = (0.0015 + uFrayeur * 0.006) * (1.0 + uE);
          vec3 c = vec3(texture2D(tDiffuse, vUv + d * ab).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - d * ab).b);
          float l = dot(c, vec3(0.3, 0.59, 0.11));
          c = mix(c, c * vec3(0.92, 0.97, 1.12) + vec3(0.0, 0.004, 0.02) * (1.0 - l), uE * 0.6);
          c = mix(c, c * vec3(1.05, 1.0, 0.94), (1.0 - uE) * 0.35);
          c += (h(vUv * 600.0) - 0.5) * (0.011 + uE * 0.01) * (0.4 + l);
          c *= 1.0 - dot(d, d) * (0.9 + uE * 0.7);
          c = mix(c, c * vec3(1.6, 0.35, 0.3), uFrayeur * 0.5);
          gl_FragColor = vec4(c, 1.0); }` });
    composer.addPass(grade); composer.addPass(new OutputPass());
    fxaa = new ShaderPass(FXAAShader); composer.addPass(fxaa); // lissage des bords (le rendu en passes perd l'anticrénelage du canvas)
  }

  /* état */
  const st = { amb: 'jour', eclair: 0, prochain: 4 + rnd() * 5, tonnerre: -1, flash: 0 };
  const cA = new THREE.Color(), cB = new THREE.Color();
  const mixC = (target, a, b, k) => target.copy(cA.set(a)).lerp(cB.set(b), k);
  function appliquer(envers){
    const a = AMB[st.amb], e = ENVERS[st.amb];
    SU.uHaut.value.set(a.haut); SU.uHor.value.set(a.hor); SU.uBas.value.set(a.bas); SU.uNuage.value.set(a.nuage); SU.uSolC.value.set(a.solC); SU.uSolDir.value.set(...a.sol).normalize();
    SU.uEH.value.set(e.haut); SU.uEHor.value.set(e.hor); SU.uEB.value.set(e.bas); SU.uEtoiles.value = st.amb === 'nuit' ? 1 : 0;
    mixC(hemi.color, a.hc, e.hc, envers); mixC(hemi.groundColor, a.hs, e.hs, envers); hemi.intensity = lerp(a.hi, e.hi, envers); hemi.groundColor.lerp(cB.set('#6a1812'), envers * 0.3); // reflets rouges du Monde à l'envers
    mixC(soleil.color, a.dc, e.dc, envers); soleil.intensity = lerp(a.di, e.di, envers);
    mixC(scene.fog.color, a.fog, e.fog, envers); scene.fog.density = Math.max(lerp(a.fd, e.fd, envers), 1.75 / DRAW); // le brouillard cache la limite d'affichage
    renderer.toneMappingExposure = lerp(1.0, 1.2, envers);
    if (bloom) { bloom.strength = lerp(st.amb === 'nuit' ? 0.75 : 0.4, 0.85, envers); bloom.threshold = lerp(st.amb === 'jour' ? 0.92 : 0.8, 0.72, envers); }
    SPU.uFeuilles.value = st.amb === 'nuit' ? 0 : 1;
  }
  const flick = (t, ph, seuil = 0.86) => Math.sin(t * 13.1 + ph) * Math.sin(t * 7.7 + ph * 1.9) > seuil;
  function majElec(t, envers){
    const nuit = AMB[st.amb].nuit, E = envers, N = 1 - E;
    for (const o of elec) {
      const ph = o.ph || 0, b = o.base; let v;
      switch (o.type) {
        case 'fenetre': v = b * nuit * N + E * (flick(t * 0.6, ph, 0.97) ? b * 0.4 : 0); break;
        case 'neon': v = b * (0.55 + 0.45 * nuit) * N + E * (flick(t, ph, 0.8) ? b * 0.7 : 0.03); break;
        case 'chenillard': v = b * (0.5 + 0.5 * nuit) * (0.75 + 0.25 * Math.sin(t * 8)) * N + E * (flick(t, ph, 0.9) ? b * 0.5 : 0.02); break;
        case 'lampe': v = b * (nuit > 0.5 ? 1 : 0.12) * N + E * (flick(t, ph, 0.7) ? b * 0.45 : 0.04); break;
        case 'guirlande': v = b * 0.75 * N + E * (Math.sin(t * (4 + ph) + ph * 9) > 0.2 ? b * 1.5 : 0.05); break;
        case 'ecran': v = b * N + E * b * 0.4; break;
        case 'balise': v = Math.sin(t * 2.8 + ph) > 0.55 ? b : 0.05; break;
        case 'phare': v = b * (0.3 + 0.7 * nuit) * N; break;
        case 'feu': { const k = o.mat.userData.feu, cycle = Math.floor(t / 3.5) % 3, ordre = [0, 2, 1][cycle]; v = N * (k === ordre ? b : 0.04) + E * (k === 1 && Math.sin(t * 5) > 0 ? b * 0.6 : 0.02); break; }
        default: v = b;
      }
      if (o.halo) { const op = v > 0.2 ? Math.min(0.75, v * 0.5) : 0; o.mat.opacity = op; o.mat.visible = op > 0; }
      else o.mat.emissiveIntensity = v;
    }
  }
  function maj(dt, t, envers, cam, cible, dedansIt, son){
    U.uTemps.value = t;
    // éclairs du Monde à l'envers (le tonnerre suit)
    st.prochain -= dt;
    if (envers > 0.6 && st.prochain <= 0) { st.eclair = 1; st.flash = 0.18 + rnd() * 0.2; st.prochain = 5 + rnd() * 9; st.tonnerre = 0.4 + rnd() * 1.4; }
    if (st.tonnerre > 0) { st.tonnerre -= dt; if (st.tonnerre <= 0 && son) son('tonnerre'); }
    st.flash -= dt; if (st.flash > 0 && rnd() < dt * 18) st.eclair = 0.6 + rnd() * 0.4;
    st.eclair *= Math.exp(-dt * 7);
    SU.uEclair.value = st.eclair * envers;
    appliquer(envers);
    soleil.intensity += st.eclair * envers * 2.2; hemi.intensity += st.eclair * envers * 1.4;
    // le soleil (et l'ombre) suit le joueur
    const sd = new THREE.Vector3(...AMB[st.amb].sol).normalize(); if (sd.y < 0.2) sd.y = 0.2; if (envers > 0.5) sd.set(-0.35, 0.8, -0.45).normalize();
    soleil.position.copy(cible).addScaledVector(sd, 100); soleil.target.position.copy(cible);
    if (!PERF) { nOmbre++; if (nOmbre >= pasOmbre || derOmbre.distanceToSquared(cible) > 0.6) { nOmbre = 0; derOmbre.copy(cible); renderer.shadowMap.needsUpdate = true; } }
    SPU.uCam.value.copy(cam.position); SPU.uPR.value = renderer.getPixelRatio();
    spores.visible = !(envers < 0.05 && st.amb === 'nuit');
    majElec(t, envers);
    // lumière de l'intérieur où l'on se trouve (ou du plus proche)
    if (dedansIt) { const [x, z] = dedansIt.rep.w(0, -dedansIt.d / 2); interieur.position.set(x, dedansIt.h - 0.6, z); interieur.color.set(dedansIt.lum); interieur.intensity = dedansIt.lumI * 9 * (1 - envers) + envers * (flick(t, 1, 0.6) ? 6 : 1.5); interieur.distance = Math.max(dedansIt.w, dedansIt.d) * 1.3; }
    else interieur.intensity = 0;
    tEcr += dt; if (tEcr > 0.15) { tEcr = 0; if (ecransProches(cam.position)) dessinerEcrans(envers); } // écrans animés seulement quand on est à côté
  }
  function rendre(frayeur = 0){ if (composer) { grade.uniforms.uFrayeur.value = frayeur; composer.render(); } else renderer.render(scene, camera); }
  function taille(w, h){ if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); const pr = renderer.getPixelRatio(); fxaa.material.uniforms.resolution.value.set(1 / (w * pr), 1 / (h * pr)); } }
  taille(innerWidth, innerHeight);
  return { st, maj, rendre, taille, appliquer, soleil, hemi, ciel, eclair: () => st.eclair };
}
