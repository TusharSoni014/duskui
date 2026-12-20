import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/undo-button/undo-button-demo";

const config: DocConfig = {
  title: "Undo Button",
  intro:
    "Queue an action and give people a moment to undo it. A shrinking timer shows when the action will run, and leaving the page cancels the pending work.",
  tags: ["Grace period", "Timer", "Undo"],
  hero: {
    Demo,
    file: "components/demos/undo-button/undo-button-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "undo-button",
    source: "components/dusk/button/undo-button.tsx",
    deps: "motion lucide-react",
  },
  api: {
    props: [
      {
        name: "onCommit",
        type: "() => void",
        description: "Action to run when time expires.",
      },
      {
        name: "delay",
        type: "number",
        description: "Undo window in milliseconds. Defaults to 5000.",
      },
      { name: "label", type: "string", description: "Initial button label." },
    ],
  },
};

export default function UndoButtonDocs() {
  return <ComponentDocs config={config} />;
}
