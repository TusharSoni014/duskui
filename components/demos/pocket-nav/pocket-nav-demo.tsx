"use client";
import { useState } from "react";
import { House, Folder, Heart, User } from "lucide-react";
import { PocketNav } from "@/components/dusk/navigation/pocket-nav";

export default function PocketNavDemo() {
  const [value, setValue] = useState("Home");
  return (
    <PocketNav
      value={value}
      onChange={setValue}
      items={[
        { label: "Home", icon: <House /> },
        { label: "Files", icon: <Folder /> },
        { label: "Saved", icon: <Heart /> },
        { label: "Account", icon: <User /> },
      ]}
    />
  );
}
