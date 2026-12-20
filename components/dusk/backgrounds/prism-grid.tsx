"use client";

import { useCallback } from "react";
import { useCanvas } from "@/hooks/use-dusk-canvas";

interface PrismGridProps {
  color?: string;
  accent?: string;
  speed?: number;
  paused?: boolean;
  className?: string;
}
export function PrismGrid({
  color = "#ed75ff",
  accent = "#ffae70",
  speed = 1,
  paused = false,
  className,
}: PrismGridProps) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, seconds: number) => {
      const t = seconds * Math.max(0, speed);
      const horizon = h * 0.56;
      const sky = ctx.createLinearGradient(0, 0, 0, horizon);
      sky.addColorStop(0, "#090620");
      sky.addColorStop(0.65, "#42207a");
      sky.addColorStop(1, "#dc579f");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizon);
      const radius = Math.min(w * 0.21, h * 0.3);
      ctx.save();
      ctx.beginPath();
      ctx.arc(w / 2, horizon - radius * 0.38, radius, 0, Math.PI * 2);
      ctx.clip();
      const sun = ctx.createLinearGradient(
        0,
        horizon - radius * 1.38,
        0,
        horizon,
      );
      sun.addColorStop(0, "#fff1a2");
      sun.addColorStop(0.61, accent);
      sun.addColorStop(1, color);
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, w, horizon - 0.78 * radius);
      for (let i = 0; i < 8; i++)
        ctx.fillRect(
          0,
          horizon - radius * (0.76 - i * 0.1),
          w,
          radius * (0.089 - i * 0.007),
        );
      ctx.restore();
      ctx.fillStyle = "#100b29";
      ctx.fillRect(0, horizon, w, h - horizon);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = -12; i <= 12; i++) {
        ctx.moveTo(w / 2 + i * w * 0.019, horizon);
        ctx.lineTo(w / 2 + i * w * 0.128, h);
      }
      for (let i = 0; i < 13; i++) {
        const y = horizon + (h - horizon) * ((i + ((t * 0.82) % 1)) / 13) ** 2;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.globalAlpha = 0.63;
      ctx.stroke();
      ctx.globalAlpha = 1;
    },
    [color, accent, speed],
  );
  const ref = useCanvas(draw, paused || speed <= 0, 30);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}

      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
