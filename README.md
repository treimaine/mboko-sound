# mbokosound.com — MVP

Site officiel de **John Solo / Mboko Sound**, un projet musical entre Douala et la
France qui mêle makossa, afrobeat, hip-hop, héritage et sonorités contemporaines.

Le MVP ne sert pas seulement de vitrine : il attire du trafic qualifié, dirige vers les
plateformes d'écoute, développe une audience propriétaire via Brevo et prépare les
ventes directes de musique et d'éditions physiques.

## Objectifs produit et business

- **Acquisition organique** : pages SEO autour des paroles et de l'histoire des morceaux.
- **Acquisition sociale** : TikTok/Reels dirigent vers le smart-link mobile `/liens`.
- **Conversion** : la newsletter Brevo est le CTA prioritaire pour construire le lien fan.
- **Monétisation** : album digital et CD dédicacé via Stripe à terme ; les produits
  visibles aujourd'hui sont des teasers, pas un catalogue achetable.
- **Booking** : accès direct aux demandes concerts, festivals et presse.

Les principes détaillés destinés aux contributeurs et agents se trouvent dans
[`AGENTS.md`](./AGENTS.md).

## Fonctionnalités actuelles

- accueil bilingue français/anglais avec détection de langue ;
- discographie, dates live, histoire de l'artiste et contact booking ;
- smart-link `/liens` pour les bios sociales ;
- inscription newsletter reliée à l'API Brevo ;
- catalogue teaser du futur shop ;
- squelettes de pages « paroles » publiables par morceau ;
- métadonnées SEO, sitemap, robots et données structurées ;
- design system documenté et visible sur `/design`.

## Stack

- Next.js 14 avec App Router
- React 18 et TypeScript strict
- Tailwind CSS et primitives inspirées de shadcn/ui
- Framer Motion
- Brevo pour la newsletter
- Vercel comme cible de déploiement

## Démarrage local

Prérequis : Node.js et npm.

```bash
npm install
Copy-Item .env.example .env.local # PowerShell
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). La racine redirige vers `/fr`
ou `/en` selon la langue du navigateur.

Sous macOS ou Linux, remplacer la copie PowerShell par :

```bash
cp .env.example .env.local
```

## Variables d'environnement

```dotenv
BREVO_API_KEY=
BREVO_LIST_ID=
```

Elles sont utilisées uniquement par `app/api/subscribe/route.ts`. Sans clé API, le
formulaire reste visible mais l'API renvoie `503 not_configured`. Ne jamais committer
`.env.local` ni exposer la clé avec un préfixe `NEXT_PUBLIC_`.

Le guide de configuration complet et la séquence email sont dans
[`docs/brevo-setup.md`](./docs/brevo-setup.md).

## Commandes

```bash
npm run dev    # serveur de développement
npm run build  # build de production et vérification TypeScript
npm run start  # servir le build de production
npm run lint   # lint Next.js
```

Le projet ne possède pas encore de suite de tests automatisés.

## Routes principales

| Route | Rôle |
| --- | --- |
| `/` | Redirection vers la langue du navigateur |
| `/fr`, `/en` | Accueil localisé |
| `/fr/shop`, `/en/shop` | Aperçu du futur catalogue |
| `/fr/musique/[slug]`, `/en/musique/[slug]` | Pages SEO des morceaux publiés |
| `/liens` | Smart-link mobile pour TikTok et Instagram |
| `/design` | Référence vivante du design system |
| `/api/subscribe` | Endpoint serveur d'inscription Brevo |

## Architecture

```text
app/                    routes, layouts, métadonnées et API
components/             composants métier du site
components/ui/          primitives réutilisables du design system
lib/i18n.ts             source de vérité des textes FR/EN
lib/data.ts             liens, sorties, concerts, produits et morceaux
public/images/          médias statiques
docs/                   design system et configuration Brevo
```

Le middleware gère le préfixe de langue. Les routes `/liens`, `/design`, `/api` et les
assets restent hors i18n. Voir [`docs/design-system.md`](./docs/design-system.md) avant
d'ajouter de nouveaux styles ou composants génériques.

## Mettre le contenu à jour

### Liens, sorties, concerts et produits

Modifier `lib/data.ts`. Les liens encore inconnus utilisent `#` et sont filtrés dans
les interfaces concernées. Ne pas afficher un produit comme achetable avant la mise en
service de son paiement Stripe.

### Textes français et anglais

Modifier `lib/i18n.ts`. Les dictionnaires FR et EN doivent conserver exactement la
même structure ; les composants ne doivent pas contenir de copies concurrentes de ces
textes.

### Publier une page paroles

Dans `TRACKS` (`lib/data.ts`) :

1. valider et renseigner `intro`, `story`, `lyrics` et éventuellement `youtubeId` ;
2. passer `published` à `true` ;
3. vérifier les deux langues, les métadonnées et le CTA newsletter ;
4. lancer un build.

Les morceaux non publiés renvoient une 404 et ne sont pas ajoutés au sitemap.

## État de la roadmap

### À finaliser pour la commercialisation

- compléter les liens Apple Music et Deezer ;
- ajouter les vrais visuels produits ;
- créer les offres album digital et CD dédicacé ;
- brancher les Stripe Payment Links ou Stripe Checkout ;
- remplacer le CTA temporaire de l'email CD par le lien Stripe ;
- publier les pages paroles une fois leur contenu validé.

### V2 envisagée

- espace membre avec Clerk ;
- paroles annotées, démos et préventes réservées ;
- segmentation et optimisation de la séquence email.

## Déploiement

Le projet cible Vercel. Ajouter `BREVO_API_KEY` et `BREVO_LIST_ID` dans les variables
d'environnement du projet, configurer `mbokosound.com`, puis redéployer. Après mise en
ligne, vérifier la redirection de langue, l'inscription Brevo, `/liens`, le sitemap et
les pages localisées.
