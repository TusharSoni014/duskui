"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RetroGrid } from "@/components/dusk/retro-grid/retro-grid";

export default function RetroGridDemo() {
  const [selected, setSelected] = useState(false);
  return (
    <div className="relative flex h-96 w-full flex-col items-center overflow-hidden rounded-xl border border-border bg-background">
      <RetroGrid />
      <div className="relative px-6 pt-10 text-center">
        <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Game jam 2026</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">48 hours, one theme, any engine. Teams of up to four.</p>
        <Button aria-pressed={selected} onClick={() => setSelected(!selected)} className="mt-5">{selected ? "Registered for the demo" : "Register"}</Button>
      </div>
    </div>
  );
}
