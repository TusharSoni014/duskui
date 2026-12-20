"use client";

import { useState } from "react";
import { Lock, Mail } from "lucide-react";

import { IceInput } from "@/components/dusk/glass/ice-input";
import { FrostButton } from "@/components/dusk/glass/frost-button";
import { GlassBackdrop } from "@/components/demos/glass-card/glass-backdrop";

export default function IceInputDemo() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <GlassBackdrop />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          event.currentTarget.reset();
        }}
        onInput={() => setSubmitted(false)}
        className="relative grid w-full max-w-xs gap-3">
        <div className="grid gap-1.5">
          <label htmlFor="ice-email" className="text-sm font-medium text-foreground/85">
            Email
          </label>
          <IceInput id="ice-email" required type="email" icon={<Mail />} placeholder="you@example.com" autoComplete="email" />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="ice-password" className="text-sm font-medium text-foreground/85">
            Password
          </label>
          <IceInput id="ice-password" required type="password" icon={<Lock />} placeholder="••••••••" autoComplete="current-password" />
        </div>
        <FrostButton type="submit" tone="primary" className="mt-2">
          Sign in
        </FrostButton>
        <p role="status" className="min-h-5 text-center text-xs font-medium text-foreground">
          {submitted ? "Demo complete. No data was sent." : "Preview only · Use sample details"}
        </p>
      </form>
    </>
  );
}
