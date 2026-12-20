"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function PixelLoader({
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
      <svg aria-hidden viewBox="0 0 32 32" className="size-full">
        {[0, 1, 2, 5, 8, 7, 6, 3, 4].map((n, i) => (
          <motion.rect
            key={n}
            x={(n % 3) * 11 + 1}
            y={Math.floor(n / 3) * 11 + 1}
            width={8}
            height={8}
            rx={1.75}
            fill="currentColor"
            animate={{
              opacity: i === 8 ? 0.25 : running ? [0.22, 1, 0.22] : 0.7,
            }}
            transition={
              running
                ? {
                    duration: period,
                    delay: (i * period) / 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0 }
            }
          />
        ))}
      </svg>
    </span>
  );
}
