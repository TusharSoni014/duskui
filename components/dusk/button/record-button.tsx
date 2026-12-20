"use client";

import { motion, useReducedMotion } from "motion/react";
export function RecordButton({
  active,
  onChange,
  seconds = 0,
}: {
  active: boolean;
  onChange: (active: boolean) => void;
  seconds?: number;
}) {
  const reduced = useReducedMotion();
  const time = [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Stop recording" : "Start recording"}
      className="inline-flex min-w-36 items-center justify-center gap-3 rounded-full border bg-card p-2 pr-4 text-sm font-medium text-card-foreground tabular-nums transition-colors aria-pressed:border-rose-500/40 aria-pressed:bg-rose-500/10 focus-visible:outline-ring"
      onClick={() => onChange(!active)}
    >
      <span className="relative grid size-9 place-items-center rounded-full border border-rose-500">
        {active && !reduced && (
          <motion.span aria-hidden className="absolute inset-0 rounded-full border border-rose-500"
            initial={{ scale: 1, opacity: .7 }} animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }} />
        )}
        <motion.span
          className="size-6 bg-rose-500"
          initial={false}
          animate={{
            scale: active ? 0.65 : 1,
            borderRadius: active ? "18%" : "50%",
          }}
          transition={{ duration: reduced ? 0 : 0.18 }}
        />
      </span>
      <span className="min-w-14">{active ? time : "Record"}</span>
    </button>
  );
}
