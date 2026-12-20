"use client";

import { useLayoutEffect, useRef } from "react";
import { useInView } from "motion/react";

// Bearings are clockwise from north, distances are fractions of the radius.
const contacts = [
  [48, 0.66],
  [151, 0.42],
  [246, 0.79],
] as const;

const styles = `
@media (prefers-reduced-motion: reduce) {
  [data-slot="radar-loader"] { --dusk-radar-play: paused }
}
@keyframes dusk-radar-turn { to { transform: rotate(1turn) } }
@keyframes dusk-radar-echo {
  0%, 100% { opacity: 1; transform: scale(1) }
  8% { opacity: 1; transform: scale(1.35) }
  57%, 96% { opacity: .22; transform: scale(.84) }
}
`;

export function RadarLoader({
  label = "Loading",
  size = 40,
  period = 1.6,
  className,
}: {
  label?: string;
  size?: number;
  period?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  const running = visible && Number.isFinite(period) && period > 0;
  const playState = running ? "running" : "paused";

  // Keep the sweep and all echoes on the same one-second timeline.
  // Changing playback rate preserves the bearing across speed changes.
  useLayoutEffect(() => {
    if (!running || !ref.current?.getAnimations) return;
    for (const animation of ref.current.getAnimations({ subtree: true })) {
      if (
        animation instanceof CSSAnimation &&
        animation.animationName.startsWith("dusk-radar-")
      ) {
        animation.updatePlaybackRate(1 / period);
      }
    }
  }, [period, running]);

  return (
    <span
      ref={ref}
      role="status"
      data-slot="radar-loader"
      className={className}
      style={{
        position: "relative",
        display: "inline-block",
        width: size,
        height: size,
        flexShrink: 0,
        verticalAlign: "middle",
      }}
    >
      <style>{styles}</style>
      <span className="sr-only">{label}</span>
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
        stroke="currentColor"
        fill="none"
      >
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="currentColor"
          fillOpacity=".055"
          strokeOpacity=".55"
          strokeWidth="1.5"
        />
        {[16, 32].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} opacity=".32" />
        ))}
        <path d="M2 50H98 M50 2V98" strokeOpacity=".23" />
        {size >= 56 && (
          <circle
            cx="50"
            cy="50"
            r="45"
            pathLength="60"
            strokeDasharray=".24 .76"
            strokeWidth="3"
            opacity=".48"
          />
        )}
        <circle cx="50" cy="50" r="2" fill="currentColor" />
      </svg>
      {/* Rotate a full disc. Its centre stays fixed even when the SVG is scaled. */}
      <span
        aria-hidden
        className="absolute inset-[2%] rounded-full"
        style={{
          background:
            "conic-gradient(transparent 260deg, color-mix(in srgb, currentColor 46%, transparent) 359.9deg, transparent 360deg)",
          animation: `dusk-radar-turn 1s linear infinite var(--dusk-radar-play, ${playState})`,
        }}
      >
        <span className="absolute top-0 left-1/2 h-1/2 w-[max(1px,2%)] -translate-x-1/2 rounded-full bg-current" />
      </span>
      {contacts.map(([angle, distance]) => {
        const radians = (angle * Math.PI) / 180;
        return (
          <span
            aria-hidden
            key={angle}
            className="absolute size-[7%] -translate-1/2 rounded-full bg-current"
            style={{
              left: `${(50 + 48 * distance * Math.sin(radians)).toFixed(3)}%`,
              top: `${(50 - 48 * distance * Math.cos(radians)).toFixed(3)}%`,
              animation: `dusk-radar-echo 1s linear ${angle / 360 - 1}s infinite var(--dusk-radar-play, ${playState})`,
            }}
          />
        );
      })}
    </span>
  );
}
