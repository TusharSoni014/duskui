"use client";

import { useEffect, useState } from "react";
import { Bell, Check, Cloud, LoaderCircle, Rocket, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedEmpty } from "@/components/dusk/empty/animated-empty";

export default function AnimatedEmptyCustomDemo() {
  const [phase, setPhase] = useState<"empty" | "building" | "ready">("empty");
  const building = phase === "building";
  const ready = phase === "ready";

  useEffect(() => {
    if (!building) return;
    const timer = setTimeout(() => setPhase("ready"), 1400);
    return () => clearTimeout(timer);
  }, [building]);

  return (
    <AnimatedEmpty
      className="w-full max-w-md"
      icon={ready ? Check : Rocket}
      satellites={[Cloud, Zap, Bell]}
      title={ready ? "Preview ready" : building ? "Building preview" : "No deployments yet"}
      titleAs="h4"
      description={<span role="status">{ready ? "Demo build completed on main." : building
        ? "Compiling the sample project…"
        : "Run a simulated build to see your first deployment."}</span>}
    >
      <Button disabled={building} onClick={() => setPhase(ready ? "empty" : "building")}>
        {building && <LoaderCircle className="motion-safe:animate-spin" />}
        {ready ? "Reset" : building ? "Building" : "Deploy demo"}
      </Button>
    </AnimatedEmpty>
  );
}
