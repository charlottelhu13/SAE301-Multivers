/* Personnage du multivers, commun au hall et aux univers : corps en peluche, écharpe, sac à dos, chapeau.
   La tenue (couleur, corps, sac, chapeau) vient de skins.js.
   D = outils de la page : { THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX } */
import { tenue as lireTenue } from './skins.js';

export function creerPerso(D, skin){
  const { THREE, mesh, texClone, addRim, RoundedBoxGeometry, TEX } = D, V3 = THREE.Vector3, t = lireTenue(skin);
  const g = new THREE.Group();
  const fz = texClone('fuzz', 3, 3), kn = texClone('knit', 14, 2), knT = texClone('knit', 2, 3), wv = texClone('weave', 2, 2);
  const plush = (c, o = {}) => addRim(new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0.85, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color('#ffffff'), bumpMap: fz, bumpScale: 0.5 }, o)));
  const toile = c => addRim(new THREE.MeshStandardMaterial({ color: c, map: wv, bumpMap: wv, bumpScale: 1.2, roughness: 0.9 }), 0.7);
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o));
  const metal = (c, r = 0.3) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.9, roughness: r });
  const brillant = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 });
  const lumiere = c => new THREE.MeshBasicMaterial({ color: c });

  const peau = plush(t.couleur);
  const blush = plush('#ffb3c3', { bumpMap: null });
  const scarf = plush(t.echarpe, { map: kn, bumpMap: kn, bumpScale: 1.6, sheenColor: new THREE.Color('#ffffff') });
  const scarfT = plush(t.echarpe, { map: knT, bumpMap: knT, bumpScale: 1.6, sheenColor: new THREE.Color('#ffffff') });
  const eyeM = brillant('#17202c'), shine = lumiere('#ffffff');
  const shoe = addRim(new THREE.MeshPhysicalMaterial({ color: '#253041', roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color('#8fa6c8') }), 0.6);
  const sole = std('#d8cfbd', { roughness: 0.8 });

  // corps : les proportions changent selon le choix
  const cube = t.corps === 'cube';
  const W = { rond: 1.2, grand: 0.92 }[t.corps] || 1, H = { rond: 0.84, grand: 1.22 }[t.corps] || 1;
  const body = mesh(cube ? new RoundedBoxGeometry(0.8, 1.22, 0.8, 3, 0.18) : new THREE.CapsuleGeometry(0.42, 0.5, 10, 28), peau, { y: 0.8 });
  body.scale.set(W, H, W);
  const headG = new THREE.Group(); headG.position.y = cube ? 1.6 : 0.95 + 0.67 * H;
  headG.add(mesh(cube ? new RoundedBoxGeometry(0.98, 0.84, 0.9, 3, 0.22) : new THREE.SphereGeometry(0.47, 40, 30), peau));
  const top = cube ? 0.42 : 0.47, ez = cube ? 0.45 : 0.42;
  for (const s of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(0.065, 20, 14), eyeM, { x: 0.16 * s, y: 0.06, z: ez, cast: false }); e.scale.y = 1.45; headG.add(e);
    headG.add(mesh(new THREE.SphereGeometry(0.019, 10, 8), shine, { x: 0.16 * s + 0.022, y: 0.11, z: ez + 0.054, cast: false }));
    const b = mesh(new THREE.SphereGeometry(0.075, 14, 10), blush, { x: 0.27 * s, y: -0.07, z: cube ? 0.44 : 0.37, cast: false }); b.scale.z = 0.4; headG.add(b);
  }

  // chapeau (dans le repère de la tête)
  // la feuille sur la tête : visible avec la « pousse » ; sinon gardée cachée (l'univers Mario la déploie pour planer)
  const feuille = (y) => {
    const s = new THREE.Group(); s.position.set(0.02, y, 0); s.rotation.z = 0.5;
    const L = 0.34, Wd = 0.09, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(L * 0.3, Wd * 1.6, L * 0.75, Wd * 1.2, L, 0); sh.bezierCurveTo(L * 0.75, -Wd * 1.2, L * 0.3, -Wd * 1.6, 0, 0);
    const lg = new THREE.ShapeGeometry(sh, 14), lp = lg.attributes.position, lu = lg.attributes.uv;
    for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y2 = lp.getY(i); lu.setXY(i, x / L, y2 / (Wd * 2.6) + 0.5); lp.setXYZ(i, x, (x / L) ** 2 * 0.06 + Math.abs(y2) * 0.35, y2); }
    lg.computeVertexNormals(); s.add(mesh(lg, new THREE.MeshStandardMaterial({ map: TEX.leaf1, side: THREE.DoubleSide, roughness: 0.55 }))); return s;
  };
  let sprout = null, sproutCache = false;
  const ch = t.chapeau;
  const dome = (r, y, m, sy = 1) => { const d = mesh(new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), m, { y }); d.scale.y = sy; return d; };
  if (ch === 'pousse') {
    headG.add(mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new V3(0, top - 0.05, 0), new V3(-0.03, top + 0.09, 0), new V3(0.02, top + 0.21, 0)), 8, 0.024, 6), std('#4fae3e')));
    sprout = feuille(top + 0.21);
  } else if (ch === 'casquette') {
    const c = '#1f8f9c', m = toile(c);
    headG.add(dome(cube ? 0.5 : 0.485, 0.14, m, 0.92));
    const brim = mesh(new RoundedBoxGeometry(0.52, 0.035, 0.36, 2, 0.015), toile(c), { y: 0.15, z: cube ? 0.56 : 0.52 }); brim.rotation.x = 0.12; headG.add(brim);
    headG.add(mesh(new THREE.SphereGeometry(0.04, 10, 8), toile(c), { y: top + 0.06 }));
  } else if (ch === 'bonnet') {
    const m = plush('#ff7a59', { map: knT, bumpMap: knT, bumpScale: 1.4 });
    headG.add(dome(cube ? 0.52 : 0.5, 0.1, m, 1.05));
    const band = mesh(new THREE.TorusGeometry(cube ? 0.5 : 0.475, 0.07, 12, 40), m, { y: 0.13 }); band.rotation.x = Math.PI / 2; headG.add(band);
    headG.add(mesh(new THREE.SphereGeometry(0.12, 16, 12), plush('#fff1e6'), { y: top + 0.17 }));
  } else if (ch === 'haut-de-forme') {
    const m = std('#2a2a34', { roughness: 0.5 });
    headG.add(mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.03, 32), m, { y: top - 0.02 }));
    headG.add(mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.46, 32), m, { y: top + 0.21 }));
    headG.add(mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.07, 32), std('#c0392b'), { y: top + 0.04, cast: false }));
  } else if (ch === 'couronne') {
    const m = metal('#f2c24b', 0.25);
    headG.add(mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.14, 28, 1, true), Object.assign(m.clone(), { side: THREE.DoubleSide }), { y: top + 0.02 }));
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; headG.add(mesh(new THREE.ConeGeometry(0.06, 0.15, 8), m, { x: Math.sin(a) * 0.29, y: top + 0.16, z: Math.cos(a) * 0.29 })); }
    headG.add(mesh(new THREE.SphereGeometry(0.045, 12, 8), brillant('#e8323c'), { y: top + 0.02, z: 0.3, cast: false }));
  } else if (ch === 'paille') {
    const m = toile('#e8c773');
    headG.add(mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.025, 36), m, { y: top - 0.07 }));
    headG.add(mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.22, 28), m, { y: top + 0.04 }));
    headG.add(mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.06, 28), std('#c0392b'), { y: top - 0.03, cast: false }));
  }
  if (!sprout) { sprout = feuille(top + 0.45); sprout.visible = false; sproutCache = true; }
  headG.add(sprout);

  // torse : écharpe, sac et bretelles suivent les proportions du corps
  const torse = new THREE.Group(); torse.position.y = 0.8; torse.scale.set(W, H, W);
  const ring = mesh(new THREE.TorusGeometry(0.36, 0.115, 18, 48), scarf, { y: 0.46 }); ring.rotation.x = Math.PI / 2; if (cube) ring.scale.set(1.14, 1.14, 1); torse.add(ring);
  const tail = new THREE.Group(); tail.position.set(0.14, 0.44, cube ? -0.4 : -0.34);
  tail.add(mesh(new RoundedBoxGeometry(0.2, 0.56, 0.07, 2, 0.03), scarfT, { y: -0.26 }));
  for (let k = 0; k < 4; k++) tail.add(mesh(new THREE.CylinderGeometry(0.013, 0.01, 0.09, 5), scarfT, { x: -0.07 + k * 0.047, y: -0.58, cast: false }));
  torse.add(tail);
  const zb = cube ? -0.08 : 0; // le cube est plus profond : le sac recule un peu
  const sac = new THREE.Group(); sac.position.z = zb; torse.add(sac);
  const bretelles = c => { const m = toile(c); for (const s of [-1, 1]) {
    const cv = new THREE.CatmullRomCurve3([new V3(0.17 * s, 0.15, -0.47), new V3(0.21 * s, 0.37, -0.38), new V3(0.27 * s, 0.51, 0), new V3(0.31 * s, 0.32, 0.29 - zb), new V3(0.335 * s, 0.06, 0.265 - zb)]);
    sac.add(mesh(new THREE.TubeGeometry(cv, 24, 0.028, 6), m, { cast: false })); } };
  const sacToile = (c1, c2, cs, w = 0.52, h = 0.56) => {
    const p = mesh(new RoundedBoxGeometry(w, h, 0.26, 3, 0.08), toile(c1), { y: 0.18, z: -0.42 });
    p.add(mesh(new RoundedBoxGeometry(w + 0.03, 0.22, 0.29, 3, 0.07), toile(c2), { y: h * 0.36, cast: false }));
    p.add(mesh(new RoundedBoxGeometry(w * 0.62, 0.2, 0.08, 2, 0.035), toile(c2), { y: -0.1, z: -0.15, cast: false }));
    p.add(mesh(new THREE.BoxGeometry(0.09, 0.065, 0.02), metal('#e8cf86'), { y: 0.12, z: -0.152, cast: false }));
    sac.add(p); bretelles(cs); return p;
  };
  switch (t.sac) {
    case 'aucun': break;
    case 'explorateur': {
      const p = sacToile('#8a5a3a', '#a8724a', '#6b4428');
      const roll = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.62, 18), plush('#3d6f8f', { map: knT, bumpMap: knT }), { y: 0.38 }); roll.rotation.z = Math.PI / 2; p.add(roll);
      for (const s of [-1, 1]) p.add(mesh(new THREE.TorusGeometry(0.125, 0.015, 6, 20), std('#4a3020'), { x: 0.18 * s, y: 0.38, cast: false })).children.at(-1).rotation.y = Math.PI / 2;
      break; }
    case 'fusee': {
      const al = metal('#d9dee6', 0.25), rouge = std('#e8483b', { roughness: 0.4 });
      sac.add(mesh(new RoundedBoxGeometry(0.4, 0.36, 0.08, 2, 0.03), std('#4a5568'), { y: 0.2, z: -0.4 }));
      for (const s of [-1, 1]) {
        sac.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 20), al, { x: 0.14 * s, y: 0.2, z: -0.52 }));
        sac.add(mesh(new THREE.ConeGeometry(0.12, 0.17, 20), rouge, { x: 0.14 * s, y: 0.535, z: -0.52 }));
        const fl = mesh(new THREE.ConeGeometry(0.075, 0.24, 14), lumiere('#ffa63d'), { x: 0.14 * s, y: -0.17, z: -0.52, cast: false }); fl.rotation.x = Math.PI; sac.add(fl);
      }
      bretelles('#4a5568'); break; }
    default: sacToile('#4e9a3a', '#6cbf4f', '#5aa843');
  }

  const fl = mesh(new THREE.SphereGeometry(0.16, 18, 12), shoe, { x: -0.19, y: 0.12, z: 0.04 }); fl.scale.set(1, 0.7, 1.35);
  const sl = mesh(new THREE.SphereGeometry(0.165, 16, 8), sole, { y: -0.07, cast: false }); sl.scale.set(1.02, 0.35, 1.02); fl.add(sl);
  const fr = fl.clone(); fr.position.x = 0.19;
  const model = new THREE.Group(); model.add(body, headG, torse, fl, fr);
  g.add(model);
  return { g, model, body, headG, tail, fl, fr, sprout, sproutCache };
}

// remplace le modèle du personnage existant par un nouveau (même groupe, même position, mêmes accessoires)
export function changerPerso(D, player, skin){
  const n = creerPerso(D, skin);
  player.model.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  n.model.rotation.y = player.model.rotation.y; player.g.remove(player.model); player.g.add(n.model);
  Object.assign(player, { model: n.model, body: n.body, headG: n.headG, tail: n.tail, fl: n.fl, fr: n.fr, sprout: n.sprout, sproutCache: n.sproutCache });
  return player;
}
