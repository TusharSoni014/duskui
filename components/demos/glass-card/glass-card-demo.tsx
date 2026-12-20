import { Nfc } from "lucide-react";

import { GlassCard } from "@/components/dusk/glass/glass-card";
import { GlassBackdrop } from "@/components/demos/glass-card/glass-backdrop";

export default function GlassCardDemo() {
  return (
    <>
      <GlassBackdrop />
      <GlassCard tilt className="flex aspect-[1.6] w-full max-w-sm flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-foreground/70">Dusk Pass</p>
            <p className="mt-1 text-lg font-semibold">Business</p>
          </div>
          <Nfc className="size-6 text-foreground/80" aria-hidden />
        </div>
        <p className="text-lg tabular-nums tracking-wider text-foreground/90 sm:text-xl">
          4291 •••• •••• 0618
        </p>
        <div className="flex items-end justify-between text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Card holder</p>
            <p className="font-medium">Ava Lindqvist</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Valid thru</p>
            <p className="font-medium">12/29</p>
          </div>
        </div>
      </GlassCard>
    </>
  );
}
