import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LINKS } from "@/lib/data";
import { BioSubscribe } from "@/components/bio-subscribe";

export const metadata: Metadata = {
  title: "John Solo — Liens",
  description:
    "Écouter John Solo : Bôtcho, Amio, My African Dream Vol.1 — Spotify, YouTube et plus. Mboko Sound.",
};

const streaming = [
  { label: "▶ Bôtcho — le clip officiel", href: LINKS.youtube, primary: true },
  { label: "Spotify", href: LINKS.spotify },
  { label: "Apple Music", href: LINKS.appleMusic },
  { label: "Deezer", href: LINKS.deezer },
  { label: "YouTube — toutes les vidéos", href: LINKS.youtubeChannel },
].filter((l) => l.href && l.href !== "#");

const socials = [
  { label: "Instagram", href: LINKS.instagram },
  { label: "TikTok", href: LINKS.tiktok },
];

export default function LiensPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-14">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-ocre">
        <Image
          src="/images/round.jpg"
          alt="John Solo"
          fill
          priority
          sizes="112px"
          className="object-cover"
        />
      </div>

      <h1 className="mt-5 font-display text-3xl font-black">
        John <em className="italic text-ocre">Solo</em>
      </h1>
      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-ocre">
        Mboko Sound · Makossa · Afrobeat · Hip-Hop
      </p>

      <div className="mt-10 w-full space-y-3">
        {streaming.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              l.primary
                ? "block w-full bg-ocre py-4 text-center font-mono text-xs font-bold uppercase tracking-[0.2em] text-noir transition-colors hover:bg-or"
                : "block w-full border border-creme/30 py-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-creme transition-colors hover:border-or hover:text-or"
            }
          >
            {l.label}
          </a>
        ))}
        <Link
          href="/fr"
          className="block w-full border border-ocre/60 py-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-or transition-colors hover:bg-ocre hover:text-noir"
        >
          Le site — mbokosound.com
        </Link>
      </div>

      <div className="mt-10 w-full border-t border-ocre/25 pt-8">
        <p className="mb-3 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-creme/60">
          Sorties, concerts, drops — avant tout le monde
        </p>
        <BioSubscribe />
      </div>

      <div className="mt-10 flex gap-8">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-creme/70 transition-colors hover:text-or"
          >
            {s.label}
          </a>
        ))}
        <a
          href={`mailto:${LINKS.bookingEmail}`}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-or/80 transition-colors hover:text-or"
        >
          Booking
        </a>
      </div>

      <p className="mt-12 font-mono text-[9px] uppercase tracking-[0.2em] text-creme/30">
        © 2026 Mboko Sound
      </p>
    </main>
  );
}
