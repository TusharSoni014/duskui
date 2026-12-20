import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/star-tunnel/star-tunnel-demo";

const config: DocConfig = {
  title: "Star Tunnel",
  intro:
    "Streaks of starlight rush past a moving vanishing point. Use it behind a launch screen or as a transition between scenes.",
  tags: ["Star field", "Canvas", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/star-tunnel/star-tunnel-demo.tsx",
    minHeight: 320,
  },
  install: {
    registry: "star-tunnel",
    source: "components/dusk/backgrounds/star-tunnel.tsx",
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

export default function StarTunnelDocs() {
  return <ComponentDocs config={config} />;
}
