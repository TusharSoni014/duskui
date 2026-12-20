import { Landscape } from "@/components/demos/art/landscape";
import { BlurFade } from "@/components/dusk/blur-fade/blur-fade";

const scenes = ["dusk", "tide", "dawn", "forest", "violet"] as const;

const shots = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  scene: scenes[i % scenes.length],
  tall: i % 5 === 1 || i % 5 === 3,
}));

export default function BlurFadeScroll() {
  return (
    <div
      role="region"
      tabIndex={0}
      aria-label="Scrollable gallery"
      className="h-96 w-full max-w-xl overflow-y-auto overscroll-contain rounded-xl border border-border bg-background p-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <p className="mb-4 text-center text-xs text-muted-foreground">Scroll down. Tiles replay every time they enter.</p>
      <div className="columns-2 gap-3 sm:columns-3">
        {shots.map((shot, i) => (
          <BlurFade
            key={shot.id}
            once={false}
            delay={(i % 3) * 0.06}
            inViewMargin="-24px"
            className="mb-3 break-inside-avoid"
          >
            <div
              className={`group/scene relative flex items-end overflow-hidden rounded-lg p-3 ${shot.tall ? "h-44" : "h-28"}`}
            >
              <Landscape scene={shot.scene} />
              <span className="relative rounded bg-black/60 px-1.5 py-0.5 font-mono text-xs text-white">#{String(shot.id).padStart(2, "0")}</span>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
