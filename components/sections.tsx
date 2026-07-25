import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";
import {
  ActionBand,
  Badge,
  KineticHeading,
  PosterRow,
  PosterSection,
  TickerBand,
  actionBandVariants,
} from "./ui";
import type { Dictionary, Locale } from "@/lib/i18n";
import { LINKS, RELEASES, SHOWS, getTrack } from "@/lib/data";

export function MusicSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const platforms = [
    { label: "YouTube", href: LINKS.youtube },
    { label: "Spotify", href: LINKS.spotify },
    { label: "Apple Music", href: LINKS.appleMusic },
    { label: "Deezer", href: LINKS.deezer },
  ].filter((platform) => platform.href && platform.href !== "#");

  return (
    <PosterSection id="music" tone="ink" ghost="Music">
      <Reveal variant="clip">
        <KineticHeading
          index="01"
          label={dict.music.label}
          title={dict.music.title}
          accent={dict.music.titleEm}
        />
      </Reveal>

      <div className="grid items-end gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-0">
        <Reveal variant="left" className="relative z-10 lg:-mr-10">
          <div
            className="relative aspect-[16/11] overflow-hidden border border-creme bg-noir"
            style={{ clipPath: "polygon(0 7%, 100% 0, 94% 100%, 4% 94%)" }}
          >
            <iframe
              src={LINKS.youtubeEmbed}
              title="John Solo — official video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full grayscale-[.25]"
            />
            <span className="absolute left-0 top-[7%] bg-ocre px-5 py-3 font-mono text-[9px] uppercase tracking-[0.24em]">
              {RELEASES[1].title}
            </span>
          </div>
          <div className="-mt-3 rotate-[-1.5deg]">
            <TickerBand
              items={platforms.map((platform) => platform.label)}
              tone="signal"
            />
          </div>
        </Reveal>

        <div className="border-t border-creme lg:pl-10">
          {RELEASES.map((release, index) => {
            const track = getTrack(release.id);
            const row = (
              <PosterRow
                index={String(index + 1).padStart(2, "0")}
                title={release.title}
                meta={`${release.type === "album" ? dict.music.album : dict.music.single} · ${release.year}`}
              />
            );

            return (
              <Reveal key={release.id} delay={0.04 * index}>
                {track?.published ? (
                  <Link href={`/${locale}/musique/${track.slug}`} className="block">
                    {row}
                  </Link>
                ) : (
                  row
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </PosterSection>
  );
}

export function LiveSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const hasUpcoming = SHOWS.some((show) => show.status === "upcoming");

  return (
    <PosterSection id="live" tone="paper" ghost="Live">
      <Reveal variant="clip">
        <KineticHeading index="03" label={dict.live.label} title={dict.live.title} />
      </Reveal>

      {!hasUpcoming && (
        <Reveal>
          <div className="mb-12 grid gap-6 border-y-2 border-noir py-7 md:grid-cols-[1fr_auto] md:items-center">
            <p className="max-w-2xl font-editorial text-lg italic">
              {dict.live.empty}
            </p>
            <Link
              href={`/${locale}#join`}
              className={actionBandVariants({ tone: "signal", width: "auto" })}
            >
              <span>{dict.live.notify}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      )}

      <div className="border-t-2 border-noir">
        {SHOWS.map((show, index) => (
          <Reveal key={show.id} delay={0.07 * index}>
            <div className="poster-row group grid gap-3 border-b-2 border-noir py-7 md:grid-cols-[4rem_15rem_1fr_auto] md:items-center md:px-5">
              <span className="font-mono text-[9px] opacity-55">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="font-display text-4xl uppercase leading-none md:text-5xl">
                {show.date[locale]}
              </div>
              <div>
                <div className="font-display text-2xl uppercase leading-none md:text-4xl">
                  {show.venue}
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] opacity-60">
                  {show.city}
                </div>
              </div>
              <Badge className="w-fit border-current text-current" variant="muted">
                {show.status === "upcoming" ? dict.live.upcoming : dict.live.past}
              </Badge>
            </div>
          </Reveal>
        ))}
      </div>
    </PosterSection>
  );
}

export function StorySection({ dict }: { dict: Dictionary }) {
  return (
    <PosterSection id="story" tone="ink" ghost="Solo">
      <Reveal variant="clip">
        <KineticHeading
          index="04"
          label={dict.story.label}
          title={dict.story.title}
          accent={dict.story.titleEm}
        />
      </Reveal>

      <div className="grid gap-0 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal variant="left">
          <div className="relative min-h-[34rem] overflow-hidden border-y border-creme">
            <div
              className="absolute inset-0"
              style={{ clipPath: "polygon(0 0, 53% 5%, 45% 100%, 0 94%)" }}
            >
              <Image
                src="/images/fur.jpg"
                alt="John Solo"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-[50%_78%] grayscale"
              />
              <div className="grain-photo absolute inset-0 opacity-50 mix-blend-overlay" />
            </div>
            <div
              className="absolute inset-0"
              style={{ clipPath: "polygon(51% 5%, 100% 0, 100% 95%, 44% 100%)" }}
            >
              <Image
                src="/images/fur.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-[50%_78%] grayscale"
              />
              <div className="absolute inset-0 bg-ocre/70 mix-blend-color" />
              <div className="absolute inset-0 bg-ocre/25" />
              <div className="grain-photo absolute inset-0 opacity-60 mix-blend-overlay" />
              <div className="grain-photo absolute inset-0 opacity-30 mix-blend-multiply" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col border-b border-t border-creme lg:border-l">
            {[dict.story.p1, dict.story.p2].map((paragraph, index) => (
              <p
                key={paragraph}
                className="grid flex-1 grid-cols-[2.5rem_1fr] gap-3 border-b border-creme/40 p-6 font-editorial text-base leading-relaxed last:border-b-0 md:p-8 md:text-lg"
              >
                <span className="font-mono text-[9px] not-italic opacity-55">
                  0{index + 1}
                </span>
                {paragraph}
              </p>
            ))}
            <p className="bg-ocre p-6 font-display text-[clamp(2.7rem,5vw,5.5rem)] uppercase leading-[0.82] md:p-8">
              {dict.story.p3}
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-16 border-t border-creme">
        {dict.story.pillars.map((pillar, index) => (
          <Reveal key={pillar.title} delay={0.05 * index}>
            <PosterRow
              index={`0${index + 1}`}
              title={pillar.title}
              meta={pillar.text}
              trailing="—"
            />
          </Reveal>
        ))}
      </div>
    </PosterSection>
  );
}

export function BookingSection({ dict }: { dict: Dictionary }) {
  return (
    <PosterSection
      id="booking"
      tone="paper"
      spacing="tight"
      ghost="Booking"
    >
      <Reveal variant="clip">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.28em]">
              06 / {dict.booking.title}
            </p>
            <p className="max-w-[12ch] font-display text-[clamp(3.75rem,9vw,9rem)] uppercase leading-[0.8] tracking-[-0.04em]">
              {dict.booking.text}
            </p>
          </div>
          <ActionBand
            href={`mailto:${LINKS.bookingEmail}?subject=Booking%20—%20John%20Solo%20%7C%20Mboko%20Sound`}
            tone="signal"
            className="mb-2"
          >
            {dict.booking.cta}
          </ActionBand>
        </div>
      </Reveal>
    </PosterSection>
  );
}
