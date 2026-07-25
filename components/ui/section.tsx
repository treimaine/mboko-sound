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
      default: "bg-noir text-creme",
      surface: "bg-creme text-noir",
      bordered: "border-y border-creme/25 bg-noir text-creme",
      spotlight: "bg-ocre text-creme",
      ink: "bg-noir text-creme",
      paper: "bg-creme text-noir",
      signal: "bg-ocre text-creme",
    },
    spacing: {
      default: "py-section",
      tight: "py-section-tight",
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
