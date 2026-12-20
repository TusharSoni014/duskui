import {
  ExpandableCard,
  type ExpandableCardItem,
} from "@/components/dusk/expandable-card/expandable-card";

import { Landscape } from "@/components/demos/art/landscape";

const items: ExpandableCardItem[] = [
  {
    id: "ridge",
    title: "Northern Ridge",
    subtitle: "Photo series · 12 shots",
    description:
      "Three mornings above the tree line, chasing the few minutes when fog lifts off the valley and the ridge catches first light.",
    media: <Landscape scene="dusk" />,
    content: (
      <p>
        Shot on a 35mm prime at f/8. Prints ship on matte cotton paper in three
        sizes.
      </p>
    ),
  },
  {
    id: "tide",
    title: "Low Tide",
    subtitle: "Photo series · 8 shots",
    description:
      "Long exposures of the estuary at dusk, where the water turns to glass and the mud flats mirror the sky.",
    media: <Landscape scene="tide" />,
    content: (
      <p>Each frame is a 30-second exposure with a ten-stop ND filter.</p>
    ),
  },
  {
    id: "dawn",
    title: "First Light",
    subtitle: "Photo series · 16 shots",
    description:
      "A year of sunrises from the same rooftop, one frame a week, stitched into a slow calendar of color.",
    media: <Landscape scene="dawn" />,
    content: (
      <p>The full sequence is also available as a 90-second timelapse.</p>
    ),
  },
  {
    id: "trail",
    title: "Lost Trail",
    subtitle: "Photo series · 10 shots",
    description:
      "Forest paths that fade into nothing: overgrown, half-remembered routes through old woodland.",
    media: <Landscape scene="forest" />,
    content: <p>Printed in black and white with a warm selenium tone.</p>,
  },
];

export default function ExpandableCardDemo() {
  return (
    <ExpandableCard
      items={items}
      className="max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]"
    />
  );
}
