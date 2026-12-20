import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/prism-grid/prism-grid-demo";

const config: DocConfig = {
  title: "Prism Grid",
  intro:
    "A striped sunset over a scrolling perspective grid. Set the sun and grid colors to match a game menu or event page.",
  tags: ["Synthwave", "Canvas", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/prism-grid/prism-grid-demo.tsx",
    minHeight: 320,
  },
  install: {
    registry: "prism-grid",
    source: "components/dusk/backgrounds/prism-grid.tsx",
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

export default function PrismGridDocs() {
  return <ComponentDocs config={config} />;
}
