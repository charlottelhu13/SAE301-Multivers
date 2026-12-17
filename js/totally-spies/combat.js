/* Multivers Escape · Totally Spies — combats
   Arts martiaux avec combos (le joueur porte des gants de combat qui flottent près du corps) :
   - Poing (J · □) et pied (K · ○), garde (L · R1, maintenu). Les coups s'enchaînent si on appuie pendant le coup précédent.
   - Combos : P P P « Triple éclair » · P P K « Talon tournoyant » (tout autour) · K K « Double fouetté »
     · P K « Uppercut paillettes » (projette en l'air) · en l'air : K « Plongeon du talon » (onde de choc).
   - Garde : bloque les coups venus de face ; bloquer au dernier moment renvoie le sbire en arrière (parade).
   Sbires : patrouillent, foncent sur le joueur, préparent leur coup (un « ! » apparaît), frappent, encaissent, tombent K.O.
   Bulles « POW ! », « BAM ! »… et paillettes à chaque coup. */
import { creerHumain } from './pnj.js';

export const COMBOS = [
  { seq: 'PPP', nom: 'Triple éclair', deg: 2, recul: 7, portee: 2.1 },
  { seq: 'PPK', nom: 'Talon tournoyant', deg: 2, zone: 2.6, tourne: true, recul: 6, duree: 0.55 },
  { seq: 'KK', nom: 'Double fouetté', deg: 2, recul: 6, haut: 4, portee: 2.2 },
  { seq: 'PK', nom: 'Uppercut paillettes', deg: 2, haut: 8, recul: 2, poingHaut: true }
];
const BASE = { P: { duree: 0.28, a: 0.06, b: 0.16, portee: 1.7, deg: 1, recul: 2.6 }, K: { duree: 0.4, a: 0.11, b: 0.26, portee: 2.0, deg: 1, recul: 3.6 } };
const MOTS = ['POW !', 'BAM !', 'PAF !', 'WHAM !'];

export function creerCombat({ THREE, T, scene, monde, sons, hud, reduce }){
  const V3 = THREE.Vector3, ennemis = [], cibles = [];
  let attaque = null, file = null, chaine = '', chaineT = 0, compteur = 0, compteurT = 0, plongeon = false, garde = false, gardeDepuis = 0, poingCote = 1, piedCote = 1;
  const pose = { poing: 0, pied: 0, k: 0, tourne: 0, garde: false, haut: false };

  /* ---------- effets : bulles BD, paillettes, étoiles ---------- */
  const fx = [];
  function bulle(pos, mot){
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.bulles[mot] || T.bulles['POW !'], transparent: true, depthTest: false }));
    s.position.copy(pos); s.scale.set(0.1, 0.06, 1); s.renderOrder = 10; scene.add(s); fx.push({ s, t: 0, vie: 0.7, type: 'bulle' });
  }
  function paillettes(pos, n = 8, c = '#ffffff'){
    for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.paillette, color: c, transparent: true, depthWrite: false })); s.position.copy(pos); s.scale.setScalar(0.35); scene.add(s);
      fx.push({ s, t: 0, vie: 0.5 + Math.random() * 0.3, type: 'pail', v: new V3((Math.random() - 0.5) * 6, Math.random() * 5, (Math.random() - 0.5) * 6) }); }
  }
  function majFx(dt){
    for (let i = fx.length - 1; i >= 0; i--) {
      const f = fx[i]; f.t += dt; const k = f.t / f.vie;
      if (f.type === 'bulle') { const sc = Math.min(1, f.t * 8) * (1 - Math.max(0, k - 0.7) * 3); f.s.scale.set(1.6 * sc, 1.0 * sc, 1); f.s.position.y += dt * 0.6; }
      else { f.v.y -= 12 * dt; f.s.position.addScaledVector(f.v, dt); f.s.material.opacity = 1 - k; }
      if (k >= 1) { scene.remove(f.s); f.s.material.dispose(); fx.splice(i, 1); }
    }
  }

  /* ---------- sbires ---------- */
  const lookSbire = { sbire: true, haut: '#6a3fd0', bas: '#2a1638', chaussures: '#2a1638' };
  function spawn(points, zone){
    for (const [x, z, y = 0] of points) {
      const h = creerHumain(THREE, T, lookSbire); scene.add(h.g);
      const alerte = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.bulles['ZAP !'], transparent: true, depthTest: false })); alerte.scale.set(0.9, 0.56, 1); alerte.position.y = 2.4; alerte.visible = false; h.g.add(alerte);
      const etoiles = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.etoiles, transparent: true })); etoiles.scale.set(0.9, 0.45, 1); etoiles.position.y = 2.1; etoiles.visible = false; h.g.add(etoiles);
      const e = { h, alerte, etoiles, zone, pos: new V3(x, y, z), spawn: new V3(x, y, z), yaw: Math.random() * 6.28, vel: new V3(), vy: 0, pv: 4, etat: 'patrouille', t: 0, rech: 0, cible: null, v: 0 };
      h.g.position.copy(e.pos); ennemis.push(e);
    }
  }
  function vider(){ for (const e of ennemis) scene.remove(e.h.g); ennemis.length = 0; }
  const restants = zone => ennemis.filter(e => e.etat !== 'ko' && (!zone || e.zone === zone)).length;
  function toucher(e, deg, dir, recul, haut, mot){
    if (e.etat === 'ko') return;
    e.pv -= deg; e.vel.set(dir.x * recul, 0, dir.z * recul); if (haut) e.vy = haut;
    e.h.etat.touche = 1; e.alerte.visible = false; e.etoiles.visible = false;
    const tete = e.pos.clone(); tete.y += 1.7; bulle(tete, mot || MOTS[Math.floor(Math.random() * MOTS.length)]); paillettes(tete, 6, '#ffe05a');
    sons.impact(deg > 1 ? 1.3 : 1);
    if (e.pv <= 0) { e.etat = 'ko'; e.t = 0; e.h.etat.ko = 0.01; sons.ko(); bulle(tete.clone().add(new V3(0, 0.5, 0)), 'K.O. !'); }
    else { e.etat = 'touche'; e.t = 0; }
  }
  function etourdir(c, r){ let n = 0; for (const e of ennemis) if (e.etat !== 'ko' && e.pos.distanceTo(c) < r) { e.etat = 'etourdi'; e.t = 0; e.etoiles.visible = true; e.alerte.visible = false; n++; } return n; }
  // laser : premier sbire ou cible sur le rayon
  function laser(o, dir, max = 20){
    let best = null, bd = max;
    const test = (p, r, f) => { const v = p.clone().sub(o), t = v.dot(dir); if (t < 0 || t > bd) return; const d = v.addScaledVector(dir, -t).length(); if (d < r) { bd = t; best = f; } };
    for (const e of ennemis) if (e.etat !== 'ko') test(e.pos.clone().add(new V3(0, 1.1, 0)), 0.7, () => toucher(e, 1, dir, 3, 0, 'ZAP !'));
    for (const c of cibles) if (c.actif()) test(c.at, c.rayon, () => c.onHit(1, 'laser', dir));
    if (best) best();
    return o.clone().addScaledVector(dir, bd);
  }
  function heurter(pos, vit, dir){ for (const e of ennemis) if (e.etat !== 'ko' && e.pos.distanceTo(pos) < 2.2 && vit > 4) toucher(e, 2, dir, vit * 0.8, 4, 'BAM !'); }

  /* ---------- attaques du joueur ---------- */
  function lancer(type, P){
    if (type === 'K' && !P.onGround) { attaque = { type: 'K', nom: 'Plongeon du talon', t: 0, duree: 9, a: 0, b: 0, zone: 0, deg: 2, recul: 6, touches: new Set(), plongeon: true }; plongeon = true; chaine = ''; sons.coup(1.2); return; }
    chaine += type; chaineT = 0;
    let c = null; for (const k of COMBOS) if (chaine.endsWith(k.seq) && (!c || k.seq.length > c.seq.length)) c = k;
    const b = BASE[type];
    attaque = Object.assign({ type, t: 0, touches: new Set(), nom: null }, b, c || {}, c ? { nom: c.nom } : {});
    if (c) { attaque.duree = c.duree || b.duree * 1.35; attaque.b = attaque.duree * 0.7; chaine = ''; sons.combo(); }
    else if (chaine.length >= 3) chaine = chaine.slice(-2);
    if (type === 'P') poingCote = -poingCote; else piedCote = -piedCote;
    sons.coup(type === 'K' ? 1.1 : 0.9);
  }
  function frapper(type, P){
    if (attaque && !attaque.plongeon) { if (attaque.t > attaque.duree * 0.35) file = type; return; }
    if (attaque && attaque.plongeon) return;
    lancer(type, P);
  }
  function setGarde(v, t){ if (v && !garde) gardeDepuis = t; garde = v; }

  /* ---------- boucle ---------- */
  const tmp = new V3(), devant = new V3();
  function update(dt, t, P, ctx){
    const ev = [];
    chaineT += dt; if (chaineT > 0.8 && !attaque) chaine = '';
    compteurT -= dt; if (compteurT <= 0 && compteur) { compteur = 0; hud.combo(null, 0); }
    devant.set(Math.sin(P.facing), 0, Math.cos(P.facing));
    // attaque en cours
    pose.poing = 0; pose.pied = 0; pose.k = 0; pose.tourne = 0; pose.haut = false; pose.garde = garde && !attaque;
    if (attaque) {
      attaque.t += dt; const A = attaque, k = Math.min(1, A.t / A.duree);
      if (A.plongeon) { pose.pied = 1; pose.k = 0.8; if (P.onGround) { A.zone = 2.8; A.a = A.t; A.b = A.t + 0.05; A.duree = A.t + 0.25; A.plongeon = false; plongeon = false; paillettes(P.pos.clone().add(new V3(0, 0.3, 0)), 14, '#ff9ad5'); sons.impact(1.4); ev.push({ type: 'secousse' }); } }
      else {
        if (A.type === 'P') { pose.poing = poingCote > 0 ? 2 : 1; pose.k = Math.sin(k * Math.PI); pose.haut = !!A.poingHaut; } else { pose.pied = piedCote > 0 ? 2 : 1; pose.k = Math.sin(k * Math.PI); }
        if (A.tourne) pose.tourne = k * Math.PI * 2;
        if (A.t >= A.a && A.t <= A.b) {
          const cand = [];
          for (const e of ennemis) if (e.etat !== 'ko') cand.push({ p: e.pos, y: e.pos.y + 1, hit: (dir, mot) => toucher(e, A.deg, dir, A.recul, A.haut, mot), id: e });
          for (const c of cibles) if (c.actif()) cand.push({ p: c.at, y: c.at.y, hit: dir => c.onHit(A.deg, A.nom || A.type, dir), id: c, rayon: c.rayon });
          for (const c of cand) {
            if (A.touches.has(c.id)) continue;
            tmp.set(c.p.x - P.pos.x, 0, c.p.z - P.pos.z); const d = tmp.length(); const dy = Math.abs(c.y - (P.pos.y + 1));
            if (dy > 1.8) continue;
            const porte = A.zone ? d < A.zone + (c.rayon || 0) : (d < A.portee + (c.rayon || 0) && tmp.clone().normalize().dot(devant) > 0.3);
            if (!porte) continue;
            A.touches.add(c.id); c.hit(d > 0.01 ? tmp.normalize() : devant.clone());
            compteur++; compteurT = 1.4; hud.combo(A.nom, compteur);
          }
        }
        if (A.nom && A.t < dt * 1.5) hud.combo(A.nom, compteur);
      }
      if (attaque && !attaque.plongeon && attaque.t >= attaque.duree) { attaque = null; if (file) { const f = file; file = null; lancer(f, P); } }
    }
    // sbires
    for (let i = ennemis.length - 1; i >= 0; i--) {
      const e = ennemis[i];
      e.t += dt;
      const dx = P.pos.x - e.pos.x, dz = P.pos.z - e.pos.z, d = Math.hypot(dx, dz), dy = Math.abs(P.pos.y - e.pos.y);
      if (d > 70 && e.etat !== 'ko') { e.h.g.visible = false; continue; }
      e.h.g.visible = true;
      let vit = 0;
      if (e.etat === 'ko') { e.h.etat.ko = Math.min(1, e.t * 3); if (e.t > 1.6) { scene.remove(e.h.g); paillettes(e.pos.clone().add(new V3(0, 0.5, 0)), 10, '#c69bff'); ennemis.splice(i, 1); ev.push({ type: 'ko', zone: e.zone }); continue; } }
      else if (e.etat === 'etourdi') { e.etoiles.rotation += dt; if (e.t > 4) { e.etat = 'chasse'; e.etoiles.visible = false; } }
      else if (e.etat === 'touche') { if (e.t > 0.45) e.etat = 'chasse'; }
      else if (e.etat === 'prepare') {
        e.alerte.visible = true; e.h.etat.coup = Math.min(0.45, e.t) ; e.h.etat.cote = 1; e.yaw = Math.atan2(dx, dz);
        if (e.t > 0.5) {
          e.etat = 'frappe'; e.t = 0; e.alerte.visible = false; e.h.etat.coup = 0.5;
          tmp.set(Math.sin(e.yaw), 0, Math.cos(e.yaw));
          if (d < 1.9 && dy < 1.2 && ctx.vulnerable()) {
            const face = devant.dot(new V3(-dx / (d || 1), 0, -dz / (d || 1))) > 0.2;
            if (garde && face) { const parade = t - gardeDepuis < 0.3; sons.bloque(); if (parade) { e.vel.set(-dx / d * 6, 0, -dz / d * 6); e.etat = 'etourdi'; e.t = 2.6; e.etoiles.visible = true; bulle(e.pos.clone().add(new V3(0, 1.8, 0)), 'PAF !'); ev.push({ type: 'parade' }); } }
            else ev.push({ type: 'joueurTouche', deg: 1, dir: new V3(dx / (d || 1), 0, dz / (d || 1)) });
          }
        }
      }
      else if (e.etat === 'frappe') { e.h.etat.coup = Math.min(1, 0.5 + e.t * 2); if (e.t > 0.3) { e.etat = 'recup'; e.t = 0; e.h.etat.coup = 0; } }
      else if (e.etat === 'recup') { if (e.t > 0.9) e.etat = 'chasse'; }
      else if (e.etat === 'chasse') {
        if (d > 26 || dy > 4 || !ctx.chasser) { e.etat = 'patrouille'; }
        else { e.yaw = Math.atan2(dx, dz); if (d > 1.35) vit = 3.1; else if (e.t > 0.3) { e.etat = 'prepare'; e.t = 0; } }
      } else { // patrouille autour du point d'apparition
        if (d < 14 && dy < 3 && ctx.chasser) { e.etat = 'chasse'; e.t = 0; sons.alerte(); }
        else { if (!e.cible || e.pos.distanceTo(e.cible) < 0.5) e.cible = e.spawn.clone().add(new V3((Math.random() - 0.5) * 8, 0, (Math.random() - 0.5) * 8)); const cx = e.cible.x - e.pos.x, cz = e.cible.z - e.pos.z; e.yaw = Math.atan2(cx, cz); vit = 1.1; }
      }
      // déplacement, recul, gravité, collisions
      if (vit) { e.pos.x += Math.sin(e.yaw) * vit * dt; e.pos.z += Math.cos(e.yaw) * vit * dt; }
      e.pos.x += e.vel.x * dt; e.pos.z += e.vel.z * dt; e.vel.multiplyScalar(Math.max(0, 1 - dt * 6));
      for (const o of ennemis) if (o !== e && o.etat !== 'ko') { const sx = e.pos.x - o.pos.x, sz = e.pos.z - o.pos.z, sd = Math.hypot(sx, sz); if (sd < 0.8 && sd > 0.001) { e.pos.x += sx / sd * (0.8 - sd) * 0.5; e.pos.z += sz / sd * (0.8 - sd) * 0.5; } }
      monde.pousser(e.pos, 0.35, 1.7);
      const sol = monde.hauteurSol(e.pos.x, e.pos.z, e.pos.y + 0.1);
      e.vy -= 22 * dt; e.pos.y += e.vy * dt; if (e.pos.y <= sol) { e.pos.y = sol; e.vy = 0; }
      if (e.pos.y < -30 && e.spawn.y > -10) { e.pos.copy(e.spawn); e.vy = 0; }
      e.h.g.position.copy(e.pos); e.h.g.rotation.y = e.yaw; e.h.anim(dt, t, vit);
    }
    majFx(dt);
    return ev;
  }
  return { update, frapper, setGarde, pose, ennemis, cibles, spawn, vider, restants, etourdir, laser, heurter, bulle, paillettes, enAttaque: () => !!attaque, plongeon: () => plongeon };
}
