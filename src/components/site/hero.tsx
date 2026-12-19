import { ArrowRight, MapPin, BadgeCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceholderVisual } from "./placeholder-visual";
import { siteConfig } from "@/config/site";
import { configurations } from "@/config/knowledge-base";
import { formatINR } from "@/lib/utils";

export function Hero() {
  const startingPrice = Math.min(...configurations.map((c) => c.totalPrice));

  return (
    <section id="top" className="relative isolate min-h-[92vh] w-full">
      {/* Background scene */}
      <PlaceholderVisual
        variant="aerial"
        className="absolute inset-0 -z-10 h-full w-full"
        label="Illustrative aerial of the layout"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,hsl(var(--primary)/0.14),transparent_55%)]" />

      <div className="mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6">
        <div className="max-w-2xl">
          <Badge variant="accent" className="mb-5 gap-1.5">
            <MapPin className="size-3.5" />
            {siteConfig.location.area}, {siteConfig.location.city}
          </Badge>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Own a plot where the city is headed next.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {siteConfig.projectName} is a gated community of 180 open residential
            plots with a clubhouse, parks and 40-ft roads — built around clear
            titles and modern infrastructure.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" variant="accent">
              <a href="#contact">
                Schedule a free site visit
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#plots">View plots &amp; pricing</a>
            </Button>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-success" />
              HMDA-approved layout (demo)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="size-4 text-accent" />
              {siteConfig.contact.phone}
            </span>
          </p>
        </div>

        {/* Stat strip */}
        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {[
            { k: "Plots", v: "180" },
            { k: "Acres", v: "24" },
            { k: "Plot sizes", v: "150–400 sq.yd" },
            { k: "Starting", v: formatINR(startingPrice) },
          ].map((s) => (
            <div key={s.k} className="bg-card px-4 py-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {s.k}
              </dt>
              <dd className="mt-1 font-display text-xl font-semibold text-foreground">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
