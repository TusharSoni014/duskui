"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuroraBackground } from "@/components/dusk/backgrounds/aurora-background";

export default function AuroraBackgroundSubtle() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background p-6">
      <AuroraBackground intensity={0.2} speed={0.5} blur={80} />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          event.currentTarget.reset();
        }}
        onInput={() => setSubmitted(false)}
        className="relative w-full max-w-sm space-y-3 rounded-xl border border-border bg-card/80 p-5 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-foreground">Join the waitlist</h3>
        <p className="text-sm text-muted-foreground">Enter an email to preview signup.</p>
        <div className="flex flex-wrap gap-2">
          <Input required type="email" placeholder="you@example.com" aria-label="Email" />
          <Button className="w-full" type="submit">Notify me</Button>
        </div>
        <p role="status" className="min-h-5 text-center text-xs font-medium text-foreground">
          {submitted ? "Demo complete. No data was sent." : "Preview only · Use sample details"}
        </p>
      </form>
    </div>
  );
}
