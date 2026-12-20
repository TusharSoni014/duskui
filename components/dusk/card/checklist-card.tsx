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
          className="rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary tabular-nums"
        >
          {done && done === tasks.length
            ? "Complete"
            : `${done}/${tasks.length}`}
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
          className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 text-sm transition-colors hover:bg-muted/60 has-checked:bg-primary/5"
        >
          <input
            type="checkbox"
            className="peer sr-only"
            checked={t.done}
            onChange={() => onToggle(t.id)}
          />
          <span
            aria-hidden
            className="grid size-5 shrink-0 place-items-center rounded-full border border-input text-transparent transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-card"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            >
              <motion.path
                d="m3 8 3 3 7-7"
                initial={false}
                animate={{ pathLength: t.done ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.22 }}
              />
            </svg>
          </span>
          <span className="min-w-0 break-words transition-colors duration-200 peer-checked:text-muted-foreground peer-checked:line-through motion-reduce:transition-none">
            {t.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
