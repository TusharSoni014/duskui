import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/constellation/constellation-demo";

const config: DocConfig = {
  title: "Constellation",
  intro:
    "A slowly shifting network of connected stars. Lines fade with distance and the number of stars scales with the available space.",
  tags: ["Network", "Canvas", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/constellation/constellation-demo.tsx",
    minHeight: 320,
  },
  install: {
    registry: "constellation",
    source: "components/dusk/backgrounds/constellation.tsx",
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

export default function ConstellationDocs() {
  return <ComponentDocs config={config} />;
}
