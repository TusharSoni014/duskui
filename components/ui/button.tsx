"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * DuskUI Button — a drop-in upgrade of the shadcn/ui Button.
 *
 * Same API as shadcn (variant, size, asChild) plus:
 * - `loading`: crossfades content to a spinner WITHOUT changing the width.
 *   The button stays focusable (aria-disabled + aria-busy) instead of being
 *   `disabled`, so keyboard and screen-reader users don't lose their place.
 * - `loadingText`: optional label shown next to the spinner.
 * - A subtle press state (CSS only, so it also works with `asChild`).
 * - Respects `prefers-reduced-motion`.
 */
const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium select-none outline-none",
    "transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out",
    "active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
    "disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-wait",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs inset-shadow-[0_1px_0_#ffffff38,0_-2px_0_#00000020] hover:bg-primary/90 active:inset-shadow-none",
        destructive:
          "bg-[color-mix(in_oklab,var(--destructive)_74%,black)] text-white shadow-xs hover:brightness-110 focus-visible:ring-destructive/40",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        soft: "bg-primary/10 text-primary hover:bg-primary/20",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 gap-1.5 px-3",
        lg: "h-10 px-6",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  /** Render the child element instead of a `<button>` (Radix Slot). Loading is not supported with `asChild`. */
  asChild?: boolean;
  /** Show a spinner and block clicks. The button keeps its width. */
  loading?: boolean;
  /** Optional text rendered next to the spinner while loading. */
  loadingText?: React.ReactNode;
  /** Custom spinner icon. Receives a `className`. */
  loaderIcon?: React.ComponentType<{ className?: string }>;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  loadingText,
  loaderIcon: LoaderIcon = Loader2,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const dataAttrs = {
    "data-slot": "button",
    "data-variant": variant ?? "default",
    "data-size": size ?? "default",
  };

  if (asChild) {
    return (
      <Slot
        {...dataAttrs}
        className={cn(buttonVariants({ variant, size, className }))}
        onClick={onClick}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    if (loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...dataAttrs}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-disabled={loading || props.disabled || undefined}
      className={cn(buttonVariants({ variant, size, className }))}
      onClick={handleClick}
      {...props}
    >
      {/* Both layers share one grid cell, so the button never changes width. */}
      <span className="grid min-w-0 grow [align-items:inherit] [flex-direction:inherit] [gap:inherit] [justify-content:inherit] [grid-template-columns:minmax(0,1fr)]">
        <span
          data-slot="button-content"
          className={cn(
            "col-start-1 row-start-1 inline-flex min-w-0 [align-items:inherit] [flex-direction:inherit] [justify-content:inherit] [gap:inherit] motion-safe:transition-[opacity,translate] motion-safe:duration-150",
            loading && "-translate-y-0.5 opacity-0"
          )}
          aria-hidden={loading || undefined}
        >
          {children}
        </span>
        {/* Reserve the actual label and icon width even when the loading text is longer. */}
        {(loading || loadingText != null) && (
          <span
            data-slot="button-loader"
            aria-hidden={!loading || undefined}
            className={cn(
              "pointer-events-none col-start-1 row-start-1 inline-flex items-center justify-center [gap:inherit]",
              loading ? "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150" : "invisible"
            )}
          >
            <LoaderIcon className={loading ? "motion-safe:animate-spin" : undefined} aria-hidden />
            {loadingText != null ? <span>{loadingText}</span> : <span className="sr-only">Loading</span>}
          </span>
        )}
      </span>
    </button>
  );
}

/** Button with Motion props (`whileHover`, `animate`, variants…). Use it to build animated blocks. */
const MotionButton = motion.create(Button);
type MotionButtonProps = Omit<React.ComponentProps<typeof MotionButton>, "children"> & {
  children?: React.ReactNode;
};

export { Button, MotionButton, buttonVariants, type MotionButtonProps };
