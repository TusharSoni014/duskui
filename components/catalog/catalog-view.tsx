"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  ChevronRight,
  Compass,
  CreditCard,
  FormInput,
  Image as ImageIcon,
  LayoutGrid,
  List,
  LoaderCircle,
  MousePointerClick,
  Search,
  Sparkles,
  Type,
} from "lucide-react";

import { CatalogPreview } from "./catalog-preview";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  componentHref,
  components,
  searchComponents,
} from "@/lib/components-data";

const groups = [
  {
    name: "Text effects",
    Icon: Type,
    match:
      /(-|^)text($|-)|typewriter|split-flap|ink-reveal|kinetic-link|highlighter|flip-words|word-rotate|number-ticker/,
  },
  {
    name: "Backgrounds",
    Icon: ImageIcon,
    match:
      /background|^particles$|rain$|circuit-board|meteors|tech-grid|retro-grid|flickering-grid|data-stream|dot-spotlight|^ripple$|lamp|^scan-line$|star-tunnel|constellation|contour-lines|particle-wave|prism-grid|dot-ripple/,
  },
  { name: "Cards", Icon: CreditCard, match: /card|pricing-table|bento-grid/ },
  { name: "Buttons", Icon: MousePointerClick, match: /button|toggle/ },
  {
    name: "Loaders",
    Icon: LoaderCircle,
    match: /loader|spinner|skeleton|progress$|countdown/,
  },
  {
    name: "Navigation",
    Icon: Compass,
    match:
      /nav|menu|^dock$|breadcrumb|stepper|tabs|pagination|page-jumper|chapter-rail|command/,
  },
  {
    name: "Forms",
    Icon: FormInput,
    match:
      /input|field|combobox|slider|checkbox|switch|radio-group|select|file-upload|calendar|rating|textarea/,
  },
];
const latest = new Set([
  "particle-wave",
  "star-tunnel",
  "prism-grid",
  "constellation",
  "contour-lines",
  "dot-ripple",
  "shimmer-button",
  "reaction-button",
  "undo-button",
  "split-flap",
  "ink-reveal",
  "kinetic-link",
  "flash-card",
  "checklist-card",
  "sparkline-card",
  "pocket-nav",
  "chapter-rail",
  "page-jumper",
  "pixel-loader",
  "infinity-loader",
  "radar-loader",
  "record-button",
]);
const groupFor = (slug: string) =>
  groups.find((g) => g.match.test(slug)) ?? { name: "More", Icon: Box };
const filters = ["All", "New", ...groups.map((g) => g.name), "More"];

const featured = [
  "prism-grid",
  "shimmer-button",
  "split-flap",
  "pocket-nav",
  "particle-wave",
  "sparkline-card",
];

export function CatalogView() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [list, setList] = useState(false);
  const visible = searchComponents(query).filter(
    ({ slug }) =>
      filter === "All" ||
      (filter === "New" ? latest.has(slug) : groupFor(slug).name === filter),
  );

  // Keep list view and search alphabetical. Lead the gallery with a sample of each effect.
  if (!list && !query && filter === "All") {
    const rank = (slug: string) =>
      featured.includes(slug) ? featured.indexOf(slug) : featured.length;
    visible.sort((a, b) => rank(a.slug) - rank(b.slug));
  }
  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-7 flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Components
            </h1>
            <p className="mt-3 text-muted-foreground">
              {components.length} React components with live previews, source
              code and CLI installs.
            </p>
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setQuery("");
              }}
              placeholder="Search the library…"
              aria-label="Search the library"
              className="h-10 pl-9"
            />
          </div>
        </div>
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Categories"
        >
          {filters.map((name) => (
            <Button
              key={name}
              size="sm"
              variant={name === filter ? "default" : "outline"}
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name === "New" && <Sparkles data-icon="inline-start" />}
              {name}
            </Button>
          ))}
        </div>
        <div className="flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground" role="status">
            {visible.length} {visible.length === 1 ? "component" : "components"}
          </p>
          <div className="flex items-center gap-1">
            <Button
              aria-label="Grid view"
              size="icon-sm"
              variant={list ? "ghost" : "secondary"}
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <LayoutGrid />
            </Button>
            <Button
              aria-label="List view"
              size="icon-sm"
              variant={list ? "secondary" : "ghost"}
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List />
            </Button>
          </div>
        </div>
      </header>

      <ul
        className={
          list
            ? "divide-y border-y"
            : "grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
        }
      >
        {visible.map(({ slug, name, description }) => {
          const { Icon } = groupFor(slug);
          return (
            <li
              key={slug}
              className={cn(
                "group relative min-w-0",
                !list &&
                  "overflow-hidden rounded-2xl border bg-card/60 transition-colors hover:border-primary/55 focus-within:border-primary",
              )}
            >
              {!list && <CatalogPreview slug={slug} />}
              <Link
                prefetch={false}
                href={componentHref(slug)}
                className={cn(
                  "flex items-center gap-3 outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring/60",
                  list
                    ? "py-4 px-2 hover:bg-accent/45"
                    : "border-t bg-card px-4 py-3.5",
                )}
              >
                {list && (
                  <Icon
                    className="size-4.5 shrink-0 text-primary"
                    aria-hidden
                  />
                )}
                <span className="font-medium tracking-tight">{name}</span>
                {latest.has(slug) && (
                  <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
                    New
                  </span>
                )}
                {list ? (
                  <>
                    <p className="ml-auto hidden max-w-[46%] truncate text-sm text-muted-foreground lg:block">
                      {description}
                    </p>
                    <ChevronRight className="ml-auto size-4 shrink-0 text-muted-foreground lg:ml-1" />
                  </>
                ) : (
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      {!visible.length && (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-muted-foreground">No matching components.</p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
