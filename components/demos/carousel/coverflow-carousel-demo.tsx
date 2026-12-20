import { CarouselContent, CarouselDots } from "@/components/dusk/carousel/carousel";
import { CoverflowCarousel, CoverflowItem } from "@/components/dusk/carousel/coverflow-carousel";

const albums = [
  { title: "Midnight Drive", artist: "Coastline", tone: "bg-[#35303f]" },
  { title: "Low Tide", artist: "Harbor", tone: "bg-[#2c3646]" },
  { title: "Mint Condition", artist: "Dusk FM", tone: "bg-[#2f3b3a]" },
  { title: "Golden Hour", artist: "Sol", tone: "bg-[#4a3a30]" },
  { title: "Static", artist: "Signal", tone: "bg-zinc-700" },
  { title: "Bloom", artist: "Petal", tone: "bg-[#43323a]" },
];

export default function CoverflowCarouselDemo() {
  return (
    <CoverflowCarousel aria-label="Albums" className="w-full max-w-xl">
      <CarouselContent className="gap-0 py-6">
        {albums.map((album, index) => (
          <CoverflowItem key={album.title} className="basis-1/2 sm:basis-2/5">
            <div className={`relative flex aspect-square flex-col justify-end overflow-hidden rounded-xl border border-white/10 p-4 shadow-lg ${album.tone}`}>
              <svg aria-hidden viewBox="0 0 160 160" className="absolute inset-0 size-full" fill="none">
                <g transform={`rotate(${index * 26} 80 80)`}>
                  {Array.from({ length: 23 }, (_, i) => (
                    <ellipse key={i} cx={55 + i * 2.5} cy={53 + i * 1.2} rx={26 + i} ry={70 - i}
                      transform={`rotate(${i * (4 + index)} 80 80)`}
                      stroke={["#ffba98", "#9cd2ff", "#adffcf", "#ffd68c", "#eaeaea", "#ffaacc"][index]} />
                  ))}
                </g>
              </svg>
              <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/25 to-transparent" />
              <p className="relative text-sm leading-tight font-semibold text-white sm:text-base">{album.title}</p>
              <p className="relative text-xs text-white/75">{album.artist}</p>
            </div>
          </CoverflowItem>
        ))}
      </CarouselContent>
      <CarouselDots className="mt-2" />
    </CoverflowCarousel>
  );
}
