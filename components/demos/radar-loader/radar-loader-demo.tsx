"use client";

import { RadarLoader } from "@/components/dusk/loaders/radar-loader";

export default function RadarLoaderDemo() {
  return (
    <div className="flex items-center gap-6 text-primary">
      <RadarLoader size={26} />
      <RadarLoader size={48} />
      <RadarLoader size={72} />
    </div>
  );
}
