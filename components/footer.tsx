import Link from "next/link";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/data";

export function Footer({ locale, dict }: { locale: string; dict: Dictionary }) {
  const socials = [
    { label: "Instagram", href: LINKS.instagram },
    { label: "TikTok", href: LINKS.tiktok },
    { label: "YouTube", href: LINKS.youtubeChannel },
  ];
  return (
    <footer className="flex flex-wrap items-center justify-between gap-6 px-[5vw] py-14">
      <Link href={`/${locale}`} className="font-display text-lg font-black">
        John <em className="italic text-ocre">Solo</em>
      </Link>
      <div className="flex flex-wrap items-center gap-6">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-creme/70 transition-colors hover:text-or"
          >
            {s.label}
          </a>
        ))}
        <a
          href={`mailto:${LINKS.bookingEmail}`}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-or/80 transition-colors hover:text-or"
        >
          {dict.nav.booking}
        </a>
      </div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-creme/40">
        © 2026 Mboko Sound — {dict.footer.rights}
      </p>
    </footer>
  );
}
