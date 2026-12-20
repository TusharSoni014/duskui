"use client";

import { FeedbackPopover } from "@/components/dusk/popover/feedback-popover";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function FeedbackPopoverDemo() {
  return (
    <div className="flex h-72 w-full max-w-xs items-center justify-center">
      <FeedbackPopover
        className="flex w-full justify-center"
        panelClassName="top-1/2 w-full -translate-y-1/2"
        maxLength={280}
        onSubmit={async (message) => {
          await wait(1100);
          if (message.toLowerCase().includes("error")) {
            throw new Error("Couldn't send. Check your connection.");
          }
        }}
      />
    </div>
  );
}
