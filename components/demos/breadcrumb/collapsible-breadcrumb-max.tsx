import { Slash } from "lucide-react";

import { CollapsibleBreadcrumb } from "@/components/dusk/breadcrumb/collapsible-breadcrumb";

const trail = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/components" },
  { label: "Navigation", href: "/components/navigation-menu" },
  { label: "Breadcrumb", href: "/components/breadcrumb" },
  { label: "Max items" },
];

export default function CollapsibleBreadcrumbMaxDemo() {
  return (
    <CollapsibleBreadcrumb
      items={trail}
      maxItems={3}
      itemsAfterCollapse={1}
      separator={<Slash className="-rotate-12" />}
    />
  );
}
