/* Matériaux : couleurs saturées, surfaces brillantes et liseré lumineux (rim light) comme dans les jeux récents */
import * as THREE from 'three';
import { T } from './textures.js';

/** liseré lumineux sur les bords des objets (couleur réglée par l'ambiance) */
export const rimU = { c: { value: new THREE.Color('#d8ebff') }, k: { value: 0.32 } };
export function addRim(m, k = 1, pw = 2.5){
  m.onBeforeCompile = sh => {
    sh.uniforms.uRimC = rimU.c; sh.uniforms.uRimK = rimU.k;
    sh.fragmentShader = 'uniform vec3 uRimC; uniform float uRimK;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), ${pw.toFixed(2)}); totalEmissiveRadiance += uRimC * fr * uRimK * ${k.toFixed(2)}; }`);
  };
  m.customProgramCacheKey = () => 'rim' + k + pw;
  return m;
}

export const M = {};
const std = o => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.7 }, o));
const rep = (t, x, y) => { const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };

export function buildMaterials(){
  M.ground = std({ map: T.grass, vertexColors: true, roughness: 0.9 });
  M.beach = std({ map: T.sand, vertexColors: true, roughness: 0.95 });
  M.cliff = std({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
  M.stone = addRim(std({ map: T.stone, roughness: 0.8 }), 0.5);
  M.brick = addRim(std({ map: T.brick, roughness: 0.55 }), 0.6);
  M.q = addRim(std({ map: T.q, roughness: 0.35, metalness: 0.15, emissive: '#5a3500', emissiveIntensity: 0.25 }), 0.8);
  M.qUsed = std({ map: T.qUsed, roughness: 0.7 });
  M.hidden = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false });
  M.pipe = addRim(new THREE.MeshPhysicalMaterial({ color: '#2fbf4a', roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.2 }), 0.7);
  M.pipeIn = std({ color: '#0c3a14', roughness: 1 });
  M.capPink = addRim(new THREE.MeshPhysicalMaterial({ color: '#ff5fa2', roughness: 0.35, clearcoat: 0.6 }), 0.8);
  M.capTeal = addRim(new THREE.MeshPhysicalMaterial({ color: '#2ec4c9', roughness: 0.35, clearcoat: 0.6 }), 0.8);
  M.capOrange = addRim(new THREE.MeshPhysicalMaterial({ color: '#ff9a2e', roughness: 0.35, clearcoat: 0.6 }), 0.8);
  M.spot = std({ color: '#fff8ee', roughness: 0.5 });
  M.stem = addRim(std({ color: '#f7e8cf', roughness: 0.6 }), 0.5);
  M.castle = addRim(std({ map: T.castle, roughness: 0.85 }), 0.35);
  M.roof = addRim(std({ map: T.roof, roughness: 0.5 }), 0.5);
  M.gold = new THREE.MeshStandardMaterial({ color: '#ffcf3a', metalness: 0.9, roughness: 0.25, emissive: '#7a4a00', emissiveIntensity: 0.6 });
  M.coin = new THREE.MeshStandardMaterial({ color: '#ffd23a', metalness: 0.85, roughness: 0.22, emissive: '#c07a00', emissiveIntensity: 0.9 });
  M.wood = std({ map: T.wood, roughness: 0.8 });
  M.trunk = std({ color: '#9a6a3c', roughness: 0.9 });
  M.leaf = addRim(std({ color: '#3fbf4f', roughness: 0.6 }), 0.8, 2);
  M.leaf2 = addRim(std({ color: '#66d65a', roughness: 0.6 }), 0.8, 2);
  M.cloud = addRim(std({ color: '#ffffff', roughness: 0.95, emissive: '#cfe0ff', emissiveIntensity: 0.12 }), 1.2, 1.6);
  M.water = new THREE.MeshPhysicalMaterial({ color: '#4fc6ff', roughness: 0.08, transmission: 0, transparent: true, opacity: 0.78, clearcoat: 1 });
  M.white = std({ color: '#ffffff', roughness: 0.5 });
  M.ink = std({ color: '#2a2233', roughness: 0.6 });
  M.red = addRim(std({ color: '#e8383f', roughness: 0.45 }), 0.6);
  M.blue = std({ color: '#3f7cff', roughness: 0.45 });
  M.starPad = std({ map: T.starPad, roughness: 0.4, emissive: '#ffd23a', emissiveMap: T.starPad, emissiveIntensity: 0.25 });
  M.flowers = ['#ff5a7a', '#ffd23a', '#ffffff', '#b98bff', '#ff8a3a'].map(c => std({ color: c, roughness: 0.6, emissive: c, emissiveIntensity: 0.08 }));
  M.rep = rep;
}
