<?php /* Modération des avis (A6, RG11) : liste filtrée, une carte par avis, formulaires de refus et de correction. */ ?>
<template id="tpl-section-avis">
  <section class="vue" aria-labelledby="titre-avis">
    <header class="vue-entete">
      <div>
        <h1 id="titre-avis">Modération des avis</h1>
        <p class="aide">Un avis n’apparaît dans le jeu qu’une fois validé. Un refus demande un motif (RG11).</p>
      </div>
    </header>
    <div class="outils verre">
      <div class="puces" role="group" aria-label="Statut" data-zone="statuts">
        <button class="puce" type="button" data-statut="en_attente" aria-pressed="true">En attente <b data-champ="en_attente"></b></button>
        <button class="puce" type="button" data-statut="valide" aria-pressed="false">Validés <b data-champ="valide"></b></button>
        <button class="puce" type="button" data-statut="refuse" aria-pressed="false">Refusés <b data-champ="refuse"></b></button>
        <button class="puce" type="button" data-statut="tous" aria-pressed="false">Tous</button>
      </div>
      <label class="filtre">Univers <select data-action="filtrer"><option value="">Tous</option></select></label>
    </div>
    <div class="liste-avis" data-zone="avis"></div>
    <p class="vide carte verre" data-zone="vide" hidden>Aucun avis ici. 🎉</p>
  </section>
</template>

<template id="tpl-avis">
  <article class="avis carte verre">
    <header>
      <span class="avis-univers"><i class="pastille-couleur" aria-hidden="true"></i><span data-champ="univers_nom"></span></span>
      <span class="etoiles" data-champ="etoiles"></span>
      <span class="etat" data-champ="statut" data-format="statut"></span>
    </header>
    <p class="avis-texte" data-champ="texte"></p>
    <p class="avis-sans-texte" data-si="sans_texte">Note seule, sans commentaire.</p>
    <p class="avis-meta"><span data-champ="pseudo_texte"></span> · <time data-champ="date_creation" data-format="date"></time></p>
    <p class="avis-moderation" data-si="modere">Modéré par <b data-champ="moderateur"></b> le <span data-champ="date_moderation" data-format="date"></span><span data-si="refuse"> · motif : <span data-champ="motif_refus"></span></span></p>
    <div class="boutons">
      <button class="btn petit valider" type="button" data-action="valider">Valider</button>
      <button class="btn petit danger" type="button" data-action="refuser">Refuser</button>
      <button class="btn petit fantome" type="button" data-action="corriger">Corriger</button>
      <button class="btn petit fantome" type="button" data-action="supprimer">Supprimer</button>
    </div>
  </article>
</template>

<template id="tpl-form-refus">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre">Refuser cet avis</h2>
    <p class="aide" data-champ="extrait"></p>
    <div class="champs">
      <div class="champ"><label for="f-motif">Motif du refus</label><input id="f-motif" name="motif_refus" required maxlength="255" list="motifs"><small class="erreur-champ"></small>
        <datalist id="motifs"><option value="Hors sujet"><option value="Propos insultants ou haineux"><option value="Données personnelles"><option value="Publicité ou spam"></datalist>
      </div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn danger" type="submit">Refuser</button></div>
  </form>
</template>

<template id="tpl-form-avis">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre">Corriger l’avis</h2>
    <p class="aide">Pour enlever une donnée personnelle ou une faute ; la note ne se modifie pas.</p>
    <div class="champs">
      <div class="champ"><label for="f-pseudo">Pseudo <span class="facultatif">(facultatif)</span></label><input id="f-pseudo" name="pseudo" maxlength="40"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-texte">Texte <span class="facultatif">(facultatif)</span></label><textarea id="f-texte" name="texte" maxlength="500" rows="4"></textarea><small class="erreur-champ"></small></div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
  </form>
</template>
