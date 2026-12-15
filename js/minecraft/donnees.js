/* Multivers Escape · Minecraft — données de l'univers
   Charge data/minecraft.json (anecdotes, points d'intérêt, liens vers les autres univers, objets, sources).
   Mêmes données que sql/minecraft-donnees-test.sql : quand CONFIG.api est branché, elles viennent de l'API. */

export const DATA = await fetch(new URL('../../data/minecraft.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('data/minecraft.json introuvable'); return r.json(); });
