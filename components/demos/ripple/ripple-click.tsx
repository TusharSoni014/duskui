import { Ripple } from "@/components/dusk/ripple/ripple";

export default function RippleClick() {
  return (
    <div className="relative flex h-80 w-full cursor-crosshair select-none items-center justify-center overflow-hidden rounded-xl border border-border bg-background">
      <Ripple numCircles={0} interactive />
      <p className="relative text-sm text-muted-foreground">Click or tap anywhere</p>
    </div>
  );
}
