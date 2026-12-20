import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/checklist-card/checklist-card-demo";

const config: DocConfig = {
  title: "Checklist Card",
  intro:
    "Track a small set of tasks with native checkboxes and an animated progress bar. The parent owns completion state so it can save the list.",
  tags: ["Progress", "Onboarding", "Controlled"],
  hero: {
    Demo,
    file: "components/demos/checklist-card/checklist-card-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "checklist-card",
    source: "components/dusk/card/checklist-card.tsx",
    deps: "motion",
  },
  api: {
    props: [
      {
        name: "tasks",
        type: "Task[]",
        description: "Each task has a unique id, a label and a done flag.",
      },
      {
        name: "title",
        type: "string",
        description: "Visible task group name.",
      },
      {
        name: "onToggle",
        type: "(id: string) => void",
        description: "Identify the task to update.",
      },
    ],
  },
};

export default function ChecklistCardDocs() {
  return <ComponentDocs config={config} />;
}
