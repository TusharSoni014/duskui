"use client";

import { useState } from "react";
import { InteractiveHoverButton } from "@/components/dusk/interactive-hover-button/interactive-hover-button";

export default function InteractiveHoverButtonDemo() {
  const [started, setStarted] = useState(false);
  const [more, setMore] = useState(false);
  return (
    <>
      <InteractiveHoverButton size="lg" aria-pressed={started} onClick={() => setStarted(!started)} color={started ? "#0f766e" : undefined} fillForeground={started ? "white" : undefined}>{started ? "Restore theme" : "Try teal"}</InteractiveHoverButton>
      <InteractiveHoverButton size="lg" aria-pressed={more} onClick={() => setMore(!more)} hoverLabel={more ? "Close" : "How it works"}>
        {more ? "Hide details" : "Show details"}
      </InteractiveHoverButton>
      {more && <p role="status" className="basis-full text-center text-sm text-muted-foreground">The dot expands to cover the button on hover or keyboard focus.</p>}
    </>
  );
}
