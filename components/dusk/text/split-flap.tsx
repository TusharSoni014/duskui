"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// A typing step must never split an emoji, a combining mark or a conjunct.
const segmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
  : null;

function characters(text: string) {
  return segmenter
    ? Array.from(segmenter.segment(text), part => part.segment)
    : Array.from(text);
}

export function SplitFlap({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <span
      className={cn(
        "inline-flex max-w-full flex-wrap justify-center gap-1 font-mono",
        className,
      )}
    >
      <span className="sr-only">{text}</span>
      {characters(text).map((char, i) => (
        <span
          key={i}
          aria-hidden
          className="relative inline-grid h-[1.5em] w-[1.08em] place-items-center rounded-md border border-white/20 bg-zinc-900 bg-linear-to-b from-white/10 to-transparent text-zinc-100 shadow-md [perspective:150px]"
        >
          <motion.span
            key={char}
            initial={reduced ? false : { rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{
              delay: reduced ? 0 : Math.min(i * 0.045, 0.45),
              duration: 0.25,
            }}
          >
            {char}
          </motion.span>
          <span className="absolute top-1/2 h-px w-full bg-black/70" />
        </span>
      ))}
    </span>
  );
}
