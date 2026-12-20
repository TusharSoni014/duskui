import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/sparkline-card/sparkline-card-demo";

const config: DocConfig = {
  title: "Sparkline Card",
  intro:
    "Compare a metric across two periods with an animated line chart. Choose a range to update the latest value and its trend.",
  tags: ["Time series", "SVG", "Range selector"],
  hero: {
    Demo,
    file: "components/demos/sparkline-card/sparkline-card-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "sparkline-card",
    source: "components/dusk/card/sparkline-card.tsx",
    deps: "motion",
  },
  api: {
    props: [
      { name: "title", type: "string", description: "Metric name." },
      {
        name: "series",
        type: "{ label: string; values: number[] }[]",
        description: "Ordered observations for each range. Use unique labels.",
      },
      { name: "unit", type: "string", description: "Optional value suffix." },
    ],
  },
};

export default function SparklineCardDocs() {
  return <ComponentDocs config={config} />;
}
