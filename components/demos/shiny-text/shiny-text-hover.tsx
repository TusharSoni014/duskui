import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ShinyText } from "@/components/dusk/text/shiny-text";

export default function ShinyTextHoverDemo() {
  return (
    <Link
      href="/components/text-animate"
      className="group inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-4 py-1.5 text-sm outline-none transition-colors hover:border-white/20 focus-visible:ring-2 focus-visible:ring-ring/60"
    >
      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">New</span>
      <ShinyText trigger="hover" duration={0.9} color="var(--muted-foreground)" shineColor="var(--foreground)">
        Text effects just landed
      </ShinyText>
      <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
