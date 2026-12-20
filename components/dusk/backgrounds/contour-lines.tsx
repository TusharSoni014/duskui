"use client";

import { useCallback } from "react";
import { useCanvas } from "@/hooks/use-dusk-canvas";

interface ContourLinesProps {
  color?: string;
  accent?: string;
  speed?: number;
  paused?: boolean;
  className?: string;
}
export function ContourLines({
  color = "#ffb660",
  accent = "#ff5b8c",
  speed = 1,
  paused = false,
  className,
}: ContourLinesProps) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, seconds: number) => {
      const t = seconds * Math.max(0, speed);
      ctx.fillStyle = "#1d0a16";
      ctx.fillRect(0, 0, w, h);
      const wash = ctx.createLinearGradient(0, 0, w, h);
      wash.addColorStop(0, color);
      wash.addColorStop(1, accent);
      ctx.strokeStyle = wash;
      ctx.lineWidth = 1.15;
      const scale = Math.max(w, h);
      for (let i = 1; i <= 54; i++) {
        const r = i / 60;
        ctx.globalAlpha = 0.54 + 0.38 * Math.sin(i * 0.5 - t);
        ctx.beginPath();
        for (let j = 0; j <= 150; j++) {
          const a = (j / 150) * Math.PI * 2;
          const wave =
            1 +
            0.14 * Math.cos(3 * a + t * 0.4 + r * 4) +
            0.08 * Math.sin(5 * a - t * 0.7) +
            0.05 * Math.sin(8 * a + t + r * 6);
          ctx.lineTo(
            w * 0.48 + Math.cos(a) * r * scale * wave,
            h * 0.46 + Math.sin(a) * r * scale * 0.73 * wave,
          );
        }
        ctx.closePath();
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
