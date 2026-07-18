"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LanguageToggle } from "./language-toggle";
import { Wordmark } from "./ui/heading";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/i18n";

export function Nav({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: `/${locale}#music`, label: dict.nav.music },
    { href: `/${locale}#live`, label: dict.nav.live },
    { href: `/${locale}#story`, label: dict.nav.story },
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}#booking`, label: dict.nav.booking },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-noir/95 backdrop-blur-md border-b border-ocre/20"
          : "bg-gradient-to-b from-noir/90 to-transparent"
      )}
    >
      <nav className="flex items-center justify-between px-gutter py-4">
        <Link href={`/${locale}`}>
          <Wordmark className="text-xl tracking-tight" />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="ds-label text-creme/70 transition-colors hover:text-or"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 md:flex">
          <LanguageToggle locale={locale} />
          <Link
            href={`/${locale}#join`}
            className={buttonVariants({ variant: "solid", size: "sm" })}
          >
            {dict.nav.subscribe}
          </Link>
        </div>

        <button
          className="md:hidden text-creme"
          onClick={() => setOpen(true)}
          aria-label="Menu"
        >
          <Menu size={26} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-noir md:hidden"
          >
            <div className="flex items-center justify-between px-gutter py-4">
              <Wordmark className="text-xl" />
              <button onClick={() => setOpen(false)} aria-label="Fermer / Close">
                <X size={26} />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-9">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl font-black hover:text-or transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * links.length }}
              >
                <Link
                  href={`/${locale}#join`}
                  onClick={() => setOpen(false)}
                  className={buttonVariants({ variant: "solid" })}
                >
                  {dict.nav.subscribe}
                </Link>
              </motion.div>
              <div className="mt-6">
                <LanguageToggle locale={locale} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
