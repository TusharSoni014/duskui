"use client";

import { useInView, useReducedMotion } from "motion/react";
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
  const running = visible && !reduced && Number.isFinite(period) && period > 0;
  return (
    <span
      ref={ref}
      role="status"
      className="inline-block shrink-0 align-middle"
      style={{ width: size, height: size }}
    >
      <span className="sr-only">{label}</span>
      <style>{`@keyframes dusk-loop-trace { to { stroke-dashoffset: -1000 } }`}</style>
      <svg
        aria-hidden
        viewBox="0 0 64 64"
        className="size-full"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      >
        <path d={path} opacity=".18" />
        <g
          style={{
            strokeDashoffset: 0,
            animation: running
              ? `dusk-loop-trace ${period}s linear infinite`
              : "none",
          }}
        >
          <path
            pathLength="1000"
            d={path}
            strokeDasharray="340 660"
            opacity=".35"
          />
          <path
            pathLength="1000"
            d={path}
            strokeDasharray="0 100 240 660"
            opacity=".65"
          />
          <path pathLength="1000" d={path} strokeDasharray="0 210 130 660" />
        </g>
      </svg>
    </span>
  );
}
