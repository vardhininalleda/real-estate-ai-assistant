import { Compass, Ruler, FileCheck2, Building } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderVisual } from "./placeholder-visual";
import { projectInfo } from "@/config/knowledge-base";

const HIGHLIGHTS = [
  { icon: Compass, title: "Vaastu-friendly plots", text: "East and North facing options across the layout." },
  { icon: Ruler, title: "40-ft internal roads", text: "Wide black-top roads with avenue plantation." },
  { icon: FileCheck2, title: "Clear-title land", text: "Registration-ready plots with legal opinion (demo)." },
  { icon: Building, title: "Clubhouse living", text: "8,000 sq. ft. clubhouse, parks and sports courts." },
];

export function Overview() {
  return (
    <Section id="overview">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="The project"
            title="A gated community designed for everyday calm"
          />
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            {projectInfo.overview}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="flex gap-3">
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <h.icon className="size-5" />
                </span>
                <div>
                  <p className="font-medium text-foreground">{h.title}</p>
                  <p className="text-sm text-muted-foreground">{h.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative">
            <PlaceholderVisual
              variant="layout"
              className="aspect-[4/3] w-full rounded-2xl border border-border shadow-sm"
              label="Master layout plan"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-card p-4 shadow-md sm:block">
              <p className="font-display text-2xl font-semibold text-foreground">
                24 acres
              </p>
              <p className="text-xs text-muted-foreground">of planned community</p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* About developer */}
      <Reveal className="mt-20 block" as="div">
        <div className="rounded-2xl border border-border bg-secondary/40 p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                The developer
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                {projectInfo.developer}
              </h3>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">
              {projectInfo.aboutDeveloper}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
