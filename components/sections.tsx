import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";
import { Badge, Card, Pill, Section, SectionHeading, Eyebrow } from "./ui";
import type { Dictionary, Locale } from "@/lib/i18n";
import { LINKS, RELEASES, SHOWS, getTrack } from "@/lib/data";

export function MusicSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const platforms = [
    { label: "YouTube", href: LINKS.youtube },
    { label: "Spotify", href: LINKS.spotify },
    { label: "Apple Music", href: LINKS.appleMusic },
    { label: "Deezer", href: LINKS.deezer },
  ];
  return (
    <Section id="music">
      <Reveal>
        <SectionHeading
          label={dict.music.label}
          title={dict.music.title}
          titleEm={dict.music.titleEm}
        />
      </Reveal>
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="relative aspect-video border border-ocre/25 bg-brun/40">
            <iframe
              src={LINKS.youtubeEmbed}
              title="John Solo — official video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="self-center ds-label text-creme/50">
              {dict.music.listenOn}
            </span>
            {platforms.map((p) => (
              <Pill
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.label}
              </Pill>
            ))}
          </div>
        </Reveal>
        <div className="space-y-5">
          {RELEASES.map((r, i) => {
            const track = getTrack(r.id);
            const hasPage = track?.published;
            const inner = (
              <Card
                interactive
                className="group flex items-baseline justify-between gap-4 p-7"
              >
                <div>
                  <h3 className="font-display text-xl font-bold">
                    {r.title}
                    {hasPage && (
                      <span className="ml-2 ds-label tracking-wide text-ocre">
                        · {dict.track.label}
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 ds-label tracking-wide text-or">
                    {r.type === "album" ? dict.music.album : dict.music.single} · {r.year}
                  </p>
                </div>
                <span className="font-mono text-sm text-creme/35">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Card>
            );
            return (
              <Reveal key={r.id} delay={0.1 * i}>
                {hasPage ? (
                  <Link href={`/${locale}/musique/${track!.slug}`} className="block">
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function LiveSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hasUpcoming = SHOWS.some((s) => s.status === "upcoming");
  return (
    <Section id="live" tone="surface">
      <Reveal>
        <SectionHeading label={dict.live.label} title={dict.live.title} />
      </Reveal>
      {!hasUpcoming && (
        <Reveal>
          <Card
            variant="outline"
            className="mb-10 flex flex-wrap items-center justify-between gap-5 p-7"
          >
            <p className="italic text-creme/85">{dict.live.empty}</p>
            <Pill
              variant="gold"
              href={`/${locale}#join`}
              className="shrink-0 px-6 py-3"
            >
              {dict.live.notify}
            </Pill>
          </Card>
        </Reveal>
      )}
      <Reveal>
        <div className="divide-y divide-creme/15 border-y border-creme/15">
          {SHOWS.map((s) => (
            <div
              key={s.id}
              className="grid items-center gap-4 py-8 md:grid-cols-[180px_1fr_auto]"
            >
              <div className="font-display text-2xl font-black text-or">
                {s.date[locale]}
              </div>
              <div>
                <div className="font-display text-xl font-bold">{s.venue}</div>
                <div className="mt-1.5 ds-label tracking-wide text-creme/60">
                  {s.city}
                </div>
              </div>
              <Badge variant={s.status === "upcoming" ? "gold" : "muted"}>
                {s.status === "upcoming" ? dict.live.upcoming : dict.live.past}
              </Badge>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function StorySection({ dict }: { dict: Dictionary }) {
  return (
    <Section id="story">
      <Reveal>
        <SectionHeading
          label={dict.story.label}
          title={dict.story.title}
          titleEm={dict.story.titleEm}
        />
      </Reveal>
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            {/* object-[50%_78%] : masque le texte incrusté en haut de fur.jpg */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/fur.jpg"
                alt="John Solo"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-[50%_78%] saturate-[.95]"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 left-4 top-4 -z-10 border border-ocre" />
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="space-y-6 italic leading-relaxed text-creme/90">
            <p>{dict.story.p1}</p>
            <p>{dict.story.p2}</p>
            <p className="font-display text-lg font-bold not-italic text-or">
              {dict.story.p3}
            </p>
          </div>
        </Reveal>
      </div>
      <div className="mt-20 grid gap-8 md:grid-cols-3">
        {dict.story.pillars.map((p, i) => (
          <Reveal key={p.title} delay={0.08 * i}>
            <div className="border-t-2 border-ocre pt-6">
              <h3 className="mb-3 font-display text-2xl font-black">{p.title}</h3>
              <p className="font-mono text-xs leading-relaxed text-creme/75">
                {p.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function BookingSection({ dict }: { dict: Dictionary }) {
  return (
    <Section id="booking" tone="spotlight" className="text-center">
      <Reveal>
        <Eyebrow marker className="mb-3">
          {dict.booking.title}
        </Eyebrow>
        <p className="mx-auto mb-10 max-w-xl italic leading-relaxed text-creme/85">
          {dict.booking.text}
        </p>
        <a
          href={`mailto:${LINKS.bookingEmail}?subject=Booking%20—%20John%20Solo%20%7C%20Mboko%20Sound`}
          className="inline-block bg-ocre px-10 py-5 font-mono text-xs font-bold uppercase tracking-label text-noir transition-all ease-brand hover:-translate-y-0.5 hover:bg-or"
        >
          {dict.booking.cta}
        </a>
      </Reveal>
    </Section>
  );
}
