"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

export function SplitFlap({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const tiles = segmenter
    ? Array.from(segmenter.segment(text), (part) => part.segment)
    : Array.from(text);

  return (
    <span
      className={cn(
        "inline-flex max-w-full flex-wrap justify-center gap-1 font-mono",
        className,
      )}
    >
      <span className="sr-only">{text}</span>
      {tiles.map((char, i) => (
        <span
          key={i}
          aria-hidden
          className="relative inline-grid h-[1.55em] min-w-[1.1em] place-items-center overflow-hidden rounded-md border border-white/15 bg-zinc-950 text-zinc-100 shadow-md [perspective:160px]"
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={char}
              initial={reduced ? false : { rotateX: 88 }}
              animate={{ rotateX: 0 }}
              exit={{ rotateX: reduced ? 0 : -88 }}
              transition={{
                delay: reduced ? 0 : Math.min(i * 0.045, 0.4),
                duration: reduced ? 0 : 0.28,
                ease: [0.25, 0.6, 0.28, 1],
              }}
              className="grid size-full place-items-center bg-linear-to-b from-zinc-700 to-zinc-900 px-[.12em] backface-hidden [grid-area:1/1]"
            >
              {char === " " ? "\u00a0" : char}
            </motion.span>
          </AnimatePresence>
          <span className="absolute inset-x-0 top-1/2 h-px bg-black/80 shadow-[0_1px_0_#ffffff14]" />
        </span>
      ))}
    </span>
  );
}
