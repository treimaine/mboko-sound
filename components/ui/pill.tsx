import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * <Pill> — lien/bouton mono encadré, capitales espacées.
 * Utilisé pour les plateformes d'écoute, les CTA secondaires, les liens de
 * précommande. Rend un <a> par défaut, ou l'élément passé via `asChild`-like
 * `as`. Pour les liens internes Next, passez le rendu à <Link> autour.
 */
const pillVariants = cva(
  "inline-flex items-center justify-center gap-2 border font-mono text-[9px] uppercase tracking-[0.22em] transition-all duration-300 ds-focus",
  {
    variants: {
      variant: {
        // contour neutre → accent au survol
        default: "border-current text-current hover:bg-creme hover:text-noir",
        // contour doré plein au survol (précommande)
        gold: "border-ocre text-ocre hover:bg-ocre hover:text-creme",
      },
      size: {
        default: "px-3 py-2",
        block: "w-full py-3 text-center",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface PillProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof pillVariants> {}

export const Pill = React.forwardRef<HTMLAnchorElement, PillProps>(
  ({ className, variant, size, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(pillVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Pill.displayName = "Pill";

export { pillVariants };
