"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WavyBackground } from "@/components/dusk/wavy-background/wavy-background";

export default function WavyBackgroundDemo() {
  const [selected, setSelected] = useState(false);
  return (
    <div className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
      <WavyBackground />
      <div className="relative px-6 text-center">
        <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">Data pipelines</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-foreground/70">Move data between your warehouse and apps on a schedule.</p>
        <Button aria-pressed={selected} onClick={() => setSelected(!selected)} className="mt-5">{selected ? "Pipeline ready" : "Create a pipeline"}</Button>
      </div>
    </div>
  );
}
