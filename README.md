# mbokosound.com — MVP

Plateforme officielle de John Solo / Mboko Sound.
Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn/ui (style) · Framer Motion.

## Démarrer

```bash
npm install
npm run dev
```

→ http://localhost:3000 (redirige vers /fr ou /en selon la langue du navigateur)

## Structure

- `app/[locale]/` — routing bilingue FR/EN (middleware de redirection)
- `lib/i18n.ts` — tous les textes FR/EN (une seule source de vérité)
- `lib/data.ts` — liens, sorties, concerts, produits du shop (à éditer ici)
- `components/ui/` — primitives style shadcn (Button, Badge, Input)
- `components/` — Hero (parallaxe), Marquee, sections, Shop, Newsletter
- `public/images/` — photos extraites du press book

## À brancher (v2)

- **Liens Spotify / Apple Music / Deezer** → `lib/data.ts` (actuellement `#`)
- **Newsletter** → brancher sur Mailchimp/Brevo/Resend (actuellement UI seule)
- **Shop réel** → Stripe Checkout ou Shopify Buy Button ; les produits actuels
  sont des placeholders avec CTA mailto
- **Photos produits** → remplacer les fonds dégradés par de vrais visuels

## Déploiement

Prêt pour Vercel : `vercel deploy`. Configurer le domaine mbokosound.com dans
les settings du projet.
