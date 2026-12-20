"use client";

import { useCallback } from "react";
import { useCanvas } from "@/hooks/use-dusk-canvas";

interface StarTunnelProps {
  color?: string;
  accent?: string;
  speed?: number;
  paused?: boolean;
  className?: string;
}
export function StarTunnel({
  color = "#a58bff",
  accent = "#93e0ff",
  speed = 1,
  paused = false,
  className,
}: StarTunnelProps) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, seconds: number) => {
      const t = seconds * Math.max(0, speed);
      ctx.fillStyle = "#05051c";
      ctx.fillRect(0, 0, w, h);
      const cx = w * (0.5 + 0.07 * Math.sin(t * 0.3)),
        cy = h * (0.5 + 0.06 * Math.cos(t * 0.26));
      const radius = Math.hypot(w, h) * 0.57;
      for (let i = 0; i < 380; i++) {
        const angle = i * 2.39996;
        const depth = (i * 0.743 + t * 0.135) % 1;
        const dist = radius * depth ** 2.7 + 1;
        const tail = dist * (0.96 - 0.18 * depth);
        const dx = Math.cos(angle),
          dy = Math.sin(angle);
        ctx.globalAlpha = Math.min(1, depth * 1.3);
        ctx.strokeStyle = i % 3 === 0 ? color : i % 3 === 1 ? accent : "#fff";
        ctx.lineWidth = 0.45 + depth ** 3 * 1.8;
        ctx.beginPath();
        ctx.moveTo(cx + dx * tail, cy + dy * tail);
        ctx.lineTo(cx + dx * dist, cy + dy * dist);
        ctx.stroke();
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
