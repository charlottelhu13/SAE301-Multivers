/* Multivers Escape · Stranger Things — données de l'univers
   Charge data/stranger-things.json (anecdotes, points d'intérêt, liens vers les autres univers, objets, sources).
   Mêmes données que sql/stranger-things-donnees-test.sql : quand CONFIG.api est branché, elles viennent de l'API. */

export const DATA = await fetch(new URL('../../data/stranger-things.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('data/stranger-things.json introuvable'); return r.json(); });
