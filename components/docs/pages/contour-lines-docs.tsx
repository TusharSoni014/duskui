import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/contour-lines/contour-lines-demo";

const config: DocConfig = {
  title: "Contour Lines",
  intro:
    "Nested contour lines bend like a moving topographic map. Two colors define the stroke gradient across the canvas.",
  tags: ["Topography", "Canvas", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/contour-lines/contour-lines-demo.tsx",
    minHeight: 320,
  },
  install: {
    registry: "contour-lines",
    source: "components/dusk/backgrounds/contour-lines.tsx",
    deps: "",
  },
  api: {
    props: [
      {
        name: "color, accent",
        type: "string",
        description: "Two CSS colors for the drawing.",
      },
      {
        name: "speed",
        type: "number",
        description: "Playback multiplier. Defaults to 1.",
      },
      {
        name: "paused",
        type: "boolean",
        description: "Freeze on the current frame.",
      },
      {
        name: "className",
        type: "string",
        description:
          "Extra classes on the canvas. Position its parent and give it a height.",
      },
    ],
  },
};

export default function ContourLinesDocs() {
  return <ComponentDocs config={config} />;
}
