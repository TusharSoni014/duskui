import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/dusk/carousel/carousel";

import { Landscape } from "@/components/demos/art/landscape";

const slides = [
  {
    title: "Alpine dusk",
    caption: "Last light above the ridge",
    scene: "dusk",
  },
  { title: "Ember", caption: "Last light on the dunes", scene: "dawn" },
  { title: "Tide", caption: "Low tide at blue hour", scene: "tide" },
  { title: "Evergreen", caption: "A clearing in the pines", scene: "forest" },
  { title: "Afterglow", caption: "Evening on the lake", scene: "violet" },
] as const;

export default function CarouselDemo() {
  return (
    <Carousel loop aria-label="Featured scenes" className="w-full max-w-md">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.title}>
            <div className="group/scene relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl border border-white/10 p-5">
              <Landscape scene={slide.scene} />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
              <h3 className="relative text-2xl font-semibold tracking-tight text-white">
                {slide.title}
              </h3>
              <p className="relative text-sm text-white/80">{slide.caption}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-4 flex items-center justify-between">
        <CarouselPrevious />
        <CarouselDots />
        <CarouselNext />
      </div>
    </Carousel>
  );
}
