import { Particles } from "@/components/dusk/backgrounds/particles";

export default function ParticlesDemo() {
  return (
    <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-background">
      <Particles quantity={54} color="var(--primary)" connect connectDistance={94} />
      <div className="relative mx-2 rounded-2xl border bg-background/85 px-5 py-6 text-center backdrop-blur-sm">
        <h3 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Connect your services</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">Link databases, queues and APIs in one private network.</p>
      </div>
    </div>
  );
}
