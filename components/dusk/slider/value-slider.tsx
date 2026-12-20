"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

import { cn } from "@/lib/utils";

export interface ValueSliderProps
  extends Omit<React.ComponentProps<typeof SliderPrimitive.Root>, "value" | "defaultValue" | "onValueChange"> {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  /** Formats the number in the bubble and the screen-reader value text. */
  formatValue?: (value: number) => string;
  /** When the bubble is visible: while interacting (hover, focus, drag) or always. */
  showBubble?: "interacting" | "always";
  /** Accessible name. Range thumbs get “minimum” / “maximum” appended. */
  "aria-label"?: string;
}

const defaultFormat = (value: number) => String(value);

type ThumbProps = {
  value: number;
  index: number;
  count: number;
  range: number;
  visible: boolean;
  offset: number;
  combined?: string;
  label?: string;
  format: (value: number) => string;
  dragging: boolean;
  onFocusChange: (index: number, focused: boolean) => void;
};

function ValueThumb({ value, index, count, range, visible, offset, combined, label, format, dragging, onFocusChange }: ThumbProps) {
  const reduceMotion = useReducedMotion() ?? false;
  // The value as a motion value, so its velocity can tilt the bubble without re-rendering.
  const position = useMotionValue(value);
  React.useEffect(() => {
    position.set(value);
  }, [position, value]);

  const velocity = useVelocity(position);
  // Moving right makes the bubble lean left, like it's being dragged along.
  const lean = useTransform(velocity, (v) => {
    if (reduceMotion || range <= 0) return 0;
    return Math.max(-8, Math.min(8, (-v / range) * 6));
  });
  const rotate = useSpring(lean, { stiffness: 300, damping: 28 });

  const names = count === 2 ? ["minimum", "maximum"] : undefined;
  const thumbLabel = label
    ? count === 1
      ? label
      : `${label}, ${names?.[index] ?? `value ${index + 1} of ${count}`}`
    : undefined;

  return (
    <SliderPrimitive.Thumb
      aria-label={thumbLabel}
      aria-valuetext={format(value)}
      // Show the bubble for keyboard focus only; Radix focuses thumbs without
      // focus-visible on pointer down, and dragging is handled separately.
      onFocus={(event) => onFocusChange(index, event.currentTarget.matches(":focus-visible"))}
      onKeyDown={() => onFocusChange(index, true)}
      onBlur={() => onFocusChange(index, false)}
      className={cn(
        "group/thumb relative block size-5 rounded-full outline-none",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[disabled]:pointer-events-none"
      )}
    >
      {/* The visible knob scales on its own so the bubble keeps its size. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 grid place-items-center rounded-full border-[3px] border-background bg-primary shadow-sm ring-1 ring-primary/80 after:h-1.5 after:w-0.5 after:rounded-full after:bg-primary-foreground/70",
          "transition-[scale,background-color] duration-150 ease-out motion-reduce:transition-none",
          dragging && "group-focus/thumb:scale-110 group-focus/thumb:ring-4 group-focus/thumb:ring-primary/20"
        )}
      />
      <AnimatePresence>
        {visible && (
          <span key="bubble" aria-hidden style={{ left: `calc(50% + ${offset}px)` }} className="pointer-events-none absolute bottom-full mb-3 -translate-x-1/2">
            <motion.span
              className="relative flex origin-bottom flex-col items-center"
              style={{ rotate }}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96, transition: { duration: 0.12 } }}
              transition={reduceMotion ? { duration: 0.15 } : { type: "spring", duration: 0.25, bounce: 0.1 }}
            >
              <span className="min-w-9 rounded-md bg-foreground px-2 py-1 text-center text-xs font-medium whitespace-nowrap text-background tabular-nums shadow-md">
                {combined ?? format(value)}
              </span>
              <span className="-mt-1 size-2 rotate-45 rounded-[1px] bg-foreground" />
            </motion.span>
          </span>
        )}
      </AnimatePresence>
    </SliderPrimitive.Thumb>
  );
}

/**
 * A slider with a value bubble riding on each thumb. The bubble appears on
 * hover, focus or drag, leans slightly into the direction you're dragging (driven by
 * the value's velocity, so it never re-renders per frame) and settles upright
 * when you stop. Works for single values and ranges, and announces the
 * formatted value via aria-valuetext. No lean and a plain fade under reduced motion.
 */
export function ValueSlider({
  value: valueProp,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  formatValue = defaultFormat,
  showBubble = "interacting",
  className,
  disabled,
  "aria-label": ariaLabel,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  onLostPointerCapture,
  onPointerCancel,
  ...props
}: ValueSliderProps) {
  const [internal, setInternal] = React.useState<number[]>(defaultValue ?? [min]);
  const values = valueProp ?? internal;
  const [hovered, setHovered] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const [focused, setFocused] = React.useState<number[]>([]);

  const handleChange = (next: number[]) => {
    if (valueProp === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const handleFocus = React.useCallback((index: number, isFocused: boolean) => {
    setFocused((current) =>
      isFocused ? (current.includes(index) ? current : [...current, index]) : current.filter((i) => i !== index)
    );
  }, []);

  const interacting = hovered || dragging;
  const track = React.useRef<HTMLSpanElement>(null);
  const [trackWidth, setTrackWidth] = React.useState(0);
  React.useEffect(() => {
    const node = track.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setTrackWidth(node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  // Merge near neighbours into one value label. Clamp the bubble inside
  // the track's ends without restricting the thumb itself.
  const span = Math.max(0, trackWidth - 20);
  const position = (value: number) => span * (value - min) / (max - min || 1);
  const gap = values.length === 2 ? position(values[1]) - position(values[0]) : Infinity;
  const combined = gap < 74 ? values.map(formatValue).join(" – ") : undefined;
  function bubbleOffset(value: number) {
    const start = position(value);
    const center = start + (combined ? gap / 2 : 0);
    const inset = Math.min(span / 2, combined ? 52 : 20);
    const delta = Math.max(inset, Math.min(span - inset, center)) - start;
    return (props.dir === "rtl") !== !!props.inverted ? -delta : delta;
  }

  return (
    <SliderPrimitive.Root
      value={values}
      onValueChange={handleChange}
      min={min}
      max={max}
      disabled={disabled}
      data-dragging={dragging || undefined}
      className={cn(
        "relative flex w-full touch-none items-center py-2 select-none data-[disabled]:opacity-50",
        className
      )}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHovered(false);
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!disabled && event.button === 0) setDragging(true);
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        setDragging(false);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        setDragging(false);
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event);
        setDragging(false);
      }}
      {...props}
    >
      <SliderPrimitive.Track ref={track} className="relative h-2 w-full grow overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-foreground/5">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary" />
      </SliderPrimitive.Track>
      {values.map((v, index) => (
        <ValueThumb
          key={index}
          value={v}
          index={index}
          count={values.length}
          range={max - min}
          label={ariaLabel}
          format={formatValue}
          dragging={dragging}
          combined={combined}
          offset={bubbleOffset(v)}
          visible={!disabled && (!combined || index === 0) &&
            (showBubble === "always" || interacting || (combined ? focused.length > 0 : focused.includes(index)))}
          onFocusChange={handleFocus}
        />
      ))}
    </SliderPrimitive.Root>
  );
}
