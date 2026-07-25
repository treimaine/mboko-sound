"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: "up" | "left" | "clip";
}) {
  const reduce = useReducedMotion();
  const variants = {
    hidden: {
      up: { opacity: 0, y: 28 },
      left: { opacity: 0, x: -44 },
      clip: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
    }[variant],
    visible: {
      up: { opacity: 1, y: 0 },
      left: { opacity: 1, x: 0 },
      clip: { opacity: 1, clipPath: "inset(0 0% 0 0)" },
    }[variant],
  };

  // L'observer (whileInView) vit sur ce wrapper NON transformé/clippé :
  // Chrome calcule l'intersection après clip-path, donc un élément démarrant
  // à inset(0 100% 0 0) ne serait jamais « vu » et resterait masqué à jamais.
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <motion.div
        className="reveal-motion"
        variants={variants}
        transition={{ duration: 0.7, delay, ease: [0.21, 0.6, 0.35, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
