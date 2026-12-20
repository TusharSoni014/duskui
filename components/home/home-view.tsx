"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, BookOpen } from "lucide-react";

import { Logo, LogoMark } from "@/components/brand/logo";
import { GlobalSearch } from "@/components/global-search";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CopyButton } from "@/components/dusk/button/copy-button";
import {
  StatusButton,
  useStatusAction,
} from "@/components/dusk/button/status-button";
import {
  TerminalWindow,
  type TerminalLine,
} from "@/components/dusk/hacker/terminal-window";

import HoldToConfirmDemo from "@/components/demos/button/hold-to-confirm-demo";
import OTPInputDemo from "@/components/demos/input/otp-input-demo";
import DockDemo from "@/components/demos/dock/dock-demo";
import AnimatedListDemo from "@/components/demos/animated-list/animated-list-demo";
import IconSwitchDemo from "@/components/demos/switch/icon-switch-demo";
import SegmentedControlDemo from "@/components/demos/tabs/segmented-control-demo";

import { componentHref, components } from "@/lib/components-data";
import { siteConfig } from "@/lib/site";

import ShimmerButtonDemo from "@/components/demos/shimmer-button/shimmer-button-demo";
import PocketNavDemo from "@/components/demos/pocket-nav/pocket-nav-demo";
import { ParticleWave } from "@/components/dusk/backgrounds/particle-wave";
import { Sky } from "./sky";
import "./home.css";

const INSTALL = "npx shadcn@latest add https://duskui.com/r/status-button.json";

/* ----------------------------------------------------------------------------
 * Header
 * ------------------------------------------------------------------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
      <div className="home-width flex h-16 items-center gap-5 sm:h-[72px] lg:gap-14">
        <Link
          href="/"
          aria-label="DuskUI home"
          className="flex rounded-md focus-visible:outline-ring"
        >
          <Logo markClassName="size-9" />
        </Link>
        <nav
          aria-label="Main"
          className="flex items-center gap-7 text-sm font-medium text-white/80 sm:text-base"
        >
          <Link
            href="/components"
            className="transition-colors hover:text-primary max-[350px]:sr-only"
          >
            Components
          </Link>
          <Link
            href="#showcase-title"
            className="hidden transition-colors hover:text-primary lg:block"
          >
            Playground
          </Link>
          <Link
            href="#install"
            className="hidden transition-colors hover:text-primary md:block"
          >
            Install
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-5">
          <GlobalSearch />
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="DuskUI on GitHub"
            className="grid size-9 place-items-center rounded-md hover:bg-accent"
          >
            <Github size={21} />
          </Link>
        </div>
      </div>
    </header>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function LivePanel() {
  const [name, setName] = React.useState("Acme");
  const [domain, setDomain] = React.useState("acme.dev");
  const [saved, setSaved] = React.useState({
    name,
    domain,
    previews: true,
    alerts: false,
  });
  const [previews, setPreviews] = React.useState(true);
  const [alerts, setAlerts] = React.useState(false);
  const save = useStatusAction(async () => {
    await wait(700);
    setSaved({ name, domain, previews, alerts });
  });

  return (
    <div className="rounded-xl border border-white/10 bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
        <p className="text-sm font-medium text-white">Project settings</p>
        <span className="text-xs text-white/55">acme-web</span>
      </div>

      <Tabs defaultValue="general" className="p-5">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="deploys">Deploys</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-5 space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="live-name">Project name</Label>
            <Input id="live-name" defaultValue="acme-web" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="live-domain">Domain</Label>
            <Input
              id="live-domain"
              value={domain}
              onChange={(event) => setDomain(event.target.value)}
            />
          </div>
        </TabsContent>

        <TabsContent value="deploys" className="mt-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Label htmlFor="live-previews">Preview deployments</Label>
              <p className="mt-1 text-xs text-white/65">
                A URL for every pull request.
              </p>
            </div>
            <Switch
              id="live-previews"
              checked={previews}
              onCheckedChange={setPreviews}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <Label htmlFor="live-alerts">Failure alerts</Label>
              <p className="mt-1 text-xs text-white/65">
                Email the team when a build fails.
              </p>
            </div>
            <Switch
              id="live-alerts"
              checked={alerts}
              onCheckedChange={setAlerts}
            />
          </div>
        </TabsContent>

        <div className="mt-6 flex items-center justify-end gap-2 border-t border-white/[0.06] pt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setName(saved.name);
              setDomain(saved.domain);
              setPreviews(saved.previews);
              setAlerts(saved.alerts);
            }}
          >
            Cancel
          </Button>
          <StatusButton size="sm" status={save.status} onClick={save.run}>
            Save changes
          </StatusButton>
        </div>
      </Tabs>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero relative isolate">
      <Sky />
      <div className="home-width">
        <h1>
          Beautiful UI,
          <br />
          <em>in motion.</em>
        </h1>
        <p>
          {components.length} open-source React components built with Tailwind
          CSS, Motion and TypeScript.
        </p>
        <div className="hero-actions flex flex-wrap gap-4">
          <Button
            asChild
            size="lg"
            className="rounded-xl bg-white text-black hover:bg-white/90"
          >
            <Link href="/components">
              Browse components <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl">
            <Link href="#install">
              <BookOpen />
              Install guide
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function WaveDemo() {
  return <ParticleWave />;
}

const picks = [
  { name: "Shimmer Button", slug: "shimmer-button", Demo: ShimmerButtonDemo },
  { name: "Particle Wave", slug: "particle-wave", Demo: WaveDemo },
  { name: "Pocket Nav", slug: "pocket-nav", Demo: PocketNavDemo },
];

function Featured() {
  return (
    <section aria-labelledby="featured-title" className="featured home-width">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2
          id="featured-title"
          className="text-xl font-semibold tracking-tight sm:text-3xl"
        >
          Featured components
        </h2>
        <Link
          href="/components"
          className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white"
        >
          View all<span className="hidden sm:inline">components</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {picks.map(({ name, slug, Demo }) => (
          <article key={slug} className="min-w-0">
            <div className="preview-grid relative flex h-[clamp(180px,16vw,246px)] items-center justify-center overflow-hidden rounded-2xl border border-white/10 px-2">
              <Demo />
            </div>
            <Link
              href={componentHref(slug)}
              className="flex items-center justify-between px-1 pt-3 font-medium hover:text-primary lg:text-lg"
            >
              {name}
              <ArrowUpRight size={17} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Showcase
 * ------------------------------------------------------------------------- */

type Tile = {
  slug: string;
  title: string;
  text: string;
  Demo: React.ComponentType;
  className?: string;
  demoClassName?: string;
};

const tiles: Tile[] = [
  {
    slug: "tabs",
    title: "Project settings",
    text: "Switch tabs to edit and save local preferences.",
    Demo: LivePanel,
    className: "sm:col-span-2 lg:row-span-2",
    demoClassName: "[&>div]:w-full [&>div]:max-w-md",
  },
  {
    slug: "animated-list",
    title: "Animated List",
    text: "New items arrive at the top; older ones make room.",
    Demo: AnimatedListDemo,
    className: "lg:row-span-2",
    demoClassName: "items-start",
  },
  {
    slug: "input",
    title: "OTP Input",
    text: "Paste and SMS autofill work. Try 123456.",
    Demo: OTPInputDemo,
    demoClassName: "max-sm:[&>div]:scale-[0.82]",
  },
  {
    slug: "tabs",
    title: "Segmented Control",
    text: "The thumb follows your selection.",
    Demo: SegmentedControlDemo,
  },
  {
    slug: "dock",
    title: "Dock",
    text: "Icons grow toward the pointer.",
    Demo: DockDemo,
    className: "sm:col-span-2",
    demoClassName: "[&>div]:h-28 max-sm:[&>div]:scale-[0.72]",
  },
  {
    slug: "button",
    title: "Hold to Confirm",
    text: "Press and hold before something destructive happens.",
    Demo: HoldToConfirmDemo,
  },
  {
    slug: "switch",
    title: "Icon Switch",
    text: "A theme toggle that shows its state.",
    Demo: IconSwitchDemo,
    className: "lg:col-span-2",
  },
];

function Showcase() {
  return (
    <section
      aria-labelledby="showcase-title"
      className="border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="home-width">
        <div className="max-w-2xl">
          <h2
            id="showcase-title"
            className="scroll-mt-24 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Try them here
          </h2>
          <p className="mt-3 text-base text-white/55 sm:text-lg">
            Test the controls here, then open a component to copy its code.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(
            ({ slug, title, text, Demo, className, demoClassName }) => (
              <article
                key={title}
                className={`flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-card/60 ${className ?? ""}`}
              >
                <div
                  className={`flex min-h-52 min-w-0 flex-1 flex-wrap items-center justify-center gap-3 p-6 ${demoClassName ?? ""}`}
                >
                  <Demo />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] px-5 py-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-white">{title}</h3>
                    <p className="mt-0.5 text-sm text-white/65">{text}</p>
                  </div>
                  <Link
                    href={componentHref(slug)}
                    aria-label={`${title} documentation`}
                    className="shrink-0 rounded-md p-1.5 text-white/55 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Install
 * ------------------------------------------------------------------------- */

const session: TerminalLine[] = [
  { type: "command", text: INSTALL },
  "✔ Checking registry.",
  "✔ Installing dependencies.",
  "✔ Created components/ui/button.tsx",
  "✔ Created components/dusk/button/status-button.tsx",
];

const steps = [
  {
    title: "Find a component",
    text: "Browse the list, or press ⌘K anywhere on the site.",
  },
  {
    title: "Add it",
    text: "Run one shadcn command, or copy the file. Either way it lives in your repo.",
  },
  {
    title: "Use it like shadcn/ui",
    text: "Same API and class names, so existing code keeps working.",
  },
];

function Install() {
  return (
    <section
      id="install"
      aria-labelledby="install-title"
      className="scroll-mt-16 border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2
            id="install-title"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            One command, no lock-in
          </h2>
          <p className="mt-3 max-w-lg text-base text-white/55 sm:text-lg">
            DuskUI is a shadcn registry. Components arrive as plain TypeScript
            and Tailwind that you can change.
          </p>
          <ol className="mt-8 space-y-5">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs font-medium text-white/70">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-white">{step.title}</p>
                  <p className="mt-0.5 text-sm text-white/65">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <TerminalWindow
            title="~/acme-web"
            lines={session}
            startOnView
            className="w-full min-w-0"
          />
          <div className="flex items-center gap-2 rounded-lg border bg-card py-1 pr-1 pl-3">
            <code className="flex-1 overflow-x-auto text-sm whitespace-nowrap">
              {INSTALL}
            </code>
            <CopyButton value={INSTALL} aria-label="Copy install command" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Principles + full component index
 * ------------------------------------------------------------------------- */

const principles = [
  {
    title: "Accessible",
    text: "Built on Radix, with keyboard support and screen reader announcements.",
  },
  {
    title: "Reduced motion",
    text: "Movement switches off when the system asks. Fades remain.",
  },
  {
    title: "No layout shift",
    text: "Loading, copied and error states never move the page around.",
  },
  {
    title: "Server friendly",
    text: "Real text in the HTML, rendered on the server, with no hydration warnings.",
  },
];

function Principles() {
  return (
    <section
      aria-labelledby="principles-title"
      className="border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_2fr]">
        <h2
          id="principles-title"
          className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          Motion that behaves
        </h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="border-l border-white/10 pl-5">
              <dt className="font-medium text-white">{p.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-white/55">
                {p.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ComponentIndex() {
  return (
    <section
      aria-labelledby="index-title"
      className="border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="index-title"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            All {components.length} components
          </h2>
          <Link
            href="/components"
            className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
          >
            Open the catalog
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-3 lg:grid-cols-5">
          {components.map((c) => (
            <li key={c.slug}>
              <Link
                prefetch={false}
                href={componentHref(c.slug)}
                className="text-white/55 transition-colors hover:text-white"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Closing + footer
 * ------------------------------------------------------------------------- */

function Closing() {
  return (
    <section className="border-t border-white/[0.06] px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Start with one component
          </h2>
          <p className="mt-3 text-base text-white/55">
            Free, open source and meant to be copied.
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild size="lg">
            <Link href="/components">Browse components</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github />
              GitHub
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-white/55 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <LogoMark className="size-5" />
          <span>DuskUI</span>
        </div>
        <nav aria-label="Footer" className="flex gap-6">
          <Link
            href="/components"
            className="transition-colors hover:text-white"
          >
            Components
          </Link>
          <Link
            href={siteConfig.links.github}
            className="transition-colors hover:text-white"
          >
            GitHub
          </Link>
          <Link
            href="/sitemap.xml"
            className="transition-colors hover:text-white"
          >
            Sitemap
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export function HomeView() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Header />
      <main>
        <Hero />
        <Featured />
        <Showcase />
        <Install />
        <Principles />
        <ComponentIndex />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
