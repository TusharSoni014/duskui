import Link from "next/link";
import { NeonBorder } from "@/components/dusk/neon/neon-border";

const links = [
  { title: "Components", href: "/components", text: "Browse the full library." },
  { title: "Cards", href: "/components/card", text: "Explore layouts and interactions." },
];

export default function NeonBorderHoverDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
      {links.map((link) => (
        <NeonBorder key={link.title} trigger="hover" color="#22d3ee" speed={3}>
          <Link
            href={link.href}
            className="block rounded-[inherit] bg-card p-5 outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee]/50"
          >
            <span className="font-semibold">{link.title}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{link.text}</span>
          </Link>
        </NeonBorder>
      ))}
    </div>
  );
}
