"use client";
import { useState } from "react";
import { ChapterRail } from "@/components/dusk/navigation/chapter-rail";

export default function ChapterRailDemo() {
  const chapters = [
    { title: "Preview", href: "#chapter-preview" },
    { title: "Installation", href: "#installation" },
    { title: "API reference", href: "#api-reference" },
  ];
  const [current, setCurrent] = useState(chapters[0].href);

  return (
    <div className="w-60 scroll-mt-36" id="chapter-preview">
      <ChapterRail
        chapters={chapters}
        current={current}
        onNavigate={setCurrent}
      />
    </div>
  );
}
