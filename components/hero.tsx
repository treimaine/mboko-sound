"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { LINKS } from "@/lib/data";

export function Hero({ locale, dict }: { locale: string; dict: Dictionary }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120]);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.jpg"
          alt="John Solo"
          fill
          priority
          className="object-cover object-[70%_15%] saturate-[.92]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/40 via-noir/10 to-noir" />
        <div className="absolute inset-0 bg-gradient-to-r from-noir/60 via-transparent to-transparent" />
      </motion.div>

      <div className="w-full px-[5vw] pb-[10vh]">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-or"
        >
          {dict.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28 }}
          className="font-display text-[clamp(3.5rem,12vw,9rem)] font-black leading-[0.9]"
        >
          John <em className="block italic text-ocre">Solo</em>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-6 max-w-lg italic text-creme/85 md:text-lg"
        >
          {dict.hero.tagline} {dict.hero.sub}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ocre px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-noir transition-all hover:-translate-y-0.5 hover:bg-or"
          >
            <Play size={14} fill="currentColor" /> {dict.hero.listen}
          </a>
          <Link
            href={`/${locale}#join`}
            className="border border-creme/40 px-8 py-4 font-mono text-xs uppercase tracking-[0.22em] text-creme transition-all hover:-translate-y-0.5 hover:border-or hover:text-or"
          >
            {dict.hero.join}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
