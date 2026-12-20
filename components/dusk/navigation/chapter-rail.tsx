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
          className="relative flex items-center gap-4 px-5 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground aria-current:text-primary"
        >
          {current === href && (
            <motion.span
              layoutId={id}
              transition={{ duration: reduced ? 0 : 0.22 }}
              className="absolute inset-y-0 -left-px w-0.5 rounded-full bg-primary"
            />
          )}
          <span className="font-mono text-xs">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 break-words">{title}</span>
        </a>
      ))}
    </nav>
  );
}
