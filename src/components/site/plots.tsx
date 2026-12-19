import { ArrowRight, Check, Compass, Ruler } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { configurations } from "@/config/knowledge-base";
import { formatINR } from "@/lib/utils";

export function Plots() {
  const active = configurations.filter((c) => c.isActive);

  return (
    <Section id="plots" className="bg-secondary/30">
      <SectionHeading
        eyebrow="Configurations"
        title="Plot sizes & pricing"
        description="Transparent, per-square-yard pricing across four plot sizes. All figures are illustrative demo data — our sales team confirms current prices and availability."
        align="center"
        className="mx-auto"
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {active.map((c, i) => {
          const scarce = c.availableUnits <= 5;
          return (
            <Reveal key={c.id} delay={i * 80}>
              <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
                <CardHeader className="gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-foreground">
                      {c.sizeSqYd}
                      <span className="ml-1 text-sm font-normal text-muted-foreground">
                        sq.yd
                      </span>
                    </span>
                    <Badge variant={scarce ? "destructive" : "success"}>
                      {c.availableUnits} left
                    </Badge>
                  </div>
                  <div>
                    <p className="font-display text-xl font-semibold text-foreground">
                      {formatINR(c.totalPrice)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatINR(c.pricePerSqYd)} / sq.yd
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-2.5 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Ruler className="size-4 text-accent" />
                    {c.dimensions}
                  </p>
                  <p className="flex items-center gap-2">
                    <Compass className="size-4 text-accent" />
                    {c.facing} facing
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="size-4 text-success" />
                    Registration-ready (demo)
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline" className="w-full">
                    <a href="#contact">
                      Enquire
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground">
        Prices, dimensions and availability shown here are placeholder values for
        a portfolio demonstration and are not a real offer.
      </p>
    </Section>
  );
}
