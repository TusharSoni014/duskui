import { Ripple } from "@/components/dusk/ripple/ripple";

export default function RippleAvatar() {
  return (
    <div className="flex w-full justify-center p-4">
      <div className="relative flex w-full max-w-xs flex-col items-center overflow-hidden rounded-xl border border-border bg-card px-6 pb-6 pt-24">
        <Ripple mainCircleSize={64} circleGap={48} duration={5} className="bottom-auto h-64" />
        <div className="relative flex size-16 items-center justify-center rounded-full bg-foreground/5 text-xl font-semibold text-foreground ring-1 ring-white/15">
          AK
        </div>
        <p className="relative mt-20 font-medium text-foreground">Calling Aiko…</p>
        <p className="relative mt-1 text-sm text-muted-foreground">Ringing on 2 devices</p>
      </div>
    </div>
  );
}
