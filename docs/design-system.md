# Design System — Mboko Sound

Système UI/UX centralisé. Objectif : **une seule source de vérité**, réutilisée
automatiquement partout, modifiable en un point.

Page de référence vivante : **`/design`** (rendue depuis les vrais composants —
tout changement de token s'y reflète immédiatement).

## Les 3 couches

```
1. TOKENS        app/globals.css (:root)  +  tailwind.config.ts
2. PRIMITIVES    components/ui/*  (exportées via components/ui/index.ts)
3. ADOPTION      hero, nav, sections, shop, newsletter, footer…
```

### 1. Tokens — `app/globals.css`

Toutes les couleurs, l'échelle typo, le rythme et les transitions vivent dans
`:root`. Les couleurs sont en **canaux RGB** (`13 9 6`) pour garder les
modificateurs d'opacité Tailwind (`bg-brun/25`, `text-creme/60`).

| Rôle sémantique | Variable | Palette |
| --- | --- | --- |
| fond | `--bg` | `--noir` |
| surface | `--surface` | `--brun` |
| texte | `--text` | `--creme` |
| accent | `--accent` | `--ocre` |
| accent survol | `--accent-hi` | `--or` |
| erreur | `--danger` | `--terra` |

**Changer l'identité** = éditer une variable. Ex. accent violet :
`--ocre: 139 92 246;` → boutons, pills, sur-titres, bordures suivent.

Rythme : `--gutter` (marge latérale), `--section-y` (respiration verticale),
exposés en `px-gutter` / `py-section`.

### 2. Primitives — `components/ui/`

Importez tout depuis `@/components/ui` :

```tsx
import { Section, SectionHeading, Card, Pill, Button, Badge, Input } from "@/components/ui";
```

| Composant | Rôle | Variantes clés |
| --- | --- | --- |
| `Section` | bloc de page (gutter + rythme + ancre) | `tone` default/surface/bordered/spotlight · `spacing` default/tight/none |
| `Container` | largeur de lecture centrée | — |
| `SectionHeading` | sur-titre + titre display | `titleEm`, `marker` |
| `Eyebrow` | sur-titre mono `// …` | `marker` |
| `Wordmark` | logo « Mboko Sound » | — |
| `Card` | conteneur encadré | `variant` default/solid/outline · `interactive` |
| `Pill` | lien/CTA mono encadré | `variant` default/gold · `size` default/block |
| `Button` | bouton principal | `variant` solid/ghost/link · `size` sm/default/lg |
| `Badge` | étiquette statut | `variant` gold/muted |
| `Input` | champ texte | — |

Classes utilitaires CSS (dans `globals.css`, pour le JSX ponctuel) :
`ds-eyebrow`, `ds-label`, `ds-heading`, `ds-focus`.

Pour un **lien interne Next** stylé en pill/bouton, appliquez la fonction
`variants` sur `<Link>` (évite un `<a>` imbriqué) :

```tsx
import { pillVariants } from "@/components/ui/pill";
<Link href="…" className={pillVariants({ variant: "gold" })}>…</Link>
```

### 3. Adoption

Les sections de la page d'accueil, la nav, le hero, le footer, la newsletter et
le shop consomment ces primitives — plus aucune chaîne utilitaire dupliquée
(sur-titres, padding de section, cartes, pills).

## Recettes

- **Nouvelle section** : `<Section tone="surface"><SectionHeading …/> … </Section>`
- **Changer la marge latérale du site** : `--gutter` dans `globals.css`
- **Changer la couleur d'accent** : `--ocre` (ou `--accent`) dans `globals.css`
- **Nouveau composant** : l'ajouter dans `components/ui/`, l'exporter depuis
  `index.ts`, et le présenter sur `/design`.
