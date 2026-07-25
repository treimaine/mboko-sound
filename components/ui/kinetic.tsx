import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const posterSectionVariants = cva(
  "poster-section relative isolate overflow-hidden px-gutter scroll-mt-20",
  {
    variants: {
      tone: {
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
    defaultVariants: { tone: "ink", spacing: "default" },
  }
);

export interface PosterSectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof posterSectionVariants> {
  as?: "section" | "footer" | "div";
  index?: string;
  ghost?: string;
}

export function PosterSection({
  as: Tag = "section",
  tone,
  spacing,
  index,
  ghost,
  className,
  children,
  ...props
}: PosterSectionProps) {
  return (
    <Tag
      className={cn(posterSectionVariants({ tone, spacing }), className)}
      data-poster-tone={tone ?? "ink"}
      {...props}
    >
      {ghost && (
        <span aria-hidden="true" className="poster-ghost">
          {ghost}
        </span>
      )}
      {index && (
        <span className="absolute left-gutter top-6 z-20 font-mono text-[10px] uppercase tracking-[0.28em] opacity-60">
          {index}
        </span>
      )}
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}

export function IndexLabel({
  index,
  children,
  className,
}: {
  index: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.28em]",
        className
      )}
    >
      <span aria-hidden="true" className="h-2 w-2 bg-current" />
      {index} / {children}
    </p>
  );
}

export function KineticHeading({
  title,
  accent,
  label,
  index = "00",
  className,
}: {
  title: string;
  accent?: string;
  label: string;
  index?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-heading", className)}>
      <IndexLabel index={index} className="mb-5">
        {label}
      </IndexLabel>
      <h2 className="max-w-[15ch] font-display text-[clamp(4.25rem,11vw,11rem)] uppercase leading-[0.77] tracking-[-0.045em]">
        <span className="poster-grain-text poster-condensed">{title}</span>
        {accent && (
          <>
            <br />
            <span className="poster-outline poster-condensed">{accent}</span>
          </>
        )}
      </h2>
    </header>
  );
}

export const actionBandVariants = cva(
  "action-band group inline-flex min-h-16 items-center justify-between gap-8 px-6 py-4 font-display text-xl uppercase leading-none tracking-[0.035em] transition-[color,background-color,transform] duration-300 ease-brand ds-focus md:min-h-20 md:px-9 md:text-3xl",
  {
    variants: {
      tone: {
        signal: "bg-ocre text-creme hover:bg-creme hover:text-noir",
        paper: "bg-creme text-noir hover:bg-ocre hover:text-creme",
        ink: "bg-noir text-creme hover:bg-creme hover:text-noir",
        outline:
          "border-y border-current bg-transparent text-current hover:bg-current hover:text-noir",
      },
      width: {
        auto: "w-fit min-w-[17rem]",
        full: "w-full",
      },
    },
    defaultVariants: { tone: "signal", width: "auto" },
  }
);

export interface ActionBandProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof actionBandVariants> {}

export const ActionBand = React.forwardRef<HTMLAnchorElement, ActionBandProps>(
  ({ className, tone, width, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(actionBandVariants({ tone, width }), className)}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="text-[1.4em] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1"
      >
        ↗
      </span>
    </a>
  )
);
ActionBand.displayName = "ActionBand";

export function PosterRow({
  index,
  title,
  meta,
  trailing = "↗",
  className,
}: {
  index: string;
  title: React.ReactNode;
  meta?: React.ReactNode;
  trailing?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "poster-row group grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-current py-5 md:grid-cols-[4rem_1fr_minmax(8rem,.35fr)_auto] md:px-5 md:py-7",
        className
      )}
    >
      <span className="font-mono text-[9px] opacity-55">{index}</span>
      <div className="font-display text-[clamp(2rem,5vw,5.25rem)] uppercase leading-[0.82] tracking-[-0.025em] transition-transform duration-300 group-hover:translate-x-3">
        {title}
      </div>
      {meta && (
        <div className="col-start-2 font-mono text-[9px] uppercase tracking-[0.2em] opacity-60 md:col-start-auto">
          {meta}
        </div>
      )}
      <span className="text-2xl opacity-0 transition-opacity group-hover:opacity-100">
        {trailing}
      </span>
    </div>
  );
}

export function TickerBand({
  items,
  tone = "signal",
  reverse = false,
  className,
}: {
  items: string[];
  tone?: "signal" | "paper" | "ink";
  reverse?: boolean;
  className?: string;
}) {
  const content = [...items, ...items];
  return (
    <div
      aria-label={items.join(", ")}
      className={cn(
        "ticker-band overflow-hidden border-y border-current py-3 font-display text-2xl uppercase leading-none md:py-4 md:text-4xl",
        tone === "signal" && "bg-ocre text-creme",
        tone === "paper" && "bg-creme text-noir",
        tone === "ink" && "bg-noir text-creme",
        className
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "flex w-max animate-marquee items-center",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {content.map((item, index) => (
          <React.Fragment key={`${item}-${index}`}>
            <span className="px-6">{item}</span>
            <span className="text-[.65em]">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export { posterSectionVariants };
