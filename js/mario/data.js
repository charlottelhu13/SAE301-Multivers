/* Chargement du contenu de l'univers : points, anecdotes, lunes, pouvoirs, liens entre univers */
export const DATA = await fetch(new URL('../../data/mario.json', import.meta.url)).then(r => {
  if (!r.ok) throw new Error('data/mario.json introuvable (' + r.status + ')');
  return r.json();
});
