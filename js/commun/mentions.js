/* Multivers Escape · page « Mentions légales » des réglages (commune au hall et aux six univers)
   Contenu : éditeur, œuvres citées et leurs ayants droit, polices et bibliothèques, cookie de session
   (strictement nécessaire, donc sans bandeau), stockage local, données personnelles.
   À tenir à jour :
   - EDITION.hebergeur et EDITION.contact à la mise en ligne ;
   - la partie « cookie » doit rester vraie pour l'API (RG01 : jeton anonyme dans un cookie HttpOnly ; RG03 : 30 min) ;
   - chaque phrase a sa traduction dans data/en/interface.json (relancer node generer-langue.mjs après un changement).
   Les phrases sont du texte simple (sans balise à l'intérieur) pour que la traduction anglaise les retrouve. */

export const EDITION = {
  hebergeur: null,   // à la mise en ligne : 'nom de l’hébergeur, adresse postale, téléphone'
  contact: null      // adresse e-mail de l'équipe, si vous en créez une
};

const SECTIONS = [
  { titre: 'Éditeur du site', blocs: [
    'Multivers Escape est un projet étudiant non commercial, réalisé en 2026-2027 pour la SAÉ 301 « Développer des parcours utilisateur au sein d’un SI » du BUT MMI, à l’IUT Clermont Auvergne.',
    'Équipe : Charlotte Lohou (cheffe de projet), Adélie Hadjibeyan, Emrys Chomette, Timéo Héritier, Gérald Augier et Thomas Richaud.',
    'Responsable de la publication : Charlotte Lohou.',
    () => EDITION.hebergeur ? 'Hébergeur : ' + EDITION.hebergeur + '.' : 'Hébergeur : il sera indiqué ici lors de la mise en ligne (nom, adresse et téléphone).',
    () => EDITION.contact ? 'Contact : ' + EDITION.contact : null
  ] },
  { titre: 'Œuvres citées et ayants droit', blocs: [
    'Multivers Escape est un hommage non officiel à six univers de la culture populaire. Il n’est ni affilié aux ayants droit ci-dessous, ni approuvé par eux : leurs noms servent seulement à désigner les œuvres.',
    [
      'Minecraft : jeu vidéo de Mojang Studios (Microsoft).',
      'Mario : personnage et marque de Nintendo.',
      'Rick and Morty : série animée créée par Justin Roiland et Dan Harmon pour Adult Swim (Warner Bros. Discovery).',
      'Les Backrooms : légende collective d’Internet, née d’un fil anonyme sur 4chan le 12 mai 2019. Elle n’a pas d’ayant droit unique.',
      'Stranger Things : série Netflix créée par Matt et Ross Duffer.',
      'Totally Spies! : série animée créée par Vincent Chalvon-Demersay et David Michel, produite par Marathon, aujourd’hui Banijay Kids & Family.'
    ],
    'Aucun logo, sprite, personnage, image, vidéo ni police officiels n’est repris. Les décors, les textures, les personnages, le Voyageur et les bruitages sont créés par l’équipe, en code. Les anecdotes sont rédigées par l’équipe, chacune avec ses sources (dans sa fenêtre et dans la page Anecdotes).',
    'Seule exception : la musique de l’autoradio de Rick & Morty, Snake Jazz (feat. Ryan Elder), est un morceau officiel de la série, © Adult Swim. Il n’est mis en ligne qu’avec l’autorisation de ses ayants droit ; sans lui, l’autoradio fonctionne avec le seul bruit de statique, créé par l’équipe.'
  ] },
  { titre: 'Polices et bibliothèques', blocs: [
    'Polices : Fredoka, Baloo 2, Press Start 2P, VT323, Kalam, Space Mono, Oswald, Monoton et Rubik (licence SIL Open Font License 1.1), Special Elite (licence Apache 2.0).',
    'Les polices sont chargées depuis Google Fonts : ton navigateur contacte alors les serveurs de Google, qui reçoivent ton adresse IP.',
    'Affichage en 3D : Three.js (licence MIT).'
  ] },
  { titre: 'Cookie et stockage local : pourquoi il n’y a pas de bandeau', blocs: [
    'Le site dépose un seul cookie, strictement nécessaire au parcours : un jeton de session anonyme.',
    [
      'À quoi il sert : retrouver ton parcours d’une page à l’autre (univers visités, anecdotes, objets) et l’enregistrer de façon anonyme.',
      'Ce qu’il contient : un identifiant tiré au hasard. Ni nom, ni adresse e-mail, ni compte.',
      'Combien de temps il dure : 30 minutes après ta dernière action, et chaque action prolonge ce délai. Ensuite, ou dès que tu termines le parcours, le parcours est clôturé.',
      'Il est protégé (HttpOnly) : les scripts de la page ne peuvent pas le lire.'
    ],
    'Il ne sert ni à la publicité, ni à la mesure d’audience, ni aux réseaux sociaux. Comme il est strictement nécessaire au service que tu demandes, il est exempté de consentement (article 82 de la loi Informatique et Libertés, lignes directrices de la CNIL) : c’est pourquoi le site n’affiche pas de bandeau cookies.',
    'Le back-office utilise en plus un cookie de session réservé à l’administrateur, valable 1 heure.',
    'Tes réglages (langue, graphismes, sons, contraste…), ton personnage, ton inventaire et ta progression sont gardés dans le stockage local de ton navigateur, sur ton appareil uniquement : ils ne sont envoyés à personne. Quand le site est ouvert sans serveur (en local), le parcours y est gardé aussi, à la place du cookie.',
    'Tu peux tout effacer avec les réglages de ton navigateur. Recommencer un parcours efface déjà ton inventaire et tes statistiques.'
  ] },
  { titre: 'Données personnelles', blocs: [
    'Il n’y a pas de compte visiteur. Les statistiques (univers d’entrée, passages d’un univers à l’autre, notes, réactions) sont anonymes.',
    'Les avis ne sont publiés qu’après validation par un administrateur. Le pseudo est facultatif et le texte limité à 500 caractères : n’y écris pas d’informations personnelles.'
  ] }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// remplit la page des réglages (une seule fois : le contenu ne change pas)
export function rendreMentions(el){
  if (el.dataset.rempli) return;
  el.dataset.rempli = '1';
  let h = '<h3>Mentions légales</h3>';
  for (const s of SECTIONS) {
    h += `<section class="ml-section"><h4>${esc(s.titre)}</h4>`;
    for (let b of s.blocs) {
      if (typeof b === 'function') b = b();
      if (!b) continue;
      h += Array.isArray(b) ? `<ul class="ml-liste">${b.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p>${esc(b)}</p>`;
    }
    h += '</section>';
  }
  el.innerHTML = h;
}
