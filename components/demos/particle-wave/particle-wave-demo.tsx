"use client";
import { useState } from "react";
import { ParticleWave } from "@/components/dusk/backgrounds/particle-wave";

export default function ParticleWaveDemo() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="absolute inset-0">
      <ParticleWave paused={paused} />
      <button
        type="button"
        className="absolute right-3 bottom-3 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-xs text-white"
        onClick={() => setPaused(!paused)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
