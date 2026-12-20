import { Zap } from "lucide-react";
import { ElectricCard } from "@/components/dusk/neon/electric-card";
import { Button } from "@/components/ui/button";

export default function ElectricCardDemo() {
  return (
    <ElectricCard className="w-full max-w-sm">
      <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-foreground/5 text-foreground/70">
        <Zap className="size-5" aria-hidden />
      </div>
      <h3 className="mt-4 text-lg font-semibold">Edge functions</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Run code close to your users with cold starts under 50ms.
      </p>
      <Button size="sm" className="mt-5">
        Deploy now
      </Button>
    </ElectricCard>
  );
}
