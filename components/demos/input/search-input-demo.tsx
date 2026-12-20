"use client";

import * as React from "react";
import { SearchInput } from "@/components/dusk/input/search-input";

const frameworks = ["Next.js", "Remix", "Astro", "Vite", "Gatsby", "Nuxt", "SvelteKit"];

export default function SearchInputDemo() {
  const [query, setQuery] = React.useState("");
  const [settled, setSettled] = React.useState("");
  const loading = query !== settled;
  const results = frameworks.filter(f => f.toLowerCase().includes(settled.toLowerCase()));

  React.useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setSettled(query), 400);
    return () => clearTimeout(timer);
  }, [query, loading]);

  return (
    <div className="w-full max-w-sm">
      <SearchInput
        value={query}
        onValueChange={setQuery}
        loading={loading}
        shortcut="j"
        placeholder="Search frameworks…"
        aria-label="Search frameworks"
      />
      <p aria-live="polite" className="mt-3 min-h-10 text-xs text-muted-foreground">
        {results.length ? results.join(" · ") : "No matches"}
      </p>
    </div>
  );
}
