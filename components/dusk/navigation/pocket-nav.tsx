"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
export function PocketNav({
  items,
  value,
  onChange,
}: {
  items: { label: string; icon: ReactNode }[];
  value: string;
  onChange: (label: string) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <nav
      aria-label="Sections"
      className="flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border bg-card p-1.5 text-card-foreground"
    >
      {items.map(({ icon, label }) => {
        const active = label === value;
        return (
          <button
            type="button"
            key={label}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            onClick={() => onChange(label)}
            className="flex h-11 shrink-0 items-center rounded-xl px-3 outline-offset-[-2px] transition-colors hover:bg-muted aria-current:bg-primary aria-current:text-primary-foreground"
          >
            <span aria-hidden className="[&_svg]:size-5">
              {icon}
            </span>
            <motion.span
              aria-hidden
              initial={false}
              animate={{ width: active ? "auto" : 0, opacity: active ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.22 }}
              className="overflow-hidden text-sm font-medium whitespace-nowrap"
            >
              <span className="block max-w-32 truncate pl-2">{label}</span>
            </motion.span>
          </button>
        );
      })}
    </nav>
  );
}
