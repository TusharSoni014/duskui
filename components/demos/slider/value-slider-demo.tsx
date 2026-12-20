"use client";

import * as React from "react";
import { ValueSlider } from "@/components/dusk/slider/value-slider";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ValueSliderDemo() {
  const [budget, setBudget] = React.useState([240, 720]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6 rounded-2xl border bg-card p-5">
      <div className="flex justify-between text-sm font-medium">
        <span>Budget</span>
        <output className="tabular-nums text-muted-foreground">
          {currency.format(budget[0])} – {currency.format(budget[1])}
        </output>
      </div>
      <div className="mb-3 flex h-16 items-end gap-1" aria-hidden>
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm bg-muted motion-safe:transition-colors motion-safe:duration-150 data-[in=true]:bg-primary"
            data-in={i * 25 >= budget[0] && i * 25 < budget[1]}
            style={{
              height:
                Math.round(14 + ((i * 31) % 19) + 32 * Math.sin(i / 12) ** 2) +
                "%",
            }}
          />
        ))}
      </div>
      <ValueSlider
        value={budget}
        onValueChange={setBudget}
        min={0}
        max={1000}
        step={10}
        minStepsBetweenThumbs={5}
        aria-label="Budget"
        formatValue={(v) => currency.format(v)}
      />
      <div className="flex items-center gap-5 border-t pt-10">
        <span className="text-sm font-medium">Opacity</span>
        <ValueSlider
          defaultValue={[42]}
          aria-label="Opacity"
          formatValue={(v) => `${v}%`}
        />
      </div>
    </div>
  );
}
