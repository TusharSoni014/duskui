"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Undo2 } from "lucide-react";

export function UndoButton({
  onCommit,
  delay = 5000,
  label = "Archive",
}: {
  onCommit: () => void;
  delay?: number;
  label?: string;
}) {
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduced = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);
  function toggle() {
    if (pending) {
      clearTimeout(timer.current);
      setPending(false);
      return;
    }
    setPending(true);
    timer.current = setTimeout(() => {
      setPending(false);
      onCommit();
    }, delay);
  }
  return (
    <button
      type="button"
      className="relative inline-grid min-w-32 place-items-center overflow-hidden rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-offset-4 focus-visible:outline-ring"
      onClick={toggle}
    >
      <span
        className="col-start-1 row-start-1"
        style={{ visibility: pending ? "hidden" : "visible" }}
      >
        {label}
      </span>
      <span
        className="col-start-1 row-start-1 inline-flex items-center gap-2"
        style={{ visibility: pending ? "visible" : "hidden" }}
      >
        <Undo2 size={16} />
        Undo
      </span>
      {pending && !reduced && (
        <motion.span
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-primary-foreground/60"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: delay / 1000, ease: "linear" }}
        />
      )}
    </button>
  );
}
