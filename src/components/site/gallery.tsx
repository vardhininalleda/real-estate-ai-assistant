import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderVisual } from "./placeholder-visual";

const TILES: Array<{
  variant: "entrance" | "clubhouse" | "park" | "layout" | "aerial";
  label: string;
  wide?: boolean;
}> = [
  { variant: "entrance", label: "Grand entrance arch", wide: true },
  { variant: "clubhouse", label: "Clubhouse" },
  { variant: "park", label: "Central park" },
  { variant: "aerial", label: "Aerial view" },
  { variant: "layout", label: "Plotted roads", wide: true },
];

export function Gallery() {
  return (
    <Section id="gallery" className="bg-secondary/30">
      <SectionHeading
        eyebrow="Gallery"
        title="A look around the community"
        description="Illustrative visuals of the planned development. Replace with project renders or site photos for a live launch."
      />

      <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {TILES.map((t, i) => (
          <Reveal
            key={t.label}
            delay={i * 70}
            className={t.wide ? "col-span-2 lg:col-span-2" : ""}
          >
            <PlaceholderVisual
              variant={t.variant}
              label={t.label}
              className="aspect-[4/3] h-full w-full rounded-xl border border-border shadow-sm"
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
