import Link from "next/link";
import { PosterSection, TickerBand, Wordmark } from "./ui";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/data";

export function Footer({
  locale,
  dict,
}: {
  locale: string;
  dict: Dictionary;
}) {
  const socials = [
    { label: "Instagram", href: LINKS.instagram },
    { label: "TikTok", href: LINKS.tiktok },
    { label: "YouTube", href: LINKS.youtubeChannel },
  ];

  return (
    <PosterSection as="footer" tone="ink" spacing="none" className="border-t border-creme">
      <div className="grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <Link href={`/${locale}`}>
          <Wordmark className="text-[clamp(4rem,10vw,10rem)] leading-none" />
        </Link>
        <div>
          <div className="flex flex-wrap items-center gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-link text-xl text-creme/75 hover:text-ocre"
              >
                {social.label}
              </a>
            ))}
            <a href={`mailto:${LINKS.bookingEmail}`} className="kinetic-link text-xl text-ocre">
              {dict.nav.booking}
            </a>
          </div>
          <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.2em] text-creme/40 md:text-right">
            © 2026 Mboko Sound — {dict.footer.rights}
          </p>
        </div>
      </div>
      <div className="-mx-gutter">
        <TickerBand items={socials.map((social) => social.label)} tone="signal" />
      </div>
    </PosterSection>
  );
}
