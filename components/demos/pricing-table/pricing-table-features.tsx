"use client";

import * as React from "react";
import { PricingTable, type PricingPlan } from "@/components/dusk/pricing-table/pricing-table";

const plans: PricingPlan[] = [
  {
    id: "startup",
    name: "Startup",
    description: "Everything to launch.",
    price: { monthly: 99, yearly: 79 },
    features: [
      "5 team members",
      "10k monthly events",
      { label: "Custom domains", included: true },
      { label: "Dedicated support", included: false },
      { label: "99.99% uptime SLA", included: false },
    ],
    cta: { label: "Choose Startup" },
    popular: true,
    badge: "Best value",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Scale, security and a human to call.",
    price: "Custom",
    features: [
      "Unlimited members",
      "Unlimited events",
      "Custom domains",
      "Dedicated support",
      "99.99% uptime SLA",
    ],
    cta: { label: "Choose Enterprise" },
  },
];

export default function PricingTableFeaturesDemo() {
  const [selection, setSelection] = React.useState("");
  const choices = plans.map((plan) => ({
    ...plan,
    cta: {
      label: selection === plan.id ? "Selected" : plan.cta.label,
      onClick: () => setSelection(plan.id),
    },
  }));
  return <PricingTable plans={choices} className="max-w-xl" labels={{ yearlyBadge: "−20%" }} />;
}
