"use client";
import { useState } from "react";
import { ChecklistCard } from "@/components/dusk/card/checklist-card";

export default function ChecklistCardDemo() {
  const [tasks, setTasks] = useState(
    ["Connect a domain", "Invite reviewers", "Publish site"].map(
      (label, i) => ({ id: String(i), label, done: i === 0 }),
    ),
  );
  return (
    <ChecklistCard
      title="Launch checklist"
      tasks={tasks}
      onToggle={(id) =>
        setTasks((old) =>
          old.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        )
      }
    />
  );
}
