import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AuroraBackgroundDocs } from "@/components/docs/pages/aurora-background-docs";
import { AvatarDocs } from "@/components/docs/pages/avatar-docs";
import { BackgroundBeamsDocs } from "@/components/docs/pages/background-beams-docs";
import { BadgeDocs } from "@/components/docs/pages/badge-docs";
import { BinaryRainDocs } from "@/components/docs/pages/binary-rain-docs";
import { BlurPanelDocs } from "@/components/docs/pages/blur-panel-docs";
import { ButtonDocs } from "@/components/docs/pages/button-docs";
import { CardDocs } from "@/components/docs/pages/card-docs";
import { CircuitBoardDocs } from "@/components/docs/pages/circuit-board-docs";
import { CrystalModalDocs } from "@/components/docs/pages/crystal-modal-docs";
import { CyberButtonDocs } from "@/components/docs/pages/cyber-button-docs";
import { DataStreamDocs } from "@/components/docs/pages/data-stream-docs";
import { DialogDocs } from "@/components/docs/pages/dialog-docs";
import { DotSpotlightDocs } from "@/components/docs/pages/dot-spotlight-docs";
import { DropdownMenuDocs } from "@/components/docs/pages/dropdown-menu-docs";
import { ElectricCardDocs } from "@/components/docs/pages/electric-card-docs";
import { FrostButtonDocs } from "@/components/docs/pages/frost-button-docs";
import { GlassCardDocs } from "@/components/docs/pages/glass-card-docs";
import { GlitchTextDocs } from "@/components/docs/pages/glitch-text-docs";
import { GlowTextDocs } from "@/components/docs/pages/glow-text-docs";
import { HologramCardDocs } from "@/components/docs/pages/hologram-card-docs";
import { IceInputDocs } from "@/components/docs/pages/ice-input-docs";
import { InputDocs } from "@/components/docs/pages/input-docs";
import { MatrixRainDocs } from "@/components/docs/pages/matrix-rain-docs";
import { MeteorsDocs } from "@/components/docs/pages/meteors-docs";
import { NeonBorderDocs } from "@/components/docs/pages/neon-border-docs";
import { NeonButtonDocs } from "@/components/docs/pages/neon-button-docs";
import { NumberTickerDocs } from "@/components/docs/pages/number-ticker-docs";
import { ParticlesDocs } from "@/components/docs/pages/particles-docs";
import { PlasmaLoaderDocs } from "@/components/docs/pages/plasma-loader-docs";
import { PopoverDocs } from "@/components/docs/pages/popover-docs";
import { ProgressDocs } from "@/components/docs/pages/progress-docs";
import { ScanLineDocs } from "@/components/docs/pages/scan-line-docs";
import { ScrollRevealTextDocs } from "@/components/docs/pages/scroll-reveal-text-docs";
import { ShinyTextDocs } from "@/components/docs/pages/shiny-text-docs";
import { SliderDocs } from "@/components/docs/pages/slider-docs";
import { SplitTextDocs } from "@/components/docs/pages/split-text-docs";
import { TechGridDocs } from "@/components/docs/pages/tech-grid-docs";
import { TerminalWindowDocs } from "@/components/docs/pages/terminal-window-docs";
import { TypewriterDocs } from "@/components/docs/pages/typewriter-docs";
import { WordRotateDocs } from "@/components/docs/pages/word-rotate-docs";
import { TabsDocs } from "@/components/docs/pages/tabs-docs";
import { AccordionDocs } from "@/components/docs/pages/accordion-docs";
import { SwitchDocs } from "@/components/docs/pages/switch-docs";
import { CheckboxDocs } from "@/components/docs/pages/checkbox-docs";
import { TooltipDocs } from "@/components/docs/pages/tooltip-docs";
import { AnimatedListDocs } from "@/components/docs/pages/animated-list-docs";
import { BentoGridDocs } from "@/components/docs/pages/bento-grid-docs";
import { FileUploadDocs } from "@/components/docs/pages/file-upload-docs";
import { MarqueeDocs } from "@/components/docs/pages/marquee-docs";
import { TimelineDocs } from "@/components/docs/pages/timeline-docs";
import { SelectDocs } from "@/components/docs/pages/select-docs";
import { RadioGroupDocs } from "@/components/docs/pages/radio-group-docs";
import { TextareaDocs } from "@/components/docs/pages/textarea-docs";
import { ToggleGroupDocs } from "@/components/docs/pages/toggle-group-docs";
import { ComboboxDocs } from "@/components/docs/pages/combobox-docs";
import { PaginationDocs } from "@/components/docs/pages/pagination-docs";
import { BreadcrumbDocs } from "@/components/docs/pages/breadcrumb-docs";
import { CarouselDocs } from "@/components/docs/pages/carousel-docs";
import { DockDocs } from "@/components/docs/pages/dock-docs";
import { NavbarDocs } from "@/components/docs/pages/navbar-docs";
import { AlertDocs } from "@/components/docs/pages/alert-docs";
import { AlertDialogDocs } from "@/components/docs/pages/alert-dialog-docs";
import { ToastDocs } from "@/components/docs/pages/toast-docs";
import { SkeletonDocs } from "@/components/docs/pages/skeleton-docs";
import { HoverCardDocs } from "@/components/docs/pages/hover-card-docs";
import { ConfettiDocs } from "@/components/docs/pages/confetti-docs";
import { SparklesTextDocs } from "@/components/docs/pages/sparkles-text-docs";
import { AnimatedBeamDocs } from "@/components/docs/pages/animated-beam-docs";
import { OrbitingCirclesDocs } from "@/components/docs/pages/orbiting-circles-docs";
import { LensDocs } from "@/components/docs/pages/lens-docs";
import { ThemeToggleDocs } from "@/components/docs/pages/theme-toggle-docs";
import { MorphingTextDocs } from "@/components/docs/pages/morphing-text-docs";
import { ExpandableCardDocs } from "@/components/docs/pages/expandable-card-docs";
import { DeviceMockupDocs } from "@/components/docs/pages/device-mockup-docs";
import { PricingTableDocs } from "@/components/docs/pages/pricing-table-docs";
import { CommandDocs } from "@/components/docs/pages/command-docs";
import { ContextMenuDocs } from "@/components/docs/pages/context-menu-docs";
import { NavigationMenuDocs } from "@/components/docs/pages/navigation-menu-docs";
import { SheetDocs } from "@/components/docs/pages/sheet-docs";
import { ScrollAreaDocs } from "@/components/docs/pages/scroll-area-docs";
import { TableDocs } from "@/components/docs/pages/table-docs";
import { CalendarDocs } from "@/components/docs/pages/calendar-docs";
import { KbdDocs } from "@/components/docs/pages/kbd-docs";
import { EmptyDocs } from "@/components/docs/pages/empty-docs";
import { SpinnerDocs } from "@/components/docs/pages/spinner-docs";
import { MenubarDocs } from "@/components/docs/pages/menubar-docs";
import { ResizableDocs } from "@/components/docs/pages/resizable-docs";
import { CollapsibleDocs } from "@/components/docs/pages/collapsible-docs";
import { DrawerDocs } from "@/components/docs/pages/drawer-docs";
import { ChartDocs } from "@/components/docs/pages/chart-docs";
import { FieldDocs } from "@/components/docs/pages/field-docs";
import { InputGroupDocs } from "@/components/docs/pages/input-group-docs";
import { ButtonGroupDocs } from "@/components/docs/pages/button-group-docs";
import { NumberInputDocs } from "@/components/docs/pages/number-input-docs";
import { TagInputDocs } from "@/components/docs/pages/tag-input-docs";
import { HyperTextDocs } from "@/components/docs/pages/hyper-text-docs";
import { TextAnimateDocs } from "@/components/docs/pages/text-animate-docs";
import { FlipWordsDocs } from "@/components/docs/pages/flip-words-docs";
import { HighlighterDocs } from "@/components/docs/pages/highlighter-docs";
import { AuroraTextDocs } from "@/components/docs/pages/aurora-text-docs";
import { BlurFadeDocs } from "@/components/docs/pages/blur-fade-docs";
import { CustomCursorDocs } from "@/components/docs/pages/custom-cursor-docs";
import { ScratchToRevealDocs } from "@/components/docs/pages/scratch-to-reveal-docs";
import { ProgressiveBlurDocs } from "@/components/docs/pages/progressive-blur-docs";
import { FileTreeDocs } from "@/components/docs/pages/file-tree-docs";
import { ShineBorderDocs } from "@/components/docs/pages/shine-border-docs";
import { RainbowButtonDocs } from "@/components/docs/pages/rainbow-button-docs";
import { PulsatingButtonDocs } from "@/components/docs/pages/pulsating-button-docs";
import { InteractiveHoverButtonDocs } from "@/components/docs/pages/interactive-hover-button-docs";
import { MovingBorderDocs } from "@/components/docs/pages/moving-border-docs";
import { RetroGridDocs } from "@/components/docs/pages/retro-grid-docs";
import { FlickeringGridDocs } from "@/components/docs/pages/flickering-grid-docs";
import { RippleDocs } from "@/components/docs/pages/ripple-docs";
import { WavyBackgroundDocs } from "@/components/docs/pages/wavy-background-docs";
import { LampDocs } from "@/components/docs/pages/lamp-docs";
import { GlobeDocs } from "@/components/docs/pages/globe-docs";
import { IconCloudDocs } from "@/components/docs/pages/icon-cloud-docs";
import { CardStackDocs } from "@/components/docs/pages/card-stack-docs";
import { CountdownDocs } from "@/components/docs/pages/countdown-docs";
import { VanishInputDocs } from "@/components/docs/pages/vanish-input-docs";
import { ImageCompareDocs } from "@/components/docs/pages/image-compare-docs";
import { SortableListDocs } from "@/components/docs/pages/sortable-list-docs";
import { KanbanDocs } from "@/components/docs/pages/kanban-docs";
import { RatingDocs } from "@/components/docs/pages/rating-docs";
import { StepperDocs } from "@/components/docs/pages/stepper-docs";
import { JsonLd } from "@/components/json-ld";
import { componentHref, components, getComponent } from "@/lib/components-data";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

type Params = { slug: string };

import ParticleWaveDocs from "@/components/docs/pages/particle-wave-docs";
import StarTunnelDocs from "@/components/docs/pages/star-tunnel-docs";
import PrismGridDocs from "@/components/docs/pages/prism-grid-docs";
import ConstellationDocs from "@/components/docs/pages/constellation-docs";
import ContourLinesDocs from "@/components/docs/pages/contour-lines-docs";
import DotRippleDocs from "@/components/docs/pages/dot-ripple-docs";
import ShimmerButtonDocs from "@/components/docs/pages/shimmer-button-docs";
import ReactionButtonDocs from "@/components/docs/pages/reaction-button-docs";
import UndoButtonDocs from "@/components/docs/pages/undo-button-docs";
import SplitFlapDocs from "@/components/docs/pages/split-flap-docs";
import InkRevealDocs from "@/components/docs/pages/ink-reveal-docs";
import KineticLinkDocs from "@/components/docs/pages/kinetic-link-docs";
import FlashCardDocs from "@/components/docs/pages/flash-card-docs";
import ChecklistCardDocs from "@/components/docs/pages/checklist-card-docs";
import SparklineCardDocs from "@/components/docs/pages/sparkline-card-docs";
import PocketNavDocs from "@/components/docs/pages/pocket-nav-docs";
import ChapterRailDocs from "@/components/docs/pages/chapter-rail-docs";
import PageJumperDocs from "@/components/docs/pages/page-jumper-docs";
import PixelLoaderDocs from "@/components/docs/pages/pixel-loader-docs";
import InfinityLoaderDocs from "@/components/docs/pages/infinity-loader-docs";
import RadarLoaderDocs from "@/components/docs/pages/radar-loader-docs";
import RecordButtonDocs from "@/components/docs/pages/record-button-docs";

/** slug → docs page. Add new component docs here. */
const docs: Record<string, React.ComponentType> = {
  "particle-wave": ParticleWaveDocs,
  "star-tunnel": StarTunnelDocs,
  "prism-grid": PrismGridDocs,
  "constellation": ConstellationDocs,
  "contour-lines": ContourLinesDocs,
  "dot-ripple": DotRippleDocs,
  "shimmer-button": ShimmerButtonDocs,
  "reaction-button": ReactionButtonDocs,
  "undo-button": UndoButtonDocs,
  "split-flap": SplitFlapDocs,
  "ink-reveal": InkRevealDocs,
  "kinetic-link": KineticLinkDocs,
  "flash-card": FlashCardDocs,
  "checklist-card": ChecklistCardDocs,
  "sparkline-card": SparklineCardDocs,
  "pocket-nav": PocketNavDocs,
  "chapter-rail": ChapterRailDocs,
  "page-jumper": PageJumperDocs,
  "pixel-loader": PixelLoaderDocs,
  "infinity-loader": InfinityLoaderDocs,
  "radar-loader": RadarLoaderDocs,
  "record-button": RecordButtonDocs,
  stepper: StepperDocs,
  rating: RatingDocs,
  kanban: KanbanDocs,
  "sortable-list": SortableListDocs,
  "image-compare": ImageCompareDocs,
  "vanish-input": VanishInputDocs,
  countdown: CountdownDocs,
  "card-stack": CardStackDocs,
  "icon-cloud": IconCloudDocs,
  globe: GlobeDocs,
  lamp: LampDocs,
  "wavy-background": WavyBackgroundDocs,
  ripple: RippleDocs,
  "flickering-grid": FlickeringGridDocs,
  "retro-grid": RetroGridDocs,
  "moving-border": MovingBorderDocs,
  "interactive-hover-button": InteractiveHoverButtonDocs,
  "pulsating-button": PulsatingButtonDocs,
  "rainbow-button": RainbowButtonDocs,
  "shine-border": ShineBorderDocs,
  "file-tree": FileTreeDocs,
  "progressive-blur": ProgressiveBlurDocs,
  "scratch-to-reveal": ScratchToRevealDocs,
  "custom-cursor": CustomCursorDocs,
  "blur-fade": BlurFadeDocs,
  "aurora-text": AuroraTextDocs,
  highlighter: HighlighterDocs,
  "flip-words": FlipWordsDocs,
  "text-animate": TextAnimateDocs,
  "hyper-text": HyperTextDocs,
  "tag-input": TagInputDocs,
  "number-input": NumberInputDocs,
  "button-group": ButtonGroupDocs,
  "input-group": InputGroupDocs,
  field: FieldDocs,
  chart: ChartDocs,
  drawer: DrawerDocs,
  collapsible: CollapsibleDocs,
  resizable: ResizableDocs,
  menubar: MenubarDocs,
  spinner: SpinnerDocs,
  empty: EmptyDocs,
  kbd: KbdDocs,
  calendar: CalendarDocs,
  table: TableDocs,
  "scroll-area": ScrollAreaDocs,
  sheet: SheetDocs,
  "navigation-menu": NavigationMenuDocs,
  "context-menu": ContextMenuDocs,
  command: CommandDocs,
  "pricing-table": PricingTableDocs,
  "device-mockup": DeviceMockupDocs,
  "expandable-card": ExpandableCardDocs,
  "morphing-text": MorphingTextDocs,
  "theme-toggle": ThemeToggleDocs,
  lens: LensDocs,
  "orbiting-circles": OrbitingCirclesDocs,
  "animated-beam": AnimatedBeamDocs,
  "sparkles-text": SparklesTextDocs,
  confetti: ConfettiDocs,
  "hover-card": HoverCardDocs,
  skeleton: SkeletonDocs,
  toast: ToastDocs,
  "alert-dialog": AlertDialogDocs,
  alert: AlertDocs,
  navbar: NavbarDocs,
  dock: DockDocs,
  carousel: CarouselDocs,
  breadcrumb: BreadcrumbDocs,
  pagination: PaginationDocs,
  combobox: ComboboxDocs,
  "toggle-group": ToggleGroupDocs,
  textarea: TextareaDocs,
  "radio-group": RadioGroupDocs,
  select: SelectDocs,
  timeline: TimelineDocs,
  marquee: MarqueeDocs,
  "file-upload": FileUploadDocs,
  "bento-grid": BentoGridDocs,
  "animated-list": AnimatedListDocs,
  tooltip: TooltipDocs,
  checkbox: CheckboxDocs,
  switch: SwitchDocs,
  accordion: AccordionDocs,
  tabs: TabsDocs,
  "aurora-background": AuroraBackgroundDocs,
  "background-beams": BackgroundBeamsDocs,
  "binary-rain": BinaryRainDocs,
  "blur-panel": BlurPanelDocs,
  "circuit-board": CircuitBoardDocs,
  "crystal-modal": CrystalModalDocs,
  "cyber-button": CyberButtonDocs,
  "data-stream": DataStreamDocs,
  "dot-spotlight": DotSpotlightDocs,
  "dropdown-menu": DropdownMenuDocs,
  "electric-card": ElectricCardDocs,
  "frost-button": FrostButtonDocs,
  "glass-card": GlassCardDocs,
  "glitch-text": GlitchTextDocs,
  "glow-text": GlowTextDocs,
  "hologram-card": HologramCardDocs,
  "ice-input": IceInputDocs,
  "matrix-rain": MatrixRainDocs,
  "neon-border": NeonBorderDocs,
  "neon-button": NeonButtonDocs,
  "number-ticker": NumberTickerDocs,
  "plasma-loader": PlasmaLoaderDocs,
  "scan-line": ScanLineDocs,
  "scroll-reveal-text": ScrollRevealTextDocs,
  "shiny-text": ShinyTextDocs,
  "split-text": SplitTextDocs,
  "tech-grid": TechGridDocs,
  "terminal-window": TerminalWindowDocs,
  "word-rotate": WordRotateDocs,
  avatar: AvatarDocs,
  badge: BadgeDocs,
  button: ButtonDocs,
  card: CardDocs,
  dialog: DialogDocs,
  input: InputDocs,
  meteors: MeteorsDocs,
  particles: ParticlesDocs,
  popover: PopoverDocs,
  progress: ProgressDocs,
  slider: SliderDocs,
  typewriter: TypewriterDocs,
};

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return components.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) return {};

  return pageMetadata({
    title: `${component.name} — Animated React ${component.name} Component`,
    description: component.description,
    path: componentHref(slug),
    type: "article",
    keywords: [...component.keywords, "React", "Next.js", "shadcn/ui", "Motion", "Tailwind CSS"],
    noindex: !docs[slug],
  });
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) notFound();

  const Docs = docs[slug];
  const url = absoluteUrl(componentHref(slug));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Components", item: absoluteUrl("/components") },
              { "@type": "ListItem", position: 2, name: component.name, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: `${component.name} component for React`,
            description: component.description,
            url,
            keywords: component.keywords.join(", "),
            proficiencyLevel: "Beginner",
            author: { "@type": "Person", name: siteConfig.author.name },
            publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
          },
        ]}
      />
      {Docs ? (
        <Docs />
      ) : (
        <div className="mx-auto max-w-xl py-24 text-center">
          <h1 className="mb-4 text-3xl font-bold">{component.name}</h1>
          <p className="text-white/60">Docs for this component are on the way.</p>
          <Link href="/components" className="mt-6 inline-block text-sm text-primary hover:underline">
            Browse all components →
          </Link>
        </div>
      )}
    </>
  );
}
