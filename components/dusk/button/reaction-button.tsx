"use client";

import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export function ReactionButton({
  liked,
  count,
  onChange,
}: {
  liked: boolean;
  count: number;
  onChange: (liked: boolean) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <button
      type="button"
      aria-label={`Like, ${count} likes`}
      aria-pressed={liked}
      onClick={() => onChange(!liked)}
      className="flex min-w-24 items-center justify-center gap-2 rounded-full border bg-card px-5 py-3 font-medium text-card-foreground tabular-nums transition-colors hover:bg-accent aria-pressed:border-rose-500/40 aria-pressed:bg-rose-500/10 focus-visible:outline-ring"
    >
      <span className="relative">
        <motion.span
          className="block"
          animate={{ scale: liked && !reduced ? [1, 0.8, 1.18, 1] : 1 }}
          transition={{ duration: 0.35 }}
        >
          <Heart
            size={21}
            fill={liked ? "currentColor" : "none"}
            className={liked ? "text-rose-500" : ""}
          />
        </motion.span>
        {liked &&
          !reduced &&
          Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <motion.span
                aria-hidden
                key={i}
                className="pointer-events-none absolute top-1/2 left-1/2 -mt-0.5 -ml-0.5 size-1 rounded-full bg-rose-400"
                initial={{ opacity: 0 }}
                animate={{
                  x: 24 * Math.cos(a),
                  y: 24 * Math.sin(a),
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 0],
                }}
                transition={{ duration: 0.5 }}
              />
            );
          })}
      </span>
      <motion.span key={count} initial={reduced ? false : { y: liked ? 5 : -5, opacity: .4 }}
        animate={{ y: 0, opacity: 1 }} transition={{ duration: .18 }}>{count}</motion.span>
    </button>
  );
}
