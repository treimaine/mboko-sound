# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Le projet

**mbokosound.com** — site officiel de **John Solo / Mboko Sound**, artiste francophone
(Douala → France) mêlant makossa, afrobeat et hip-hop. MVP Next.js déployé sur Vercel.

Ne pas confondre : plusieurs artistes s'appellent « John Solo ». Le bon est le
francophone, auteur de *Père*, *Amio*, *Bôtcho*, *Djessimidjeka*. Chaîne YouTube
officielle = **@JohnxSolo** (pas @johnsolo). Spotify = artist/27hDJdcDGDBqsYdkL1EXPG.

## Objectifs business (à garder en tête pour toute décision produit/contenu)

Le site sert 4 buts : **trafic, streams, ventes directes, lien fan ↔ John**.

- **Ne pas compter sur les streams** (~0,003 €/écoute). Prioriser la **vente directe** :
  album digital + CD dédicacé via **Stripe** (Payment Links / Checkout, pas Shopify).
- **Capture d'audience** via la newsletter Brevo → c'est l'actif qu'on possède, à
  privilégier sur toute autre CTA. Tous les CTA « bientôt » pointent vers `#join`.
- **Pas de preuve sociale chiffrée** pour l'instant (chiffres trop petits en 2026) —
  mettre en avant la **discographie** (2 albums, 8 singles), pas les stats. À réévaluer
  quand l'audience grossit.
- **Pas de merch réel** encore : les produits de `lib/data.ts` sont un teaser (statut
  `soon`, CTA « Me prévenir »). Ne rien présenter comme achetable tant que Stripe n'est
  pas branché.
- **V2 / espace membre** (paroles annotées, démos, préventes) : prévu via **Clerk**.
  Convex n'est PAS configuré — ne pas introduire de dépendance sans décision.
- Sujets **abandonnés** : « Chaud Bouillon » (ne plus mentionner).

### Stratégie contenu (searchable + shareable)

Deux leviers d'acquisition, dans cet ordre de priorité :

1. **Searchable — pages SEO « paroles »** : capter les recherches « paroles &lt;titre&gt;
   John Solo ». Squelettes déjà en place (voir *Publier une page paroles* ci-dessous).
   C'est la source de trafic organique de fond.
2. **Shareable — moteur TikTok/Reels → smart-link** : les extraits vidéo drivent le
   trafic vers `/liens` (bio Instagram/TikTok), qui convertit en abonnés newsletter.

Toute nouvelle page/section doit servir l'un de ces deux leviers **et** rabattre vers
`#join` (newsletter) ou une vente directe.

## Commandes

```bash
npm install
npm run dev     # http://localhost:3000 → redirige vers /fr ou /en
npm run build
npm run start
npm run lint
```

Pas de suite de tests dans ce repo.

### Variables d'environnement

Newsletter Brevo uniquement (voir `.env.example`) : `BREVO_API_KEY`, `BREVO_LIST_ID`.
Sans clé, `/api/subscribe` renvoie 503 `not_configured` (le formulaire échoue proprement).

## Architecture

Next.js 14 App Router · TypeScript · Tailwind · style shadcn/ui · Framer Motion.

### i18n maison (FR/EN) — pas de lib

- `middleware.ts` redirige `/` → `/fr` ou `/en` selon `accept-language`. Le `matcher`
  **exclut** `api`, `images`, `/liens` et `/design` de la locale — ces routes vivent hors
  du préfixe de langue. Ajouter une route hors-i18n = l'ajouter au matcher.
- `lib/i18n.ts` est **l'unique source de tous les textes** FR/EN (`dictionaries`).
  `getDictionary(locale)` retourne le bon dico ; le type `Dictionary` est dérivé du FR,
  donc EN doit rester structurellement identique sous peine d'erreur TS. Modifier un
  texte de l'UI = éditer ce fichier, pas les composants.
- Pages sous `app/[locale]/` : home (`page.tsx`), `shop/`, `musique/[slug]/`.

### Données — `lib/data.ts`

Source de vérité pour `LINKS`, `RELEASES`, `SHOWS`, `PRODUCTS`, `TRACKS`. Contenu éditable
ici sans toucher aux composants. Certains liens (`appleMusic`, `deezer`) sont encore `#`.

### Design system (voir `docs/design-system.md`)

3 couches, une seule source de vérité, page de démo vivante sur **`/design`** :

1. **Tokens** — `app/globals.css` (`:root`, couleurs en canaux RGB pour les opacités
   Tailwind) + `tailwind.config.ts`. Changer l'accent = éditer `--ocre`/`--accent`.
2. **Primitives** — `components/ui/*`, toutes réexportées via `components/ui/index.ts`.
   Importer depuis `@/components/ui` (`Section`, `SectionHeading`, `Card`, `Pill`,
   `Button`, `Badge`, `Input`…). Pour un `<Link>` Next stylé en pill, appliquer
   `pillVariants({...})` en className (évite un `<a>` imbriqué).
3. **Adoption** — hero, nav, sections, shop, newsletter, footer consomment ces primitives.
   Ne pas dupliquer de chaînes utilitaires : réutiliser/étendre une primitive.

Nouveau composant → l'ajouter dans `components/ui/`, l'exporter dans `index.ts`, le
présenter sur `/design`.

### Newsletter — `app/api/subscribe/route.ts`

POST `{ email, locale }` → API Brevo `contacts` (upsert, `updateEnabled`, attributs
`LOCALE`/`SOURCE`). Les doublons sont traités comme succès. Consommé par
`components/newsletter.tsx` (home) et `components/bio-subscribe.tsx` (page `/liens`).

## Tâches récurrentes

### Publier une page « paroles » (SEO)

Dans `lib/data.ts`, un `TRACK` a `published: false` → la page `musique/[slug]` renvoie 404.
Pour mettre en ligne : remplir `intro`, `story`, `lyrics`, puis passer `published: true`.
La page est alors auto-ajoutée au `sitemap.ts` et liée depuis la section Musique de la home.

### Séquence email Brevo

3 templates dans `docs/` (welcome J+0, histoire J+3, CD J+7). L'email CD contient un
bouton à repointer vers le Stripe Payment Link une fois créé. Guide : `docs/brevo-setup.md`.

## Pièges connus

- `public/images/fur.jpg` a du texte incrusté (« De nombreux projets à venir ») — recadré
  en CSS dans la section Histoire ; demander une version propre plutôt que la réutiliser.
- Ne jamais afficher de statistiques d'audience (décision produit, pas un oubli).
