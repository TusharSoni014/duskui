import { Clock, MapPin, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SnapDrawer } from "@/components/dusk/drawer/snap-drawer";

const reviews = [
  {
    name: "Mara",
    text: "Best flat white in the neighbourhood, and they remember your order.",
  },
  {
    name: "Jun",
    text: "Quiet in the mornings. Plenty of sockets by the window.",
  },
  { name: "Theo", text: "The cardamom bun is worth the queue." },
  { name: "Ines", text: "Friendly staff, oat milk at no extra cost." },
  {
    name: "Sam",
    text: "Gets busy after ten — come early if you want a table.",
  },
];

export default function SnapDrawerDemo() {
  return (
    <SnapDrawer
      trigger={
        <Button
          aria-label="Show place details"
          variant="outline"
          className="group h-auto w-full [&>span]:w-full max-w-xs flex-col gap-0 overflow-hidden rounded-2xl bg-card p-0"
        >
          <span
            className="relative grid h-28 w-full place-items-center overflow-hidden bg-teal-500/10"
            aria-hidden
          >
            <svg
              className="absolute inset-0 size-full text-teal-600/30 dark:text-teal-200/20"
              viewBox="0 0 300 110"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeWidth="6"
                d="M-20 20L310 110M35 120L82-10M185-20L114 128M245 120L261-10M-20 80L330 20"
              />
              <path
                strokeWidth="2"
                d="M-10 6L305 73M-10 96L330 38M20-10L4 140M212-10L163 130M284-20L290 130"
              />
            </svg>
            <span className="relative rounded-full border bg-card p-2 text-primary shadow-md motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
              <MapPin className="size-5" />
            </span>
          </span>
          <span className="flex w-full items-center justify-between gap-2 p-4">
            Dusk Coffee Roasters
            <span className="text-xs text-muted-foreground">4 min walk</span>
          </span>
        </Button>
      }
      snapPoints={[0.28, 0.6, 1]}
      snapLabels={["Peek", "Half height", "Full height"]}
      title="Dusk Coffee Roasters"
      description="Café · 4 min walk"
      peek={
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Star
              className="size-4 fill-foreground text-foreground"
              aria-hidden
            />{" "}
            4.8 (312)
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden /> Open until 18:00
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden /> 12 Lantern St
          </span>
        </div>
      }
    >
      <h3 className="mb-3 text-sm font-semibold">Reviews</h3>
      <ul className="flex flex-col gap-3">
        {reviews.map((review) => (
          <li
            key={review.name}
            className="rounded-xl border bg-white/[0.02] p-3 text-sm"
          >
            <p className="font-medium">{review.name}</p>
            <p className="mt-1 text-muted-foreground">{review.text}</p>
          </li>
        ))}
      </ul>
    </SnapDrawer>
  );
}
