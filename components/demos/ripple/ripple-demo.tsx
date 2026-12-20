import { Radio } from "lucide-react";

import { Ripple } from "@/components/dusk/ripple/ripple";

export default function RippleDemo() {
  return (
    <div className="relative flex h-96 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
      <Ripple />
      <div className="relative flex size-16 items-center justify-center rounded-full border border-foreground/15 bg-background">
        <Radio className="size-7 text-foreground/70" aria-hidden />
      </div>
      <p className="relative mt-5 text-lg font-semibold text-foreground">Searching for devices</p>
      <p className="relative mt-1 text-sm text-muted-foreground">3 devices nearby</p>
    </div>
  );
}
