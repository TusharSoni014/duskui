import { Cpu } from "lucide-react";
import { HologramCard } from "@/components/dusk/techy/hologram-card";

export default function HologramCardDemo() {
  return (
    <HologramCard className="flex aspect-[1.586] w-full max-w-sm flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Access pass</p>
          <p className="mt-1 text-lg font-semibold text-foreground">Dusk Conf 2026</p>
        </div>
        <Cpu className="size-6 text-muted-foreground" aria-hidden />
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">Mira Okafor</p>
          <p className="text-xs text-muted-foreground">Speaker · All areas</p>
        </div>
        <p className="text-xs tabular-nums text-muted-foreground">#0042</p>
      </div>
    </HologramCard>
  );
}
