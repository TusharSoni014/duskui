"use client";

import * as React from "react";

import { Landscape } from "@/components/demos/art/landscape";
import { FloatingNavbar } from "@/components/dusk/navbar/floating-navbar";

const links = [
  { label: "Home", href: "#home" },
  { label: "Components", href: "#components" },
  { label: "Templates", href: "#templates" },
  { label: "Blog", href: "#blog" },
];

export default function FloatingNavbarMobileDemo() {
  const [active, setActive] = React.useState(links[0].href);
  const scroller = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scroller}
      role="region"
      tabIndex={0}
      aria-label="Narrow preview of the navbar"
      className="relative h-96 w-full max-w-sm overflow-y-auto overscroll-contain rounded-[1.75rem] border border-border bg-background outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <FloatingNavbar
        container={scroller}
        links={links}
        activeHref={active}
        onNavigate={(href, event) => {
          event.preventDefault();
          setActive(href);
          const region = scroller.current;
          const section = region?.querySelector<HTMLElement>(`[data-section="${href}"]`);
          if (region && section) region.scrollTo({
            top: section.offsetTop - 74,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          });
        }}
        logo={
          <span className="font-semibold tracking-tight">
            dusk.ui
          </span>
        }
      />
      <div className="space-y-3 px-4 pt-4 pb-[40vh]">
        <p className="text-sm text-muted-foreground">Open the menu, then scroll.</p>
        {links.map((link, i) => (
          <section key={link.href} data-section={link.href} className="group/scene relative isolate h-40 overflow-hidden rounded-xl border">
            <Landscape scene={(["dusk", "forest", "tide", "dawn"] as const)[i]} />
            <h3 className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-4 pt-8 font-medium text-white">{link.label}</h3>
          </section>
        ))}
      </div>
    </div>
  );
}
