"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "./reveal";
import { Badge, Pill, Section, SectionHeading } from "./ui";
import { cardVariants } from "./ui/card";
import { pillVariants } from "./ui/pill";
import type { Dictionary, Locale } from "@/lib/i18n";
import { PRODUCTS, LINKS, type ProductCategory } from "@/lib/data";

const CATEGORY_TONES: Record<ProductCategory, string> = {
  apparel: "from-brun to-noir",
  music: "from-foret/70 to-noir",
  experience: "from-terra/50 to-noir",
};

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
  return (
    <Reveal delay={0.06 * index}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        className={cardVariants({ variant: "solid", className: "group" })}
      >
        <div
          className={`relative flex aspect-square items-center justify-center bg-gradient-to-br ${CATEGORY_TONES[product.category]}`}
        >
          <span className="select-none font-display text-4xl font-black italic text-creme/15 transition-colors group-hover:text-ocre/30">
            Mboko
          </span>
          <Badge className="absolute left-4 top-4" variant={product.status === "preorder" ? "gold" : "muted"}>
            {product.status === "preorder" ? dict.shop.preorder : dict.shop.soon}
          </Badge>
        </div>
        <div className="flex items-start justify-between gap-3 p-5">
          <div>
            <h3 className="font-display text-base font-bold leading-snug">
              {product.name[locale]}
            </h3>
            <p className="mt-1.5 ds-label tracking-wide text-creme/50">
              {dict.shop.categories[product.category]}
            </p>
          </div>
          <span className="font-mono text-sm text-or">{product.price}</span>
        </div>
        <div className="border-t border-ocre/15 p-4">
          {product.status === "preorder" ? (
            <Pill
              variant="gold"
              size="block"
              href={`mailto:${LINKS.bookingEmail}?subject=${encodeURIComponent(
                `Shop — ${product.name[locale]}`
              )}`}
            >
              {dict.shop.preorder}
            </Pill>
          ) : (
            <Link
              href={`/${locale}#join`}
              className={pillVariants({ size: "block" })}
            >
              {dict.shop.notifyMe}
            </Link>
          )}
        </div>
      </motion.div>
    </Reveal>
  );
}

export function ShopPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const featured = PRODUCTS.slice(0, 3);
  return (
    <Section>
      <Reveal>
        <SectionHeading
          label={dict.shop.label}
          title={dict.shop.title}
          titleEm={dict.shop.titleEm}
          className="[&_h2]:mb-5"
        />
        <p className="max-w-xl italic text-creme/80">{dict.shop.intro}</p>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} dict={dict} locale={locale} index={i} />
        ))}
      </div>
      <Reveal delay={0.15}>
        <div className="mt-12 text-center">
          <Link
            href={`/${locale}/shop`}
            className={pillVariants({
              variant: "gold",
              className: "px-9 py-4 transition-all hover:-translate-y-0.5",
            })}
          >
            {dict.shop.viewAll} →
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
