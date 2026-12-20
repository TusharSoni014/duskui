"use client";

import {
  BarChart3,
  Blocks,
  BookOpen,
  Boxes,
  Building2,
  Code2,
  GraduationCap,
  LifeBuoy,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { MegaMenu, type MegaMenuItem } from "@/components/dusk/navigation-menu/mega-menu";

const items: MegaMenuItem[] = [
  {
    label: "Product",
    featured: {
      eyebrow: "New",
      title: "Globe",
      description: "Plot your regions and spin the world.",
      href: "/components/globe",
    },
    columns: [
      {
        heading: "Platform",
        links: [
          { title: "Components", href: "/components", description: "Explore the full library.", icon: <Blocks /> },
          { title: "Card stack", href: "/components/card-stack", description: "Drag, swipe and reorder cards.", icon: <Zap /> },
          { title: "Analytics", href: "/components/chart", description: "Compare metrics in interactive charts.", icon: <BarChart3 />, badge: "Beta" },
        ],
      },
      {
        heading: "Workspace",
        links: [
          { title: "Sign-in forms", href: "/components/input", description: "Email, passwords and one-time codes.", icon: <ShieldCheck /> },
          { title: "Integrations", href: "/components/icon-cloud", description: "Browse tools in a rotating cloud.", icon: <Boxes /> },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    columns: [
      {
        links: [
          { title: "Onboarding", href: "/components/stepper", description: "Step-by-step account setup.", icon: <Rocket /> },
          { title: "Project boards", href: "/components/kanban", description: "Move tasks between columns.", icon: <Building2 /> },
        ],
      },
      {
        links: [
          { title: "Themes", href: "/components/theme-toggle", description: "Switch between light and dark.", icon: <Sparkles /> },
          { title: "Terminal", href: "/components/terminal-window", description: "Play a command sequence.", icon: <Code2 /> },
        ],
      },
    ],
  },
  {
    label: "Resources",
    columns: [
      {
        heading: "Learn",
        links: [
          { title: "Docs", href: "#api-reference", description: "Explore menu options.", icon: <BookOpen /> },
          { title: "Text effects", href: "/components/text-animate", description: "Compare animation presets.", icon: <GraduationCap /> },
          { title: "FAQs", href: "/components/accordion", description: "Expandable help topics.", icon: <LifeBuoy /> },
        ],
      },
    ],
  },
  { label: "Pricing", href: "/components/pricing-table" },
];

export default function MegaMenuDemo() {
  return (
    <div className="flex h-full w-full justify-center pt-2">
      {/* Phones get one item fewer, as a real mobile header would. */}
      <MegaMenu items={items} className="max-sm:[&>div>ul>li:nth-child(3)]:hidden" />
    </div>
  );
}
