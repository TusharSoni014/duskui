"use client";

import { useInView, useReducedMotion } from "motion/react";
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
  const running = visible && !reduced && Number.isFinite(period) && period > 0;
  return (
    <span
      ref={ref}
      role="status"
      className="inline-block shrink-0 align-middle"
      style={{ width: size, height: size }}
    >
      <span className="sr-only">{label}</span>
      <style>{`
        @keyframes dusk-pixel-chase {
          0%,100% { transform: scale(1); opacity: 1 }
          10% { transform: scale(1.17); opacity: .96 }
          66%,90% { transform: scale(.68); opacity: .18 }
        }
      `}</style>
      <svg
        aria-hidden
        viewBox="0 0 36 36"
        className="size-full"
        fill="currentColor"
      >
        {[0, 1, 2, 5, 8, 7, 6, 3].map((cell, i) => (
          <rect
            key={cell}
            x={(cell % 3) * 12 + 1.5}
            y={Math.floor(cell / 3) * 12 + 1.5}
            width="9"
            height="9"
            rx="2.1"
            opacity={1 - i / 10}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: running
                ? `dusk-pixel-chase ${period}s ease-in-out ${period * (i / 8 - 1)}s infinite`
                : "none",
            }}
          />
        ))}
        <rect x="15" y="15" width="6" height="6" rx="1" opacity=".35" />
      </svg>
    </span>
  );
}
