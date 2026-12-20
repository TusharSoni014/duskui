"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import { MotionButton, type MotionButtonProps } from "@/components/ui/button";

export interface MagneticButtonProps extends MotionButtonProps {
  /** How strongly the button follows the cursor (0–1). */
  strength?: number;
}

const spring = { stiffness: 220, damping: 24, mass: 0.5 };

/**
 * The button is pulled slightly toward the cursor and eases back on leave.
 * The label moves a touch further than the surface for a parallax feel.
 * Only reacts to a mouse, never to touch, and is static with reduced motion.
 */
export function MagneticButton({
  strength = 0.15,
  children,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  style,
  ...props
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);
  const labelX = useTransform(springX, (v) => v * 0.3);
  const labelY = useTransform(springY, (v) => v * 0.3);

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Read the resting center, without feeding the current spring offset back into its target.
    const pull = Math.max(0, Math.min(1, strength));
    x.set((event.clientX - rect.left - rect.width / 2 + springX.get()) * pull);
    y.set((event.clientY - rect.top - rect.height / 2 + springY.get()) * pull);
  };

  const handleLeave = (event: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  };

  return (
    <MotionButton
      style={{ ...style, x: reduceMotion ? 0 : springX, y: reduceMotion ? 0 : springY }}
      onPointerCancel={(event) => {
        x.set(0);
        y.set(0);
        onPointerCancel?.(event);
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...props}
    >
      <motion.span
        className="inline-flex items-center [gap:inherit]"
        style={{ x: reduceMotion ? 0 : labelX, y: reduceMotion ? 0 : labelY }}
      >
        {children}
      </motion.span>
    </MotionButton>
  );
}
