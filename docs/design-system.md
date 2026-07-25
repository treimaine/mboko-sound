# Design System — Affiche Cinétique

Le système visuel Mboko Sound transpose une affiche musicale dans une interface
utilisable : composition monumentale, information indexée, bandes d'action et
mouvement contrôlé. La référence vivante est disponible sur `/design`.

## Grammaire

1. **Masse** — titres Anton très grands, souvent partiellement hors cadre.
2. **Rupture** — images découpées en panneaux obliques et contrastes francs.
3. **Signal** — le cuivre-rouge indique une action ou un changement de rythme.
4. **Index** — les petits libellés mono structurent (`01 / MUSIQUE`).
5. **Voix** — Libre Baskerville italic est réservée aux récits.
6. **Mouvement** — entrées par panneaux, wipes horizontaux et ticker continu,
   avec respect de `prefers-reduced-motion`.

## Tokens

Les tokens vivent dans `app/globals.css` et sont exposés dans
`tailwind.config.ts`.

| Rôle | Token | Usage |
| --- | --- | --- |
| Ink | `--noir` | fond dominant, bande inverse |
| Paper | `--creme` | respiration, texte principal |
| Signal | `--ocre` | CTA, hover de rangée, panneau chromatique |
| Gutter | `--gutter` | alignement horizontal global |
| Section rhythm | `--section-y` / `--section-y-tight` | respiration verticale (`py-section`, `py-section-tight`) |
| Heading gap | `--heading-gap` | espace sous un titre de section (`mb-heading`) |
| Grain intensité | `--grain-strength` | opacité du grain global posé sur toute la page |
| Grain textures | `--grain-fine` / `--grain-print` / `--grain-mottle` | sources uniques du bruit (film fin / impression / marbrure) |
| Condensation | `--poster-condense` | largeur horizontale des gros titres « affiche » |
| Motion | `--ease-brand` | wipes et déplacement de panneaux |

### Texture & grain (source unique)

L'aspect « vieux papier / riso » est piloté **entièrement depuis `:root`** — modifier
un token le propage partout automatiquement :

- **Intensité globale** : `--grain-strength` (grain fin posé sur toute la page via
  `body::before`).
- **Aspect du bruit** : `--grain-fine`, `--grain-print`, `--grain-mottle` (data-URI
  `feTurbulence`). Changer la `baseFrequency` ici change le grain de tous les
  consommateurs à la fois.
- **Consommateurs** (classes utilitaires, aucune valeur codée en dur) :
  `.grain-photo` (overlay sur images duotone/N&B), `.band-grain` (bandes rouges,
  fond + texte), `.poster-grain-text` (remplissage de texte gréné, crème sur ink /
  noir sur paper via `--poster-stroke`), `.poster-condensed` (condensation `scaleX`).

## Primitives

Importer depuis `@/components/ui`.

| Primitive | Rôle |
| --- | --- |
| `PosterSection` | section Ink, Paper ou Signal avec mot fantôme |
| `KineticHeading` | titre monumental condensé + remplissage gréné (contour optionnel), tone-aware |
| `IndexLabel` | repère mono numéroté |
| `ActionBand` | CTA principal traversant terminé par une pointe |
| `TickerBand` | bande répétée animée |
| `PosterRow` | release, date ou information en rangée éditoriale |
| `Card` | cadre secondaire décalé, usage rare |
| `Pill` | métadonnée ou plateforme, jamais CTA principal |
| `Badge` | tampon de statut |
| `Input` | saisie à ligne forte, typographie display |

## Composition d'une page

- Une page commence par une composition, pas par un bloc centré.
- Chaque section possède une dominante claire : Ink, Paper ou Signal.
- Un CTA principal utilise `ActionBand`; les pills restent secondaires.
- Les listes deviennent des `PosterRow`, sans cartes individuelles.
- Les images éditoriales peuvent être fragmentées, avec un seul alt utile.
- Une section conserve une seule intention de conversion.

## Accessibilité et performance

- Conserver un ordre DOM lisible même lorsque les éléments se chevauchent.
- Le texte décoratif et les répétitions d'image sont `aria-hidden`.
- Les états focus restent visibles.
- Les tickers et transitions deviennent statiques avec
  `prefers-reduced-motion`.
- Les contenus visuels utilisent `next/image`; les iframes sont chargées en lazy.
