/* Chargement du contenu de l'univers : points, anecdotes, gadgets, contacts, liens entre univers */
export const DATA = await fetch(new URL('../../data/totally-spies.json', import.meta.url)).then(r => {
  if (!r.ok) throw new Error('data/totally-spies.json introuvable (' + r.status + ')');
  return r.json();
});
