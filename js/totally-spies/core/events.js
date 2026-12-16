/* Bus d'événements : le jeu annonce ce qui se passe (diamant, gadget, contact, alarme…), l'interface écoute.
   Ainsi gameplay/ ne touche jamais au DOM et ui/ ne touche jamais à la 3D. */
const bus = new EventTarget();
export const on = (type, fn) => bus.addEventListener(type, e => fn(e.detail));
export const emit = (type, detail) => bus.dispatchEvent(new CustomEvent(type, { detail }));
