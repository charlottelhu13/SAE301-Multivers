/* Moteur de rendu : WebGL, scène, caméra et post-traitement (halo lumineux façon Odyssey) */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { game } from './state.js';
import { prefs } from './store.js';

let composer = null, bloom = null;

/** étalonnage final « carte postale pastel » : couleurs franches, ombres éclaircies et légèrement bleutées, vignettage très léger */
const GRADE = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, 1.15);                                   // saturation
      c.rgb = c.rgb * 0.97 + vec3(0.02, 0.024, 0.034) * (1.0 - l);         // ombres un peu plus douces et bleutées
      c.rgb += vec3(0.025, 0.012, -0.01) * smoothstep(0.55, 1.0, l);        // hautes lumières un peu dorées
      vec2 d = vUv - 0.5; float v = smoothstep(0.85, 0.32, length(d * vec2(1.0, 0.85)));
      c.rgb *= mix(0.92, 1.0, v);                                           // vignettage doux
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 1.0), c.a);
    }`
};
export let maxAniso = 4;

/** Crée le renderer. Renvoie false si WebGL n'est pas disponible (la page affiche alors la version texte). */
export function initRenderer(){
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { return false; }
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.tabIndex = 0;
  renderer.domElement.setAttribute('aria-label', 'Scène 3D de l’univers Totally Spies. Utilise la liste des points (touche Tab) pour naviguer sans la souris.');
  document.body.prepend(renderer.domElement);
  maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1500);
  game.renderer = renderer; game.scene = scene; game.camera = camera;

  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.55, 0.86);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass(GRADE));

  addEventListener('resize', resize);
  applyQuality();
  return true;
}

function resize(){
  const { renderer, camera } = game;
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
}

/** Qualité « haute » : ombres douces, halo, pleine définition. « Économe » : rien de tout ça. */
export function applyQuality(){
  const hi = prefs.quality === 'haute', { renderer, scene } = game;
  renderer.setPixelRatio(Math.min(devicePixelRatio, hi ? 2 : 1));
  renderer.shadowMap.enabled = hi;
  composer.setPixelRatio(renderer.getPixelRatio());
  resize();
  scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.needsUpdate = true; }); });
}

export function setBloom(strength){ if (bloom) bloom.strength = strength; }

export function render(){
  if (prefs.quality === 'haute') composer.render();
  else game.renderer.render(game.scene, game.camera);
}
