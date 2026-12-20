"use client";

import { useEffect, useRef } from "react";

type Draw = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  seconds: number,
) => void;

/** A size-aware canvas with a single, time-based animation loop. */
export function useCanvas(draw: Draw, paused: boolean, fps = 40) {
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = 0;
    let width = 0,
      height = 0;

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      draw(ctx, width, height, elapsed.current / 1000);
    };

    function tick(now: number) {
      const delta = now - previous;
      if (delta >= 1000 / fps - 1) {
        elapsed.current += Math.min(delta, 100);
        previous = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (document.hidden || !width || !height) return;
      // A backing-store resize clears even an off-screen canvas. Keep one
      // frame ready for fast scrolling, but only animate in the viewport.
      paint();
      if (visible && !paused && !reduced.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const size = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      // Bound backing-store cost even for a full-screen demo on a high-DPI display.
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2,
        4096 / Math.max(1, width, height),
      );
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    size.observe(canvas);
    intersection.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [draw, paused, fps]);
  return ref;
}
