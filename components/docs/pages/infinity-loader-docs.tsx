import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/infinity-loader/infinity-loader-demo";

const config: DocConfig = {
  title: "Infinity Loader",
  intro:
    "One continuous stroke traces a figure eight. The full path stays visible behind it so the symbol still reads when motion is reduced.",
  tags: ["SVG stroke", "Status", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/infinity-loader/infinity-loader-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "infinity-loader",
    source: "components/dusk/loaders/infinity-loader.tsx",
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

export default function InfinityLoaderDocs() {
  return <ComponentDocs config={config} />;
}
