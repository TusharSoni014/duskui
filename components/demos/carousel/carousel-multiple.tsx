import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/dusk/carousel/carousel";

import { Type, Layers, PanelsTopLeft, GalleryHorizontal, Columns3, Menu, Ellipsis } from "lucide-react";

const products = [
  { name: "Text Reveal", slug: "scroll-reveal-text", icon: Type, tone: "bg-violet-400/15 text-violet-700 dark:text-violet-300" },
  { name: "Blur Panel", slug: "blur-panel", icon: Layers, tone: "bg-cyan-400/15 text-cyan-700 dark:text-cyan-300" },
  { name: "Dock", slug: "dock", icon: PanelsTopLeft, tone: "bg-rose-400/15 text-rose-700 dark:text-rose-300" },
  { name: "Carousel", slug: "carousel", icon: GalleryHorizontal, tone: "bg-teal-400/15 text-teal-700 dark:text-teal-300" },
  { name: "Tabs", slug: "tabs", icon: Columns3, tone: "bg-orange-400/15 text-orange-700 dark:text-orange-300" },
  { name: "Navbar", slug: "navbar", icon: Menu, tone: "bg-blue-400/15 text-blue-700 dark:text-blue-300" },
  { name: "Pagination", slug: "pagination", icon: Ellipsis, tone: "bg-pink-400/15 text-pink-700 dark:text-pink-300" },
];

export default function CarouselMultipleDemo() {
  return (
    <Carousel aria-label="Components" className="w-full max-w-xl">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium">Popular components</h3>
        <div className="flex gap-2">
          <CarouselPrevious size="icon-sm" />
          <CarouselNext size="icon-sm" />
        </div>
      </div>
      <CarouselContent className="gap-3">
        {products.map((p) => (
          <CarouselItem key={p.name} className="basis-[calc((100%_-_0.75rem)/2)] sm:basis-[calc((100%_-_1.5rem)/3)]">
            <a
              href={`/components/${p.slug}`}
              className="group block rounded-xl border border-border bg-card p-3 outline-none transition-colors hover:border-primary/50 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <div className={`grid aspect-square place-items-center overflow-hidden rounded-lg ${p.tone}`}>
                <p.icon aria-hidden strokeWidth={1.4} className="size-2/5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110" />
              </div>
              <p className="mt-3 text-sm font-medium">{p.name}</p>
              <p className="text-xs text-muted-foreground">View example ↗</p>
            </a>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselDots className="mt-3" />
    </Carousel>
  );
}
