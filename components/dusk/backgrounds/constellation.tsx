"use client";

import { useCallback } from "react";
import { useCanvas } from "@/hooks/use-dusk-canvas";

interface ConstellationProps {
  color?: string;
  accent?: string;
  speed?: number;
  paused?: boolean;
  className?: string;
}
export function Constellation({
  color = "#84edff",
  accent = "#4b80e2",
  speed = 1,
  paused = false,
  className,
}: ConstellationProps) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, seconds: number) => {
      const t = seconds * Math.max(0, speed);
      ctx.fillStyle = "#041524";
      ctx.fillRect(0, 0, w, h);
      const count = Math.min(95, Math.ceil((w * h) / 2200) + 16);
      const reach = Math.min(160, Math.sqrt((w * h) / count) * 1.8);
      const points = Array.from({ length: count }, (_, i) => ({
        x: w * ((i * 0.618) % 1) + Math.cos(t * 0.34 + i) * 18,
        y: h * ((i * i * 0.377) % 1) + Math.sin(t * 0.43 + i * 7) * 20,
      }));
      ctx.strokeStyle = accent;
      ctx.fillStyle = color;
      for (let i = 0; i < count; i++) {
        const p = points[i];
        for (let j = 0; j < i; j++) {
          const q = points[j],
            d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
          if (d >= reach ** 2) continue;
          ctx.globalAlpha = (1 - Math.sqrt(d) / reach) * 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.78 + 0.22 * Math.sin(t + i);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1 + (i % 3) * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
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
