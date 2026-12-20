import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Sizes from "@/components/demos/radar-loader/radar-loader-sizes";
import Demo from "@/components/demos/radar-loader/radar-loader-demo";

const config: DocConfig = {
  title: "Radar Loader",
  intro:
    "A rotating sweep moves across three range rings. Use it when a device is discovering nearby connections or scanning for updates.",
  tags: ["Scanning", "Status", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/radar-loader/radar-loader-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "radar-loader",
    source: "components/dusk/loaders/radar-loader.tsx",
    deps: "motion",
  },
  examples: [
    {
      id: "sizes",
      title: "Indicator sizes",
      description:
        "The sweep stays centred at 26, 48 and 72 pixels. Each contact lights up when the beam reaches it.",
      Demo: Sizes,
      file: "components/demos/radar-loader/radar-loader-sizes.tsx",
    },
  ],
  api: {
    props: [
      {
        name: "className",
        type: "string",
        description: "Set the sweep and contact color with a text color class.",
      },
      {
        name: "label",
        type: "string",
        description: "Accessible status announcement.",
      },
      {
        name: "size",
        type: "number",
        description: "Width and height in pixels.",
      },
      {
        name: "period",
        type: "number",
        description: "Seconds per cycle. Set to zero to pause at the current angle.",
      },
    ],
  },
};

export default function RadarLoaderDocs() {
  return <ComponentDocs config={config} />;
}
