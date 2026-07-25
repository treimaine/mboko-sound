"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n";
import { LINKS, RELEASES } from "@/lib/data";

const TRACKS = RELEASES.slice(0, 4);

function Portrait({
  className,
  color = false,
  reduce = false,
  imageClassName = "left-[58%]",
  dim = false,
  grain = false,
}: {
  className: string;
  color?: boolean;
  reduce?: boolean;
  imageClassName?: string;
  dim?: boolean;
  grain?: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${className}`}
      initial={reduce ? false : { opacity: 0, y: color ? -70 : 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.05, ease: [0.21, 0.6, 0.35, 1] }}
    >
      <Image
        src="/images/hero.jpg"
        alt=""
        width={1648}
        height={2090}
        priority
        sizes="(min-width: 768px) 82vh, 145vw"
        className={`absolute top-[-4%] h-[104%] w-auto max-w-none -translate-x-1/2 object-contain grayscale ${
          dim
            ? "brightness-[.54] contrast-[1.32]"
            : "brightness-[.9] contrast-[1.18]"
        } ${imageClassName}`}
      />
      {/* Grain photo « old » sur la moitié N&B — texture, pas de grille */}
      {grain && (
        <>
          <div className="grain-photo absolute inset-0 opacity-60 mix-blend-overlay" />
          <div className="grain-photo absolute inset-0 opacity-30 mix-blend-multiply" />
        </>
      )}
      {/* Moitié droite : duotone rouge grené (ton old), sans quadrillage */}
      {color && (
        <>
          <div className="absolute inset-0 bg-ocre/70 mix-blend-color" />
          <div className="absolute inset-0 bg-ocre/25" />
          <div className="grain-photo absolute inset-0 opacity-70 mix-blend-overlay" />
          <div className="grain-photo absolute inset-0 opacity-35 mix-blend-multiply" />
        </>
      )}
    </motion.div>
  );
}

export function Hero({ locale, dict }: { locale: string; dict: Dictionary }) {
  const reduce = Boolean(useReducedMotion());

  return (
    <section className="relative h-[100svh] min-h-[40rem] overflow-hidden bg-noir text-creme">
      <h1 className="sr-only">John Solo — Mboko Sound</h1>
      {/* Titre poster : deux mots condensés collés de part et d'autre du portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[15vh] z-10 -rotate-[5.2deg]"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, x: "-7%" }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.21, 0.6, 0.35, 1] }}
          className="absolute right-[68%]"
        >
          <span className="poster-grain-text block origin-right scale-x-[.46] whitespace-nowrap font-poster text-[40vw] uppercase leading-[.68] tracking-[-.03em]">
            John
          </span>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: "7%" }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.21, 0.6, 0.35, 1] }}
          className="absolute left-[66%]"
        >
          <span className="poster-grain-text block origin-left scale-x-[.46] whitespace-nowrap font-poster text-[40vw] uppercase leading-[.68] tracking-[-.03em]">
            Solo
          </span>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.75, delay: 0.58, ease: [0.21, 0.6, 0.35, 1] }}
        className="band-grain absolute left-0 top-[61.6%] z-10 h-[14.8%] w-[63%] origin-left overflow-hidden bg-ocre"
      />

      <div className="absolute inset-0 z-20 hidden md:block">
        <Portrait
          reduce={reduce}
          grain
          imageClassName="left-[53%]"
          className="[clip-path:polygon(33%_0,55%_0,52%_100%,30%_100%)]"
        />
        <Portrait
          color
          reduce={reduce}
          imageClassName="left-[53%]"
          className="[clip-path:polygon(55%_0,68%_0,65%_100%,52%_100%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path d="M330 0 L300 1000" stroke="currentColor" opacity=".55" strokeWidth="1" />
          <path d="M550 0 L520 1000" stroke="currentColor" opacity=".62" strokeWidth="1" />
          <path d="M680 0 L650 1000" stroke="currentColor" opacity=".55" strokeWidth="1" />
        </svg>
      </div>

      <div className="absolute inset-0 z-20 md:hidden">
        <Portrait
          reduce={reduce}
          imageClassName="left-[52.4%]"
          className="[clip-path:polygon(5%_0,62%_0,55%_100%,0_100%)]"
        />
        <Portrait
          color
          reduce={reduce}
          imageClassName="left-[52.4%]"
          className="[clip-path:polygon(61%_0,100%_5%,100%_100%,54%_100%)]"
        />
      </div>

      <motion.a
        href={LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        initial={reduce ? false : { opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.82 }}
        className="ds-focus group absolute left-[3.1vw] top-[65%] z-30 inline-flex items-center gap-4 font-body text-[clamp(2.7rem,4vw,4.15rem)] font-normal uppercase leading-none tracking-[-.015em] text-creme"
      >
        {dict.hero.listen} {TRACKS[1].title}
        <span
          aria-hidden="true"
          className="text-[1.1em] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
        >
          ↗
        </span>
      </motion.a>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute left-[31.2%] top-[67%] z-30 hidden items-center gap-7 md:flex"
      >
        <Link
          href={`/${locale}#join`}
          className="font-body text-sm uppercase tracking-[.08em] text-creme"
        >
          {dict.nav.subscribe}
        </Link>
        <Link
          href={`/${locale}#join`}
          aria-label={dict.nav.subscribe}
          className="ds-focus grid h-11 w-11 place-items-center rounded-full border border-creme text-xl transition-colors hover:bg-creme hover:text-noir"
        >
          →
        </Link>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.02 }}
        className="absolute bottom-[21.5%] right-[1.8vw] z-30 hidden text-left md:block"
      >
        <p className="whitespace-pre-line font-editorial text-base italic uppercase leading-[1.35]">
          {dict.hero.motion}
        </p>
        <span className="mt-3 block h-[2px] w-28 bg-ocre" />
      </motion.div>

      <div className="absolute inset-x-[-5vw] bottom-[1.4%] z-40 rotate-[4.25deg]">
        <motion.div
          initial={reduce ? false : { y: "120%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.21, 0.6, 0.35, 1] }}
          className="band-grain relative overflow-hidden border-y border-noir bg-ocre py-[1.9vh] text-noir"
        >
          <div className="flex w-max animate-marquee items-center font-poster text-[clamp(2.4rem,4.5vw,4.9rem)] uppercase leading-none tracking-[.025em] motion-reduce:animate-none">
            {[0, 1].map((half) => (
              <div key={half} aria-hidden={half === 1} className="flex items-center">
                {[...TRACKS, ...TRACKS].map((track, index) => (
                  <span
                    key={`${half}-${track.id}-${index}`}
                    className="flex items-center"
                  >
                    <span className="whitespace-nowrap px-[3vw]">{track.title}</span>
                    <span className="h-5 w-5 shrink-0 rounded-full bg-noir" />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[3.5vw] h-[5px] w-36 bg-[repeating-linear-gradient(90deg,rgb(var(--creme))_0_7px,transparent_7px_10px)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
