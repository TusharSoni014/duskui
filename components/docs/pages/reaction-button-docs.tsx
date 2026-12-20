import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/reaction-button/reaction-button-demo";

const config: DocConfig = {
  title: "Reaction Button",
  intro:
    "A heart pops and releases a ring of particles when someone likes a post. The count updates in place and the button exposes its pressed state.",
  tags: ["Toggle", "Like counter", "Controlled"],
  hero: {
    Demo,
    file: "components/demos/reaction-button/reaction-button-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "reaction-button",
    source: "components/dusk/button/reaction-button.tsx",
    deps: "motion lucide-react",
  },
  api: {
    props: [
      { name: "liked", type: "boolean", description: "Current selection." },
      {
        name: "count",
        type: "number",
        description: "Displayed total including the current user.",
      },
      {
        name: "onChange",
        type: "(liked: boolean) => void",
        description: "Called when toggled.",
      },
    ],
  },
};

export default function ReactionButtonDocs() {
  return <ComponentDocs config={config} />;
}
