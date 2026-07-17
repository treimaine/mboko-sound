import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.22em] text-xs transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-or disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-ocre text-noir font-bold hover:bg-or hover:-translate-y-0.5",
        ghost:
          "border border-creme/40 text-creme hover:border-or hover:text-or hover:-translate-y-0.5",
        link: "text-or underline-offset-4 hover:underline",
      },
      size: {
        default: "px-8 py-4",
        sm: "px-5 py-2.5",
        lg: "px-10 py-5 text-sm",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
