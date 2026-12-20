"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LayoutGroup } from "motion/react";
import { previews } from "./previews";

// One observer for the grid. Unmount offscreen demos to release timers,
// canvases and WebGL contexts, without changing the card's dimensions.
const observers = new Map<Element, (visible: boolean) => void>();
let observer: IntersectionObserver | undefined;

function ScaledDemo({ slug }: { slug: string }) {
  const Demo = previews[slug];
  // Dense layouts need enough intrinsic width to keep their real columns.
  const width = slug === "pricing-table" || slug === "bento-grid" ? 880
    : slug === "expandable-card" ? 560
    : slug === "kanban" ? 800 : 440;
  const canvas = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const node = canvas.current;
    const frame = node?.parentElement;
    if (!node || !frame) return;
    function fit() {
      if (!node || !frame) return;
      const ratio = Math.min(
        frame.clientWidth / node.offsetWidth,
        frame.clientHeight / node.offsetHeight,
        1,
      );
      node.style.transform = `scale(${ratio})`;
    }
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(node);
    resize.observe(frame);
    return () => resize.disconnect();
  }, []);

  return (
    <div
      ref={canvas}
      style={{ width }}
      className="relative flex min-h-[244px] shrink-0 flex-wrap items-center justify-center gap-3 p-5"
    >
      <LayoutGroup id={slug}>{Demo && <Demo />}</LayoutGroup>
    </div>
  );
}

export function CatalogPreview({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          observers.get(entry.target)?.(entry.isIntersecting);
      },
      { rootMargin: "90px" },
    );
    observers.set(node, setVisible);
    observer.observe(node);
    return () => {
      observer?.unobserve(node);
      observers.delete(node);
      if (!observers.size) {
        observer?.disconnect();
        observer = undefined;
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      inert
      aria-hidden="true"
      data-gallery-preview={slug}
      className="preview-grid pointer-events-none relative isolate flex aspect-[1.8] items-center justify-center overflow-hidden [&_canvas+button]:hidden"
    >
      {visible && (
        <Suspense
          fallback={
            <div className="h-1 w-12 rounded-full bg-muted motion-safe:animate-pulse" />
          }
        >
          <ScaledDemo slug={slug} />
        </Suspense>
      )}
    </div>
  );
}
