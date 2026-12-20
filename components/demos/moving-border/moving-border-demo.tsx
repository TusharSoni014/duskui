"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { MovingBorderButton } from "@/components/dusk/moving-border/moving-border";

export default function MovingBorderDemo() {
  const [reverse, setReverse] = useState(false);
  const [round, setRound] = useState(false);
  return (
    <>
      <MovingBorderButton size="lg" aria-pressed={reverse} onClick={() => setReverse(!reverse)} color={reverse ? "#fb7185" : undefined}>
        {reverse ? "Reset accent" : "Switch accent"}
        <ArrowRight />
      </MovingBorderButton>
      <MovingBorderButton size="lg" aria-pressed={round} onClick={() => setRound(!round)} color="#c4b5fd" radius={round ? 32 : 8}>
        {round ? "Square corners" : "Round corners"}
      </MovingBorderButton>
    </>
  );
}
