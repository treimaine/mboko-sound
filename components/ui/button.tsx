import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "action-band inline-flex items-center justify-between gap-5 font-display uppercase leading-none tracking-[0.04em] transition-all duration-300 ease-brand ds-focus disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-ocre text-creme hover:bg-creme hover:text-noir",
        ghost:
          "border-y border-current text-current hover:bg-current hover:text-noir",
        link: "px-0 text-current underline-offset-4 hover:text-ocre hover:underline",
      },
      size: {
        default: "min-h-14 px-7 py-4 text-lg",
        sm: "min-h-11 px-5 py-3 text-sm",
        lg: "min-h-20 px-9 py-5 text-2xl",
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
