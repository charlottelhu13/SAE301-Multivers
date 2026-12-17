/* Fin de parcours (RG03 « Terminer ») : statistiques, profil multivers, progression finale en %, carte PNG à télécharger, nouveau parcours.
   Commun au hall et aux univers. Si une API est configurée, le parcours terminé lui est envoyé
   (POST /parcours/{id}/terminer) et la comparaison avec les autres visiteurs vient de GET /stats/entrees. */
import { NOMS, COULEURS, OBJETS, lire as lireInventaire, compte, icone } from './inventaire.js';
import { lireStats, viderStats } from './stats.js';
import { toutLeMultivers } from './extras.js';

const PKEY = 'multivers-parcours';
const UNIVERS = ['minecraft', 'mario', 'rick-morty', 'backrooms', 'stranger-things', 'totally-spies'];
const POLICE = '"Fredoka", "Segoe UI", system-ui, sans-serif';
const lireJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch (e) { return d; } };

/* ---------- statistiques ---------- */
export function statsParcours(){
  const p = lireJSON(PKEY, {}) || {}, pr = lireJSON('multivers-hall', {}) || {}, s = lireStats(), inv = lireInventaire(), c = compte(inv);
  const r = Object.values(p.reactions || {});
  const notes = Object.entries(p.avis || {}).filter(([, a]) => a && a.note).map(([slug, a]) => ({ slug, note: +a.note }));
  const fin = p.fin || Date.now();
  return {
    id: p.id || null, entree: UNIVERS.includes(p.entree) ? p.entree : null,
    visites: (p.visites || []).filter(v => UNIVERS.includes(v)),
    mode: p.mode || pr.mode || 'guide', densite: p.densite || pr.densite || 'essentiel',
    anecdotes: (p.decouvertes || []).length,
    reactions: { nul: r.filter(x => x === 'nul').length, bien: r.filter(x => x === 'bien').length, incroyable: r.filter(x => x === 'incroyable').length },
    notes, moyenne: notes.length ? notes.reduce((a, n) => a + n.note, 0) / notes.length : null,
    avis: Object.values(p.avis || {}).filter(a => a && a.texte).length,
    objets: c.n, objetsTotal: c.total, trouves: Object.keys(inv.objets || {}),
    duree: Math.max(0, fin - (p.debut || fin)),
    distance: Math.round(s.distance || 0), sauts: s.sauts || 0, peche: s.peche || 0, minerais: s.minerais || 0, portails: s.portails || 0, lunes: s.lunes || 0, pieces: s.pieces || 0, gaufres: s.gaufres || 0, frayeurs: s.frayeurs || 0, nether: s.nether || 0,
    date: new Date(fin)
  };
}

/* ---------- profil multivers : le trait dominant du parcours ---------- */
export const PROFILS = {
  aventurier: { titre: 'Aventurier·ère du multivers', texte: 'Tu passes d’un monde à l’autre sans t’arrêter : pour toi, le voyage compte plus que la destination.', c: '#3aa0ff' },
  curieux: { titre: 'Curieux·se insatiable', texte: 'Aucune anecdote ne t’échappe : tu fouilles chaque recoin pour tout savoir.', c: '#a78bfa' },
  collectionneur: { titre: 'Collectionneur·se d’objets perdus', texte: 'Tu as l’œil pour les détails : les objets égarés entre les mondes finissent dans ton sac.', c: '#f5a524' },
  critique: { titre: 'Critique des mondes', texte: 'Tu donnes ton avis sur tout : grâce à toi, le multivers s’améliore pour les prochains visiteurs.', c: '#ff6f9f' },
  pecheur: { titre: 'Pêcheur·se des nuages', texte: 'Tu prends le temps de profiter : une canne, un lac qui flotte, et le multivers peut bien attendre.', c: '#38c6ff' },
  promeneur: { titre: 'Promeneur·se tranquille', texte: 'Tu explores à ton rythme : ton aventure dans le multivers ne fait que commencer.', c: '#6cc24a' }
};
export function profil(st){
  const sc = {
    aventurier: Math.max(0, st.visites.length - 1) * 3 + st.distance / 300 + Math.max(0, st.portails - 1),
    curieux: st.anecdotes * 2 + st.reactions.incroyable,
    collectionneur: st.objets * 3.5 + st.lunes * 0.8,
    critique: st.notes.length * 3 + st.avis * 2 + (st.reactions.nul + st.reactions.bien + st.reactions.incroyable) * 0.6,
    pecheur: Math.min(st.peche, 4) * 2.2
  };
  let id = 'promeneur', best = 4; // sous ce score : parcours trop court pour un trait marqué
  for (const [k, v] of Object.entries(sc)) if (v > best) { best = v; id = k; }
  return { id, ...PROFILS[id] };
}

/* ---------- fin et nouveau parcours ---------- */
export function terminerParcours(api){
  const p = lireJSON(PKEY, null) || { id: 'local-' + Math.random().toString(36).slice(2, 10), entree: null, visites: [], reactions: {}, decouvertes: [], avis: {}, debut: Date.now() };
  p.fin = Date.now();
  try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {}
  const st = statsParcours();
  p.statut = 'termine'; p.profil = profil(st).id;
  try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {}
  if (api && p.id) fetch(`${api}/parcours/${encodeURIComponent(p.id)}/terminer`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ profil: p.profil, stats: { ...st, date: undefined } }) }).catch(() => {});
  return p;
}
export function recommencer(urlHall){
  for (const k of [PKEY, 'multivers-inventaire']) try { localStorage.removeItem(k); } catch (e) {}
  viderStats();
  location.href = urlHall;
}
async function comparaison(api, st){
  if (!api || !st.entree) return null;
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 1500);
    const r = await fetch(`${api}/stats/entrees`, { signal: ctl.signal }); clearTimeout(t);
    const d = await r.json(), n = d.parUnivers && d.parUnivers[st.entree];
    return d.total && n ? Math.round(n / d.total * 100) : null;
  } catch (e) { return null; }
}

/* ---------- la carte (1080 × 1350, format portrait des réseaux sociaux) ---------- */
const fmtDuree = ms => { const m = Math.round(ms / 60000); return m < 1 ? '< 1 min' : m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
const fmtNb = n => n.toLocaleString('fr-FR');
function lignes(ctx, txt, larg){
  const mots = txt.split(' '), out = []; let l = '';
  for (const m of mots) { const t = l ? l + ' ' + m : m; if (ctx.measureText(t).width > larg && l) { out.push(l); l = m; } else l = t; }
  if (l) out.push(l); return out;
}
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function imageSvg(svg){
  return new Promise(res => {
    const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null);
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  });
}

export async function dessinerCarte(st, prof, perso, pct, prog = null){
  try { await document.fonts.ready; } catch (e) {}
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'), F = (t, w = 600) => `${w} ${t}px ${POLICE}`;
  // ciel et nuages
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#4aa8f0'); g.addColorStop(0.55, '#9fd6ff'); g.addColorStop(1, '#e6f6ff');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,.55)';
  for (const [cx, cy, s] of [[120, 1300, 1.4], [930, 1270, 1.2], [560, 1345, 1]]) for (const [dx, dy, r] of [[0, 0, 60], [55, -18, 48], [-55, -8, 42], [100, 6, 36]]) { x.beginPath(); x.arc(cx + dx * s, cy + dy * s, r * s, 0, 7); x.fill(); }
  // en-tête
  x.fillStyle = '#fff'; x.font = F(34, 700); x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,40,90,.35)'; x.shadowBlur = 8;
  if ('letterSpacing' in x) x.letterSpacing = '6px';
  x.fillText('MULTIVERS ESCAPE', 60, 70); if ('letterSpacing' in x) x.letterSpacing = '0px';
  x.font = F(24, 500); x.textAlign = 'right'; x.fillText(st.date.toLocaleDateString('fr-FR'), W - 60, 70); x.textAlign = 'left'; x.shadowBlur = 0;
  // panneau
  rr(x, 50, 120, W - 100, 1170, 40); x.fillStyle = 'rgba(10,36,76,.78)'; x.fill(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.45)'; x.stroke();
  x.fillStyle = 'rgba(255,255,255,.8)'; x.font = F(24, 500); x.fillText('Mon profil multivers', 100, 175);
  // personnage
  const halo = x.createRadialGradient(270, 450, 20, 270, 450, 230); halo.addColorStop(0, prof.c + 'cc'); halo.addColorStop(1, prof.c + '00');
  x.fillStyle = halo; x.fillRect(60, 200, 420, 460);
  try { const img = perso && perso(380, 440); if (img) x.drawImage(img, 80, 210, 380, 440); } catch (e) {}
  // profil
  x.fillStyle = prof.c; rr(x, 500, 230, 10, 150, 5); x.fill();
  x.fillStyle = '#fff'; x.font = F(54, 700); let y = 262;
  for (const l of lignes(x, prof.titre, 500)) { x.fillText(l, 530, y); y += 62; }
  x.font = F(26, 400); x.fillStyle = 'rgba(255,255,255,.9)'; y += 14;
  for (const l of lignes(x, prof.texte, 480)) { x.fillText(l, 530, y); y += 36; }
  // pastilles mode / densité / entrée
  y += 20; let px = 530;
  const pastille = (t, c) => { x.font = F(22, 600); const w = x.measureText(t).width + 32; if (px + w > W - 90) { px = 530; y += 50; } rr(x, px, y - 20, w, 40, 20); x.fillStyle = c; x.fill(); x.fillStyle = '#0c2a52'; x.fillText(t, px + 16, y + 1); px += w + 10; };
  pastille(st.mode === 'exploration' ? 'Mode exploration' : 'Mode guidé', '#ffffff');
  pastille(st.densite === 'riche' ? 'Beaucoup d’anecdotes' : 'Peu d’anecdotes', '#ffffff');
  if (st.entree) pastille('Entrée : ' + NOMS[st.entree], COULEURS[st.entree]);
  // carte du parcours : univers dans l'ordre de visite
  x.fillStyle = '#fff'; x.font = F(30, 700); x.fillText('Mon parcours', 100, 700);
  // progression finale (même calcul que la barre du hall : tout le multivers, 100 % = parcours « platine »)
  if (prog) {
    const bx = 600, bw = 250, by = 700;
    x.font = F(22, 600); x.fillStyle = 'rgba(255,255,255,.85)'; x.textAlign = 'right'; x.fillText('Progression finale', bx - 16, by + 1); x.textAlign = 'left';
    rr(x, bx, by - 12, bw, 24, 12); x.fillStyle = 'rgba(255,255,255,.18)'; x.fill(); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.5)'; x.stroke();
    if (prog.pct > 0) { rr(x, bx, by - 12, Math.max(24, bw * prog.pct / 100), 24, 12); x.fillStyle = '#ffe066'; x.fill(); }
    x.font = F(36, 700); x.fillStyle = '#fff'; x.fillText(prog.pct + ' %', bx + bw + 16, by + 2);
  }
  const ordre = [...st.visites, ...UNIVERS.filter(u => !st.visites.includes(u))], sx = 160, pas = 152, cy = 818;
  x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.85)'; x.setLineDash([2, 14]); x.lineCap = 'round';
  if (st.visites.length > 1) { x.beginPath(); x.moveTo(sx, cy); x.lineTo(sx + pas * (st.visites.length - 1), cy); x.stroke(); }
  x.setLineDash([]);
  ordre.forEach((u, i) => {
    const vu = i < st.visites.length, cx = sx + i * pas;
    x.beginPath(); x.arc(cx, cy, 46, 0, 7); x.fillStyle = vu ? COULEURS[u] : 'rgba(255,255,255,.12)'; x.fill();
    x.lineWidth = 4; x.strokeStyle = vu ? '#fff' : 'rgba(255,255,255,.3)'; x.stroke();
    x.fillStyle = vu ? '#0c2a52' : 'rgba(255,255,255,.55)'; x.font = F(30, 700); x.textAlign = 'center'; x.fillText(vu ? String(i + 1) : '?', cx, cy + 2);
    x.font = F(19, 600); x.fillStyle = vu ? '#fff' : 'rgba(255,255,255,.5)'; x.fillText(NOMS[u], cx, cy + 74);
    if (u === st.entree) { x.font = F(17, 700); x.fillStyle = '#ffe066'; x.fillText('ENTRÉE', cx, cy - 64); }
    x.textAlign = 'left';
  });
  // toutes les statistiques
  const tuiles = [
    [st.visites.length + ' / 6', 'univers visités'], [fmtNb(st.anecdotes), 'anecdotes lues'], [st.objets + ' / ' + st.objetsTotal, 'objets trouvés'], [fmtDuree(st.duree), 'de visite'],
    [fmtNb(st.distance) + ' m', 'parcourus'], [fmtNb(st.sauts), 'sauts'], [fmtNb(st.peche), st.peche > 1 ? 'prises de pêche' : 'prise de pêche'], [st.moyenne ? st.moyenne.toFixed(1).replace('.', ',') + ' / 5' : '–', st.notes.length > 1 ? 'note moyenne' : 'note donnée']
  ];
  tuiles.forEach(([v, l], i) => {
    const tx = 100 + (i % 4) * 225, ty = 920 + Math.floor(i / 4) * 122;
    rr(x, tx, ty, 205, 108, 22); x.fillStyle = 'rgba(255,255,255,.12)'; x.fill();
    x.fillStyle = '#fff'; x.font = F(v.length > 7 ? 32 : 38, 700); x.fillText(v, tx + 18, ty + 40);
    x.font = F(19, 500); x.fillStyle = 'rgba(255,255,255,.8)'; lignes(x, l, 175).slice(0, 2).forEach((t, k) => x.fillText(t, tx + 18, ty + 76 + k * 22));
  });
  // réactions et avis
  y = 1185; px = 100; x.font = F(22, 600); x.fillStyle = '#fff'; x.fillText('Réactions', px, y); px += x.measureText('Réactions').width + 18;
  for (const [t, n, c] of [['Nul', st.reactions.nul, '#ff8a8a'], ['Bien', st.reactions.bien, '#ffd36b'], ['Incroyable', st.reactions.incroyable, '#7ee0a1'], ['Avis écrits', st.avis, '#b9c7ff']]) {
    const s = `${t} ${n}`; x.font = F(21, 600); const w = x.measureText(s).width + 28; rr(x, px, y - 19, w, 38, 19); x.fillStyle = c; x.fill(); x.fillStyle = '#0c2a52'; x.fillText(s, px + 14, y + 1); px += w + 10;
  }
  // objets à collectionner
  x.font = F(22, 600); x.fillStyle = '#fff'; x.fillText('Objets', 100, 1250);
  const icones = await Promise.all(OBJETS.map(o => imageSvg(icone(o.id, 52))));
  OBJETS.forEach((o, i) => {
    const ix = 200 + i * 74; rr(x, ix, 1222, 58, 58, 12); x.fillStyle = 'rgba(255,255,255,.14)'; x.fill();
    const im = icones[i]; if (!im) return;
    x.globalAlpha = st.trouves.includes(o.id) ? 1 : 0.18; x.drawImage(im, ix + 5, 1227, 48, 48); x.globalAlpha = 1;
  });
  // trouvailles propres aux univers (lunes et pièces de Mario, minerais et voyages dans le Nether de Minecraft, gaufres et frayeurs de Stranger Things)
  const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
  const extras = [st.lunes && pl(st.lunes, 'lune'), st.pieces && pl(st.pieces, 'pièce'), st.minerais && pl(st.minerais, 'minerai'), st.gaufres && pl(st.gaufres, 'gaufre'), st.frayeurs && pl(st.frayeurs, 'frayeur'), st.nether && pl(st.nether, 'voyage') + ' dans le Nether'].filter(Boolean);
  if (extras.length) { // sur une ou deux lignes, à droite des objets
    x.font = F(21, 600); x.fillStyle = 'rgba(255,255,255,.85)'; x.textAlign = 'right';
    const lignes = []; let l = ''; for (const e of extras) { const t = l ? l + ' · ' + e : e; if (l && x.measureText(t).width > 320) { lignes.push(l); l = e; } else l = t; } lignes.push(l);
    lignes.slice(0, 2).forEach((t, i) => x.fillText(t, W - 100, lignes.length > 1 ? 1238 + i * 28 : 1250)); x.textAlign = 'left';
  }
  // pied de carte
  x.fillStyle = '#0c2a52'; x.font = F(24, 600); x.textAlign = 'center';
  x.fillText(pct != null && st.entree ? `${pct} % des visiteurs sont entrés comme toi par ${NOMS[st.entree]}` : 'Parcours anonyme · aucune donnée personnelle', W / 2, 1318);
  x.textAlign = 'left';
  return cv;
}

/* ---------- écran de fin (le style vient du CSS de chaque page : classes rc-…) ---------- */
export async function rendreRecap(el, { api, perso, recommencer: relancer }){
  const st = statsParcours(), prof = profil(st), prog = toutLeMultivers();
  el.innerHTML = `<h2 id="recapT" tabindex="-1">Parcours terminé !</h2>
    <p class="rc-lead">Ton profil : <b>${prof.titre}</b>. Voici ta carte avec toutes tes statistiques.</p>
    <div class="rc-prog"><span class="rc-prog-t">Progression finale</span><span class="pbar-l" role="progressbar" aria-label="Progression finale du parcours" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${prog.pct}" aria-valuetext="${prog.pct} % (${prog.fait} sur ${prog.total})"><i style="width:${prog.pct}%"></i></span><b>${prog.pct} %</b></div>
    <div class="rc-carte" aria-live="polite"><p class="rc-attente">Création de ta carte…</p></div>
    <div class="rc-actions"><a class="rc-btn rc-dl" download="profil-multivers.png" href="#" aria-disabled="true">Télécharger ma carte</a>
    <button type="button" class="rc-btn rc-re">Recommencer un parcours</button></div>`;
  el.querySelector('.rc-re').addEventListener('click', relancer);
  const dl = el.querySelector('.rc-dl');
  // aperçu en ligne (artifact Claude) : le lien direct est bloqué, on passe par la capacité « downloads » si elle existe
  let dlNs = null, blob = null;
  if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(n => { dlNs = n; }, () => {});
  dl.addEventListener('click', e => {
    if (dl.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
    if (dlNs && blob) { e.preventDefault(); dlNs.save({ filename: 'profil-multivers.png', data: blob }).catch(() => {}); }
  });
  const cv = await dessinerCarte(st, prof, perso, await comparaison(api, st), prog);
  const url = await new Promise(res => cv.toBlob(b => { blob = b; res(b ? URL.createObjectURL(b) : cv.toDataURL('image/png')); }, 'image/png'));
  const img = new Image(); img.src = url; img.className = 'rc-img';
  img.alt = `Carte de profil multivers : ${prof.titre}. Progression finale : ${prog.pct} %. ${st.visites.length} univers visités sur 6, ${st.anecdotes} anecdotes lues, ${st.objets} objets trouvés sur ${st.objetsTotal}, ${fmtDuree(st.duree)} de visite, ${st.distance} mètres parcourus, ${st.sauts} sauts.`;
  el.querySelector('.rc-carte').replaceChildren(img);
  dl.href = url; dl.setAttribute('aria-disabled', 'false');
  return { st, prof, prog };
}
