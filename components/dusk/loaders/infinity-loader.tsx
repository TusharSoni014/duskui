"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
const path =
  "M32 32C22 15 5 14 5 32S22 49 32 32C42 15 59 14 59 32S42 49 32 32Z";
export function InfinityLoader({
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
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      >
        <path d={path} opacity=".2" />
        <motion.path
          pathLength="1"
          d={path}
          strokeDasharray=".26 .74"
          animate={{ strokeDashoffset: running ? [0, -1] : 0 }}
          transition={
            running
              ? { duration: period, repeat: Infinity, ease: "linear" }
              : { duration: 0 }
          }
        />
      </svg>
    </span>
  );
}
