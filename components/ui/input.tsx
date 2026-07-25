import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full border-b-2 border-x-0 border-t-0 border-current bg-transparent px-0 py-4 font-display text-3xl uppercase text-current placeholder:text-current/45 focus:border-creme focus:outline-none transition-colors ease-brand md:text-5xl",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
export { Input };
