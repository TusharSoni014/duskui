"use client";

import { useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import { RainbowButton } from "@/components/dusk/rainbow-button/rainbow-button";

export default function RainbowButtonDemo() {
  const [start, setStart] = useState(false);
  const [star, setStar] = useState(false);
  return (
    <>
      <RainbowButton size="lg" aria-pressed={start} onClick={() => setStart(!start)} duration={start ? 1 : 3}>
        {start ? "Slow down" : "Speed up"}
        <ArrowRight />
      </RainbowButton>
      <RainbowButton size="lg" aria-pressed={star} onClick={() => setStar(!star)} variant="outline">
        <Star fill={star ? "currentColor" : "none"} />
        {star ? "Starred" : "Star project"}
      </RainbowButton>
    </>
  );
}
