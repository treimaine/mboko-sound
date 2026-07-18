import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full bg-transparent border border-creme/30 px-4 py-3.5 font-mono text-sm text-creme placeholder:text-creme/40 focus:border-or focus:outline-none transition-colors ease-brand",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
export { Input };
