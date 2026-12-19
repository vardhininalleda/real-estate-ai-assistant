import { ShieldCheck, ScrollText, CalendarClock, Wallet, AlertTriangle } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { projectInfo } from "@/config/knowledge-base";

export function Approvals() {
  return (
    <Section id="approvals">
      <SectionHeading
        eyebrow="Trust & legal"
        title="Approvals, RERA & possession"
        description="The details buyers ask for first. In a real deployment these are backed by documents the sales team can share."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <Reveal>
          <div className="h-full rounded-xl border border-border bg-card p-6">
            <ShieldCheck className="size-6 text-success" />
            <h3 className="mt-4 font-medium text-foreground">Approvals</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {projectInfo.approvals.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="h-full rounded-xl border border-border bg-card p-6">
            <ScrollText className="size-6 text-accent" />
            <h3 className="mt-4 font-medium text-foreground">RERA</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              {projectInfo.reraNumber}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              RERA registration must always be verified against the official
              state RERA portal before purchase.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="h-full rounded-xl border border-border bg-card p-6">
            <CalendarClock className="size-6 text-primary" />
            <h3 className="mt-4 font-medium text-foreground">Possession & status</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              {projectInfo.possessionTimeline}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {projectInfo.constructionStatus}
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-6 block" as="div">
        <div className="rounded-xl border border-border bg-secondary/40 p-6">
          <div className="flex items-center gap-2 text-foreground">
            <Wallet className="size-5 text-accent" />
            <h3 className="font-medium">Payment plans</h3>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {projectInfo.paymentPlans.map((p) => (
              <li
                key={p}
                className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <AlertTriangle className="size-3.5" />
        Demonstration project: approval names and the RERA number above are
        placeholders, not real registrations.
      </p>
    </Section>
  );
}
