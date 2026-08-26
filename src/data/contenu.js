/* =========================================================================
   ⚠⚠ CONTENU DE DÉMONSTRATION — SYNTHÉTIQUE ⚠⚠

   Aucun projet, client, témoignage ou visuel réel n'a été fourni.
   Tout ce fichier est illustratif et plausible, autorisé explicitement par
   le brief ("témoignages fictifs plausibles si besoin"), MAIS :

   → à remplacer par de vrais projets et de vrais avis avant mise en ligne ;
   → aucun de ces éléments n'ajoute ni ne contredit un fait métier
     (prix, délais, volume livré, canaux de contact).

   Les prénoms sont volontairement génériques et sans nom de famille.
   ========================================================================= */

export const PROJETS = [
  {
    slug: 'islande-en-hiver', titre: 'Islande, en hiver', format: 'vlog-voyage',
    scene: 'montagne', date: 'Février', lieu: 'Islande',
    duree: '6 min', rushs: '4 h de rushs',
    note: "Deux caméras, une GoPro, et beaucoup de vent dans le micro.",
  },
  {
    slug: 'trois-etes-de-suite', titre: 'Trois étés de suite', format: 'souvenirs-famille',
    scene: 'foret', date: 'Août', lieu: 'Ardèche',
    duree: '9 min', rushs: '11 h de rushs',
    note: "Des vidéos de téléphone de 2019 à 2024, remises dans l'ordre.",
  },
  {
    slug: 'elle-a-dit-oui', titre: "Elle a dit oui", format: 'demande-mariage',
    scene: 'mer', date: 'Juin', lieu: 'Calanques',
    duree: '2 min', rushs: '40 min de rushs',
    note: "Filmé en caché par un ami. Une seule prise, aucun droit à l'erreur.",
  },
  {
    slug: 'route-des-cols', titre: 'La route des cols', format: 'road-trip',
    scene: 'route', date: 'Septembre', lieu: 'Alpes',
    duree: '7 min', rushs: '9 h de rushs',
    note: "Douze jours, cinq cols, un dashcam qui a tout enregistré.",
  },
  {
    slug: 'lisbonne-en-72h', titre: 'Lisbonne en 72 h', format: 'reels-shorts',
    scene: 'ville', date: 'Avril', lieu: 'Lisbonne',
    duree: '45 s', rushs: '2 h de rushs',
    note: "Trois formats verticaux livrés à partir des mêmes rushs.",
  },
  {
    slug: 'le-mariage-de-juillet', titre: 'Le mariage de juillet', format: 'aftermovie',
    scene: 'nuit', date: 'Juillet', lieu: 'Gironde',
    duree: '5 min', rushs: '14 h de rushs',
    note: "Deux vidéastes amateurs, un drone, et la piste de danse jusqu'à 4 h.",
  },
  {
    slug: 'premiers-pas', titre: 'Premiers pas', format: 'souvenirs-famille',
    scene: 'foret', date: 'Mars', lieu: 'À la maison',
    duree: '3 min', rushs: '5 h de rushs',
    note: "Un an de vidéos verticales filmées à une main.",
  },
  {
    slug: 'traversee-des-pyrenees', titre: 'La traversée', format: 'road-trip',
    scene: 'montagne', date: 'Juillet', lieu: 'Pyrénées',
    duree: '8 min', rushs: '16 h de rushs',
    note: "Sac au dos, batterie limitée, images rares et précieuses.",
  },
  {
    slug: 'un-hiver-au-japon', titre: 'Un hiver au Japon', format: 'vlog-voyage',
    scene: 'ville', date: 'Janvier', lieu: 'Japon',
    duree: '11 min', rushs: '22 h de rushs',
    note: "Le plus gros volume de rushs qu'on ait reçu pour un seul voyage.",
  },
];

/* ⚠ Témoignages fictifs. À remplacer par de vrais avis clients. */
export const TEMOIGNAGES = [
  {
    texte: "J'avais onze heures de vidéos de nos étés et je n'y touchais plus. On m'a rendu neuf minutes que ma mère regarde en boucle.",
    qui: 'Camille', quoi: 'Souvenirs de famille',
  },
  {
    texte: "Je voulais juste un truc regardable. J'ai eu un film. Mon monteur m'a posé trois questions et il avait compris le voyage mieux que moi.",
    qui: 'Yanis', quoi: 'Vlog de voyage',
  },
  {
    texte: "La demande était filmée de loin, en tremblant, avec le vent. Ils en ont fait deux minutes que je montre encore.",
    qui: 'Sarah', quoi: 'Demande en mariage',
  },
  {
    texte: "Rien à installer, j'ai envoyé mes fichiers depuis mon téléphone dans le train. C'est tout ce que je voulais.",
    qui: 'Thomas', quoi: 'Road-trip',
  },
];

export const FAQ = [
  {
    q: "Je n'ai jamais monté une vidéo de ma vie. C'est un problème ?",
    r: "Non, c'est même le cas de la plupart des gens qui nous écrivent. Vous n'avez rien à installer et rien à apprendre : vous envoyez vos fichiers, votre monteur s'occupe du reste.",
  },
  {
    q: 'Mes rushs sont filmés au téléphone. Ça peut marcher ?',
    r: "Oui. Une grande partie de ce qu'on reçoit est filmée au téléphone, souvent à la verticale, souvent sans y penser. C'est de la matière comme une autre.",
  },
  {
    q: "Combien de rushs faut-il envoyer ?",
    r: "Il n'y a pas de minimum. Envoyez tout ce que vous avez, même ce que vous jugez raté : c'est le travail du monteur de trier, et les chutes contiennent souvent les meilleurs moments.",
  },
  {
    q: 'Combien de temps avant de recevoir la vidéo ?',
    r: "La vidéo montée est livrée en 48h. Avant ça, votre devis vous parvient sous 24h, gratuitement et sans engagement.",
  },
  {
    q: 'Combien ça coûte ?',
    r: "Le montage démarre à 89 €. Le prix exact dépend de la durée finale, du volume de rushs et du format demandé — c'est précisément ce que le devis gratuit vous dit avant que vous vous engagiez à quoi que ce soit.",
  },
  {
    q: "Est-ce que je parle à quelqu'un, ou à un service ?",
    r: "À quelqu'un. Un monteur dédié est votre interlocuteur direct du début à la fin : c'est la même personne qui lit votre demande, regarde vos rushs et monte votre film.",
  },
  {
    q: 'Et si le résultat ne me plaît pas ?',
    r: "Dites-le à votre monteur : vous échangez directement avec lui, sans intermédiaire ni ticket de support. Les modalités de retouche sont précisées dans votre devis, avant que vous validiez.",
  },
];
