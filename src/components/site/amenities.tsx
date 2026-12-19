import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { AmenityIcon } from "./amenity-icon";
import { amenities } from "@/config/knowledge-base";

export function Amenities() {
  return (
    <Section id="amenities">
      <SectionHeading
        eyebrow="Lifestyle"
        title="Amenities & facilities"
        description="Everything a modern gated community needs, planned into the layout from day one."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {amenities.map((a, i) => (
          <Reveal key={a.id} delay={i * 60}>
            <div className="group h-full rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50">
              <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-accent/15">
                <AmenityIcon name={a.icon} className="size-6" />
              </span>
              <h3 className="mt-4 font-medium text-foreground">{a.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {a.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
