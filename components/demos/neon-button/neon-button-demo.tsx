"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { NeonButton } from "@/components/dusk/neon/neon-button";

export default function NeonButtonDemo() {
  const [power, setPower] = useState(false);
  const [flicker, setFlicker] = useState(true);
  const [solid, setSolid] = useState(true);
  return (
    <>
      <NeonButton size="lg" aria-pressed={power} onClick={() => setPower(!power)} color={power ? "#34d399" : undefined}>
        <Zap />
        {power ? "Power off" : "Power on"}
      </NeonButton>
      <NeonButton size="lg" aria-pressed={flicker} onClick={() => setFlicker(!flicker)} color="#f472b6" flicker={flicker}>
        {flicker ? "Flicker off" : "Flicker on"}
      </NeonButton>
      <NeonButton size="lg" aria-pressed={solid} onClick={() => setSolid(!solid)} color="#22d3ee" solid={solid}>
        {solid ? "Outline" : "Solid"}
      </NeonButton>
    </>
  );
}
