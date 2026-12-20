"use client";

import { useState } from "react";
import { SearchIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ButtonGroupInputDemo() {
  const [scope, setScope] = useState("issues");
  const [result, setResult] = useState("");
  const samples: Record<string, string[]> = {
    issues: ["Motion on touch devices", "Focus ring on tabs"],
    pulls: ["Update motion tokens", "Improve file upload"],
    docs: ["Reduced motion", "Dark theme", "Keyboard shortcuts"],
  };
  return (
    <form className="w-full max-w-md" onSubmit={(event) => {
      event.preventDefault();
      const query = String(new FormData(event.currentTarget).get("query")).trim().toLowerCase();
      setResult(samples[scope].filter((item) => item.toLowerCase().includes(query)).join(" · ") || "No matches in the sample data");
    }}>
      <ButtonGroup className="w-full max-w-md">
        <Select value={scope} onValueChange={(value) => { setScope(value); setResult(""); }}>
          <SelectTrigger aria-label="Search in">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="issues">Issues</SelectItem>
            <SelectItem value="pulls">Pull requests</SelectItem>
            <SelectItem value="docs">Docs</SelectItem>
          </SelectContent>
        </Select>
        <Input name="query" placeholder="Search…" aria-label="Search query" />
        <Button type="submit" variant="outline" size="icon" aria-label="Search">
          <SearchIcon />
        </Button>
      </ButtonGroup>
      <div role="status" className="mt-3 min-h-5 text-center text-sm text-muted-foreground">{result}</div>
    </form>
  );
}
