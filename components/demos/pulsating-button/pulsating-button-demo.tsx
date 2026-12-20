"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { PulsatingButton } from "@/components/dusk/pulsating-button/pulsating-button";

export default function PulsatingButtonDemo() {
  const [joined, setJoined] = useState(false);
  const [alerts, setAlerts] = useState(false);
  return (
    <>
      <PulsatingButton size="lg" aria-pressed={joined} onClick={() => setJoined(!joined)}>{joined ? "On the list" : "Join the waitlist"}</PulsatingButton>
      <PulsatingButton size="lg" aria-pressed={alerts} onClick={() => setAlerts(!alerts)} variant="outline" pulseColor="rgb(255 255 255)">
        <Bell />
        {alerts ? "Alerts enabled" : "Enable alerts"}
      </PulsatingButton>
    </>
  );
}
