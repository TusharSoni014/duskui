import { Landscape } from "@/components/demos/art/landscape";
import { ProgressiveBlur } from "@/components/dusk/progressive-blur/progressive-blur";

const scenes = ["tide", "dusk", "forest", "dawn", "violet"] as const;

export default function ProgressiveBlurGallery() {
  return (
    <div className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-background">
      <div
        role="region"
        tabIndex={0}
        aria-label="Gallery, scroll sideways"
        className="flex gap-3 overflow-x-auto overscroll-x-contain px-16 py-5 outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
      >
        {scenes.map((scene, i) => (
          <figure key={scene} className="shrink-0">
            <div className="group/scene relative h-40 w-32 overflow-hidden rounded-lg">
              <Landscape scene={scene} />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">Frame {String(i + 1).padStart(2, "0")}</figcaption>
          </figure>
        ))}
      </div>
      <ProgressiveBlur position="left" height={80} blurIntensity={8} />
      <ProgressiveBlur position="right" height={80} blurIntensity={8} />
    </div>
  );
}
