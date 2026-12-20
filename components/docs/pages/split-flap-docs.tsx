import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/split-flap/split-flap-demo";

const config: DocConfig = {
  title: "Split Flap",
  intro:
    "A departure board for short labels, scores and status codes. Only changed characters flip, and screen readers get one complete string.",
  tags: ["Mechanical type", "Character changes", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/split-flap/split-flap-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "split-flap",
    source: "components/dusk/text/split-flap.tsx",
    deps: "motion",
  },
  api: {
    props: [
      {
        name: "text",
        type: "string",
        description: "Short value to display on the board.",
      },
      {
        name: "className",
        type: "string",
        description: "Set font size and spacing.",
      },
    ],
  },
};

export default function SplitFlapDocs() {
  return <ComponentDocs config={config} />;
}
