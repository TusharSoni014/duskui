import { HologramCard } from "@/components/dusk/techy/hologram-card";

export default function HologramCardMinimal() {
  return (
    <>
      <HologramCard maxTilt={4} scanlines className="w-56">
        <p className="text-sm font-medium text-foreground">Scanlines</p>
        <p className="mt-1 text-sm text-muted-foreground">maxTilt=4 with faint static scanlines.</p>
      </HologramCard>
      <HologramCard maxTilt={0} className="w-56">
        <p className="text-sm font-medium text-foreground">Flat foil</p>
        <p className="mt-1 text-sm text-muted-foreground">No tilt. The foil sheen still shifts with the pointer.</p>
      </HologramCard>
    </>
  );
}
