"use client";

import { useState } from "react";
import { Bell, BellOff, Moon, Sun } from "lucide-react";
import { IconSwitch } from "@/components/dusk/switch/icon-switch";

export default function IconSwitchDemo() {
  const [dark, setDark] = useState(true);
  const [alerts, setAlerts] = useState(false);
  return (
    <div className="w-full max-w-xs rounded-2xl border bg-card p-3">
      <div
        aria-hidden
        className="relative h-24 overflow-hidden rounded-xl bg-[#ffcca0]"
      >
        <div
          className="absolute inset-0 bg-[#332855] motion-safe:transition-opacity motion-safe:duration-500"
          style={{ opacity: dark ? 1 : 0 }}
        />
        <div
          className="absolute inset-x-0 top-8 mx-auto flex w-40 justify-between motion-safe:transition-transform motion-safe:duration-500"
          style={{ transform: dark ? "rotate(-22deg)" : "rotate(22deg)" }}
        >
          <Sun
            className="size-7 transition-opacity motion-reduce:transition-none aria-[hidden=true]:opacity-0 fill-amber-100 text-amber-100"
            aria-hidden={dark}
          />
          <Moon
            className="size-7 transition-opacity motion-reduce:transition-none aria-[hidden=true]:opacity-0 fill-violet-100 text-violet-100"
            aria-hidden={!dark}
          />
        </div>
        <svg
          viewBox="0 0 320 72"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-16 w-full"
        >
          <path
            d="M0 33L48 17L87 42L144 8L196 39L258 19L320 41V72H0Z"
            className="motion-safe:transition-colors motion-safe:duration-500"
            fill={dark ? "#7861ac" : "#d98364"}
          />
          <path
            d="M0 33Q90 25 180 57T320 32V72H0Z"
            fill={dark ? "#1a1531" : "#743e43"}
            className="motion-safe:transition-colors motion-safe:duration-500"
          />
        </svg>
      </div>
      <label className="mt-2 flex cursor-pointer items-center justify-between p-2 text-sm font-medium">
        Dark mode
        <IconSwitch
          checked={dark}
          onCheckedChange={setDark}
          aria-label="Dark mode"
        />
      </label>
      <label className="flex cursor-pointer items-center justify-between p-2 text-sm font-medium">
        Notifications
        <IconSwitch
          aria-label="Notifications"
          checked={alerts}
          onCheckedChange={setAlerts}
          checkedIcon={<Bell />}
          uncheckedIcon={<BellOff />}
        />
      </label>
    </div>
  );
}
