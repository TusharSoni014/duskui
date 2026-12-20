import { TechGrid } from "@/components/dusk/techy/tech-grid";

export default function TechGridPerspective() {
  return (
    <div className="relative flex h-80 w-full items-start justify-center overflow-hidden rounded-xl border border-border bg-background pt-14">
      <TechGrid variant="perspective" />
      <div className="relative text-center">
        <h3 className="text-3xl font-semibold tracking-tight text-foreground">Version 2.0 is here</h3>
        <p className="mt-2 text-sm text-muted-foreground">Faster builds and a new CLI.</p>
      </div>
    </div>
  );
}
