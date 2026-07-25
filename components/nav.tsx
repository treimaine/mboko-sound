"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LanguageToggle } from "./language-toggle";
import { Wordmark } from "./ui/heading";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";

export function Nav({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 40);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ordre = ordre des sections sur la landing page.
  const links = [
    { href: `/${locale}#music`, label: dict.nav.music },
    { href: `/${locale}#shop`, label: dict.nav.shop },
    { href: `/${locale}#live`, label: dict.nav.live },
    { href: `/${locale}#story`, label: dict.nav.story },
    { href: `/${locale}#booking`, label: dict.nav.booking },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isScrolled
            ? "border-b border-creme/20 bg-noir/90 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav className="flex items-center justify-between px-gutter py-4 md:py-7 lg:pl-[2.2vw] lg:pr-[1.2vw]">
        <Link href={`/${locale}`} className="relative z-10 lg:hidden">
          <Wordmark className="text-xl md:text-2xl" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-body text-base font-medium uppercase tracking-[.04em] text-creme transition-colors hover:text-ocre"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-7 lg:flex">
          <Wordmark className="text-lg font-body font-normal tracking-[.08em] [&_span]:text-creme" />
          <Link
            href={`/${locale}#music`}
            aria-label={dict.nav.music}
            className="ds-focus grid h-11 w-11 place-items-center rounded-full border border-creme text-xl transition-colors hover:bg-creme hover:text-noir"
          >
            ↗
          </Link>
        </div>

        <button
          className="ds-focus relative z-10 p-2 text-creme lg:hidden"
          onClick={() => setIsOpen(true)}
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          <Menu size={26} />
        </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ duration: 0.45, ease: [0.21, 0.6, 0.35, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-ocre text-creme md:hidden"
          >
            <div className="flex items-center justify-between px-gutter py-4">
              <Wordmark className="text-xl [&_span]:text-noir" />
              <button
                className="ds-focus p-2"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer / Close"
              >
                <X size={26} />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-center px-gutter">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline justify-between border-t border-creme/35 py-3 font-display text-[clamp(2.6rem,13vw,4.5rem)] uppercase leading-none"
                  >
                    {link.label}
                    <span className="font-mono text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <Link
                href={`/${locale}#join`}
                onClick={() => setIsOpen(false)}
                className={buttonVariants({
                  variant: "ghost",
                  size: "lg",
                  className: "mt-5 w-full border-creme text-creme",
                })}
              >
                {dict.nav.subscribe}
              </Link>

              <div className="mt-7">
                <LanguageToggle locale={locale} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
