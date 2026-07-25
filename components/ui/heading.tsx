import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * <Eyebrow> — sur-titre mono en capitales espacées.
 * `marker` ajoute le préfixe "// " signature de la marque.
 */
export function Eyebrow({
  children,
  marker = false,
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & { marker?: boolean }) {
  return (
    <p className={cn("ds-eyebrow", className)} {...props}>
      {marker && "// "}
      {children}
    </p>
  );
}

/**
 * <SectionHeading> — l'en-tête standard des sections : sur-titre + titre
 * display, avec seconde ligne optionnelle en italique accentuée.
 */
export function SectionHeading({
  label,
  title,
  titleEm,
  marker = true,
  className,
}: {
  label: string;
  title: string;
  titleEm?: string;
  marker?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mb-[clamp(3rem,7vw,7rem)]", className)}>
      <Eyebrow marker={marker} className="mb-5">
        {label}
      </Eyebrow>
      <h2 className="max-w-[13ch] font-display text-[clamp(4rem,11vw,11rem)] uppercase leading-[0.78] tracking-[-0.045em]">
        {title}
        {titleEm && (
          <>
            <br />
            <span className="poster-outline">{titleEm}</span>
          </>
        )}
      </h2>
    </div>
  );
}

/** Logo textuel "Mboko Sound" — un seul endroit pour la marque nominale. */
export function Wordmark({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 font-display uppercase tracking-[0.02em]",
        className
      )}
      {...props}
    >
      Mboko <span className="text-ocre">Sound</span>
    </span>
  );
}
