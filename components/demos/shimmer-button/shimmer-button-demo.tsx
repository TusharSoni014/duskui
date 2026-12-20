"use client";
import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { ShimmerButton } from "@/components/dusk/button/shimmer-button";

export default function ShimmerButtonDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <ShimmerButton
      idle
      interval={1.5}
      className="h-14 rounded-full border border-violet-300/75 bg-[radial-gradient(ellipse_at_70%_0%,#593580,#130d20_74%)] px-6 text-lg text-white shadow-[inset_0_2px_12px_#bb86ff44] hover:border-violet-200"
      onClick={() => setSaved(!saved)}
      aria-pressed={saved}
    >
      {saved ? <Check size={20} /> : <Sparkles size={20} />}
      <span className="w-24">{saved ? "Saved" : "Save idea"}</span>
    </ShimmerButton>
  );
}
