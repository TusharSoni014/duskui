"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Meteors } from "@/components/dusk/backgrounds/meteors";

export default function MeteorsCard() {
  const [selected, setSelected] = useState(false);
  return (
    <div className="flex w-full justify-center p-4">
      <div className="relative w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card p-6">
        <Meteors count={4} stars={10} speed={0.8} tailLength={80} />
        <div className="relative">
          <p className="text-sm font-medium text-foreground">Pro</p>
          <p className="mt-1 text-3xl font-semibold text-foreground">
            $24<span className="text-base font-normal text-muted-foreground">/mo</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/70">
            {["Unlimited projects", "Priority builds", "Custom domains"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 text-muted-foreground" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <Button aria-pressed={selected} onClick={() => setSelected(!selected)} className="mt-6 w-full">{selected ? "Pro selected" : "Upgrade"}</Button>
        </div>
      </div>
    </div>
  );
}
