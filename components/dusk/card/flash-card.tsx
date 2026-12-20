"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCw } from "lucide-react";
export function FlashCard({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <button
      type="button"
      aria-pressed={open}
      onClick={() => setOpen(!open)}
      className="w-full max-w-sm rounded-2xl break-words [perspective:900px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <motion.span
        className="grid [transform-style:preserve-3d]"
        animate={{ rotateY: open ? 180 : 0 }}
        transition={{ duration: reduced ? 0 : 0.42, ease: [0.3, 0.7, 0.3, 1] }}
      >
        {[question, answer].map((text, i) => (
          <span
            key={i}
            aria-hidden={Number(open) !== i}
            style={{ transform: i ? "rotateY(180deg)" : "rotateY(0deg)" }}
            className="col-start-1 row-start-1 flex min-h-52 flex-col justify-between gap-4 rounded-2xl border bg-card p-5 text-card-foreground backface-hidden last:bg-primary last:text-primary-foreground"
          >
            <span className="text-start text-xs font-medium opacity-80">
              {i ? "Answer" : "Question"}
            </span>
            <span className="font-serif text-2xl">{text}</span>
            <span className="flex items-center justify-end gap-2 text-xs">
              <RotateCw size={14} />
              Flip card
            </span>
          </span>
        ))}
      </motion.span>
    </button>
  );
}
