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
    <div className={className}>
      <Eyebrow marker={marker} className="mb-3">
        {label}
      </Eyebrow>
      <h2 className="ds-heading mb-12">
        {title}
        {titleEm && (
          <>
            <br />
            <em className="italic text-ocre">{titleEm}</em>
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
    <span className={cn("font-display font-black", className)} {...props}>
      Mboko <em className="italic text-ocre">Sound</em>
    </span>
  );
}
