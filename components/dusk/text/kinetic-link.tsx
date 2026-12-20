"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function KineticLink({
  children,
  className,
  ...props
}: Omit<ComponentProps<"a">, "children"> & { children: string; href: string }) {
  return (
    <a
      className={cn(
        "group/kinetic inline-block max-w-full overflow-hidden align-bottom leading-snug focus-visible:outline-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    >
      <span className="relative block transition-transform duration-300 ease-out motion-safe:group-hover/kinetic:-translate-y-full motion-safe:group-focus-visible/kinetic:-translate-y-full motion-reduce:group-hover/kinetic:underline">
        {children}
        <span aria-hidden className="absolute inset-x-0 top-full text-primary">
          {children}
        </span>
      </span>
    </a>
  );
}
