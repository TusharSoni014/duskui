"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataStream } from "@/components/dusk/techy/data-stream";

export default function DataStreamDemo() {
  const [live, setLive] = useState(false);
  return (
    <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
      <DataStream density={live ? 1 : 0.3} speed={live ? 1.6 : 0.4} />
      <div className="relative max-w-sm rounded-xl border border-border bg-background/80 px-6 py-5 text-center backdrop-blur-md">
        <h3 className="text-2xl font-semibold tracking-tight text-foreground">{live ? "Stream connected" : "Event streaming"}</h3>
        <p className="mt-2 text-sm text-muted-foreground">Publish and consume events with ordering guarantees per key.</p>
        <Button aria-pressed={live} onClick={() => setLive(!live)} className="mt-4" size="sm">
          {live ? "Stop streaming" : "Start streaming"}
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
