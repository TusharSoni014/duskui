"use client";
import { useState } from "react";
import { UndoButton } from "@/components/dusk/button/undo-button";

export default function UndoButtonDemo() {
  const [archived, setArchived] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <UndoButton
        label="Archive next"
        delay={3000}
        onCommit={() => setArchived((n) => n + 1)}
      />
      <span role="status" className="text-sm text-muted-foreground">
        {archived} archived
      </span>
    </div>
  );
}
