"use client";

import { useState } from "react";
import { ArchiveIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";

const messages = Array.from({ length: 12 }, (_, i) => i + 1);

export default function ButtonGroupBasicDemo() {
  const [inbox, setInbox] = useState(messages);
  const [index, setIndex] = useState(2);
  const [notice, setNotice] = useState("");
  const act = (action: string) => {
    setNotice(`Message ${inbox[index]} ${action}`);
    setInbox(inbox.filter((_, i) => i !== index));
    setIndex(Math.max(0, Math.min(index, inbox.length - 2)));
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {inbox.length > 0 && (
        <ButtonGroup aria-label="Message actions" className="flex-wrap justify-center gap-y-2">
          <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="Previous message" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <ChevronLeftIcon />
            </Button>
            <ButtonGroupText className="px-3 tabular-nums">{index + 1} / {inbox.length}</ButtonGroupText>
            <Button variant="outline" size="icon" aria-label="Next message" disabled={index === inbox.length - 1} onClick={() => setIndex(index + 1)}>
              <ChevronRightIcon />
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline" onClick={() => act("archived")}>
              <ArchiveIcon />
              Archive
            </Button>
            <Button variant="outline" onClick={() => act("snoozed")}>
              <ClockIcon />
              Snooze
            </Button>
            <Button variant="outline" size="icon" aria-label="Delete" onClick={() => act("deleted")} className="hover:text-destructive">
              <Trash2Icon />
            </Button>
          </ButtonGroup>
        </ButtonGroup>
      )}
      <div role="status" className="flex min-h-8 items-center gap-3 text-sm text-muted-foreground">
        {notice || "Sample inbox"}
        {notice && (
          <Button variant="link" size="sm" onClick={() => {
            setInbox(messages);
            setIndex(2);
            setNotice("");
          }}>Reset</Button>
        )}
      </div>
    </div>
  );
}
