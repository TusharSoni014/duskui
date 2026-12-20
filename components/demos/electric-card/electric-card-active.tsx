import { ElectricCard } from "@/components/dusk/neon/electric-card";

export default function ElectricCardActiveDemo() {
  return (
    <ElectricCard active color="#22d3ee" className="w-full max-w-xs text-center">
      <p className="text-sm font-medium text-muted-foreground">Live</p>
      <p className="mt-1 text-3xl font-bold tabular-nums">1,284</p>
      <p className="text-sm text-muted-foreground">requests per second</p>
    </ElectricCard>
  );
}
