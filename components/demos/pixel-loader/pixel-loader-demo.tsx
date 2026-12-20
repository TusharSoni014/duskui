"use client";

import { PixelLoader } from "@/components/dusk/loaders/pixel-loader";

export default function PixelLoaderDemo() {
  return (
    <div className="flex items-center gap-6 text-primary">
      <PixelLoader size={26} />
      <PixelLoader size={48} />
      <PixelLoader size={72} />
    </div>
  );
}
