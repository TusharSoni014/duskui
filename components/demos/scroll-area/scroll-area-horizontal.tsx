import { Landscape } from "@/components/demos/art/landscape";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const works = [
  { title: "Northern Ridge", scene: "dusk" },
  { title: "Glass Harbor", scene: "tide" },
  { title: "Moss Line", scene: "forest" },
  { title: "Low Tide", scene: "violet" },
  { title: "Ember Field", scene: "dawn" },
  { title: "Night Garden", scene: "forest" },
] as const;

export default function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea className="w-full max-w-md rounded-xl border bg-card whitespace-nowrap">
      <div className="flex w-max gap-3 p-4">
        {works.map((work) => (
          <figure key={work.title} className="shrink-0">
            <div className="group/scene relative h-36 w-28 overflow-hidden rounded-lg border">
              <Landscape scene={work.scene} />
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">{work.title}</figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
