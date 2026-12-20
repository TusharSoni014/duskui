"use client";

import * as React from "react";

import { BlurPanel } from "@/components/dusk/glass/blur-panel";

const posts = [
  { title: "Designing with light", tone: "from-amber-300 to-rose-400" },
  { title: "Motion that respects users", tone: "from-sky-400 to-indigo-500" },
  { title: "The case for glass", tone: "from-teal-400 to-sky-500" },
];

export default function BlurPanelDemo() {
  const scroller = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      role="region"
      tabIndex={0}
      aria-label="Scroll the preview to frost the header"
      className="relative h-80 w-full max-w-lg overflow-y-auto overscroll-contain rounded-xl border border-border bg-background outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <BlurPanel
        as="header"
        container={scroller}
        className="sticky top-0 z-10 flex text-white bg-slate-900/70 h-14 items-center justify-between px-4"
      >
        <span className="font-semibold tracking-tight">
          dusk.blog
        </span>
        <nav aria-label="Demo" className="flex gap-4 text-sm text-white/75">
          <button type="button" onClick={() => scroller.current?.scrollTo({ top: 120 })} className="rounded-sm hover:text-white focus-visible:outline-2">
            Articles
          </button>
          <button type="button" onClick={() => scroller.current?.scrollTo({ top: scroller.current.scrollHeight })} className="rounded-sm hover:text-white focus-visible:outline-2">
            About
          </button>
        </nav>
      </BlurPanel>

      {/* Pulled up under the header so it starts transparent over the hero. */}
      <div className="-mt-14">
        <div className="h-44 bg-slate-700 text-white px-5 pt-20">
          <p className="text-xs font-medium text-white/70">Journal</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">Notes on interface design</h3>
        </div>
        <div className="space-y-4 p-4">
          {posts.map((post) => (
            <article key={post.title} className="flex gap-4 rounded-lg border border-white/10 p-3">
              <div className={`size-20 shrink-0 rounded-md bg-linear-to-br ${post.tone}`} />
              <div>
                <h4 className="font-medium">{post.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  As the page scrolls, the header picks up blur, saturation and tint — the colors
                  underneath stay visible without hurting legibility.
                </p>
              </div>
            </article>
          ))}
          <p className="rounded-lg bg-muted p-4 text-sm">About dusk.blog · Essays on design systems, accessibility and motion.</p>
        </div>
      </div>
    </div>
  );
}
