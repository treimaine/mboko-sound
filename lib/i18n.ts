export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export const dictionaries = {
  fr: {
    nav: {
      music: "Musique",
      live: "Live",
      story: "Histoire",
      shop: "Shop",
      booking: "Booking",
      subscribe: "Rejoindre",
    },
    hero: {
      eyebrow: "Mboko Sound · Makossa · Afrobeat · Hip-Hop",
      tagline: "L'authentique africain, le son d'aujourd'hui.",
      sub: "De Douala à la France — un son inédit, un héritage vivant.",
      listen: "Écouter",
      shop: "Entrer dans le shop",
      join: "Rejoindre le mouvement",
      motion: "Héritage\nen mouvement",
    },
    marquee: [
      "Mboko Sound",
      "The Real African Sound — Reborn",
      "My African Dream Vol.1",
      "Héritage",
      "Authenticité",
      "Transmission",
    ],
    music: {
      label: "Musique",
      title: "Un son qui ne s'imite pas.",
      titleEm: "Une mémoire qui ne se tait pas.",
      album: "Album",
      single: "Single",
      listenOn: "Écouter sur",
    },
    live: {
      label: "Live",
      title: "Sur scène",
      upcoming: "À venir",
      past: "Joué",
      tba: "Date à confirmer",
      notify: "Être prévenu·e",
      empty: "De nouvelles dates arrivent. Sois dans la salle avant tout le monde.",
    },
    story: {
      label: "Histoire",
      title: "Pas une imitation.",
      titleEm: "Une continuation.",
      p1: "John Solo porte en lui deux mondes. Son prénom, celui qu'on lui a donné à la naissance. Solo — le nom de scène de son père guitariste, transmis en héritage silencieux.",
      p2: "Du Cameroun à la France, il forge un son qui ne ressemble à aucun autre : makossa, afrobeat et hip-hop tissés avec des instruments traditionnels et des textures électroniques.",
      p3: "Mboko Sound — l'authentique africain, réinventé pour aujourd'hui.",
      pillars: [
        {
          title: "Héritage",
          text: "Le nom Solo vient de son père. La musique vient de ses ancêtres. Pas un artiste qui s'inspire de l'Afrique — l'Afrique qui s'exprime.",
        },
        {
          title: "Authenticité",
          text: "Mboko. Le vrai. Un son construit de l'intérieur — makossa, afrobeat, hip-hop fusionnés avec des instruments traditionnels.",
        },
        {
          title: "Transmission",
          text: "Recevoir et passer. Du père au fils, du fils au monde. Chaque morceau est un pont entre les générations et les continents.",
        },
      ],
    },
    shop: {
      label: "Shop",
      title: "Plus que de la musique.",
      titleEm: "Une expérience.",
      intro:
        "Le premier drop est en préparation : textile, éditions limitées et expériences autour du Mboko Sound. Inscris-toi — les membres sont servis en premier.",
      soon: "Bientôt",
      preorder: "Précommander",
      notifyMe: "Me prévenir",
      viewAll: "Voir tout le shop",
      categories: { apparel: "Textile", music: "Musique", experience: "Expérience" },
    },
    newsletter: {
      title: "Rejoins le mouvement",
      text: "Concerts, sorties, drops du shop — et bientôt l'espace membre : paroles, démos et préventes en avant-première.",
      placeholder: "Ton email",
      cta: "Rejoindre",
      sending: "Envoi…",
      legal: "Zéro spam. Juste le Mboko Sound.",
      success: "Bienvenue dans le mouvement 🌍 À très vite.",
      error: "Oups, ça n'a pas marché. Réessaie dans un instant.",
    },
    booking: {
      title: "Booking & Press",
      text: "Concerts, festivals, presse — press kit complet, rider technique et extraits live sur demande.",
      cta: "Demande de booking",
    },
    track: {
      label: "Paroles",
      listen: "Écouter",
      lyricsTitle: "Paroles",
      storyTitle: "L'histoire du morceau",
      listenOn: "Écouter sur",
      back: "Toute la musique",
      joinCta: "Recevoir les prochaines sorties en avant-première",
    },
    footer: { rights: "Tous droits réservés" },
  },
  en: {
    nav: {
      music: "Music",
      live: "Live",
      story: "Story",
      shop: "Shop",
      booking: "Booking",
      subscribe: "Join",
    },
    hero: {
      eyebrow: "Mboko Sound · Makossa · Afrobeat · Hip-Hop",
      tagline: "The real African sound — reborn.",
      sub: "From Douala to France — a one-of-a-kind sound, a living heritage.",
      listen: "Listen",
      shop: "Enter the shop",
      join: "Join the movement",
      motion: "Heritage\nin motion",
    },
    marquee: [
      "Mboko Sound",
      "The Real African Sound — Reborn",
      "My African Dream Vol.1",
      "Heritage",
      "Authenticity",
      "Transmission",
    ],
    music: {
      label: "Music",
      title: "A sound that can't be imitated.",
      titleEm: "A memory that won't be silenced.",
      album: "Album",
      single: "Single",
      listenOn: "Listen on",
    },
    live: {
      label: "Live",
      title: "On stage",
      upcoming: "Upcoming",
      past: "Played",
      tba: "Date TBA",
      notify: "Get notified",
      empty: "New dates are coming. Be in the room before everyone else.",
    },
    story: {
      label: "Story",
      title: "Not an imitation.",
      titleEm: "A continuation.",
      p1: "John Solo carries two worlds within him. His first name, given at birth. Solo — his guitarist father's stage name, passed down as a silent inheritance.",
      p2: "From Cameroon to France, he forges a sound like no other: makossa, afrobeat and hip-hop woven with traditional instruments and electronic textures.",
      p3: "Mboko Sound — the real African sound, reinvented for today.",
      pillars: [
        {
          title: "Heritage",
          text: "The name Solo comes from his father. The music comes from his ancestors. Not an artist inspired by Africa — Africa expressing itself.",
        },
        {
          title: "Authenticity",
          text: "Mboko. The real thing. A sound built from within — makossa, afrobeat and hip-hop fused with traditional instruments.",
        },
        {
          title: "Transmission",
          text: "Receive and pass on. From father to son, from son to the world. Every track is a bridge between generations and continents.",
        },
      ],
    },
    shop: {
      label: "Shop",
      title: "More than music.",
      titleEm: "An experience.",
      intro:
        "The first drop is in the making: apparel, limited editions and experiences built around the Mboko Sound. Sign up — members get served first.",
      soon: "Coming soon",
      preorder: "Pre-order",
      notifyMe: "Notify me",
      viewAll: "View full shop",
      categories: { apparel: "Apparel", music: "Music", experience: "Experience" },
    },
    newsletter: {
      title: "Join the movement",
      text: "Shows, releases, shop drops — and soon the members area: lyrics, demos and presales first.",
      placeholder: "Your email",
      cta: "Join",
      sending: "Sending…",
      legal: "Zero spam. Just the Mboko Sound.",
      success: "Welcome to the movement 🌍 Talk soon.",
      error: "Oops, that didn't work. Try again in a moment.",
    },
    booking: {
      title: "Booking & Press",
      text: "Shows, festivals, press — full press kit, tech rider and live footage on request.",
      cta: "Booking request",
    },
    track: {
      label: "Lyrics",
      listen: "Listen",
      lyricsTitle: "Lyrics",
      storyTitle: "The story behind the track",
      listenOn: "Listen on",
      back: "All the music",
      joinCta: "Get the next releases before everyone else",
    },
    footer: { rights: "All rights reserved" },
  },
};

export type Dictionary = (typeof dictionaries)["fr"];

export function getDictionary(locale: string): Dictionary {
  return dictionaries[(locale as Locale) in dictionaries ? (locale as Locale) : "fr"];
}
