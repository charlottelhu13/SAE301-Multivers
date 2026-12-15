/* État global du jeu (ce qui est partagé entre modules) */
export const SLUG = 'mario';

export const game = {
  mode: 'loading',      // loading | play | dialog | cutscene | warp
  time: 0,
  coins: 0,
  scene: null, camera: null, renderer: null
};
