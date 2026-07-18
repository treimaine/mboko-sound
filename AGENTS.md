# AGENTS.md

Ce fichier s'applique à l'ensemble du dépôt. Il donne aux agents humains et IA le
contexte produit, les priorités business et les règles d'implémentation à respecter.

## Mission du produit

`mbokosound.com` est le site officiel de **John Solo / Mboko Sound**, artiste
francophone entre Douala et la France. Son univers mêle makossa, afrobeat, hip-hop,
instruments traditionnels et textures électroniques.

Le produit doit transformer l'attention autour de la musique en une relation directe
et durable avec les fans. Le site poursuit quatre résultats :

1. attirer un trafic qualifié ;
2. générer des écoutes ;
3. développer les ventes directes ;
4. renforcer le lien entre John Solo et son audience.

Ne pas confondre John Solo avec les artistes homonymes. Les références officielles
sont la chaîne YouTube `@JohnxSolo`, le profil Spotify
`artist/27hDJdcDGDBqsYdkL1EXPG` et les titres *Père*, *Amio*, *Bôtcho* et
*Djessimidjeka*.

## Priorités business

Prendre les décisions produit et contenu dans cet ordre :

1. **Capturer une audience propriétaire** avec la newsletter Brevo. Quand plusieurs
   CTA sont possibles, privilégier l'inscription (`#join`) sauf sur une intention
   d'achat explicite.
2. **Développer les ventes directes**, car les revenus de streaming seuls sont faibles.
   La cible est l'album digital et le CD dédicacé via Stripe Payment Links ou Checkout.
3. **Créer du trafic organique durable** avec des pages SEO utiles autour des paroles,
   de l'histoire et de l'univers des morceaux.
4. **Soutenir les streams et le partage** avec un parcours court depuis TikTok/Reels
   vers `/liens`, puis vers les plateformes et la newsletter.

Chaque nouvelle page ou fonctionnalité doit avoir un rôle mesurable dans ce parcours :

```text
Recherche Google -> page paroles -> écoute -> newsletter ou vente directe
TikTok / Reels   -> /liens        -> écoute -> newsletter
Visiteur du site -> histoire/live -> confiance -> newsletter, booking ou vente
```

## Garde-fous produit

- Ne jamais inventer de dates, de paroles, de chiffres, de partenaires, de prix, de
  liens ou d'éléments biographiques. Utiliser uniquement les sources validées du dépôt
  ou demander confirmation.
- Ne pas afficher de statistiques d'audience tant qu'elles ne constituent pas une
  preuve sociale crédible. Mettre la discographie et l'identité artistique en avant.
- Les produits actuels sont des teasers. Ne rien présenter comme achetable tant que le
  paiement Stripe correspondant n'est pas réellement branché et vérifié.
- Utiliser **Stripe**, pas Shopify, pour les premières ventes directes.
- L'espace membre est une V2 prévue avec **Clerk**. Convex n'est pas configuré : ne pas
  ajouter cette dépendance sans décision explicite.
- Ne plus mentionner « Chaud Bouillon » : ce sujet est abandonné.
- Conserver une voix authentique, directe et chaleureuse. Les trois piliers éditoriaux
  sont **Héritage**, **Authenticité** et **Transmission**.
- Toute collecte d'email doit expliquer sa valeur, gérer les états chargement/succès/
  erreur et ne jamais exposer de secret côté client.

## Stratégie de contenu

Le contenu doit être **searchable**, **shareable**, ou les deux.

### 1. Searchable : demande existante

Priorité aux pages qui répondent exactement aux recherches « paroles <titre> John
Solo ». Une page doit apporter une vraie valeur : introduction originale, contexte du
morceau, paroles validées, vidéo et liens d'écoute. Elle doit aussi comporter des
métadonnées localisées, des données structurées pertinentes et un CTA vers `#join`.

Ne jamais publier un squelette vide uniquement pour l'indexation.

### 2. Shareable : création de demande

Les extraits TikTok/Reels renvoient vers `/liens`. Cette page doit rester rapide,
mobile-first, immédiatement compréhensible et concentrée sur trois actions : écouter,
s'inscrire, contacter le booking.

### 3. Conversion

Éviter la multiplication des CTA concurrents. Une page doit conduire principalement
vers une inscription, une écoute, un booking ou une vente directe selon son intention.

## Stack et commandes

- Next.js 14, App Router
- React 18 et TypeScript strict
- Tailwind CSS et primitives inspirées de shadcn/ui
- Framer Motion
- Brevo pour la collecte et l'automatisation email
- Vercel comme cible de déploiement

```bash
npm install
npm run dev
npm run build
npm run start
npm run lint
```

Il n'existe pas encore de suite de tests automatisés. Pour toute modification, exécuter
au minimum les vérifications pertinentes disponibles, notamment `npm run build`. Ne pas
prétendre qu'une vérification a réussi si elle n'a pas été exécutée.

## Architecture et sources de vérité

### Routes

- `app/[locale]/page.tsx` : accueil FR/EN.
- `app/[locale]/shop/page.tsx` : catalogue teaser.
- `app/[locale]/musique/[slug]/page.tsx` : pages SEO des morceaux publiés.
- `app/liens/page.tsx` : smart-link mobile hors préfixe de langue.
- `app/design/page.tsx` : référence vivante du design system, hors préfixe de langue.
- `app/api/subscribe/route.ts` : inscription Brevo côté serveur.

`middleware.ts` gère la redirection de `/` vers `/fr` ou `/en`. Toute route publique
hors i18n doit être explicitement exclue de son `matcher`.

### Contenus et données

- `lib/i18n.ts` est l'unique source des textes d'interface FR/EN. Garder les deux
  dictionnaires structurellement identiques et ne pas disperser les traductions dans
  les composants.
- `lib/data.ts` est l'unique source pour `LINKS`, `RELEASES`, `SHOWS`, `PRODUCTS` et
  `TRACKS`. Ne pas dupliquer ces données dans les pages.
- Les valeurs `#`, les champs vides et `published: false` sont des états incomplets,
  pas des données à exposer comme si elles étaient finales.

### Design system

Respecter les trois couches décrites dans `docs/design-system.md` :

1. tokens dans `app/globals.css` et `tailwind.config.ts` ;
2. primitives dans `components/ui/`, réexportées par `components/ui/index.ts` ;
3. composition de ces primitives dans les composants métier.

Réutiliser ou étendre une primitive avant de dupliquer une longue série de classes.
Tout nouveau composant UI générique doit être exporté dans `components/ui/index.ts` et
présenté sur `/design` lorsque cela apporte une référence utile.

### Newsletter

`POST /api/subscribe` reçoit `{ email, locale }`, valide l'adresse, puis crée ou met à
jour le contact Brevo avec `LOCALE` et `SOURCE`. Les variables serveur sont
`BREVO_API_KEY` et `BREVO_LIST_ID`. Ne jamais les committer ni les préfixer par
`NEXT_PUBLIC_`.

## Règles d'implémentation

- Préserver le rendu bilingue, responsive, accessible et performant.
- Utiliser des éléments sémantiques, des libellés accessibles, des focus visibles et
  respecter `prefers-reduced-motion` pour les animations importantes.
- Utiliser `next/image` pour les images de contenu et renseigner des textes alternatifs
  utiles. Ne pas réutiliser `public/images/fur.jpg` hors de son recadrage actuel : le
  fichier contient du texte incrusté.
- Garder les composants serveur par défaut ; ajouter `"use client"` seulement pour une
  interaction ou une API navigateur réelle.
- Ne pas ajouter de dépendance, de service ou d'abstraction sans besoin démontré.
- Ne pas modifier de fichiers sans rapport avec la tâche ni écraser des changements
  déjà présents dans le worktree.
- Mettre à jour la documentation lorsque le comportement, les variables, les routes ou
  le statut d'une fonctionnalité changent.

## Publier une page paroles

Dans `lib/data.ts`, compléter un objet `TRACKS` avec des contenus validés : `intro`,
`story`, `lyrics` et, s'il existe, `youtubeId`. Passer ensuite `published` à `true`.
Vérifier les versions FR/EN, les métadonnées, le sitemap, les liens d'écoute, le rendu
mobile et le CTA newsletter. Une entrée non prête doit rester non publiée et renvoyer
une 404.

## Définition de terminé

Avant de livrer une modification :

- le résultat sert une priorité business identifiée ;
- les contenus et liens sont exacts et proviennent des sources de vérité ;
- FR et EN restent cohérents quand la surface est localisée ;
- les états vide, erreur, chargement et succès pertinents sont couverts ;
- le parcours mobile et le clavier restent utilisables ;
- les secrets et données personnelles ne sont ni journalisés ni exposés ;
- le build et les contrôles pertinents ont été lancés, ou leur absence est signalée ;
- `README.md`, `AGENTS.md` ou les documents ciblés sont mis à jour si nécessaire.
