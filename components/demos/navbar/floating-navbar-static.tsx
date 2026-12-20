"use client";

import * as React from "react";
import { Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FloatingNavbar } from "@/components/dusk/navbar/floating-navbar";

const links = [
  { label: "Docs", href: "#api-reference" },
  { label: "Components", href: "/components" },
  { label: "Showcase", href: "/" },
];

export default function FloatingNavbarStaticDemo() {
  return (
    <div className="w-full">
      <FloatingNavbar
        hideOnScroll={false}
        className="static"
        links={links}
        defaultActiveHref="/components"
        logo={<span className="font-semibold tracking-tight">dusk.ui</span>}
        actions={
          <Button asChild variant="ghost" size="icon-sm">
            <a href="https://github.com/TusharSoni014/duskui" aria-label="GitHub"><Github /></a>
          </Button>
        }
      />
    </div>
  );
}
