"use client";

import { useCallback, useRef } from "react";
import { useCanvas } from "@/hooks/use-dusk-canvas";

interface DotRippleProps {
  color?: string;
  accent?: string;
  speed?: number;
  paused?: boolean;
  className?: string;
}
export function DotRipple({
  color = "#a7f3d0",
  accent = "#29c9cd",
  speed = 1,
  paused = false,
  className,
}: DotRippleProps) {
  const point = useRef<{ x: number; y: number } | undefined>(undefined);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, seconds: number) => {
      const t = seconds * Math.max(0, speed);
      const x0 = w * (point.current?.x ?? 0.5),
        y0 = h * (point.current?.y ?? 0.5);
      const cell = Math.max(12, Math.ceil(w / 65));
      ctx.fillStyle = "#031919";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = color;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, color);
      grad.addColorStop(1, accent);
      ctx.fillStyle = grad;
      ctx.beginPath();
      for (let y = cell * 0.5; y < h; y += cell) {
        for (let x = cell * 0.5; x < w; x += cell) {
          const distance = Math.hypot(x - x0, y - y0);
          const strength = (Math.cos(distance * 0.07 - t * 2.6) + 1) * 0.5;
          const size = 0.7 + strength ** 3 * cell * 0.24;
          ctx.moveTo(x + size, y);
          ctx.arc(x, y, size, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    },
    [color, accent, speed],
  );
  const ref = useCanvas(draw, paused || speed <= 0, 30);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        point.current = {
          x: (event.clientX - rect.left) / rect.width,
          y: (event.clientY - rect.top) / rect.height,
        };
      }}
      onPointerDown={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        point.current = {
          x: (event.clientX - rect.left) / rect.width,
          y: (event.clientY - rect.top) / rect.height,
        };
      }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "auto",
      }}
    />
  );
}
