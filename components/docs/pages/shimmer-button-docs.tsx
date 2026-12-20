import {
  ComponentDocs,
  type DocConfig,
} from "@/components/docs/component-docs";
import Demo from "@/components/demos/shimmer-button/shimmer-button-demo";

const config: DocConfig = {
  title: "Shimmer Button",
  intro:
    "A narrow sweep of light crosses a polished pill button. The effect stays inside the border and leaves the label and click target still.",
  tags: ["Light sweep", "Native button", "Reduced motion"],
  hero: {
    Demo,
    file: "components/demos/shimmer-button/shimmer-button-demo.tsx",
    minHeight: 270,
  },
  install: {
    registry: "shimmer-button",
    source: "components/dusk/button/shimmer-button.tsx",
    deps: "motion lucide-react @radix-ui/react-slot class-variance-authority clsx tailwind-merge",
  },
  api: {
    props: [
      { name: "children", type: "ReactNode", description: "Icon and label." },
      {
        name: "className",
        type: "string",
        description: "Adjust padding, width or typography.",
      },
      {
        name: "idle",
        type: "boolean",
        description: "Repeat the shimmer while idle.",
      },
      {
        name: "interval",
        type: "number",
        description: "Seconds between idle sweeps.",
      },
    ],
  },
};

export default function ShimmerButtonDocs() {
  return <ComponentDocs config={config} />;
}
