/* -------------------------------------------------------------------------
   Faits métier — VÉRIFIÉS. Fournis par le client, non négociables.
   Ne rien ajouter ici qui n'ait pas été confirmé (pas de garantie, pas de
   forfait chiffré supplémentaire, pas de localisation, pas d'ancienneté).
   ------------------------------------------------------------------------- */
export const FAITS = {
  prixDepart: 89,
  delaiLivraison: '48h',
  delaiDevis: '24h',
  videosLivrees: 300,
};

/* -------------------------------------------------------------------------
   ⚠ COORDONNÉES — PLACEHOLDERS À REMPLACER AVANT MISE EN LIGNE.
   Les canaux (formulaire, WhatsApp, email) sont réels et confirmés ;
   les valeurs ci-dessous ne le sont pas et n'ont pas été fournies.
   ------------------------------------------------------------------------- */
export const CONTACT = {
  email: 'bonjour@studiobobine.fr',        // ⚠ à confirmer
  whatsappNumero: '33600000000',           // ⚠ à remplacer par le vrai numéro
  whatsappAffiche: 'WhatsApp',
};

export const CONTACT_WHATSAPP_URL =
  `https://wa.me/${CONTACT.whatsappNumero}?text=` +
  encodeURIComponent("Bonjour Studio Bobine, j'aimerais un devis pour un montage.");

export const NAV = [
  { href: '/realisations', label: 'Réalisations' },
  { href: '/methode',      label: 'La méthode' },
  { href: '/offres',       label: 'Offres' },
  { href: '/studio',       label: 'Le studio' },
];

export const FORMATS = [
  {
    slug: 'vlog-voyage',
    nom: 'Vlogs de voyage',
    scene: 'mer',
    resume: "Trois semaines de rushs, un film qu'on regarde en entier sans avancer.",
  },
  {
    slug: 'souvenirs-famille',
    nom: 'Souvenirs de famille',
    scene: 'foret',
    resume: 'Les étés, les anniversaires, les visages qui changent. Rangés, enfin.',
  },
  {
    slug: 'reels-shorts',
    nom: 'Reels & Shorts',
    scene: 'ville',
    resume: 'Le format court, monté au rythme, prêt à publier.',
  },
  {
    slug: 'road-trip',
    nom: 'Road-trips',
    scene: 'route',
    resume: "La route comme fil conducteur, du départ jusqu'au dernier col.",
  },
  {
    slug: 'demande-mariage',
    nom: 'Demandes en mariage',
    scene: 'montagne',
    resume: "La seconde où elle se retourne. On la garde entière.",
  },
  {
    slug: 'aftermovie',
    nom: 'Aftermovies',
    scene: 'nuit',
    resume: "L'événement revécu, condensé, avec le souffle de la soirée.",
  },
];

/* -------------------------------------------------------------------------
   ⚠ POINT DE COLLECTE DU FORMULAIRE — À BRANCHER AVANT MISE EN LIGNE.
   Le site est statique : il n'a pas de serveur pour recevoir le formulaire.
   Renseignez ici l'URL de votre service (Formspree, Netlify Forms, Basin,
   Web3Forms, ou votre propre endpoint). Tant que la valeur est vide, le
   formulaire bascule automatiquement sur un envoi par email (mailto:),
   qui fonctionne partout mais reste un pis-aller.
   ------------------------------------------------------------------------- */
export const FORMULAIRE_ACTION = '';
