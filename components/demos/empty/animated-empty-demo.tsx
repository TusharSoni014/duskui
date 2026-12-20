"use client";

import { useState } from "react";
import { Check, MailPlus, Plus, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AnimatedEmpty } from "@/components/dusk/empty/animated-empty";

export default function AnimatedEmptyDemo() {
  const [mode, setMode] = useState<"compose" | "invite" | null>(null);
  const [draft, setDraft] = useState("");
  const invite = mode === "invite";

  return (
    <AnimatedEmpty
      className="w-full max-w-md"
      icon={draft ? Check : invite ? UserPlus : MailPlus}
      title={draft ? "Draft saved" : invite ? "Invite teammates" : mode ? "New message" : "Your inbox is empty"}
      description={draft ? <span role="status" className="break-all">{draft}</span> : mode
        ? "Try it here. This preview saves a local draft only."
        : "New messages from your team and integrations will land here."}
    >
      {draft ? (
        <Button variant="outline" onClick={() => setDraft("")}>Back to inbox</Button>
      ) : mode ? (
        <form
          className="flex w-full flex-col gap-3 motion-safe:animate-in motion-safe:fade-in"
          onSubmit={(event) => {
            event.preventDefault();
            const value = String(new FormData(event.currentTarget).get("draft")).trim();
            if (!value) return;
            setDraft(invite ? `Invitation for ${value}` : value);
            setMode(null);
          }}
        >
          <Input
            required
            type={invite ? "email" : "text"}
            name="draft"
            pattern={invite ? undefined : ".*\\S.*"}
            maxLength={120}
            aria-label={invite ? "Teammate email" : "Message"}
            placeholder={invite ? "teammate@example.com" : "Write a message…"}
          />
          <div className="flex justify-center gap-2">
            <Button type="button" variant="ghost" onClick={() => setMode(null)}>Cancel</Button>
            <Button type="submit">Save draft</Button>
          </div>
        </form>
      ) : (
        <>
          <Button onClick={() => setMode("compose")}><Plus />Compose</Button>
          <Button variant="ghost" onClick={() => setMode("invite")}>Invite teammates</Button>
        </>
      )}
    </AnimatedEmpty>
  );
}
