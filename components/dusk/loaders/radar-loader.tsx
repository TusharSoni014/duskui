"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function RadarLoader({
  label = "Loading",
  size = 40,
  period = 1.6,
}: {
  label?: string;
  size?: number;
  period?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const running = visible && !reduced && period > 0;
  return (
    <span
      ref={ref}
      role="status"
      className="inline-block shrink-0 align-middle"
      style={{ width: size, height: size }}
    >
      <span className="sr-only">{label}</span>
      <svg
        aria-hidden
        viewBox="0 0 64 64"
        className="size-full"
        stroke="currentColor"
        fill="none"
      >
        {[10, 20, 30].map((r) => (
          <circle key={r} cx={32} cy={32} r={r} opacity=".45" />
        ))}
        <path d="M2 32H62M32 2V62" opacity=".25" />
        <g fill="currentColor">
          <circle cx={19} cy={22} r={2} />
          <circle cx={48} cy={44} r={2} />
        </g>
        <motion.g
          style={{ transformOrigin: "32px 32px" }}
          animate={{ rotate: running ? [0, 360] : 0 }}
          transition={
            running
              ? { duration: period, repeat: Infinity, ease: "linear" }
              : { duration: 0 }
          }
        >
          <path
            d="M32 32V2A30 30 0 0 1 62 32Z"
            fill="currentColor"
            stroke="none"
            opacity=".18"
          />
          <path d="M32 32H62" strokeWidth="2" />
        </motion.g>
      </svg>
    </span>
  );
}
