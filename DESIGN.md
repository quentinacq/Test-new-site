# Direction artistique — Studio Bobine

<!-- Autorité visuelle du projet. PRODUCT.md détient la vérité métier ;
     ce fichier détient les décisions visuelles durables. -->

## Le monde : le carnet de voyage

Le carnet qu'on remplit pendant le voyage — papier chaud, encre, entrées datées,
tirages tenus par des coins, notes dans la marge, itinéraire tracé à la main.

Ce n'est pas un décor : c'est le produit lui-même. Le client rentre avec du matériau
en vrac ; quelqu'un en fait un objet relié, ordonné, gardable. Le carnet dit cela
avant la première phrase de texte.

**Ce qui a été volontairement écarté** — le film noir « cinéma » (fond sombre, gros
plan de timeline, gros bouton lecture) : c'est le réflexe de la catégorie, et il
raconte le logiciel, pas le souvenir. La pellicule prise au premier degré (le nom
« Bobine ») a été gardée uniquement pour la marque dessinée, jamais comme motif de
page.

## Palette

| Jeton | Valeur | Emploi |
|---|---|---|
| `--papier` | `#F7F2E9` | Fond général |
| `--papier-creme` | `#FBF8F2` | Tirages, cartes, bandes alternées |
| `--papier-fonce` | `#EDE4D5` | Bandes de rupture, bande de devis |
| `--encre` | `#1E1A15` | Texte courant |
| `--encre-doux` | `#574E43` | Texte secondaire |
| `--ambre` | `#A5451A` | Action, liens, accent |
| `--bleu` | `#2C4A6B` | Annotation manuscrite |
| `--rouge` | `#9E2F26` | Tampon — une seule fois par page |
| `--vert` | `#3A5646` | Illustrations |

Tous les textes passent 4.5:1 sur les trois fonds papier (vérifié au rendu, pas sur
le papier — voir `scripts/verif.mjs` et la passe de contraste). L'ambre a été
assombri de `#B44E1E` à `#A5451A` précisément pour tenir sur `--papier-fonce`.

**Pas de mode sombre.** Choix assumé : un carnet est clair. La scène d'usage — quelqu'un
qui repense à un voyage — ne demande pas d'interface nocturne.

## Typographie

- **Fraunces Variable** (display) — serif éditorial chaud, axes `SOFT` et `WONK`
  poussés pour éviter le serif neutre. Titres et chiffres mis en avant.
- **Instrument Sans Variable** (courant) — humaniste, lisible en petit sur mobile.
- **Caveat Variable** (marginalia) — **uniquement** pour les annotations : dates,
  note sous le bouton du héros. Jamais pour une information indispensable, jamais
  plus d'une ou deux occurrences par page.

Les trois sont auto-hébergées via `@fontsource-variable` : aucun appel réseau tiers,
aucune dépendance à Google Fonts au chargement.

Échelle fluide en `clamp()`, display plafonné à 5.4rem, interlettrage plancher
-0.038em, mesure de texte ~65-70 caractères.

## Signes et matière

- **Le tirage** (`Tirage.astro`) — bord papier, coins de photo dessinés, rotation
  ≤3°, ombre à décalage **et** flou. C'est l'objet de base du site : il remplace les
  cartes d'interface partout où il peut.
- **Le tampon** — « +300 vidéos livrées », rotation -4°, encre rouge usée. **Une seule
  fois par page**, jamais deux.
- **Les icônes** — dessinées à la main dans `Icone.astro`, trait unique 1.6, bouts
  arrondis. Aucun emoji, aucune librairie.
- **Le grain** — une couche fixe en `feTurbulence`, `mix-blend-mode: multiply`,
  inerte au pointeur.
- **Les surfaces du navigateur** sont thématisées : sélection, curseur de saisie,
  barre de défilement, anneau de focus, décalage de soulignement.

## Mouvement

**Un seul moment animé** : l'itinéraire de la méthode qui se trace au scroll
(`stroke-dashoffset`), avec les quatre étapes qui montent en décalé.

Partout ailleurs, le mouvement est discret : apparitions courtes en sortie
exponentielle (`cubic-bezier(0.16, 1, 0.3, 1)`), survols à 0.3-0.5s.

Deux règles non négociables :
1. **L'état par défaut est visible.** Sans JavaScript, la page est entière ; la classe
   `.js` n'est ajoutée qu'au chargement, et c'est elle qui autorise l'animation.
2. `prefers-reduced-motion: reduce` neutralise tout, y compris le tracé.

## Ce qui est interdit ici

- Les libellés en surtitre au-dessus d'un titre.
- Le texte en dégradé.
- Une grille de cartes « icône + titre + texte » comme structure de page.
- Le verre dépoli décoratif.
- Une police système comme voix d'affichage.
- Les emoji en guise d'icônes.
- Un deuxième tampon sur la même page.
