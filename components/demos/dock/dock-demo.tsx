"use client";

import * as React from "react";
import { Calendar, Camera, Compass, Folder, Mail, MessageCircle, Music, Settings, Trash2 } from "lucide-react";

import { Dock, DockItem, DockSeparator } from "@/components/dusk/dock/dock";

const apps = [
  { label: "Finder", icon: Folder },
  { label: "Browser", icon: Compass },
  { label: "Mail", icon: Mail },
  { label: "Messages", icon: MessageCircle },
  { label: "Calendar", icon: Calendar },
  { label: "Photos", icon: Camera },
  { label: "Music", icon: Music },
  { label: "Settings", icon: Settings },
];

export default function DockDemo() {
  const [active, setActive] = React.useState("Browser");

  return (
    <div className="@container/dock flex h-52 w-full items-center justify-center">
      {/* Fit the preview pane even when the page itself is wide. */}
      <Dock aria-label="Applications" iconSize={38} magnification={54} distance={85} className="@max-[505px]/dock:[&_li:nth-child(n+5):nth-child(-n+8)]:hidden @max-[320px]/dock:[&_li:nth-child(4)]:hidden">
        {apps.map(({ label, icon: Icon }) => (
          <DockItem key={label} label={label} active={active === label} onClick={() => setActive(label)}>
            <Icon />
          </DockItem>
        ))}
        <DockSeparator />
        <DockItem label="Trash" active={active === "Trash"} onClick={() => setActive("Trash")}>
          <Trash2 />
        </DockItem>
      </Dock>
    </div>
  );
}
