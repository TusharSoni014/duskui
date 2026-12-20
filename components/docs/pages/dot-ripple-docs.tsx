import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/dot-ripple/dot-ripple-demo";

const config: DocConfig = {
  title: "Dot Ripple",
  intro:
    "Waves travel through a grid of dots. Move the pointer or tap the surface to set a new center without triggering React renders.",
  tags: ["Pointer input", "Canvas", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/dot-ripple/dot-ripple-demo.tsx",
    minHeight: 320,
  },
  install: {
    registry: "dot-ripple",
    source: "components/dusk/backgrounds/dot-ripple.tsx",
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

export default function DotRippleDocs() {
  return <ComponentDocs config={config} />;
}
