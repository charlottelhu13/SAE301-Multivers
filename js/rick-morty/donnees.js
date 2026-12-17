/* Multivers Escape · Rick & Morty — données locales de la scène (points, anecdotes, liens du graphe, objets-portails)
   Avec CONFIG.api, la scène et les anecdotes viennent de l'API ; ce fichier sert alors de secours. */
export const DATA = await fetch(new URL('../../data/rick-morty.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('Données introuvables : data/rick-morty.json'); return r.json(); });
