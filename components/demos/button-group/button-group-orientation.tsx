"use client";

import { useState } from "react";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, MinusIcon, PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";

export default function ButtonGroupOrientationDemo() {
  const [zoom, setZoom] = useState(100);
  const [align, setAlign] = useState<"left" | "center" | "right">("center");
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4">
      <div className="flex h-20 w-full items-center rounded-xl border bg-card px-4">
        <span
          className="shrink-0 font-medium tracking-tight motion-safe:transition-[margin-left,transform,font-size]"
          style={{
            fontSize: zoom * 0.18,
            marginLeft: align === "center" ? "50%" : align === "right" ? "100%" : 0,
            transform: align === "center" ? "translateX(-50%)" : align === "right" ? "translateX(-100%)" : undefined,
          }}
        >
          {zoom}%
        </span>
      </div>
      <div className="flex items-center gap-8">
        <ButtonGroup orientation="vertical" aria-label="Zoom">
          <Button variant="outline" size="icon" aria-label="Zoom in" disabled={zoom >= 150} onClick={() => setZoom(zoom + 10)}>
            <PlusIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Zoom out" disabled={zoom <= 60} onClick={() => setZoom(zoom - 10)}>
            <MinusIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Text alignment">
          <Button variant={align === "left" ? "default" : "secondary"} size="icon" aria-label="Align left" aria-pressed={align === "left"} onClick={() => setAlign("left")}>
            <AlignLeftIcon />
          </Button>
          <ButtonGroupSeparator />
          <Button variant={align === "center" ? "default" : "secondary"} size="icon" aria-label="Align center" aria-pressed={align === "center"} onClick={() => setAlign("center")}>
            <AlignCenterIcon />
          </Button>
          <ButtonGroupSeparator />
          <Button variant={align === "right" ? "default" : "secondary"} size="icon" aria-label="Align right" aria-pressed={align === "right"} onClick={() => setAlign("right")}>
            <AlignRightIcon />
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
}
