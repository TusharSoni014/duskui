"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Landscape } from "@/components/demos/art/landscape";
import { FloatingNavbar } from "@/components/dusk/navbar/floating-navbar";

const links = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Changelog", href: "#changelog" },
];

export default function FloatingNavbarDemo() {
  const scroller = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(links[0].href);

  // In the demo, links scroll the preview instead of the page.
  const navigate = (href: string, event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    setActive(href);
    const section = scroller.current?.querySelector<HTMLElement>(`[data-section="${href.slice(1)}"]`);
    if (section && scroller.current) {
      scroller.current.scrollTo({ top: section.offsetTop - 74, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  };

  return (
    <div
      ref={scroller}
      role="region"
      tabIndex={0}
      aria-label="Scroll the preview to hide and reveal the navbar"
      className="relative h-[26rem] w-full overflow-y-auto overscroll-contain rounded-xl border border-border bg-background outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <FloatingNavbar
        container={scroller}
        links={links}
        activeHref={active}
        onNavigate={navigate}
        logo={
          <span className="font-semibold tracking-tight">
            dusk.ui
          </span>
        }
        actions={<Button size="sm" onClick={(event) => navigate("#pricing", event)}>See plans</Button>}
      />
      <div className="space-y-4 px-4 pt-4 pb-[60vh]">
        {links.map((link, i) => (
          <section
            key={link.href}
            data-section={link.href.slice(1)}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h3 className="text-lg font-semibold">{link.label}</h3>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
              {[
                "Scroll down to hide the navbar. Scroll up to bring it back.",
                "Explore animated backgrounds, interactive cards and text effects.",
                "Browse all the examples and copy their source for free.",
                "New in this release. Touch tooltips and responsive menus.",
              ][i]}
            </p>
            <div className="group/scene relative mt-4 h-32 overflow-hidden rounded-lg">
              <Landscape scene={(["tide", "forest", "violet", "dawn"] as const)[i]} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
