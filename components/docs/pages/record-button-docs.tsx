import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/record-button/record-button-demo";

const config: DocConfig = {
  title: "Record Button",
  intro:
    "A record control with an elapsed timer and a circle that turns into a stop icon. Connect the controlled state to your recorder or timer.",
  tags: ["Elapsed time", "Controlled", "Toggle"],
  hero: {
    Demo,
    file: "components/demos/record-button/record-button-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "record-button",
    source: "components/dusk/button/record-button.tsx",
    deps: "motion",
  },
  api: {
    props: [
      {
        name: "active",
        type: "boolean",
        description: "Whether the session is running.",
      },
      {
        name: "onChange",
        type: "(active: boolean) => void",
        description: "Request a start or stop.",
      },
      {
        name: "seconds",
        type: "number",
        description: "Elapsed time to display while active.",
      },
    ],
  },
};

export default function RecordButtonDocs() {
  return <ComponentDocs config={config} />;
}
