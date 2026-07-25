"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./reveal";
import {
  Badge,
  KineticHeading,
  PosterSection,
  actionBandVariants,
} from "./ui";
import type { Dictionary, Locale } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/data";

export function ProductCard({
  product,
  dict,
  locale,
  index = 0,
}: {
  product: (typeof PRODUCTS)[number];
  dict: Dictionary;
  locale: Locale;
  index?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <Reveal delay={0.06 * index}>
      <motion.article
        whileHover={reduce ? undefined : { y: -10, rotate: (index % 3) - 1 }}
        className="group relative flex min-h-[25rem] flex-col justify-between overflow-hidden border-b border-creme p-6 last:border-b-0 lg:min-h-[32rem] lg:border-b-0 lg:border-r lg:last:border-r-0"
      >
        <span
          aria-hidden="true"
          className="absolute -left-4 top-1/2 -translate-y-1/2 font-display text-[9rem] uppercase leading-none text-noir/10 md:text-[12rem]"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="relative z-10 flex items-start justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em]">
            {dict.shop.categories[product.category]}
          </span>
          <Badge className="border-creme text-creme" variant="muted">
            {dict.shop.soon}
          </Badge>
        </div>
        <div className="relative z-10">
          <h3 className="font-display text-[clamp(3rem,6vw,6rem)] uppercase leading-[0.78] tracking-[-0.035em]">
            {product.name[locale]}
          </h3>
          <p className="mt-5 font-mono text-sm">{product.price}</p>
          <Link
            href={`/${locale}#join`}
            className="mt-6 inline-flex border-b border-creme pb-1 font-display text-xl uppercase"
          >
            {dict.shop.notifyMe} →
          </Link>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function ShopPreview({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <PosterSection id="shop" tone="signal" ghost="Drop">
      <Reveal variant="clip">
        <KineticHeading
          index="02"
          label={dict.shop.label}
          title={dict.shop.title}
          accent={dict.shop.titleEm}
        />
      </Reveal>

      <div className="grid border-y border-creme lg:grid-cols-3">
        {featured.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            dict={dict}
            locale={locale}
            index={index}
          />
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-2xl font-editorial text-lg italic">
          {dict.shop.intro}
        </p>
        <Link
          href={`/${locale}/shop`}
          className={actionBandVariants({ tone: "ink", width: "auto" })}
        >
          <span>{dict.shop.viewAll}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </PosterSection>
  );
}
