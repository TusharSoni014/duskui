"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";

import { buttonVariants, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * DuskUI Pagination — a drop-in upgrade of the shadcn/ui Pagination.
 *
 * Same parts, props and data-slot attributes as shadcn (Pagination,
 * PaginationContent, PaginationItem, PaginationLink, PaginationPrevious,
 * PaginationNext, PaginationEllipsis) plus:
 * - `asChild` on PaginationLink (and Previous / Next) to render your router's
 *   Link or a `<button>`.
 * - The current page gets a neutral outlined surface.
 * - `aria-disabled` links are dimmed and unclickable but stay focusable.
 * - The ellipsis is announced as "More pages" instead of being hidden.
 * CSS only (no Motion). Respects reduced motion.
 */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={cn("@container/pagination mx-auto flex w-full min-w-0 justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex max-w-full flex-row items-center gap-1 overflow-x-auto [scrollbar-width:thin] @max-[480px]/pagination:gap-0.5 @max-[320px]/pagination:gap-0 @max-[320px]/pagination:[&_[data-slot=pagination-link]]:w-8 @max-[320px]/pagination:[&_[data-slot=pagination-link]]:px-0 @max-[320px]/pagination:[&_[data-slot=pagination-ellipsis]]:w-6", className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
  /** Marks the current page: sets aria-current="page" and the active style. */
  isActive?: boolean;
  /** Render the child element (e.g. Next.js `Link` or a `<button>`) instead of an `<a>`. */
  asChild?: boolean;
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">;

function PaginationLink({ className, isActive, size = "icon", asChild = false, ...props }: PaginationLinkProps) {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        buttonVariants({ variant: "ghost", size }),
        "tabular-nums text-muted-foreground hover:text-foreground",
        "border border-transparent",
        "data-[active=true]:border-border data-[active=true]:bg-accent/50 data-[active=true]:text-foreground data-[active=true]:hover:bg-accent",
        "aria-disabled:pointer-events-none aria-disabled:opacity-50",
        // Slightly smaller page buttons on phones so a full row fits in ~290px.
        size === "icon" && "max-sm:size-8",
        className
      )}
      {...props}
    />
  );
}

/** Fills an empty `asChild` child (e.g. `<button />`) with the default content. */
function withDefaultContent(asChild: boolean | undefined, children: React.ReactNode, fallback: React.ReactNode) {
  if (children == null) return fallback;
  if (
    asChild &&
    React.isValidElement<{ children?: React.ReactNode }>(children) &&
    children.props.children == null
  ) {
    return React.cloneElement(children, undefined, fallback);
  }
  return children;
}

function PaginationPrevious({ className, children, asChild, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      asChild={asChild}
      className={cn("group/pagination gap-1 px-2 sm:pl-2.5", className)}
      {...props}
    >
      {withDefaultContent(
        asChild,
        children,
        <>
          <ChevronLeftIcon />
          <span className="hidden @min-[480px]/pagination:block">Previous</span>
        </>
      )}
    </PaginationLink>
  );
}

function PaginationNext({ className, children, asChild, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      asChild={asChild}
      className={cn("group/pagination gap-1 px-2 sm:pr-2.5", className)}
      {...props}
    >
      {withDefaultContent(
        asChild,
        children,
        <>
          <span className="hidden @min-[480px]/pagination:block">Next</span>
          <ChevronRightIcon />
        </>
      )}
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn("flex size-8 items-center justify-center text-muted-foreground sm:size-9", className)}
      {...props}
    >
      <MoreHorizontalIcon className="size-4" aria-hidden />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  type PaginationLinkProps,
};
