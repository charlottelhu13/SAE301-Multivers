<?php
/*
 * CRUD des univers, scènes, points, anecdotes et liens (A2 à A5).
 * - tpl-section-crud : la section commune (titre, filtre, recherche, bouton Ajouter, tableau) ;
 * - tpl-ligne-<ressource> : une ligne du tableau ; data-titre donne l'en-tête de la colonne, data-champ la donnée ;
 * - tpl-form-<ressource> : le formulaire ; les règles (required, maxlength, pattern, min, max) sont celles des modèles PHP,
 *   que l'API revérifie de toute façon (422 avec le champ fautif).
 */
?>
<template id="tpl-section-crud">
  <section class="vue">
    <header class="vue-entete">
      <div>
        <h1 data-champ="titre"></h1>
        <p class="aide" data-champ="aide"></p>
      </div>
      <button class="btn" type="button" data-action="ajouter">+ Ajouter</button>
    </header>
    <div class="outils verre">
      <label class="filtre" data-si="filtre">Univers
        <select data-action="filtrer"><option value="">Tous</option></select>
      </label>
      <label class="recherche">Rechercher
        <input type="search" data-action="rechercher" placeholder="nom, code, texte…">
      </label>
      <span class="compteur" data-champ="compteur"></span>
    </div>
    <div class="carte verre defilement">
      <table class="table-crud">
        <thead><tr data-zone="entetes"></tr></thead>
        <tbody data-zone="lignes"></tbody>
      </table>
      <p class="vide" data-zone="vide" hidden>Aucun élément.</p>
    </div>
  </section>
</template>

<!-- Lignes ------------------------------------------------------------------------------------------- -->
<template id="tpl-ligne-univers">
  <tr>
    <td data-titre="Univers"><i class="pastille-couleur" aria-hidden="true"></i><b data-champ="nom"></b><small class="code" data-champ="slug"></small></td>
    <td data-titre="Catégorie" data-champ="categorie"></td>
    <td data-titre="Profil" data-champ="trait_profil"></td>
    <td data-titre="Ordre" class="num" data-champ="ordre_portail"></td>
    <td data-titre="État"><span class="etat" data-champ="actif" data-format="actif"></span></td>
    <td data-titre="Scènes" class="num" data-champ="scenes"></td>
    <td data-titre="Anecdotes" class="num" data-champ="anecdotes"></td>
    <td data-titre="Visites" class="num" data-champ="visites"></td>
    <td data-titre="Note" class="num" data-champ="note_moyenne" data-format="note"></td>
  </tr>
</template>

<template id="tpl-ligne-scenes">
  <tr>
    <td data-titre="Univers" data-champ="univers" class="code"></td>
    <td data-titre="Titre"><b data-champ="titre"></b></td>
    <td data-titre="Description" data-champ="description" data-format="court"></td>
    <td data-titre="Points" class="num" data-champ="points"></td>
  </tr>
</template>

<template id="tpl-ligne-points">
  <tr>
    <td data-titre="Univers" data-champ="univers" class="code"></td>
    <td data-titre="Scène" data-champ="scene"></td>
    <td data-titre="Point"><b data-champ="libelle"></b><small class="code" data-champ="code"></small></td>
    <td data-titre="Type"><span class="etat" data-champ="type"></span></td>
    <td data-titre="Position" class="num" data-champ="position"></td>
    <td data-titre="Anecdotes" class="num" data-champ="anecdotes"></td>
  </tr>
</template>

<template id="tpl-ligne-anecdotes">
  <tr>
    <td data-titre="Univers" data-champ="univers" class="code"></td>
    <td data-titre="Anecdote"><b data-champ="titre"></b><small class="code" data-champ="code"></small></td>
    <td data-titre="Point" data-champ="point"></td>
    <td data-titre="Type" data-champ="type"></td>
    <td data-titre="Densité" data-champ="densite"></td>
    <td data-titre="Priorité" class="num" data-champ="priorite"></td>
    <td data-titre="Entrée" data-champ="entree" data-format="entree"></td>
    <td data-titre="État"><span class="etat" data-champ="actif" data-format="actif"></span></td>
    <td data-titre="Réactions" class="reactions" data-champ="reactions_texte"></td>
  </tr>
</template>

<template id="tpl-ligne-liens">
  <tr>
    <td data-titre="Lien"><b data-champ="source"></b> <span aria-label="vers">→</span> <b data-champ="cible"></b></td>
    <td data-titre="Objet-portail" data-champ="objet_nom"></td>
    <td data-titre="Poids admin" class="num" data-champ="poids_admin" data-format="poids"></td>
    <td data-titre="Passages" class="num" data-champ="passages"></td>
    <td data-titre="État"><span class="etat" data-champ="actif" data-format="actif"></span></td>
  </tr>
</template>

<!-- Formulaires -------------------------------------------------------------------------------------- -->
<template id="tpl-form-univers">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre" data-champ="titre"></h2>
    <div class="champs deux-colonnes">
      <div class="champ"><label for="f-nom">Nom</label><input id="f-nom" name="nom" required maxlength="80"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-slug">Slug (adresse)</label><input id="f-slug" name="slug" required maxlength="40" pattern="[a-z0-9]+(-[a-z0-9]+)*" aria-describedby="a-slug"><small class="aide" id="a-slug">minuscules, chiffres et tirets (ex. rick-morty)</small><small class="erreur-champ"></small></div>
      <div class="champ large"><label for="f-description">Description</label><textarea id="f-description" name="description" required maxlength="255" rows="2"></textarea><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-categorie">Catégorie</label><input id="f-categorie" name="categorie" required maxlength="40" placeholder="Jeu vidéo, Série…"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-trait">Trait du profil multivers</label><input id="f-trait" name="trait_profil" required maxlength="60" placeholder="Explorateur…"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-couleur">Couleur du portail</label><input id="f-couleur" name="couleur" type="color" required value="#7fd0ff"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-ordre">Ordre du portail</label><input id="f-ordre" name="ordre_portail" type="number" required min="1" max="255" step="1"><small class="erreur-champ"></small></div>
      <div class="champ large"><label for="f-image">Image du portail <span class="facultatif">(facultatif)</span></label><input id="f-image" name="image_portail" maxlength="255"><small class="erreur-champ"></small></div>
      <div class="champ large case"><input id="f-actif" name="actif" type="checkbox" checked><label for="f-actif">Actif : portail visible dans le hall (décocher plutôt que supprimer, RG08)</label></div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
  </form>
</template>

<template id="tpl-form-scenes">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre" data-champ="titre"></h2>
    <div class="champs">
      <div class="champ"><label for="f-univers">Univers</label><select id="f-univers" name="univers_id" required data-options="univers" data-type="entier"></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-titre">Titre</label><input id="f-titre" name="titre" required maxlength="120"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-description">Description</label><textarea id="f-description" name="description" required rows="4"></textarea><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-image">Image de fond <span class="facultatif">(facultatif)</span></label><input id="f-image" name="image_fond" maxlength="255"><small class="erreur-champ"></small></div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
  </form>
</template>

<template id="tpl-form-points">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre" data-champ="titre"></h2>
    <div class="champs deux-colonnes">
      <div class="champ large"><label for="f-scene">Scène</label><select id="f-scene" name="scene_id" required data-options="scenes" data-type="entier"></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-libelle">Libellé</label><input id="f-libelle" name="libelle" required maxlength="120"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-code">Code</label><input id="f-code" name="code" required maxlength="40" pattern="[a-z0-9]+(-[a-z0-9]+)*"><small class="aide">unique dans la scène (ex. fontaine)</small><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-type">Type</label><select id="f-type" name="type" required><option value="anecdote">Anecdote</option><option value="portail">Portail</option></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-alt">Texte alternatif</label><input id="f-alt" name="texte_alt" required maxlength="255"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-x">Position x</label><input id="f-x" name="pos_x" type="number" required step="0.01" min="-99999.99" max="99999.99" value="0"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-y">Position z (profondeur)</label><input id="f-y" name="pos_y" type="number" required step="0.01" min="-99999.99" max="99999.99" value="0"><small class="erreur-champ"></small></div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
  </form>
</template>

<template id="tpl-form-anecdotes">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre" data-champ="titre"></h2>
    <div class="champs deux-colonnes">
      <div class="champ large"><label for="f-point">Point interactif</label><select id="f-point" name="point_id" required data-options="points" data-type="entier"></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-titre">Titre</label><input id="f-titre" name="titre" required maxlength="160"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-code">Code</label><input id="f-code" name="code" required maxlength="40" pattern="[a-z0-9]+(-[a-z0-9]+)*"><small class="aide">unique (ex. mc-ghast)</small><small class="erreur-champ"></small></div>
      <div class="champ large"><label for="f-contenu">Contenu</label><textarea id="f-contenu" name="contenu" required rows="5"></textarea><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-type">Type</label><select id="f-type" name="type" required><option value="texte">Texte</option><option value="quiz">Quiz</option><option value="son">Son</option><option value="avant_apres">Avant / après</option><option value="objet">Objet</option></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-entree">Réservée à l’entrée par (RG09)</label><select id="f-entree" name="univers_entree_id" data-options="univers" data-vide="Toutes les entrées (commune)" data-type="entier"></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-densite">Densité (RG10)</label><select id="f-densite" name="densite" required><option value="essentiel">Essentiel (3 anecdotes)</option><option value="riche">Riche (5 anecdotes)</option></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-priorite">Priorité</label><input id="f-priorite" name="priorite" type="number" required min="0" max="255" step="1" value="1"><small class="aide">les plus petites passent en premier</small><small class="erreur-champ"></small></div>
      <div class="champ large"><label for="f-media">Média <span class="facultatif">(facultatif)</span></label><input id="f-media" name="media" maxlength="255" placeholder="audio/…, image…"><small class="erreur-champ"></small></div>
      <div class="champ large"><label for="f-donnees">Données d’interaction (JSON) <span class="facultatif">(facultatif)</span></label><textarea id="f-donnees" name="donnees_interaction" rows="4" data-type="json" spellcheck="false" placeholder='{"question": "…", "reponses": ["…", "…"], "bonne": 0}'></textarea><small class="erreur-champ"></small></div>
      <div class="champ large case"><input id="f-actif" name="actif" type="checkbox" checked><label for="f-actif">Active : montrée dans le jeu</label></div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
  </form>
</template>

<template id="tpl-form-liens">
  <form class="fenetre-contenu formulaire" novalidate>
    <h2 id="fenetre-titre" data-champ="titre"></h2>
    <div class="champs deux-colonnes">
      <div class="champ"><label for="f-source">Univers de départ</label><select id="f-source" name="source" required data-options="slugs" data-cle></select><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-cible">Univers d’arrivée</label><select id="f-cible" name="cible" required data-options="slugs" data-cle></select><small class="erreur-champ"></small></div>
      <div class="champ large"><label for="f-objet">Objet-portail</label><input id="f-objet" name="objet_nom" required maxlength="160"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-poids">Poids admin (0 à 1, RG05)</label><input id="f-poids" name="poids_admin" type="number" required min="0" max="1" step="0.05" value="0.5"><small class="erreur-champ"></small></div>
      <div class="champ"><label for="f-image">Image de l’objet <span class="facultatif">(facultatif)</span></label><input id="f-image" name="objet_image" maxlength="255"><small class="erreur-champ"></small></div>
      <div class="champ large case"><input id="f-actif" name="actif" type="checkbox" checked><label for="f-actif">Actif : proposé par l’aiguillage</label></div>
    </div>
    <p class="message" role="alert"></p>
    <div class="boutons"><button class="btn fantome" type="button" data-action="annuler">Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
  </form>
</template>
