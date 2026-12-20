"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";

export function Sky() {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  return (
    <>
      <div aria-hidden="true" className="sky" data-paused={paused}>
        <Image
          src="/dusk.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover"
        />
        <i />
        <i />
        <i />
      </div>
      <button
        className="sky-toggle absolute z-10 grid size-10 place-items-center rounded-full border border-white/35 bg-black/40 text-white hover:bg-black/75 motion-reduce:hidden"
        aria-label={paused ? "Play shooting stars" : "Pause shooting stars"}
        onClick={() => setPaused(!paused)}
      >
        <Icon size={15} fill="currentColor" />
      </button>
    </>
  );
}
