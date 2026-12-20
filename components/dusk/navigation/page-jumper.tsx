"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
export function PageJumper({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  useEffect(() => {
    if (!editing && restoreFocus.current) {
      restoreFocus.current = false;
      trigger.current?.focus();
    }
  }, [editing]);
  const reduced = useReducedMotion();
  const arrow =
    "grid size-10 shrink-0 place-items-center rounded-lg transition-[background-color,scale] hover:bg-muted motion-safe:enabled:active:scale-90 disabled:opacity-40";
  return (
    <nav
      aria-label="Pagination"
      className="flex max-w-full items-center rounded-xl border bg-card p-1 text-card-foreground tabular-nums"
    >
      <button
        type="button"
        aria-label="Previous page"
        className={arrow}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={18} />
      </button>
      <div className="grid h-10 w-28 min-w-0 place-items-center text-sm">
        {editing ? (
          <input
            type="number"
            aria-label="Jump to page"
            className="h-9 w-full min-w-0 rounded-lg border border-primary bg-background px-2 text-center outline-none focus:ring-2 focus:ring-primary/25"
            min={1}
            max={total}
            defaultValue={page}
            ref={(node) => {
              node?.select();
            }}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                restoreFocus.current = true;
                setEditing(false);
              }
              if (e.key === "Enter") {
                e.preventDefault();
                if (e.currentTarget.reportValidity() && e.currentTarget.value) {
                  restoreFocus.current = true;
                  onChange(e.currentTarget.valueAsNumber);
                  setEditing(false);
                }
              }
            }}
          />
        ) : (
          <button
            type="button"
            ref={trigger}
            aria-label={`Page ${page} of ${total}, jump to page`}
            className="h-10 w-28 max-w-full truncate rounded-lg hover:bg-muted"
            onClick={() => setEditing(true)}
          >
            <motion.span
              className="inline-block font-semibold"
              key={page}
              initial={reduced ? false : { y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              {page}
            </motion.span>{" "}
            <span className="text-muted-foreground">of {total}</span>
          </button>
        )}
      </div>
      <button
        type="button"
        aria-label="Next page"
        className={arrow}
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
