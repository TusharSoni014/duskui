"use client";

import * as React from "react";

import { ArrowUpRight } from "lucide-react";
import { Timeline, TimelineItem } from "@/components/dusk/timeline/timeline";

const releases = [
  {
    version: "v3.0",
    date: "Nov 2026",
    dateTime: "2026-11",
    title: "Component library 3.0",
    body: "A flat component list, 20 new showcase components and a rebuilt docs site with live previews.",
    tags: ["Major", "Docs"],
    component: "scroll-reveal-text",
  },
  {
    version: "v2.6",
    date: "Sep 2026",
    dateTime: "2026-09",
    title: "Scroll-linked everything",
    body: "Scroll Reveal Text, Blur Panel and a new container prop so effects work inside any scroll area.",
    tags: ["Feature"],
    component: "theme-toggle",
  },
  {
    version: "v2.4",
    date: "Jul 2026",
    dateTime: "2026-07",
    title: "Reduced motion audit",
    body: "Every component now checks prefers-reduced-motion and falls back to a calm, static state.",
    tags: ["Accessibility"],
    component: "tabs",
  },
  {
    version: "v2.0",
    date: "Apr 2026",
    dateTime: "2026-04",
    title: "Motion 12 and React 19",
    body: "Moved to the motion package, layout animations everywhere and no more hydration warnings.",
    tags: ["Major"],
    component: "neon-button",
  },
  {
    version: "v1.0",
    date: "Jan 2026",
    dateTime: "2026-01",
    title: "First public release",
    body: "Buttons, cards and text effects built on shadcn/ui, with a neon mint dark theme.",
    tags: ["Launch"],
    component: "undefined",
  },
];

export default function TimelineDemo() {
  const scroller = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      tabIndex={0}
      aria-label="Changelog, scrollable"
      className="relative h-[26rem] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-muted/40 px-5 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 [scrollbar-width:thin] sm:px-8"
    >
      <h3 className="mt-6 mb-6 text-lg font-semibold tracking-tight">Changelog</h3>
      <Timeline container={scroller} anchor={0.55} stickyTop="1.5rem">
        {releases.map((r) => (
          <TimelineItem key={r.version} date={r.date} dateTime={r.dateTime} title={`${r.version} · ${r.title}`}>
            <p>{r.body}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
              {r.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
            <a
              href={`/components/${r.component}`}
              className="group mt-4 inline-flex items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
            >
              View {r.component.replaceAll("-", " ")}
              <ArrowUpRight aria-hidden className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </a>
          </TimelineItem>
        ))}
      </Timeline>
      <div className="h-48" />
    </div>
  );
}
