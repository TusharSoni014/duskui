import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/flash-card/flash-card-demo";

const config: DocConfig = {
  title: "Flash Card",
  intro:
    "Flip a study card to check the answer. Both faces share a grid cell so the taller one sets the height and the page stays still.",
  tags: ["Two faces", "Keyboard", "Study"],
  hero: {
    Demo,
    file: "components/demos/flash-card/flash-card-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "flash-card",
    source: "components/dusk/card/flash-card.tsx",
    deps: "motion lucide-react",
  },
  api: {
    props: [
      { name: "question", type: "string", description: "Front of the card." },
      { name: "answer", type: "string", description: "Back of the card." },
    ],
  },
};

export default function FlashCardDocs() {
  return <ComponentDocs config={config} />;
}
