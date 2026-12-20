import { NumberTicker } from "@/components/dusk/text/number-ticker";

const stats = [
  { label: "GitHub stars", ticker: <NumberTicker value={12480} suffix="+" /> },
  { label: "Uptime", ticker: <NumberTicker value={99.98} suffix="%" from={90} /> },
  { label: "Monthly revenue", ticker: <NumberTicker value={48200} currency="USD" decimals={0} /> },
];

export default function NumberTickerDemo() {
  return (
    <dl className="@container flex w-full max-w-2xl flex-wrap gap-2 text-center">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex w-full flex-row items-center justify-between gap-1 @min-[360px]:w-auto @min-[360px]:flex-1 @min-[360px]:flex-col-reverse @min-[360px]:justify-center rounded-xl border border-border bg-foreground/[0.03] px-4 py-3 @min-[360px]:px-1 @min-[360px]:py-6"
        >
          <dt className="text-[clamp(.72rem,2.8cqi,.875rem)] text-muted-foreground">{stat.label}</dt>
          <dd className="text-[clamp(1rem,5.3cqi,2.25rem)] font-semibold tracking-tight text-foreground">{stat.ticker}</dd>
        </div>
      ))}
    </dl>
  );
}
