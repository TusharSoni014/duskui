"use client";

import { useState } from "react";
import { CircleCheck, CircleDashed, CircleDot } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export default function NavigationMenuNoViewportDemo() {
  const [selection, setSelection] = useState("All tasks");

  return (
    <div className="flex flex-col items-center gap-3">
      <NavigationMenu viewport={false} onClick={(event) => {
        const link = (event.target as Element).closest("a");
        if (!link) return;
        event.preventDefault();
        setSelection(link.hash.slice(1).replaceAll("-", " "));
      }}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Status</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-48 gap-0.5">
                <li>
                  <NavigationMenuLink asChild className="flex-row items-center gap-2">
                    <a href="#backlog">
                      <CircleDashed />
                      Backlog
                    </a>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild className="flex-row items-center gap-2">
                    <a href="#in-progress">
                      <CircleDot />
                      In progress
                    </a>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink asChild active className="flex-row items-center gap-2">
                    <a href="#done">
                      <CircleCheck />
                      Done
                    </a>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Team</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-56 gap-0.5">
                {["Design", "Engineering", "Marketing"].map((team) => (
                  <li key={team}>
                    <NavigationMenuLink asChild>
                      <a href={`#${team.toLowerCase()}`}>
                        <span className="font-medium">{team}</span>
                        <span className="text-xs text-muted-foreground">Filter by {team.toLowerCase()}</span>
                      </a>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <span role="status" className="text-sm text-muted-foreground capitalize">{selection}</span>
    </div>
  );
}
