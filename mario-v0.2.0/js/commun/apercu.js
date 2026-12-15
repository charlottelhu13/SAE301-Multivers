/* Aperçu 3D du personnage dans la fenêtre « Mon personnage » : petite scène à part, le perso tourne sur lui-même.
   Indépendant du monde : aucun arbre ni mur ne peut le cacher. */
import { creerPerso } from './perso.js';

export function creerApercu(D, canvas, mouvementReduit = () => false){
  const { THREE } = D;
  let r = null, scene, cam, perso = null, rot = 0.5;
  function init(){
    try { r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { r = null; canvas.hidden = true; return; }
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight('#eaf6ff', '#8a9a7a', 1.6));
    const key = new THREE.DirectionalLight('#fff4e0', 2.4); key.position.set(3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight('#9fd8ff', 1.4); rim.position.set(-4, 3, -4); scene.add(rim);
    const sol = new THREE.Mesh(new THREE.CircleGeometry(0.9, 40), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.18 }));
    sol.rotation.x = -Math.PI / 2; sol.position.y = 0.005; scene.add(sol);
    cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 1.55, 5.4); cam.lookAt(0, 1.08, 0);
  }
  return {
    maj(skin){
      if (!r) init(); if (!r) return;
      if (perso) { perso.model.traverse(o => { if (o.geometry) o.geometry.dispose(); }); scene.remove(perso.g); }
      perso = creerPerso(D, skin); perso.model.rotation.y = rot; scene.add(perso.g);
    },
    rendre(dt){
      if (!r || !perso) return;
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      const pr = Math.min(devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) { r.setPixelRatio(pr); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      if (!mouvementReduit()) rot += dt * 0.7; // tourne doucement pour montrer le sac à dos
      perso.model.rotation.y = rot;
      r.render(scene, cam);
    },
    // image fixe pour la carte de fin (à dessiner tout de suite dans un canvas 2D)
    image(w, h){
      if (!r || !perso) return null;
      r.setPixelRatio(1); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      perso.model.rotation.y = 0.35; r.render(scene, cam); return canvas;
    },
    liberer(){ if (r) { r.dispose(); r.forceContextLoss(); r = null; } }
  };
}
