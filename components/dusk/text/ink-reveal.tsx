"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function InkReveal({
  children,
  duration = 1,
  className,
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial={
        reduced
          ? false
          : {
              clipPath:
                "polygon(-8% 0,-7% 30%,0% 51%,-8% 70%,-3% 100%,-15% 100%,-15% 0)",
            }
      }
      whileInView={{
        clipPath:
          "polygon(105% 0,108% 30%,115% 51%,106% 70%,109% 100%,-15% 100%,-15% 0)",
      }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : duration, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}
