"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
export function SparklineCard({
  title,
  series,
  unit = "",
}: {
  title: string;
  series: { label: string; values: number[] }[];
  unit?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const current = series[index] ?? series[0];
  const values = current?.values ?? [];
  const min = Math.min(...values),
    range = Math.max(...values) - min;
  const line = values
    .map(
      (v, i) =>
        (i ? "L" : "M") +
        (i * 300) / Math.max(1, values.length - 1) +
        " " +
        (range ? 85 - (78 * (v - min)) / range : 45),
    )
    .join(" ");
  return (
    <div className="w-full max-w-sm rounded-2xl border bg-card p-5 text-card-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div className="flex flex-wrap gap-1">
          {series.map((s, i) => (
            <button
              type="button"
              key={s.label}
              aria-pressed={s === current}
              onClick={() => setIndex(i)}
              className="rounded-md px-2.5 py-1.5 text-xs hover:bg-accent aria-pressed:bg-secondary"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <p
        role="status"
        className="mt-2 text-3xl font-semibold tracking-tight tabular-nums"
      >
        {values.length ? values[values.length - 1] + unit : "No data"}
      </p>
      {values.length > 1 && (
        <svg
          className="mt-4 w-full text-primary"
          viewBox="-2 0 304 92"
          role="img"
          aria-label={current.label + ": " + values.join(", ")}
        >
          <path
            d="M0 8H300M0 45H300M0 85H300"
            stroke="currentColor"
            strokeOpacity=".2"
            strokeDasharray="3 5"
          />
          <motion.path
            key={current.label}
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
          />
        </svg>
      )}
    </div>
  );
}
