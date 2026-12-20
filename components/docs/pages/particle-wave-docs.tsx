import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/particle-wave/particle-wave-demo";

const config: DocConfig = {
  title: "Particle Wave",
  intro:
    "A ribbon of light built from moving dots. Place it inside a positioned container to give a landing page or music player a sense of depth.",
  tags: ["Waveform", "Canvas", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/particle-wave/particle-wave-demo.tsx",
    minHeight: 320,
  },
  install: {
    registry: "particle-wave",
    source: "components/dusk/backgrounds/particle-wave.tsx",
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

export default function ParticleWaveDocs() {
  return <ComponentDocs config={config} />;
}
