import {
  GraduationCap,
  School,
  Hospital,
  TrainFront,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { nearby } from "@/config/knowledge-base";
import type { NearbyPlace } from "@/types";

const TYPE_META: Record<
  NearbyPlace["type"],
  { label: string; icon: typeof School }
> = {
  school: { label: "Schools", icon: School },
  college: { label: "Colleges", icon: GraduationCap },
  hospital: { label: "Hospitals", icon: Hospital },
  transport: { label: "Connectivity", icon: TrainFront },
  landmark: { label: "Landmarks", icon: MapPin },
};

export function Location() {
  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.location.mapsEmbedQuery,
  )}&output=embed`;

  return (
    <Section id="location" className="bg-secondary/30">
      <SectionHeading
        eyebrow="Location & connectivity"
        title={`Well-connected in ${siteConfig.location.area}`}
        description="Close to transport, schools and healthcare, with the airport and ORR within easy reach. Distances are approximate demo values."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title={`Map of ${siteConfig.projectName} location`}
              src={mapsSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full sm:h-[420px]"
            />
          </div>
          <Button asChild variant="outline" size="sm" className="mt-4">
            <a href={siteConfig.location.mapsLink} target="_blank" rel="noreferrer">
              Open in Google Maps
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid gap-5 sm:grid-cols-2">
            {Object.entries(TYPE_META).map(([type, meta]) => {
              const items = nearby.filter((n) => n.type === type);
              if (items.length === 0) return null;
              const Icon = meta.icon;
              return (
                <div
                  key={type}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="mb-3 flex items-center gap-2 text-foreground">
                    <Icon className="size-5 text-accent" />
                    <h3 className="font-medium">{meta.label}</h3>
                  </div>
                  <ul className="space-y-2">
                    {items.map((n) => (
                      <li
                        key={n.name}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-muted-foreground">{n.name}</span>
                        <span className="shrink-0 font-medium text-foreground">
                          {n.distanceKm} km
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
