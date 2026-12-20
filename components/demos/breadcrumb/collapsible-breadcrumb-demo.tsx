"use client";

import * as React from "react";
import { House } from "lucide-react";

import { CollapsibleBreadcrumb } from "@/components/dusk/breadcrumb/collapsible-breadcrumb";

const trail = [
  { label: "Home", href: "/", icon: <House aria-hidden /> },
  { label: "DuskUI", href: "https://github.com/TusharSoni014/duskui" },
  { label: "Components", href: "/components" },
  { label: "Navigation", href: "/components/navigation-menu" },
  { label: "Breadcrumb", href: "/components/breadcrumb" },
  { label: "Examples", href: "#examples" },
  { label: "Responsive trail" },
];

export default function CollapsibleBreadcrumbDemo() {
  const [width, setWidth] = React.useState(100);
  const id = React.useId();

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div
        className="min-w-[min(100%,14rem)] rounded-xl border border-white/10 bg-card/60 px-4 py-3"
        style={{ width: `${width}%` }}
      >
        <CollapsibleBreadcrumb items={trail} />
      </div>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <label htmlFor={id} className="shrink-0">
          Container width
        </label>
        <input
          id={id}
          type="range"
          min={30}
          max={100}
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
          className="min-w-0 w-full accent-(--color-primary)"
        />
        <span className="w-10 text-right tabular-nums">{width}%</span>
      </div>
    </div>
  );
}
