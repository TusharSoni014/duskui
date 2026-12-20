import { HyperText } from "@/components/dusk/hyper-text/hyper-text";

const links = ["Components", "Templates", "Changelog", "GitHub"];

export default function HyperTextHover() {
  return (
    <nav aria-label="Example" className="flex flex-wrap justify-center gap-2">
      {links.map((label) => (
        <a
          key={label}
          href="#"
          className="rounded-lg border border-border bg-foreground/[0.03] px-4 py-2 font-mono text-sm text-foreground/80 transition-colors outline-none hover:border-white/20 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <HyperText trigger="hover" duration={500}>
            {label}
          </HyperText>
        </a>
      ))}
    </nav>
  );
}
