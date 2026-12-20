import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/kinetic-link/kinetic-link-demo";

const config: DocConfig = {
  title: "Kinetic Link",
  intro:
    "A second line of text rolls into view on hover or keyboard focus. The link keeps its original size and accessible name.",
  tags: ["Hover", "Keyboard focus", "Inline links"],
  hero: {
    Demo,
    file: "components/demos/kinetic-link/kinetic-link-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "kinetic-link",
    source: "components/dusk/text/kinetic-link.tsx",
    deps: "",
  },
  api: {
    props: [
      { name: "children", type: "string", description: "Visible link text." },
      { name: "href", type: "string", description: "URL or section anchor." },
      {
        name: "...props",
        type: "AnchorHTMLAttributes",
        description: "Standard link props.",
      },
    ],
  },
};

export default function KineticLinkDocs() {
  return <ComponentDocs config={config} />;
}
