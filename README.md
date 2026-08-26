# Studio Bobine — site vitrine

Site de Studio Bobine, studio de montage vidéo à distance. Statique, sans base de
données, sans back-office.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview
```

---

## ⚠ À faire avant toute mise en ligne

Ces points sont des **placeholders assumés** : les éléments correspondants n'ont pas
été fournis. Ils sont tous signalés par un commentaire `⚠` dans le code.

| Quoi | Où | Pourquoi |
|---|---|---|
| Numéro WhatsApp et adresse email | `src/data/site.js` → `CONTACT` | Valeurs inventées, à remplacer |
| Point de collecte du formulaire | `src/data/site.js` → `FORMULAIRE_ACTION` | Vide → le formulaire retombe sur `mailto:`, qui marche mais reste un pis-aller |
| Domaine réel | `astro.config.mjs` → `SITE` | Alimente canoniques, Open Graph et sitemap |
| Projets, témoignages | `src/data/contenu.js` | **Entièrement fictifs** (autorisés par le brief), à remplacer par de vrais |
| Images des réalisations | `src/components/Vue.astro` | Illustrations dessinées en attendant de vraies images de montage |
| Histoire, monteurs, mentions légales | `src/pages/studio.astro` | Aucune info réelle fournie : la page ne raconte que des faits confirmés |

Le formulaire attend un service tiers (Formspree, Netlify Forms, Basin, Web3Forms…) :
renseignez son URL dans `FORMULAIRE_ACTION` et il bascule automatiquement en POST.

---

## Stack, et pourquoi

**Astro 7**, CSS écrit à la main, aucun framework d'interface.

Le besoin réel est un site vitrine de six pages dont le seul but est la demande de
devis. Astro produit du HTML statique et **n'envoie aucun JavaScript par défaut** :
le site se charge vite sur un téléphone en 4G, ce qui compte puisque la cible navigue
surtout depuis son mobile. Il donne aussi les métadonnées par page et le sitemap sans
travail supplémentaire.

Ce qui a été écarté volontairement :

- **React / Next** — aucun état applicatif à gérer ; ce serait des centaines de Ko
  pour des pages qui ne font que du contenu.
- **Tailwind** — la direction est un système sur mesure (papier, encre, tirages) ;
  des jetons CSS le décrivent plus fidèlement et sans dépendance.
- **Une bibliothèque d'icônes** — douze icônes suffisent, dessinées dans `Icone.astro`.

Dépendances de production : Astro, `@astrojs/sitemap`, trois polices `@fontsource`.
`playwright` est en **dépendance de développement uniquement** : il sert à générer
l'image Open Graph et à contrôler le rendu responsive, jamais au site livré.

Le JavaScript envoyé au visiteur se limite à deux petits scripts inline :
les apparitions au scroll et le tracé de l'itinéraire. Sans eux, le site est complet.

---

## Architecture, et pourquoi cet ordre

Le parcours suit l'ordre réel des doutes de quelqu'un qui hésite à confier des images
personnelles :

| Page | Rôle dans la conversion |
|---|---|
| `/` | « C'est quoi, et est-ce pour moi ? » Le récit complet, du problème au devis. |
| `/realisations` | « Est-ce que c'est beau ? » La preuve d'abord : pour un studio vidéo, le travail **est** l'argument. |
| `/methode` | « Comment ça marche à distance ? » Lève l'objection principale : rien à installer, un humain en face. |
| `/offres` | « Combien, et en combien de temps ? » 89 €, 48h, ce qui est compris, et la FAQ complète. |
| `/studio` | « À qui je confie ça ? » La preuve humaine, dernier verrou avant l'action. |
| `/devis` | L'action. Formulaire + WhatsApp + email. |

La preuve passe avant le prix, et le prix avant la confiance : on ne demande pas à
quelqu'un s'il veut payer avant de lui avoir montré ce qu'il achète.

**Le devis est atteignable partout** : bouton permanent dans l'en-tête (desktop),
barre fixe en bas de l'écran (mobile), et une bande de rappel en fin de chaque page.

---

## Copywriting

Écrit en entier, en français, sur un ton éditorial et chaleureux — jamais
promotionnel. Trois règles ont guidé chaque phrase :

1. **Aucun fait inventé.** Prix, délais, volume livré et canaux de contact sont repris
   de `src/data/site.js` (`FAITS`), jamais écrits en dur dans une page. Rien n'a été
   ajouté : ni garantie, ni forfait, ni ancienneté, ni localisation.
2. **Nommer la personne.** « Votre monteur », pas « notre équipe ». C'est le
   positionnement, et c'est ce qu'un service anonyme ne peut pas copier.
3. **Désamorcer avant de demander.** Les objections (« je n'y connais rien », « mes
   rushs sont un désastre ») sont traitées comme des questions légitimes, pas
   contournées.

---

## Vérification

```bash
npm run build
npm run preview &            # sert dist/ sur :4321
node scripts/verif.mjs       # 7 pages × 3 largeurs
node scripts/og.mjs          # régénère public/og.png
```

`scripts/verif.mjs` rend chaque page en 390 / 834 / 1440 px, capture le résultat dans
`captures/`, et signale : débordement horizontal, erreurs console, `<img>` sans `alt`,
cibles tactiles sous 24 px, nombre de `<h1>`. **État actuel : aucun défaut.**

Le contraste a été mesuré sur le rendu réel (pas sur les valeurs déclarées) : tout le
texte passe 4.5:1, le grand texte 3:1.

## Accessibilité

Lien d'évitement, HTML sémantique (`<nav>`, `<main>`, `<figure>`, `<dl>`), un seul
`<h1>` par page, `aria-current` sur l'onglet actif, navigation clavier complète
(le menu mobile est un `<details>`, donc utilisable sans JavaScript), anneaux de focus
visibles, et `prefers-reduced-motion` respecté partout.

## Performance

HTML statique, polices auto-hébergées en woff2, illustrations en SVG inline (aucune
requête image), CSS critique inliné par Astro. Les vraies images, quand elles
remplaceront `Vue.astro`, doivent passer par `astro:assets` avec `loading="lazy"`
et `decoding="async"` — le conteneur `.tirage__vue` a déjà un ratio fixe, donc
aucun décalage de mise en page.
