import { BookOpen, Code2, History, MessageSquare } from "lucide-react";

import { Dock, DockItem, DockSeparator } from "@/components/dusk/dock/dock";

export default function DockLinksDemo() {
  return (
    <div className="flex h-40 w-full items-start justify-center pt-4">
      <Dock position="top" iconSize={36} magnification={56} distance={110} aria-label="Social">
        <DockItem label="Docs" href="/components" active>
          <BookOpen />
        </DockItem>
        <DockItem label="Source code" href="https://github.com/TusharSoni014/duskui">
          <Code2 />
        </DockItem>
        <DockSeparator />
        <DockItem label="Timeline" href="/components/timeline">
          <History />
        </DockItem>
        <DockItem label="Issues" href="https://github.com/TusharSoni014/duskui/issues">
          <MessageSquare />
        </DockItem>
      </Dock>
    </div>
  );
}
