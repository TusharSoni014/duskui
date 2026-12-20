"use client";

import { useState } from "react";
import { FolderCheck, FolderPlus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function EmptyBasicDemo() {
  const [project, setProject] = useState("");
  return (
    <Empty className="max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          {project ? <FolderCheck className="motion-safe:animate-in motion-safe:zoom-in" /> : <FolderPlus />}
        </EmptyMedia>
        <EmptyTitle>{project || "No projects yet"}</EmptyTitle>
        <EmptyDescription>
          <span role="status">{project ? "Your demo workspace is ready." : "Create a blank project or import the example workspace."}</span>
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row flex-wrap justify-center gap-2">
        {project ? (
          <Button variant="outline" onClick={() => setProject("")}>Reset</Button>
        ) : (
          <>
            <Button onClick={() => setProject("Untitled project")}>Create project</Button>
            <Button variant="outline" onClick={() => setProject("DuskUI starter")}>
              <Upload /> Import
            </Button>
          </>
        )}
      </EmptyContent>
    </Empty>
  );
}
