"use client";

import Link from "next/link";
import * as React from "react";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const examples = ["Accordion", "Button", "Calendar", "Card", "Carousel", "Chart", "Input", "Table", "Tooltip"];

export default function EmptySearchDemo() {
  const [query, setQuery] = React.useState("date range picker");

  const results = examples.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="w-full max-w-md rounded-xl border bg-card/40">
      <div className="border-b p-3">
        <Input
          type="search"
          aria-label="Search examples"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search components…"
        />
      </div>
      {results.length ? (
        <ul className="divide-y px-3 py-1">
          {results.map((name) => (
            <li key={name}><Link className="block rounded-md px-3 py-2 text-sm hover:bg-accent" href={`/components/${name.toLowerCase()}`}>{name}</Link></li>
          ))}
        </ul>
      ) : (
        <Empty outline={false} className="py-10">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle className="break-all">No results{query ? ` for “${query}”` : ""}</EmptyTitle>
            <EmptyDescription>
              Check the spelling or try a broader term. You can also <Link href="/components">browse all components</Link>.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={() => setQuery("")}>
              Clear search
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}
