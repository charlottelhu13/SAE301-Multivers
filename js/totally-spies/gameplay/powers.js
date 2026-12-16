/* Capacités du Voyageur sur cette île : le double saut est toujours disponible (pour grimper sur les balcons,
   les notes de musique et le phare). Pas d'orbes de pouvoir ici, contrairement à d'autres univers. */
const TOUJOURS = ['ressort'];
export const hasPower = id => TOUJOURS.includes(id);
