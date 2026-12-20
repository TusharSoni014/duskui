import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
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
  api: {
    props: [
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
        description: "Seconds per cycle. Set to zero for a static indicator.",
      },
    ],
  },
};

export default function RadarLoaderDocs() {
  return <ComponentDocs config={config} />;
}
