import Link from "next/link";
import { Section, Wordmark } from "./ui";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/data";

export function Footer({ locale, dict }: { locale: string; dict: Dictionary }) {
  const socials = [
    { label: "Instagram", href: LINKS.instagram },
    { label: "TikTok", href: LINKS.tiktok },
    { label: "YouTube", href: LINKS.youtubeChannel },
  ];
  return (
    <Section
      as="footer"
      spacing="none"
      className="flex flex-wrap items-center justify-between gap-6 py-14"
    >
      <Link href={`/${locale}`}>
        <Wordmark className="text-lg" />
      </Link>
      <div className="flex flex-wrap items-center gap-6">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ds-label text-creme/70 transition-colors hover:text-or"
          >
            {s.label}
          </a>
        ))}
        <a
          href={`mailto:${LINKS.bookingEmail}`}
          className="ds-label text-or/80 transition-colors hover:text-or"
        >
          {dict.nav.booking}
        </a>
      </div>
      <p className="ds-label tracking-wide text-creme/40">
        © 2026 Mboko Sound — {dict.footer.rights}
      </p>
    </Section>
  );
}
