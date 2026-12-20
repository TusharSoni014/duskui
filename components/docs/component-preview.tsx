"use client";

import * as React from "react";
import { LayoutGroup, motion } from "motion/react";
import { Code2, Eye, Grid2X2, Moon, RotateCcw, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tabs = ["Preview", "Code"] as const;
type Tab = (typeof tabs)[number];

interface ComponentPreviewProps {
  /** The live demo. */
  children: React.ReactNode;
  /** Server-rendered <CodeBlock /> for the Code tab. */
  code: React.ReactNode;
  className?: string;
  minHeight?: number;
}

export function ComponentPreview({
  children,
  code,
  className,
  minHeight = 240,
}: ComponentPreviewProps) {
  const id = React.useId();
  const [tab, setTab] = React.useState<Tab>("Preview");
  const [light, setLight] = React.useState(false);
  const [grid, setGrid] = React.useState(true);
  const [replay, setReplay] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (tabs.indexOf(tab) + 1) % tabs.length;
    setTab(tabs[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={cn("my-7 min-w-0", className)}>
      <div className="mb-3 flex min-h-10 flex-wrap items-center justify-between gap-1.5">
        <div
          role="tablist"
          aria-label="Preview or code"
          className="flex rounded-xl border bg-card p-1"
          onKeyDown={onKeyDown}
        >
          {tabs.map((t, i) => {
            const active = t === tab;
            return (
              <button
                type="button"
                key={t}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`${id}-${t}-tab`}
                aria-selected={active}
                aria-controls={`${id}-${t}-panel`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(t)}
                className={cn(
                  "relative isolate inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:px-3",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {i === 0 ? <Eye aria-hidden className="hidden size-4 sm:block" /> : <Code2 aria-hidden className="hidden size-4 sm:block" />}
                {t}
                {active && (
                  <motion.span
                    layoutId={`${id}-indicator`}
                    className="absolute inset-0 -z-10 rounded-lg border border-white/10 bg-white/10 shadow-sm"
                    transition={{
                      type: "spring",
                      duration: 0.23,
                      bounce: 0,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        {tab === "Preview" && (
          <div className="flex items-center gap-0.5 text-muted-foreground">
            <Button variant="ghost" size="icon-sm" aria-label="Grid background"
              aria-pressed={grid} title={grid ? "Hide grid" : "Show grid"}
              onClick={() => setGrid(!grid)} className="aria-pressed:text-primary">
              <Grid2X2 />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Light preview"
              aria-pressed={light}
              title={
                light ? "Switch to dark preview" : "Switch to light preview"
              }
              onClick={() => setLight(!light)}
            >
              {light ? <Moon /> : <Sun />}
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Replay preview"
              title="Replay preview"
              onClick={() => setReplay((n) => n + 1)}
            >
              <RotateCcw />
            </Button>
          </div>
        )}
      </div>

      {/* Both panels stay in the HTML (good for SEO); only one is visible. */}
      <div
        role="tabpanel"
        id={`${id}-Preview-panel`}
        aria-labelledby={`${id}-Preview-tab`}
        hidden={tab !== "Preview"}
      >
        <React.Activity mode={tab === "Preview" ? "visible" : "hidden"}>
          <div
            key={replay}
            data-preview-theme={light ? "light" : "dark"}
            className={cn("relative isolate flex flex-wrap items-center justify-center gap-3 overflow-hidden rounded-2xl border bg-background p-3 text-foreground sm:p-8", grid && "preview-grid")}
            style={{ minHeight }}
          >
            <LayoutGroup id={id}>{children}</LayoutGroup>
          </div>
        </React.Activity>
      </div>
      <div
        role="tabpanel"
        id={`${id}-Code-panel`}
        aria-labelledby={`${id}-Code-tab`}
        hidden={tab !== "Code"}
      >
        {code}
      </div>
    </div>
  );
}
