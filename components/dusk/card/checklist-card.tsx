"use client";

import { motion, useReducedMotion } from "motion/react";
type Task = { id: string; label: string; done: boolean };
export function ChecklistCard({
  title,
  tasks,
  onToggle,
}: {
  title: string;
  tasks: Task[];
  onToggle: (id: string) => void;
}) {
  const reduced = useReducedMotion();
  const done = tasks.filter((t) => t.done).length;
  return (
    <fieldset className="flex w-full max-w-sm min-w-0 flex-col gap-2 rounded-2xl border bg-card p-5 text-card-foreground">
      <legend className="sr-only">{title}</legend>
      <span className="flex items-center justify-between gap-2 font-semibold">
        {title}
        <span
          role="status"
          className="text-sm font-normal text-muted-foreground tabular-nums"
        >
          {done}/{tasks.length}
        </span>
      </span>
      <span
        aria-hidden
        className="mt-1 mb-3 h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <motion.span
          className="block size-full origin-left rounded-full bg-primary"
          initial={false}
          animate={{ scaleX: done / Math.max(1, tasks.length) }}
          transition={{ duration: reduced ? 0 : 0.25 }}
        />
      </span>
      {tasks.map((t) => (
        <label
          key={t.id}
          className="flex cursor-pointer items-center gap-3 py-1.5 text-sm"
        >
          <input
            type="checkbox"
            className="peer size-4 shrink-0 accent-primary"
            checked={t.done}
            onChange={() => onToggle(t.id)}
          />
          <span className="min-w-0 break-words peer-checked:text-muted-foreground peer-checked:line-through">
            {t.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
