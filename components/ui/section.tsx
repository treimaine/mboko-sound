import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * <Section> — bloc de page standard du design system.
 * Gère la gouttière latérale, le rythme vertical et le décalage d'ancre
 * (scroll-mt) de façon unifiée. Les variantes de fond couvrent tous les
 * arrière-plans utilisés sur le site.
 */
const sectionVariants = cva("px-gutter scroll-mt-20", {
  variants: {
    tone: {
      default: "",
      surface: "bg-brun",
      bordered: "border-y border-ocre/25",
      spotlight:
        "bg-[radial-gradient(ellipse_at_50%_0%,rgba(62,31,10,.8),#0D0906_70%)]",
    },
    spacing: {
      default: "py-section",
      tight: "py-24",
      none: "",
    },
  },
  defaultVariants: { tone: "default", spacing: "default" },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: "section" | "footer" | "div";
}

export function Section({
  className,
  tone,
  spacing,
  as: Tag = "section",
  ...props
}: SectionProps) {
  return (
    <Tag className={cn(sectionVariants({ tone, spacing }), className)} {...props} />
  );
}

/** <Container> — largeur de lecture contrainte et centrée. */
export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto max-w-xl", className)} {...props} />;
}
