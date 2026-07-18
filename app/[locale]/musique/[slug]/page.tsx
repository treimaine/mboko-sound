import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, locales, type Locale } from "@/lib/i18n";
import { TRACKS, getTrack, LINKS } from "@/lib/data";
import { Reveal } from "@/components/reveal";

// Génère une page par morceau publié, pour chaque langue.
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    TRACKS.filter((t) => t.published).map((t) => ({ locale, slug: t.slug }))
  );
}

export function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Metadata {
  const track = getTrack(params.slug);
  if (!track || !track.published) return {};
  const isFr = params.locale !== "en";
  const title = `${track.title} — John Solo${isFr ? " (paroles)" : " (lyrics)"}`;
  const description =
    track.intro ||
    (isFr
      ? `Paroles, clip et liens streaming de « ${track.title} » par John Solo — Mboko Sound.`
      : `Lyrics, video and streaming links for “${track.title}” by John Solo — Mboko Sound.`);
  return {
    title,
    description,
    alternates: {
      canonical: `/${params.locale}/musique/${track.slug}`,
      languages: {
        fr: `/fr/musique/${track.slug}`,
        en: `/en/musique/${track.slug}`,
      },
    },
    openGraph: { title, description, type: "music.song" },
  };
}

export default function TrackPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const track = getTrack(params.slug);
  if (!track || !track.published) notFound();

  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const t = dict.track;

  const platforms = [
    { label: "YouTube", href: LINKS.youtube },
    { label: "Spotify", href: LINKS.spotify },
    { label: "Apple Music", href: LINKS.appleMusic },
    { label: "Deezer", href: LINKS.deezer },
  ].filter((p) => p.href && p.href !== "#");

  // Données structurées pour Google (rich results paroles).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: track.title,
    byArtist: { "@type": "MusicGroup", name: "John Solo" },
    datePublished: String(track.year),
    ...(track.lyrics.length
      ? { lyrics: { "@type": "CreativeWork", text: track.lyrics.join("\n\n") } }
      : {}),
  };

  return (
    <article className="px-[5vw] pb-24 pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Reveal>
        <Link
          href={`/${locale}#music`}
          className="font-mono text-[11px] uppercase tracking-[0.25em] text-creme/50 transition-colors hover:text-or"
        >
          ← {t.back}
        </Link>
        <p className="mb-3 mt-6 font-mono text-[11px] uppercase tracking-[0.35em] text-ocre">
          // {t.label}
        </p>
        <h1 className="font-display text-[clamp(2.6rem,7vw,5rem)] font-black leading-tight">
          {track.title}
        </h1>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-or">
          {track.releaseType === "album" ? dict.music.album : dict.music.single} · {track.year}
        </p>
        {track.intro && (
          <p className="mt-6 max-w-2xl italic leading-relaxed text-creme/85">
            {track.intro}
          </p>
        )}
      </Reveal>

      {track.youtubeId && (
        <Reveal>
          <div className="relative mt-12 aspect-video max-w-3xl border border-ocre/25 bg-brun/40">
            <iframe
              src={`https://www.youtube.com/embed/${track.youtubeId}`}
              title={`${track.title} — John Solo`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </Reveal>
      )}

      {platforms.length > 0 && (
        <Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="self-center font-mono text-[10px] uppercase tracking-[0.2em] text-creme/50">
              {t.listenOn}
            </span>
            {platforms.map((p) => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-creme/30 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-or hover:text-or"
              >
                {p.label}
              </a>
            ))}
          </div>
        </Reveal>
      )}

      {track.story && (
        <Reveal>
          <section className="mt-16 max-w-2xl">
            <h2 className="mb-5 font-display text-2xl font-black">{t.storyTitle}</h2>
            <p className="italic leading-relaxed text-creme/85">{track.story}</p>
          </section>
        </Reveal>
      )}

      {track.lyrics.length > 0 && (
        <Reveal>
          <section className="mt-16 max-w-2xl">
            <h2 className="mb-6 font-display text-2xl font-black">{t.lyricsTitle}</h2>
            <div className="space-y-6">
              {track.lyrics.map((verse, i) => (
                <p
                  key={i}
                  className="whitespace-pre-line font-body leading-relaxed text-creme/90"
                >
                  {verse}
                </p>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <div className="mt-20 border-t border-ocre/25 pt-10 text-center">
          <Link
            href={`/${locale}#join`}
            className="inline-block bg-ocre px-9 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-noir transition-all hover:-translate-y-0.5 hover:bg-or"
          >
            {t.joinCta}
          </Link>
        </div>
      </Reveal>
    </article>
  );
}
