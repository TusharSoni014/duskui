"use client";

import { InfinityLoader } from "@/components/dusk/loaders/infinity-loader";

export default function InfinityLoaderDemo() {
  return (
    <div className="flex items-center gap-6 text-primary">
      <InfinityLoader size={26} />
      <InfinityLoader size={48} />
      <InfinityLoader size={72} />
    </div>
  );
}
