import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/pocket-nav/pocket-nav-demo";

const config: DocConfig = {
  title: "Pocket Nav",
  intro:
    "A compact navigation bar that expands the current destination into a labeled pill. Each item retains an accessible name when its text is tucked away.",
  tags: ["Mobile navigation", "Active label", "Controlled"],
  hero: {
    Demo,
    file: "components/demos/pocket-nav/pocket-nav-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "pocket-nav",
    source: "components/dusk/navigation/pocket-nav.tsx",
    deps: "motion",
  },
  api: {
    props: [
      {
        name: "items",
        type: "{ label: string; icon: ReactNode }[]",
        description: "Destinations with unique names and icons.",
      },
      {
        name: "value",
        type: "string",
        description: "Active destination label.",
      },
      {
        name: "onChange",
        type: "(label: string) => void",
        description: "Handle destination changes.",
      },
    ],
  },
};

export default function PocketNavDocs() {
  return <ComponentDocs config={config} />;
}
