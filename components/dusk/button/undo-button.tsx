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
  const [action, setAction] = useState<{
    end: number;
    duration: number;
  } | null>(null);
  const commit = useRef(onCommit);
  const reduced = useReducedMotion();
  useEffect(() => {
    commit.current = onCommit;
  }, [onCommit]);
  // A hidden Activity can detach effects and restore the same state later.
  // Reuse the original deadline when it becomes visible again.
  useEffect(() => {
    if (!action) return;
    const handle = setTimeout(
      () => {
        setAction(null);
        commit.current();
      },
      Math.max(0, action.end - Date.now()),
    );
    return () => clearTimeout(handle);
  }, [action]);

  return (
    <button
      type="button"
      data-pending={!!action}
      onClick={() => {
        const duration = Number.isFinite(delay) ? Math.max(0, delay) : 5000;
        setAction(action ? null : { end: Date.now() + duration, duration });
      }}
      className="relative inline-grid min-w-32 place-items-center overflow-hidden rounded-xl border border-transparent bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors focus-visible:outline-offset-4 focus-visible:outline-ring data-[pending=true]:border-border data-[pending=true]:bg-card data-[pending=true]:text-card-foreground"
    >
      <span
        aria-hidden={!!action}
        className="col-start-1 row-start-1 motion-safe:transition-[opacity,translate] aria-[hidden=true]:-translate-y-2 aria-[hidden=true]:opacity-0"
      >
        {label}
      </span>
      <span
        aria-hidden={!action}
        className="col-start-1 row-start-1 inline-flex items-center gap-2 motion-safe:transition-[opacity,translate] aria-[hidden=true]:translate-y-2 aria-[hidden=true]:opacity-0"
      >
        <Undo2 size={16} /> Undo
      </span>
      {action && !reduced && (
        <motion.span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-primary"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: action.duration / 1000, ease: "linear" }}
        />
      )}
    </button>
  );
}
