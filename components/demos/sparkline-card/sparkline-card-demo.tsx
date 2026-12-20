"use client";

import { SparklineCard } from "@/components/dusk/card/sparkline-card";

export default function SparklineCardDemo() {
  return (
    <SparklineCard
      title="API latency"
      unit=" ms"
      series={[
        {
          label: "24h",
          values: [73, 68, 52, 64, 58, 48, 55, 41, 45, 31, 33, 28],
        },
        { label: "7d", values: [82, 58, 79, 54, 63, 73, 41] },
      ]}
    />
  );
}
