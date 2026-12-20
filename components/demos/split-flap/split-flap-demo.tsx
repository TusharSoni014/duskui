"use client";
import { useState } from "react";
import { SplitFlap } from "@/components/dusk/text/split-flap";

export default function SplitFlapDemo() {
  const cities = ["LONDON", "BERLIN", "MUMBAI", "MADRID"];
  const [index, setIndex] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6">
      <SplitFlap text={cities[index]} className="text-2xl sm:text-4xl" />
      <button
        className="text-sm text-primary hover:underline"
        onClick={() => setIndex((index + 1) % cities.length)}
      >
        Next flight →
      </button>
    </div>
  );
}
