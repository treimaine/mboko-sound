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
  "inline-flex items-center justify-center gap-2 ds-label border px-4 py-2.5 transition-colors ds-focus",
  {
    variants: {
      variant: {
        // contour neutre → accent au survol
        default: "border-creme/30 text-creme hover:border-or hover:text-or",
        // contour doré plein au survol (précommande)
        gold: "border-or text-or hover:bg-ocre hover:text-noir hover:border-ocre",
      },
      size: {
        default: "px-4 py-2.5",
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
