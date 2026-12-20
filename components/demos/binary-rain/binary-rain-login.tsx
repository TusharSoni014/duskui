"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BinaryRain } from "@/components/dusk/techy/binary-rain";

export default function BinaryRainLogin() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="relative flex min-h-96 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-background p-6">
      <BinaryRain density={0.3} speed={0.7} className="opacity-60" />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          event.currentTarget.reset();
        }}
        onInput={() => setSubmitted(false)}
        className="relative w-full max-w-xs space-y-3 rounded-xl border border-border bg-card/90 p-5 backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-foreground">Sign in to your workspace</h3>
        <Input required type="email" placeholder="you@example.com" aria-label="Email" />
        <Button type="submit" className="w-full">
          Continue
        </Button>
        <p role="status" className="min-h-5 text-center text-xs font-medium text-foreground">
          {submitted ? "Demo complete. No data was sent." : "Preview only · Use sample details"}
        </p>
      </form>
    </div>
  );
}
