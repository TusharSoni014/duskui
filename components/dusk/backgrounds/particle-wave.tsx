"use client";

import { useCallback } from "react";
import { useCanvas } from "@/hooks/use-dusk-canvas";

interface ParticleWaveProps {
  color?: string;
  accent?: string;
  speed?: number;
  paused?: boolean;
  className?: string;
}

export function ParticleWave({
  color = "#00eaff",
  accent = "#116bff",
  speed = 1,
  paused = false,
  className,
}: ParticleWaveProps) {
  const draw = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      time: number,
    ) => {
      const t = time * speed;
      const columns = Math.min(160, Math.ceil(width / 4));
      const depth = 51;
      const gradient = ctx.createLinearGradient(0, 0, width, height * 0.5);
      gradient.addColorStop(0, accent);
      gradient.addColorStop(0.35, color);
      gradient.addColorStop(0.75, accent);
      gradient.addColorStop(1, color);
      ctx.fillStyle = gradient;
      ctx.globalCompositeOperation = "lighter";
      for (let row = 0; row < depth; row++) {
        const z = row / depth;
        const size = 1.55 + z * 0.65;
        ctx.globalAlpha = 0.78 + z * 0.22;
        for (let col = 0; col <= columns; col++) {
          const x = (col / columns - 0.5) * (1 + z * 0.48) + 0.5;
          if (x < 0 || x > 1) continue;
          const crest = Math.sin(x * 6.5 + z * 4 - t * 0.65);
          const swell = Math.sin(x * 3.2 - z * 6 + t * 0.42);
          const y = 0.5 + (z - 0.5) * 0.38 + crest * 0.148 + swell * 0.092;
          ctx.fillRect(x * width, y * height, size, size);
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    },
    [color, accent, speed],
  );
  const ref = useCanvas(draw, paused || speed === 0, 60);
  return (
    <canvas
      ref={ref}
      className={className}
      aria-hidden="true"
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
