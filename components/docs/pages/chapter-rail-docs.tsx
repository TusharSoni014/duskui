import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/chapter-rail/chapter-rail-demo";

const config: DocConfig = {
  title: "Chapter Rail",
  intro:
    "Jump between chapters with a rail of numbered links. The active indicator travels to the current chapter as the selected section changes.",
  tags: ["Anchor links", "Reading", "Active marker"],
  hero: {
    Demo,
    file: "components/demos/chapter-rail/chapter-rail-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "chapter-rail",
    source: "components/dusk/navigation/chapter-rail.tsx",
    deps: "motion",
  },
  api: {
    props: [
      {
        name: "chapters",
        type: "{ title: string; href: string }[]",
        description: "Chapter names and unique anchor URLs.",
      },
      {
        name: "current",
        type: "string",
        description: "URL of the current chapter.",
      },
      {
        name: "onNavigate",
        type: "(href: string) => void",
        description: "Optional selection callback.",
      },
    ],
  },
};

export default function ChapterRailDocs() {
  return <ComponentDocs config={config} />;
}
