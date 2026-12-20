"use client";

import { useState } from "react";
import { RadarLoader } from "@/components/dusk/loaders/radar-loader";

export default function RadarLoaderDemo() {
  const [speed, setSpeed] = useState(2.4);
  return (
    <div className="flex flex-col items-center gap-5">
      <RadarLoader
        label={speed ? "Scanning for devices" : "Scan paused"}
        size={136}
        period={speed}
        className="text-teal-600 dark:text-teal-300"
      />
      <div
        role="group"
        aria-label="Scan speed"
        className="flex rounded-xl border bg-card p-1"
      >
        {(
          [
            ["Pause", 0],
            ["Scan", 2.4],
            ["Fast", 1.2],
          ] as const
        ).map(([label, value]) => (
          <button
            key={label}
            type="button"
            onClick={() => setSpeed(value)}
            aria-pressed={speed === value}
            className="rounded-lg px-4 py-2 text-xs font-medium text-muted-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-accent aria-pressed:text-foreground"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
