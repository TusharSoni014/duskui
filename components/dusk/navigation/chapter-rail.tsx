"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
export function ChapterRail({
  chapters,
  current,
  onNavigate,
}: {
  chapters: { title: string; href: string }[];
  current: string;
  onNavigate?: (href: string) => void;
}) {
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <nav aria-label="Chapters" className="w-full max-w-64 border-l">
      {chapters.map(({ title, href }, i) => (
        <a
          key={href}
          href={href}
          onClick={() => onNavigate?.(href)}
          aria-current={current === href ? "location" : undefined}
          className="relative flex items-center gap-4 px-5 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:text-primary aria-[current=location]:font-medium focus-visible:outline-ring"
        >
          {current === href && (
            <motion.span
              layoutId={id}
              transition={{ duration: reduced ? 0 : 0.22 }}
              className="pointer-events-none absolute inset-y-0 -left-px w-full rounded-r-lg border-l-2 border-primary bg-primary/[.07]"
            />
          )}
          <span className="font-mono text-xs tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 break-words">{title}</span>
        </a>
      ))}
    </nav>
  );
}
