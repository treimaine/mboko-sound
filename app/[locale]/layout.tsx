import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, getDictionary, type Locale } from "@/lib/i18n";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { LINKS } from "@/lib/data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const isFr = params.locale !== "en";
  const description = isFr
    ? "John Solo — Mboko Sound. L'authentique africain, le son d'aujourd'hui. Makossa, afrobeat, hip-hop — du Cameroun à la France. Album My African Dream Vol.1."
    : "John Solo — Mboko Sound. The real African sound, reborn. Makossa, afrobeat, hip-hop — from Cameroon to France. Album My African Dream Vol.1.";
  return {
    description,
    alternates: {
      canonical: `/${params.locale}`,
      languages: { fr: "/fr", en: "/en" },
    },
    openGraph: {
      title: "John Solo — Mboko Sound",
      description,
      locale: isFr ? "fr_FR" : "en_US",
      type: "website",
      images: ["/images/hero.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: "John Solo — Mboko Sound",
      description,
      images: ["/images/hero.jpg"],
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "John Solo",
  alternateName: "Mboko Sound",
  genre: ["Makossa", "Afrobeat", "Hip-Hop"],
  foundingLocation: "Douala, Cameroun",
  url: "https://mbokosound.com",
  image: "https://mbokosound.com/images/hero.jpg",
  sameAs: [LINKS.instagram, LINKS.tiktok, LINKS.youtubeChannel, LINKS.spotify],
  album: {
    "@type": "MusicAlbum",
    name: "My African Dream, Vol.1",
    datePublished: "2025-09",
    byArtist: { "@type": "MusicGroup", name: "John Solo" },
  },
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(params.locale as Locale)) notFound();
  const dict = getDictionary(params.locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav locale={params.locale} dict={dict} />
      <main>{children}</main>
      <Footer locale={params.locale} dict={dict} />
    </>
  );
}
