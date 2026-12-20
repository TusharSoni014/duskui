"use client";

import { KineticLink } from "@/components/dusk/text/kinetic-link";

export default function KineticLinkDemo() {
  return (
    <KineticLink
      href="#installation"
      className="text-3xl font-semibold tracking-tight sm:text-5xl"
    >
      Installation ↘︎
    </KineticLink>
  );
}
