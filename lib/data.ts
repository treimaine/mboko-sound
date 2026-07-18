export const LINKS = {
  youtube: "https://youtu.be/pGgBKsvsAE8",
  youtubeEmbed: "https://www.youtube.com/embed/pGgBKsvsAE8",
  instagram: "https://instagram.com/johnxsolo",
  tiktok: "https://www.tiktok.com/@johnsolothedon",
  youtubeChannel: "https://www.youtube.com/@JohnxSolo",
  spotify: "https://open.spotify.com/artist/27hDJdcDGDBqsYdkL1EXPG",
  appleMusic: "#", // TODO
  deezer: "#", // TODO
  bookingEmail: "donmandropbox@gmail.com",
};

export const RELEASES = [
  { id: "amio", title: "Amio", type: "single" as const, year: 2026 },
  { id: "botcho", title: "Bôtcho", type: "single" as const, year: 2026 },
  { id: "pere", title: "Père", type: "single" as const, year: 2026 },
  { id: "djessi", title: "Djessimidjeka", type: "single" as const, year: 2025 },
  {
    id: "mad1",
    title: "My African Dream, Vol.1",
    type: "album" as const,
    year: 2025,
  },
  {
    id: "dem",
    title: "Démons et Merveilles",
    type: "album" as const,
    year: 2024,
  },
];

export type Show = {
  id: string;
  date: { fr: string; en: string };
  venue: string;
  city: string;
  status: "upcoming" | "past";
};

export const SHOWS: Show[] = [
  {
    id: "artmode",
    date: { fr: "11 juillet 2026", en: "July 11, 2026" },
    venue: "Art Mode & Culture — Festival Culturel Du Continent Africain",
    city: "Lille, FR",
    status: "past" as const,
  },
  {
    id: "favela",
    date: { fr: "21 juin 2026", en: "June 21, 2026" },
    venue: "Favela Bar — Fête de la Musique",
    city: "Lille, FR",
    status: "past" as const,
  },
];

export type ProductCategory = "apparel" | "music" | "experience";

export const PRODUCTS: {
  id: string;
  name: { fr: string; en: string };
  price: string;
  category: ProductCategory;
  status: "soon" | "preorder";
}[] = [
  {
    id: "tee-heritage",
    name: { fr: "T-shirt « Héritage »", en: "“Heritage” Tee" },
    price: "35 €",
    category: "apparel",
    status: "soon",
  },
  {
    id: "hoodie-mboko",
    name: { fr: "Hoodie Mboko Sound", en: "Mboko Sound Hoodie" },
    price: "65 €",
    category: "apparel",
    status: "soon",
  },
  {
    id: "cap-douala",
    name: { fr: "Casquette Douala → Lille", en: "Douala → Lille Cap" },
    price: "28 €",
    category: "apparel",
    status: "soon",
  },
  {
    id: "cd-mad1",
    name: {
      fr: "My African Dream Vol.1 — CD dédicacé",
      en: "My African Dream Vol.1 — Signed CD",
    },
    price: "20 €",
    category: "music",
    status: "soon",
  },
  {
    id: "vinyl-mad1",
    name: {
      fr: "My African Dream Vol.1 — Vinyle édition limitée",
      en: "My African Dream Vol.1 — Limited Vinyl",
    },
    price: "40 €",
    category: "music",
    status: "soon",
  },
  {
    id: "exp-studio",
    name: {
      fr: "Session studio avec John Solo",
      en: "Studio session with John Solo",
    },
    price: "—",
    category: "experience",
    status: "soon",
  },
];

// --- Pages SEO "paroles" (squelettes) ---
// Objectif : capter les recherches "paroles <titre> John Solo".
// Remplir `lyrics` + `story` puis passer `published: true` pour mettre en ligne.
export type Track = {
  slug: string;
  title: string;
  releaseType: "single" | "album";
  year: number;
  /** ID vidéo YouTube (embed) — laisser "" si pas de clip */
  youtubeId: string;
  /** Résumé court affiché en tête + meta description */
  intro: string;
  /** Le récit du morceau (SEO + lien fan). Vide = section masquée */
  story: string;
  /** Paroles, un couplet par entrée. Vide = section masquée */
  lyrics: string[];
  /** false = page 404 (pas encore prête / pas indexée) */
  published: boolean;
};

export const TRACKS: Track[] = [
  {
    slug: "botcho",
    title: "Bôtcho",
    releaseType: "single",
    year: 2026,
    youtubeId: "pGgBKsvsAE8",
    intro: "", // TODO: 1-2 phrases sur le morceau
    story: "", // TODO: d'où vient le titre, l'histoire derrière
    lyrics: [], // TODO: coller les paroles, un bloc par couplet
    published: false,
  },
  {
    slug: "amio",
    title: "Amio",
    releaseType: "single",
    year: 2026,
    youtubeId: "",
    intro: "",
    story: "",
    lyrics: [],
    published: false,
  },
  {
    slug: "pere",
    title: "Père",
    releaseType: "single",
    year: 2026,
    youtubeId: "",
    intro: "",
    story: "",
    lyrics: [],
    published: false,
  },
];

export function getTrack(slug: string): Track | undefined {
  return TRACKS.find((t) => t.slug === slug);
}
