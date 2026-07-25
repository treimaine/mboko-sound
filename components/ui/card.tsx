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
const cardVariants = cva("poster-frame relative border transition-all duration-300", {
  variants: {
    variant: {
      default: "border-current bg-transparent",
      solid: "border-creme bg-noir text-creme",
      outline: "border-current bg-transparent",
    },
    interactive: {
      true: "hover:-translate-y-1 hover:bg-ocre hover:text-creme",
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
