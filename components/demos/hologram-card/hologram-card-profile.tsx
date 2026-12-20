import { HologramCard } from "@/components/dusk/techy/hologram-card";

const stats = [
  { label: "Commits", value: "4,218" },
  { label: "Streak", value: "132d" },
  { label: "Repos", value: "38" },
];

export default function HologramCardProfile() {
  return (
    <HologramCard className="w-full max-w-xs text-center">
      <div className="mx-auto grid size-16 place-items-center rounded-full border border-foreground/15 bg-foreground/5 text-xl font-semibold text-foreground">
        KN
      </div>
      <h3 className="mt-3 text-lg font-semibold text-foreground">Kai Nakamura</h3>
      <p className="text-sm text-muted-foreground">Open-source maintainer</p>
      <dl className="mt-5 grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-muted/60 py-2">
            <dt className="text-[11px] text-muted-foreground">{s.label}</dt>
            <dd className="text-sm font-medium tabular-nums text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </HologramCard>
  );
}
