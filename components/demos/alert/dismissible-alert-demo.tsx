"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DismissibleAlert } from "@/components/dusk/alert/dismissible-alert";

export default function DismissibleAlertDemo() {
  // Bumping the key remounts both alerts, bringing them back.
  const [round, setRound] = React.useState(0);

  const [details, setDetails] = React.useState(false);
  const [enabled, setEnabled] = React.useState(false);
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div key={round} className="flex flex-col gap-3">
        <DismissibleAlert
          variant="info"
          title="New: branch previews"
          actions={
            <>
              <Button size="sm" variant="soft" aria-pressed={enabled} onClick={() => setEnabled(!enabled)}>
                {enabled ? "Turn off" : "Try it"}
              </Button>
              <Button size="sm" variant="ghost" aria-expanded={details} onClick={() => setDetails(!details)}>
                {details ? "Less info" : "Learn more"}
              </Button>
            </>
          }
        >
          <span role="status">{enabled ? "Previews enabled for this project." : "Give every pull request its own preview URL."}</span>
          {details && <p className="mt-2 motion-safe:animate-in motion-safe:fade-in">The link updates on every push and expires when the branch is deleted.</p>}
        </DismissibleAlert>
        <DismissibleAlert variant="success" title="Settings saved" autoDismiss={5000}>
          Closes by itself in 5 seconds. Hover or focus it to pause.
        </DismissibleAlert>
      </div>
      <p className="text-sm text-muted-foreground">Content below slides up as the alerts close.</p>
      <Button variant="outline" size="sm" className="self-start" onClick={() => { setEnabled(false); setDetails(false); setRound((r) => r + 1); }}>
        <RotateCcw />
        Reset
      </Button>
    </div>
  );
}
