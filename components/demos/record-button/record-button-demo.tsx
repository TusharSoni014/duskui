"use client";
import { useEffect, useState } from "react";
import { RecordButton } from "@/components/dusk/button/record-button";

export default function RecordButtonDemo() {
  const [active, setActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = Date.now();
    const timer = setInterval(
      () => setSeconds(Math.floor((Date.now() - start) / 1000)),
      1000,
    );
    return () => clearInterval(timer);
  }, [active]);
  return (
    <div className="flex flex-col items-center gap-4">
      <RecordButton
        active={active}
        onChange={(next) => {
          setSeconds(0);
          setActive(next);
        }}
        seconds={seconds}
      />
      <small className="text-muted-foreground">
        Timer demo · microphone off
      </small>
    </div>
  );
}
