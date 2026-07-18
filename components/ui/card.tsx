import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * <Card> — conteneur encadré du design system.
 * - default : carte cuivre translucide (releases, listes)
 * - solid   : carte noire pleine (produits shop)
 * - outline : simple contour accentué (bannières)
 * `interactive` active l'état de survol standard (bordure + fond).
 */
const cardVariants = cva("border transition-colors", {
  variants: {
    variant: {
      default: "border-ocre/20 bg-brun/25",
      solid: "border-ocre/20 bg-noir",
      outline: "border-or/40 bg-noir/30",
    },
    interactive: {
      true: "hover:border-ocre hover:bg-brun/45",
      false: "",
    },
  },
  defaultVariants: { variant: "default", interactive: false },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export function Card({ className, variant, interactive, ...props }: CardProps) {
  return (
    <div
      className={cn(cardVariants({ variant, interactive }), className)}
      {...props}
    />
  );
}

export { cardVariants };
