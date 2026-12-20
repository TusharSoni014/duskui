"use client";

import { useState } from "react";
import { ChevronDown, Cpu, Zap } from "lucide-react";
import { GlowCard } from "@/components/dusk/card/glow-card";

const services = [
  {
    title: "Edge functions",
    icon: Zap,
    color: "var(--primary)",
    value: "24 ms",
    metric: "Response time",
    region: "Mumbai",
    samples: [8, 5, 9, 11, 10, 13, 12, 7, 6, 5, 10, 8, 7, 8, 6, 8, 5, 7, 4, 5],
  },
  {
    title: "GPU instance",
    icon: Cpu,
    color: "#12b9a2",
    value: "68%",
    metric: "Utilization",
    region: "Singapore",
    samples: [3, 2, 3, 7, 4, 7, 9, 8, 12, 8, 5, 3, 8, 9, 13, 8, 11, 10, 12, 10],
  },
];

export default function GlowCardDemo() {
  const [open, setOpen] = useState("");
  return (
    <div className="grid w-full max-w-xl grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] items-start gap-3">
      {services.map(
        ({ title, icon: Icon, color, value, metric, region, samples }) => (
          <GlowCard
            key={title}
            color={color}
            className="group/service gap-0 p-0"
          >
            <button
              type="button"
              aria-expanded={open === title}
              onClick={() => setOpen(open === title ? "" : title)}
              className="w-full rounded-2xl p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <Icon size={16} style={{ color }} />
                {title}
                <ChevronDown
                  size={14}
                  className="ml-auto text-muted-foreground transition-transform group-has-[[aria-expanded=true]]/service:rotate-180"
                />
              </span>
              <span aria-hidden className="my-5 flex h-14 items-end gap-0.5">
                {samples.map((n, i) => (
                  <span
                    key={i}
                    style={{
                      height: n * 7 + "%",
                      backgroundColor: color,
                      transitionDelay: i * 12 + "ms",
                    }}
                    className="flex-1 origin-bottom rounded-t-sm opacity-70 motion-safe:scale-y-75 motion-safe:transition-[scale,opacity] motion-safe:duration-300 group-hover/service:opacity-100 motion-safe:group-hover/service:scale-y-100 motion-safe:group-focus-within/service:scale-y-100"
                  />
                ))}
              </span>
              <span className="block text-xl font-semibold tracking-tight">
                {value}
              </span>
              <span className="text-xs text-muted-foreground">{metric}</span>
            </button>
            <div
              aria-hidden={open !== title}
              className="grid grid-rows-[0fr] overflow-hidden aria-[hidden=false]:grid-rows-[1fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-200"
            >
              <div className="min-h-0">
                <p className="mx-4 border-t py-3 text-xs text-muted-foreground">
                  {region} · Last 24 hours
                </p>
              </div>
            </div>
          </GlowCard>
        ),
      )}
    </div>
  );
}
