"use client";

import * as React from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface HoldToConfirmButtonProps extends Omit<ButtonProps, "onClick"> {
  /** Fired once the hold completes. */
  onConfirm: () => void;
  /** How long the user must hold, in ms. */
  holdDuration?: number;
  /** Classes for the fill layer that wipes in while holding. */
  fillClassName?: string;
}

/**
 * Press and hold to confirm a destructive action. Releasing early springs
 * the progress back. Works with mouse, touch, and Space / Enter.
 */
export function HoldToConfirmButton({
  onConfirm,
  holdDuration = 1200,
  variant = "outline",
  className,
  fillClassName = "bg-[color-mix(in_oklab,var(--color-destructive)_70%,black)] text-white",
  children,
  disabled,
  loading,
  type = "button",
  ...props
}: HoldToConfirmButtonProps) {
  const progress = useMotionValue(0);
  const remaining = useTransform(progress, (v) => (1 - v) * 100);
  const clipPath = useMotionTemplate`inset(0 ${remaining}% 0 0)`;
  const controls = React.useRef<AnimationPlaybackControls | null>(null);
  const active = React.useRef<string | number | null>(null);
  const reduced = useReducedMotion();

  const reset = React.useCallback(() => {
    active.current = null;
    controls.current?.stop();
    progress.set(0);
  }, [progress]);

  React.useEffect(() => {
    if (disabled || loading) reset();
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
      reset();
    };
  }, [disabled, loading, reset]);

  const start = (source: string | number) => {
    if (disabled || loading || active.current !== null) return;
    // A second press must always serve the full hold, even during the reset animation.
    reset();
    active.current = source;
    controls.current = animate(progress, 1, {
      duration: Math.max(0, holdDuration) / 1000,
      ease: "linear",
      onComplete: () => {
        if (active.current !== source) return;
        active.current = null;
        controls.current = animate(progress, 0, { delay: 0.45, duration: reduced ? 0 : 0.2 });
        onConfirm();
      },
    });
  };

  const cancel = (source: string | number) => {
    if (active.current !== source) return;
    active.current = null;
    controls.current?.stop();
    controls.current = animate(progress, 0, { duration: reduced ? 0 : 0.18, ease: "easeOut" });
  };

  const isActivationKey = (event: React.KeyboardEvent) =>
    event.key === " " || event.key === "Enter";

  return (
    <Button
      {...props}
      variant={variant}
      loading={loading}
      type={type}
      disabled={disabled}
      className={cn("overflow-hidden touch-none", className)}
      onPointerDown={(event) => {
        props.onPointerDown?.(event);
        if (!event.defaultPrevented && event.button === 0 && event.isPrimary) start(event.pointerId);
      }}
      onPointerUp={event => { cancel(event.pointerId); props.onPointerUp?.(event); }}
      onPointerLeave={event => { cancel(event.pointerId); props.onPointerLeave?.(event); }}
      onPointerCancel={event => { cancel(event.pointerId); props.onPointerCancel?.(event); }}
      onBlur={event => { reset(); props.onBlur?.(event); }}
      onKeyDown={(event) => {
        props.onKeyDown?.(event);
        if (event.defaultPrevented || !isActivationKey(event)) return;
        event.preventDefault();
        if (!event.repeat) start(event.key);
      }}
      onKeyUp={(event) => {
        if (isActivationKey(event)) cancel(event.key);
        props.onKeyUp?.(event);
      }}
      onContextMenu={(event) => { props.onContextMenu?.(event); event.preventDefault(); }}
    >
      {children}
      <span className="sr-only"> (press and hold to confirm)</span>
      {/* Same label in the fill colors, revealed left → right. */}
      <motion.span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 inline-flex items-center justify-center [gap:inherit]",
          fillClassName
        )}
        style={{ clipPath }}
      >
        {children}
      </motion.span>
    </Button>
  );
}
