import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/ink-reveal/ink-reveal-demo";

const config: DocConfig = {
  title: "Ink Reveal",
  intro:
    "A brush-like edge uncovers a line of type when it enters the viewport. Text wraps normally and remains selectable during the reveal.",
  tags: ["Scroll reveal", "Clip path", "Multiline"],
  hero: {
    Demo,
    file: "components/demos/ink-reveal/ink-reveal-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "ink-reveal",
    source: "components/dusk/text/ink-reveal.tsx",
    deps: "motion",
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "Inline text to reveal.",
      },
      {
        name: "duration",
        type: "number",
        description: "Reveal duration in seconds.",
      },
      { name: "className", type: "string", description: "Set type and color." },
    ],
  },
};

export default function InkRevealDocs() {
  return <ComponentDocs config={config} />;
}
