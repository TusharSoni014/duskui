import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/pixel-loader/pixel-loader-demo";

const config: DocConfig = {
  title: "Pixel Loader",
  intro:
    "Nine tiles light up in a circular sequence. Use it in a small loading state where a spinning ring would be hard to distinguish.",
  tags: ["Pixel grid", "Status", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/pixel-loader/pixel-loader-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "pixel-loader",
    source: "components/dusk/loaders/pixel-loader.tsx",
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

export default function PixelLoaderDocs() {
  return <ComponentDocs config={config} />;
}
