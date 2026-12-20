import { Typewriter } from "@/components/dusk/text/typewriter";

export default function TypewriterDemo() {
  return (
    <h2 className="max-w-full text-center text-3xl font-semibold tracking-tight sm:text-5xl">
      <span className="block text-muted-foreground">Good evening,</span>
      <Typewriter
        phrases={["Mumbai 🇮🇳", "दिल्ली 🇮🇳", "Kyoto 🇯🇵", "São Paulo 🇧🇷"]}
        className="mt-2 text-primary"
        cursorClassName="bg-primary/75"
        typeSpeed={115}
        pause={1700}
      />
    </h2>
  );
}
