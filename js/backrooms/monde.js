/* Multivers Escape · Backrooms — construction du monde en Three.js
   - Matériaux réalistes (couleur + relief + rugosité) éclairés par la lumière précalculée du niveau :
     le shader lit la texture de cuisson (éclairage des dalles, coins sombres, humidité) en coordonnées du monde.
   - Murs : un seul InstancedMesh (une boîte par mur), papier peint plaqué en coordonnées du monde,
     crasse, coulures et remontées d'humidité selon le mur.
   - Le niveau se répète : chaque mur, dalle ou objet est placé dans sa copie la plus proche du joueur.
   - Décors « qui n'ont pas leur place » : chaises à cinq pieds fondues dans le sol, avant de voiture
     dans le plafond, escalier qui monte dans le vide, porte qui donne sur un mur, plan sans sortie… */
import { C, N, W, H, ECHELLE, ZONE_NOIRE, mulberry32, proche, wrapD } from './niveau.js';
import { PERIODE } from './textures.js';

export function creerMonde({ THREE, RoundedBoxGeometry, scene, nv, T, qualite, points, envMap }){
  const V3 = THREE.Vector3;
  const r = mulberry32(404);

  /* ---------- lumière précalculée partagée par tous les matériaux ---------- */
  const tCuisson = new THREE.DataTexture(nv.cuisson, nv.G, nv.G, THREE.RGBAFormat);
  tCuisson.wrapS = tCuisson.wrapT = THREE.RepeatWrapping; tCuisson.magFilter = tCuisson.minFilter = THREE.LinearFilter; tCuisson.needsUpdate = true;
  const U = {
    uBake: { value: tCuisson }, uW: { value: W }, uH: { value: H }, uLum: { value: 1 }, uK: { value: 0.5 }, uAmb: { value: 0.03 },
    uCol: { value: new THREE.Color('#fff2d2') }, uCrasse: { value: T.crasse }
  };
  // mode : 'mur' (papier peint, uv du monde), 'sol' (moquette), 'plafond', 'objet' (décor)
  function cuire(m, mode, { decal = 0.25, uvMonde = false } = {}){
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U);
      const per = mode === 'mur' ? PERIODE.mur : mode === 'sol' ? PERIODE.moquette : PERIODE.plafond;
      sh.vertexShader = 'varying vec3 vBkPos;\nvarying vec3 vBkNrm;\n' + (mode === 'mur' ? 'attribute float aSale;\nvarying float vSale;\n' : '') + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 bkW = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          bkW = instanceMatrix * bkW;
        #endif
        bkW = modelMatrix * bkW;
        vBkPos = bkW.xyz;
        vec3 bkN = objectNormal;
        #ifdef USE_INSTANCING
          bkN = mat3(instanceMatrix) * bkN;
        #endif
        vBkNrm = normalize(mat3(modelMatrix) * bkN);
        ${mode === 'mur' ? `vSale = aSale;
        vec3 bkA = abs(vBkNrm);
        vec2 bkUv = bkA.x > 0.5 ? vec2(bkW.z, bkW.y) : (bkA.z > 0.5 ? vec2(bkW.x, bkW.y) : bkW.xz);
        bkUv /= ${per.toFixed(3)};
        vMapUv = bkUv; vNormalMapUv = bkUv; vRoughnessMapUv = bkUv;` : ''}
        ${uvMonde ? `vec2 bkUv = (bkW.xz + vec2(${mode === 'plafond' ? '0.3' : '0.0'}, 0.0)) / ${per.toFixed(3)};
        vMapUv = bkUv; vNormalMapUv = bkUv; vRoughnessMapUv = bkUv;` : ''}`);
      const vert = mode === 'mur' ? 'mix(0.72, 1.1, smoothstep(0.0, uH, bkY))' : mode === 'plafond' ? '0.6' : mode === 'sol' ? '1.0' : '0.95';
      const ao = mode === 'mur' ? 'bk.g * (1.0 - 0.4 * (1.0 - smoothstep(0.0, 0.5, bkY))) * (1.0 - 0.3 * smoothstep(uH - 0.35, uH, bkY))' : mode === 'plafond' ? 'pow(bk.g, 0.55)' : mode === 'sol' ? 'bk.g' : 'mix(1.0, bk.g, 0.55)';
      sh.fragmentShader = `uniform sampler2D uBake; uniform float uW; uniform float uH; uniform float uLum; uniform float uK; uniform float uAmb; uniform vec3 uCol; uniform sampler2D uCrasse;
        varying vec3 vBkPos; varying vec3 vBkNrm;\n` + (mode === 'mur' ? 'varying float vSale;\n' : '') + sh.fragmentShader
        .replace('#include <map_fragment>', `#include <map_fragment>
          float bkY = vBkPos.y;
          vec4 bk = texture2D(uBake, (vBkPos.xz + vBkNrm.xz * ${decal.toFixed(2)}) / uW);
          float bkPl = 0.0;
          ${mode === 'mur' ? `
            vec4 cr = texture2D(uCrasse, vMapUv * ${(PERIODE.mur / PERIODE.crasse).toFixed(4)});
            float bas = 1.0 - smoothstep(0.0, 0.5 + 0.8 * cr.r, bkY);
            float coul = cr.g * smoothstep(0.5, 2.5, bkY);
            float sale = clamp(vSale, 0.0, 1.0);
            float dirt = clamp(sale * (0.8 * bas + 0.75 * coul + 0.45 * cr.b + 0.3 * cr.r) + 0.16 * bas * (0.35 + cr.r) + 0.18 * bk.b * bas, 0.0, 0.95);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.43, 0.3), dirt);
            bkPl = 1.0 - smoothstep(0.075, 0.085, bkY);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.165, 0.1), bkPl);` : ''}
          ${mode === 'sol' ? 'diffuseColor.rgb *= mix(1.0, 0.62, bk.b);' : ''}
          ${mode === 'plafond' ? 'float tch = smoothstep(0.5, 0.9, bk.b); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 0.68, 0.48), tch * 0.8);' : ''}`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          ${mode === 'sol' ? 'roughnessFactor = mix(roughnessFactor, 0.38, bk.b * 0.9);' : ''}
          ${mode === 'mur' ? 'roughnessFactor = mix(roughnessFactor, 0.55, bkPl);' : ''}`)
        .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
          float bkV = ${vert};
          irradiance += uCol * (bk.r * ${ECHELLE.toFixed(2)} * uK * uLum * bkV + uAmb) * PI;
          float bkAO = ${ao};`)
        .replace('#include <aomap_fragment>', `#include <aomap_fragment>
          reflectedLight.indirectDiffuse *= bkAO;
          reflectedLight.directDiffuse *= mix(1.0, bkAO, 0.55);
          reflectedLight.indirectSpecular *= bkAO;`);
    };
    m.customProgramCacheKey = () => 'bk-' + mode + decal + uvMonde;
    return m;
  }

  /* ---------- matériaux ---------- */
  const M = {};
  M.mur = cuire(new THREE.MeshStandardMaterial({ map: T.murCouleur, normalMap: T.murNormale, normalScale: new THREE.Vector2(0.55, 0.55), roughnessMap: T.murRugo, roughness: 1, metalness: 0 }), 'mur', { decal: 0.4 });
  M.sol = cuire(new THREE.MeshStandardMaterial({ map: T.moquetteCouleur, normalMap: T.moquetteNormale, normalScale: new THREE.Vector2(0.9, 0.9), roughnessMap: T.moquetteRugo, roughness: 1 }), 'sol', { decal: 0, uvMonde: true });
  M.plafond = cuire(new THREE.MeshStandardMaterial({ map: T.plafondCouleur, normalMap: T.plafondNormale, normalScale: new THREE.Vector2(0.8, 0.8), roughnessMap: T.plafondRugo, roughness: 1, side: THREE.FrontSide }), 'plafond', { decal: 0, uvMonde: true });
  const obj = (o, decal = 0.25) => cuire(new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.7, metalness: 0 }, o)), 'objet', { decal });
  M.chrome = obj({ color: '#c9c6bd', metalness: 1, roughness: 0.22, envMap, envMapIntensity: 0.6 });
  M.chromeSombre = obj({ color: '#8f8b82', metalness: 1, roughness: 0.35, envMap, envMapIntensity: 0.5 });
  M.plastiqueChaise = obj({ color: '#a86a3a', roughness: 0.55, envMap, envMapIntensity: 0.25 });
  M.peinture = obj({ color: '#5b2a22', roughness: 0.42, metalness: 0.35, envMap, envMapIntensity: 0.55 });
  M.verre = obj({ color: '#1c2226', roughness: 0.05, metalness: 0.2, envMap, envMapIntensity: 0.9, transparent: true, opacity: 0.82 });
  M.pneu = obj({ color: '#1a1917', roughness: 0.9 });
  M.noir = obj({ color: '#141310', roughness: 0.6 });
  M.boisPeint = obj({ color: '#d8d0b4', roughness: 0.6 });
  M.laiton = obj({ color: '#b8923e', metalness: 1, roughness: 0.3, envMap, envMapIntensity: 0.6 });
  M.plaque = obj({ color: '#e9e2c8', roughness: 0.45 });
  M.marche = cuire(new THREE.MeshStandardMaterial({ map: T.moquetteCouleur, normalMap: T.moquetteNormale, roughnessMap: T.moquetteRugo, roughness: 1 }), 'objet', { decal: 0.2 });
  M.dalleCassee = cuire(new THREE.MeshStandardMaterial({ map: T.plafondCouleur, normalMap: T.plafondNormale, roughness: 0.95 }), 'objet', { decal: 0.1 });
  const envMats = [M.chrome, M.chromeSombre, M.plastiqueChaise, M.peinture, M.verre, M.laiton];
  const decal = (map, { opacity = 1, rough = 0.85 } = {}) => cuire(new THREE.MeshStandardMaterial({ map, transparent: true, opacity, depthWrite: false, roughness: rough, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'objet', { decal: 0.3 });

  /* ---------- objets placés dans leur copie la plus proche du joueur ---------- */
  const poses = [];
  const poser = (o, x, z) => { o.userData.bx = x; o.userData.bz = z; poses.push(o); scene.add(o); return o; };
  function placer(px, pz){ for (const o of poses) { o.position.x = proche(o.userData.bx, px); o.position.z = proche(o.userData.bz, pz); } }

  /* ---------- murs : un InstancedMesh, matrice mise à jour quand le joueur change de case ---------- */
  const visibles = nv.murs.map((m, i) => i).filter(i => !nv.murs[i].invisible);
  const murs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M.mur, visibles.length);
  const sale = new Float32Array(visibles.length); visibles.forEach((i, k) => { sale[k] = nv.murs[i].sale || 0; });
  murs.geometry.setAttribute('aSale', new THREE.InstancedBufferAttribute(sale, 1));
  murs.frustumCulled = false; scene.add(murs);
  const mtx = new THREE.Matrix4(), q0 = new THREE.Quaternion(), vp = new V3(), vs = new V3();
  // sol et plafond : grands plans qui suivent le joueur (texture en coordonnées du monde)
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(130, 130).rotateX(-Math.PI / 2), M.sol); scene.add(sol);
  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(130, 130).rotateX(Math.PI / 2), M.plafond); plafond.position.y = H; scene.add(plafond);
  // dalles lumineuses : InstancedMesh (diffuseur dessiné), la dalle qui clignote est à part
  const matDalle = new THREE.MeshBasicMaterial({ map: T.dalle, color: new THREE.Color(1, 1, 1) });
  const dallesFixes = nv.dalles.filter(d => !d.clign), dalleClign = nv.dalles.find(d => d.clign);
  const geoDalle = new THREE.PlaneGeometry(1.2, 0.6).rotateX(Math.PI / 2);
  const dalles = new THREE.InstancedMesh(geoDalle, matDalle, dallesFixes.length); dalles.frustumCulled = false; scene.add(dalles);
  // caisson autour de chaque dalle (cadre métallique très léger)
  let neon = null;
  if (dalleClign) {
    const matClign = new THREE.MeshBasicMaterial({ map: T.dalle, color: new THREE.Color(1, 1, 1) });
    const g = new THREE.Group(); const m = new THREE.Mesh(geoDalle, matClign); m.position.y = H - 0.005; g.add(m);
    const light = new THREE.PointLight('#fff1cc', 0, 7, 2); light.position.y = H - 0.3; g.add(light);
    poser(g, dalleClign.x, dalleClign.z); neon = { g, mat: matClign, light, x: dalleClign.x, z: dalleClign.z };
  }
  let derniereCase = null;
  function majImages(px, pz, force){
    const cle = Math.floor(px / C) + ',' + Math.floor(pz / C);
    if (!force && cle === derniereCase) return; derniereCase = cle;
    visibles.forEach((i, k) => {
      const m = nv.murs[i], cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2;
      vp.set(proche(cx, px), (m.y0 + m.y1) / 2, proche(cz, pz)); vs.set(m.x1 - m.x0, m.y1 - m.y0, m.z1 - m.z0);
      murs.setMatrixAt(k, mtx.compose(vp, q0, vs));
    });
    murs.instanceMatrix.needsUpdate = true;
    dallesFixes.forEach((d, k) => { vp.set(proche(d.x, px), H - 0.005, proche(d.z, pz)); vs.set(1, 1, 1); dalles.setMatrixAt(k, mtx.compose(vp, q0, vs)); });
    dalles.instanceMatrix.needsUpdate = true;
  }
  function suivre(px, pz){ sol.position.set(px, 0, pz); plafond.position.set(px, H, pz); placer(px, pz); majImages(px, pz); }

  /* ---------- lumières dynamiques : les dalles les plus proches éclairent vraiment (relief, reflets) ---------- */
  const nbFeux = qualite === 'qualite' ? 8 : qualite === 'equilibre' ? 5 : 2;
  const feux = [];
  for (let k = 0; k < nbFeux; k++) { const l = new THREE.PointLight('#fff2d2', 0, 8.5, 2); scene.add(l); feux.push(l); }
  const tri = [];
  function majFeux(px, pz, lum){
    tri.length = 0;
    const cx = Math.floor(px / C), cz = Math.floor(pz / C);
    for (const d of dallesFixes) { const dx = wrapD(d.x - px), dz = wrapD(d.z - pz); if (Math.abs(dx) < 10 && Math.abs(dz) < 10) tri.push([dx * dx + dz * dz, d]); }
    tri.sort((a, b) => a[0] - b[0]);
    feux.forEach((l, k) => {
      const t = tri[k]; if (!t || !lum) { l.intensity = 0; return; }
      const d = Math.sqrt(t[0]), fade = 1 - Math.min(1, Math.max(0, (d - 4.5) / 4.5));
      l.position.set(proche(t[1].x, px), H - 0.22, proche(t[1].z, pz)); l.intensity = 1.5 * fade * lum; l.color.copy(U.uCol.value);
    });
  }

  /* ---------- outils de modélisation ---------- */
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };
  const boite = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const surMur = (p, g, y) => { // objet plaqué sur un mur : la face est donnée par p.mur (n, s, e, o)
    const rot = { n: 0, s: Math.PI, e: -Math.PI / 2, w: Math.PI / 2 }[p.mur] ?? (p.face || 0);
    g.rotation.y = rot; g.position.y = y; return poser(g, p.x, p.z);
  };

  /* ---------- chaises à cinq pieds, fondues dans la moquette ---------- */
  const matFonte = decal(T.fonte, { opacity: 0.9 });
  function chaise(x, z, rot, enfonce, penche){
    const g = new THREE.Group(), c = new THREE.Group(); g.add(c);
    c.add(boite(0.44, 0.035, 0.42, M.plastiqueChaise, 0, 0.46, 0));
    const dos = boite(0.42, 0.3, 0.03, M.plastiqueChaise, 0, 0.72, -0.2); dos.rotation.x = -0.12; c.add(dos);
    for (const s of [-1, 1]) c.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.34, 8), M.chrome, s * 0.19, 0.63, -0.205));
    const pieds = [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18], [0.05 + r() * 0.08, 0.02 + r() * 0.1]];
    pieds.forEach(([a, b], k) => { const p = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.48, 8), M.chrome, a, 0.22, b); if (k === 4) { p.rotation.z = 0.18; p.rotation.x = -0.1; } c.add(p); });
    c.position.y = -enfonce; c.rotation.set(penche * 0.6, 0, penche);
    g.rotation.y = rot;
    // la moquette « avale » les pieds : auréoles sombres
    for (const [a, b] of pieds) { const s = mesh(new THREE.PlaneGeometry(0.22, 0.22).rotateX(-Math.PI / 2), matFonte, a, 0.004, b); g.add(s); }
    poser(g, x, z);
    nv.ajouterObstacle({ x0: x - 0.32, x1: x + 0.32, z0: z - 0.32, z1: z + 0.32, y0: 0, y1: 0.8 });
    return g;
  }
  [[66.2, 57.6, 0.4], [52.6, 66.1, 2.1], [91.0, 80.2, 1.2], [37.2, 61.1, 4.0], [76.6, 46.0, 0.9], [58.2, 90.2, 5.1], [100.4, 70.6, 2.7], [25.6, 88.6, 3.3]]
    .forEach(([x, z, a], k) => chaise(x, z, a, 0.12 + (k % 3) * 0.09, (k % 2 ? 1 : -1) * (0.06 + 0.05 * (k % 3))));

  /* ---------- écritures au feutre sur les murs ---------- */
  const TEXTES = [['SORTIE ?', '→'], ['SORTIE ?', '←'], ['PAS PAR LÀ', '↓'], ['SORTIE ?', '↑'], ['TU ES DÉJÀ PASSÉ ICI', '↓'], ['SORTIE ?', '→'], ['IL N’Y A PAS DE SORTIE', ''], ['← SORTIE ?', '']];
  const texEcr = TEXTES.map(([t, f], k) => T.ecriture(t, f, k + 1));
  const ecriture = (x, z, rot, k, y = 1.45, s = 1) => { const m = mesh(new THREE.PlaneGeometry(1.5 * s, 0.75 * s), decal(texEcr[k % texEcr.length], { rough: 0.55 }), 0, y, 0); const g = new THREE.Group(); g.add(m); g.rotation.y = rot; return poser(g, x, z); };
  { // sur des murs pleine hauteur pris au hasard (plus nombreux dans la zone noire)
    const longs = nv.murs.filter(m => !m.invisible && !m.flottant && m.y1 >= H - 0.01 && Math.max(m.x1 - m.x0, m.z1 - m.z0) > 2.4);
    for (let k = 0; k < 22; k++) {
      const m = longs[Math.floor(r() * longs.length)], alongX = m.x1 - m.x0 > m.z1 - m.z0, s = r() < 0.5 ? -1 : 1;
      if (alongX) ecriture(m.x0 + 0.9 + r() * (m.x1 - m.x0 - 1.8), s > 0 ? m.z1 + 0.012 : m.z0 - 0.012, s > 0 ? 0 : Math.PI, k, 1.25 + r() * 0.5, 0.8 + r() * 0.35);
      else ecriture(s > 0 ? m.x1 + 0.012 : m.x0 - 0.012, m.z0 + 0.9 + r() * (m.z1 - m.z0 - 1.8), s > 0 ? Math.PI / 2 : -Math.PI / 2, k, 1.25 + r() * 0.5, 0.8 + r() * 0.35);
    }
  }

  /* ---------- trouver un point par son modèle ---------- */
  const pt = mdl => points.find(p => p.modele === mdl);
  const D = {};   // décors interactifs

  // écritures du point « SORTIE ? » (quiz) : grande, nette
  { const p = pt('ecriture'); if (p) { const g = ecriture(p.x, p.z - 0.165 + 0.15, 0, 0, 1.45, 1.25); D.ecriture = { g, at: new V3(p.x, 1.2, p.z + 0.3) }; } }

  /* ---------- interrupteur (pièce d'arrivée, mur sud) ---------- */
  {
    const g = new THREE.Group();
    g.add(boite(0.085, 0.13, 0.012, M.plaque, 0, 0, 0));
    const levier = new THREE.Group(); levier.position.z = 0.01; levier.add(boite(0.032, 0.052, 0.014, M.plaque, 0, 0, 0.004)); g.add(levier);
    const led = mesh(new THREE.SphereGeometry(0.006, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff8a2a' }), 0, -0.045, 0.01); g.add(led);
    const halo = new THREE.PointLight('#ff8a3a', 0, 1.6, 2); halo.position.set(0, -0.04, 0.12); g.add(halo);
    g.rotation.y = Math.PI; g.position.y = 1.18;
    poser(g, 64.5, 68.845);
    levier.rotation.x = -0.25;
    D.interrupteur = { g, levier, led, halo, at: new V3(64.5, 1.15, 68.6), x: 64.5, z: 68.6 };
  }

  /* ---------- empreintes de chaussures (apparaissent après le noir) ---------- */
  {
    const p = pt('empreintes'), g = new THREE.Group(), mat = decal(T.empreinte, { opacity: 1, rough: 0.3 });
    const x0 = 54.17, z0 = (p ? p.z : 70.5) - 0.4;
    const geoG = new THREE.PlaneGeometry(0.13, 0.32).rotateX(-Math.PI / 2), geoD = geoG.clone(), uv = geoD.attributes.uv;   // pied droit = semelle en miroir (u inversé)
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    for (let k = 0; k < 10; k++) {
      const side = k % 2 ? 1 : -1, t = k / 9, x = x0 + 0.12 + k * 0.6, z = z0 + Math.sin(t * 2.2) * 0.6 + side * 0.09;
      const m = mesh(side > 0 ? geoD : geoG, mat, x - 54.17, 0.004, z - z0);
      m.rotation.y = -Math.PI / 2 + Math.cos(t * 2.2) * 0.25; g.add(m);
    }
    g.visible = false; poser(g, 54.17, z0);
    D.empreintes = { g, at: new V3(57.2, 0.6, z0 + 0.5) };
  }

  /* ---------- plan d'évacuation ---------- */
  { const p = pt('plan'); if (p) { const g = new THREE.Group(); g.add(boite(0.64, 0.46, 0.015, M.noir, 0, 0, -0.008)); g.add(mesh(new THREE.PlaneGeometry(0.6, 0.42), obj({ map: T.plan, roughness: 0.3, envMap, envMapIntensity: 0.25 }), 0, 0, 0.002)); surMur({ ...p, z: p.z - 0.18 + 0.165 }, g, 1.5); D.plan = { g, at: new V3(p.x, 1.3, p.z + 0.4) }; } }

  /* ---------- photo jaunie punaisée ---------- */
  { const p = pt('photo'); if (p) {
    const g = new THREE.Group(), ph = mesh(new THREE.PlaneGeometry(0.3, 0.246), obj({ map: T.photo, roughness: 0.5 }), 0, 0, 0.002); ph.rotation.z = 0.06; g.add(ph);
    g.add(mesh(new THREE.SphereGeometry(0.012, 10, 8), obj({ color: '#c8281e', roughness: 0.3 }), 0.01, 0.1, 0.014));
    surMur({ ...p, x: p.x + 0.002 }, g, 1.45); D.photo = { g, at: new V3(p.x - 0.4, 1.3, p.z) };
  } }

  /* ---------- porte qui donne sur un mur ---------- */
  { const p = pt('porte'); if (p) {
    const g = new THREE.Group();
    g.add(boite(0.08, 2.12, 0.1, M.boisPeint, -0.51, 1.06, 0.03), boite(0.08, 2.12, 0.1, M.boisPeint, 0.51, 1.06, 0.03), boite(1.1, 0.08, 0.1, M.boisPeint, 0, 2.08, 0.03));
    g.add(boite(0.94, 2.02, 0.01, obj({ color: '#5d533a', roughness: 0.95 }), 0, 1.02, 0.006));   // ombre du chambranle sur le mur
    const ch = new THREE.Group(); ch.position.set(-0.46, 0, 0.06); g.add(ch);
    const vant = boite(0.9, 2.02, 0.045, M.boisPeint, 0.45, 1.02, 0); ch.add(vant);
    for (const yy of [0.55, 1.45]) ch.add(boite(0.7, 0.6, 0.008, obj({ color: '#cfc7a8', roughness: 0.6 }), 0.45, yy, 0.026));
    ch.add(mesh(new THREE.SphereGeometry(0.03, 12, 10), M.laiton, 0.82, 1.0, 0.06));
    ch.add(boite(0.11, 0.02, 0.02, M.laiton, 0.78, 1.0, 0.075));
    ch.rotation.y = -0.62;
    surMur({ ...p, z: p.z + 0.17 - 0.155 }, g, 0); D.porte = { g, at: new V3(p.x, 1.1, p.z - 0.6) };
    nv.ajouterObstacle({ x0: p.x - 0.6, x1: p.x + 0.6, z0: p.z - 0.7, z1: p.z, y0: 0, y1: 2.1 });
  } }

  /* ---------- cassette VHS par terre ---------- */
  { const p = pt('cassette'); if (p) {
    const g = new THREE.Group(), k = new THREE.Group(); k.scale.setScalar(1.35); g.add(k);
    k.add(boite(0.187, 0.025, 0.103, obj({ color: '#191816', roughness: 0.4, envMap, envMapIntensity: 0.3 }), 0, 0.0125, 0));
    k.add(mesh(new THREE.PlaneGeometry(0.15, 0.05).rotateX(-Math.PI / 2), obj({ map: T.etiquette, roughness: 0.7 }), 0, 0.0255, -0.02));
    k.add(mesh(new THREE.PlaneGeometry(0.09, 0.03).rotateX(-Math.PI / 2), obj({ color: '#3a3a3c', roughness: 0.1, envMap, envMapIntensity: 0.8 }), 0, 0.0256, 0.028));
    for (const s of [-1, 1]) k.add(mesh(new THREE.CircleGeometry(0.012, 16).rotateX(-Math.PI / 2), obj({ color: '#e8e4da', roughness: 0.6 }), s * 0.03, 0.0258, 0.028));
    // bande magnétique déroulée
    const pts = []; for (let i = 0; i < 9; i++) pts.push(new V3(0.09 + i * 0.05, 0.003, 0.03 + Math.sin(i * 1.3) * 0.05));
    const bande = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.004, 4), obj({ color: '#24201a', roughness: 0.25, metalness: 0.3, envMap, envMapIntensity: 0.5 }));
    bande.scale.y = 0.25; g.add(bande);
    g.rotation.y = p.face || 0; poser(g, p.x, p.z); D.cassette = { g, at: new V3(p.x, 0.35, p.z) };
  } }

  /* ---------- escalier qui monte dans le plafond (on se retrouve en bas) ---------- */
  const ESC = { x0: 42.15, x1: 45.0, z0: 75.75, z1: 77.25, giron: 0.25, haut: 0.234 };
  { const p = pt('escalier'), g = new THREE.Group(), nb = Math.ceil((ESC.x1 - ESC.x0) / ESC.giron);
    for (let k = 0; k < nb; k++) {
      const h = (k + 1) * ESC.haut, x = ESC.x1 - (k + 0.5) * ESC.giron;
      g.add(boite(ESC.giron, h, ESC.z1 - ESC.z0, M.marche, x - 43.5, h / 2, 0));
      g.add(boite(ESC.giron + 0.01, 0.02, ESC.z1 - ESC.z0 + 0.01, M.chromeSombre, x - 43.5 + ESC.giron / 2 - 0.01, h, 0));   // nez de marche
    }
    // main courante
    const a = new V3(ESC.x1 - 43.5, 0.95, ESC.z0 - 76.5 + 0.06), b = new V3(ESC.x0 - 43.5, 0.95 + (ESC.x1 - ESC.x0) / ESC.giron * ESC.haut, ESC.z0 - 76.5 + 0.06);
    const rampe = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, a.distanceTo(b), 10), M.chrome); rampe.position.copy(a).add(b).multiplyScalar(0.5);
    rampe.quaternion.setFromUnitVectors(new V3(0, 1, 0), b.clone().sub(a).normalize()); g.add(rampe);
    for (let k = 1; k < nb; k += 3) { const x = ESC.x1 - (k + 0.5) * ESC.giron - 43.5, y0 = (k + 1) * ESC.haut; g.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.95, 8), M.chrome, x, y0 + 0.47, ESC.z0 - 76.5 + 0.06)); }
    poser(g, 43.5, 76.5);
    D.escalier = { g, at: new V3(45.4, 0.9, p ? p.z : 76.5) };
  }
  function solA(x, z){ // hauteur du sol (marches de l'escalier), en coordonnées de base
    if (x > ESC.x0 && x < ESC.x1 && z > ESC.z0 && z < ESC.z1) { const k = Math.floor((ESC.x1 - x) / ESC.giron); return (k + 1) * ESC.haut; }
    return 0;
  }

  /* ---------- avant de voiture américaine des années 70 qui sort du plafond ---------- */
  { const p = pt('voiture'); if (p) {
    const car = new THREE.Group();
    car.add(mesh(new RoundedBoxGeometry(1.95, 0.54, 3.6, 3, 0.07), M.peinture, 0, 0.59, 0.65));   // caisse
    car.add(mesh(new RoundedBoxGeometry(1.86, 0.06, 1.62, 2, 0.025), M.peinture, 0, 0.885, 1.64)); // capot
    car.add(boite(0.04, 0.02, 1.5, M.chromeSombre, 0, 0.92, 1.66));             // nervure du capot
    const tablier = boite(1.9, 0.13, 0.08, M.peinture, 0, 0.84, 2.42); tablier.rotation.x = -0.35; car.add(tablier);   // tôle au-dessus de la calandre
    for (const s of [-1, 1]) {
      car.add(boite(0.012, 0.03, 3.3, M.chrome, s * 0.982, 0.66, 0.75));         // jonc chromé sur le flanc
      car.add(mesh(new RoundedBoxGeometry(0.2, 0.46, 0.3, 2, 0.05), M.peinture, s * 0.88, 0.6, 2.33));   // bout d'aile
      car.add(boite(0.012, 0.06, 0.16, obj({ color: '#c97a1e', roughness: 0.25, emissive: '#3a1c00' }), s * 0.982, 0.52, 2.3));  // feu de gabarit
    }
    car.add(boite(1.5, 0.08, 1.4, M.peinture, 0, 1.38, -0.5));                  // toit
    // pare-brise incliné et montants
    const pb = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 0.62), M.verre); pb.position.set(0, 1.14, 0.55); pb.rotation.x = -0.9; car.add(pb);
    for (const s of [-1, 1]) { const mt = boite(0.06, 0.66, 0.06, M.peinture, s * 0.77, 1.14, 0.55); mt.rotation.x = -0.9; car.add(mt); }
    for (const s of [-1, 1]) { const vit = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.42), M.verre); vit.position.set(s * 0.76, 1.12, -0.35); vit.rotation.y = s * Math.PI / 2; car.add(vit); }
    // calandre chromée à barreaux verticaux
    car.add(boite(1.16, 0.34, 0.05, M.noir, 0, 0.63, 2.46));
    for (const [w, h, x, y] of [[1.2, 0.03, 0, 0.8], [1.2, 0.03, 0, 0.46], [0.03, 0.36, -0.6, 0.63], [0.03, 0.36, 0.6, 0.63]]) car.add(boite(w, h, 0.03, M.chrome, x, y, 2.48));
    for (let k = 0; k < 11; k++) car.add(boite(0.012, 0.3, 0.02, M.chrome, -0.5 + k * 0.1, 0.63, 2.475));
    // quatre phares carrés (un seul s'allume encore faiblement) et clignotants
    const phOn = new THREE.MeshStandardMaterial({ color: '#fff4cf', emissive: '#ffe9b0', emissiveIntensity: 0.6, roughness: 0.1 });
    for (const s of [-1, 1]) for (const dx of [0.66, 0.86]) {
      car.add(boite(0.2, 0.16, 0.03, M.chrome, s * dx, 0.66, 2.465));
      car.add(boite(0.16, 0.12, 0.02, s < 0 && dx === 0.66 ? phOn : M.verre, s * dx, 0.66, 2.485));
    }
    for (const s of [-1, 1]) car.add(boite(0.3, 0.06, 0.03, obj({ color: '#c97a1e', roughness: 0.25, emissive: '#3a1c00' }), s * 0.76, 0.5, 2.47));
    // pare-chocs chromé, plaque vierge
    car.add(mesh(new RoundedBoxGeometry(2.04, 0.15, 0.18, 2, 0.05), M.chrome, 0, 0.37, 2.55));
    car.add(boite(0.36, 0.13, 0.01, obj({ color: '#e8e6dc', roughness: 0.5 }), 0, 0.37, 2.64));
    // roues avant dans leurs passages de roue
    for (const s of [-1, 1]) {
      const pr = mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.02, 28), M.noir, s * 0.982, 0.36, 1.45); pr.rotation.z = Math.PI / 2; car.add(pr);   // passage de roue
      const ro = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.23, 28), M.pneu, s * 0.9, 0.36, 1.45); ro.rotation.z = Math.PI / 2; car.add(ro);
      const ej = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 24), M.chrome, s * 1.02, 0.36, 1.45); ej.rotation.z = Math.PI / 2; car.add(ej);
    }
    // la voiture plonge du plafond, capot vers le bas
    const g = new THREE.Group(); g.add(car); car.rotation.set(0.68, 0, 0.07); car.position.y = H - 0.45;
    g.rotation.y = -0.5;
    // trou dans le faux plafond, dalles qui pendent, débris sur la moquette
    const trou = mesh(new THREE.PlaneGeometry(4.2, 3.4).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: T.trou, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 0, H - 0.012, 0.6); g.add(trou);
    for (const [x, z, a, b] of [[1.5, -0.4, 0.9, 0.3], [-1.4, 1.5, -0.7, 0.5], [0.4, 2.1, 0.4, -0.8]]) { const d = boite(0.6, 0.015, 0.6, M.dalleCassee, x, H - 0.25, z); d.rotation.set(a, b, a * 0.5); g.add(d); }
    for (let k = 0; k < 14; k++) { const d = boite(0.08 + r() * 0.25, 0.015, 0.06 + r() * 0.2, M.dalleCassee, (r() - 0.5) * 3.2, 0.008, (r() - 0.5) * 3 + 0.8); d.rotation.y = r() * 3; d.rotation.x = (r() - 0.5) * 0.2; g.add(d); }
    poser(g, p.x, p.z);
    D.voiture = { g, at: new V3(p.x, 1.2, p.z + 0.4) };
    nv.ajouterObstacle({ x0: p.x - 1.6, x1: p.x + 1.4, z0: p.z - 0.9, z1: p.z + 2.1, y0: 0.85, y1: H });
  } }

  /* ---------- pistolet à portail (objet-portail), dans la zone noire ---------- */
  { const p = pt('pistolet'); if (p) {
    const g = new THREE.Group(), k = new THREE.Group(); g.add(k);
    const blanc = obj({ color: '#dcdcd4', roughness: 0.35, envMap, envMapIntensity: 0.4 });
    const vert = new THREE.MeshStandardMaterial({ color: '#7dff4a', emissive: '#5bff2a', emissiveIntensity: 1.6, roughness: 0.2 });
    k.add(new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.1, 0.11, 3, 0.03), blanc));
    const crosse = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.14, 0.06, 2, 0.02), obj({ color: '#3a3b3e', roughness: 0.6 })); crosse.position.set(-0.07, -0.1, 0); crosse.rotation.z = 0.35; k.add(crosse);
    const canon = mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 20), M.chromeSombre, 0.18, 0, 0); canon.rotation.z = Math.PI / 2; k.add(canon);
    const bout = mesh(new THREE.CircleGeometry(0.038, 20), vert, 0.221, 0, 0); bout.rotation.y = Math.PI / 2; k.add(bout);
    const fiole = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 16), M.verre, 0.0, 0.085, 0); fiole.rotation.z = Math.PI / 2; k.add(fiole);
    const liquide = mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.14, 14), vert, 0.0, 0.085, 0); liquide.rotation.z = Math.PI / 2; k.add(liquide);
    for (const s of [-1, 1]) k.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.02, 10), M.chrome, -0.09, 0.06, s * 0.035));
    k.rotation.set(Math.PI / 2 - 0.15, 0, 0.1); k.position.y = 0.06; k.scale.setScalar(1.25);
    const light = new THREE.PointLight('#7dff4a', 1.1, 3.2, 2); light.position.y = 0.3; g.add(light);
    g.rotation.y = p.face || 0; poser(g, p.x, p.z);
    D.pistolet = { g, light, vert, at: new V3(p.x, 0.5, p.z) };
  } }

  /* ---------- poudrier (objet à collectionner venu de Totally Spies) ---------- */
  {
    const g = new THREE.Group(), k = new THREE.Group(); k.scale.setScalar(1.7); g.add(k);
    const rose = obj({ color: '#e8549f', metalness: 0.6, roughness: 0.3, envMap, envMapIntensity: 0.7 });
    k.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.016, 28), rose, 0, 0.008, 0));
    const cv = new THREE.Group(); cv.position.set(0, 0.016, -0.06); k.add(cv);
    cv.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.008, 28), rose, 0, 0.004, 0.06));
    const miroir = mesh(new THREE.CircleGeometry(0.05, 28).rotateX(-Math.PI / 2), obj({ color: '#dfefff', metalness: 1, roughness: 0.04, envMap, envMapIntensity: 1.2 }), 0, -0.001, 0.06); miroir.rotation.x = Math.PI; cv.add(miroir);
    cv.rotation.x = -1.25;
    k.add(mesh(new THREE.CircleGeometry(0.05, 24).rotateX(-Math.PI / 2), obj({ color: '#58f0b8', roughness: 0.3, emissive: '#1d6b4f', emissiveIntensity: 0.6 }), 0, 0.0165, 0));
    const lueur = new THREE.PointLight('#ff8ad0', 0.5, 2.2, 2); lueur.position.y = 0.35; g.add(lueur);
    g.rotation.y = 0.7; poser(g, 100.6, 43.1);
    D.poudrier = { g, lueur, at: new V3(100.6, 0.4, 43.1), x: 100.6, z: 43.1 };
  }

  /* ---------- repères discrets au-dessus des points ---------- */
  const texTodo = T.repere(false), texFait = T.repere(true);
  function repere(x, y, z){ const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texTodo, transparent: true, depthWrite: false, opacity: 0.85, fog: true })); s.scale.setScalar(0.34); s.position.y = y; const g = new THREE.Group(); g.add(s); poser(g, x, z); g.userData.sprite = s; return g; }
  const marquer = (g, fait) => { g.userData.sprite.material.map = fait ? texFait : texTodo; g.userData.sprite.material.needsUpdate = true; };

  /* ---------- allumer / éteindre ---------- */
  const COUL = { jour: '#fff2d2', aurore: '#ffd9a0', nuit: '#f6ecd0' };
  const FORCE = { jour: 1, aurore: 0.92, nuit: 0.5 };
  function lumiere(on, amb = 'jour'){
    const f = on ? FORCE[amb] : 0;
    U.uLum.value = f; U.uAmb.value = on ? 0.02 : 0.0006; U.uCol.value.set(COUL[amb]);
    matDalle.color.setScalar(on ? (amb === 'nuit' ? 1.15 : 1.8) : 0.05);
    for (const m of envMats) m.envMapIntensity = (m.userData.env ??= m.envMapIntensity) * (on ? f : 0.02);
    return f;
  }

  return { U, M, murs, sol, plafond, neon, D, majImages, suivre, majFeux, repere, marquer, lumiere, solA, ESC, poser, matDalle };
}
