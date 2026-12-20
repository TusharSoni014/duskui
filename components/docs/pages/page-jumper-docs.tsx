import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/page-jumper/page-jumper-demo";

const config: DocConfig = {
  title: "Page Jumper",
  intro:
    "Jump straight to a page in a long collection. Select the page count to reveal an editable number or use the arrow controls for one step at a time.",
  tags: ["Pagination", "Random access", "Keyboard"],
  hero: {
    Demo,
    file: "components/demos/page-jumper/page-jumper-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "page-jumper",
    source: "components/dusk/navigation/page-jumper.tsx",
    deps: "motion lucide-react",
  },
  api: {
    props: [
      {
        name: "page",
        type: "number",
        description: "Current page, starting at 1.",
      },
      { name: "total", type: "number", description: "Page count, at least 1." },
      {
        name: "onChange",
        type: "(page: number) => void",
        description: "Select a page.",
      },
    ],
  },
};

export default function PageJumperDocs() {
  return <ComponentDocs config={config} />;
}
