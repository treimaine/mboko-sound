import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex -rotate-2 items-center border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.22em]",
  {
    variants: {
      variant: {
        gold: "border-or text-or",
        muted: "border-creme/30 text-creme/60",
      },
    },
    defaultVariants: { variant: "gold" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
