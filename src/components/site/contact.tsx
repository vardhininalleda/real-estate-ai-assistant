import { Phone, Mail, MapPin, MessageCircle, CalendarCheck } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/config/site";

export function Contact() {
  const telHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;
  const wa = whatsappLink(
    `Hi, I'm interested in ${siteConfig.projectName} and would like to schedule a site visit.`,
  );

  return (
    <Section id="contact">
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-border bg-primary text-primary-foreground">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
                Schedule a visit
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Let&apos;s plan your site visit
              </h2>
              <p className="mt-4 max-w-md text-primary-foreground/80">
                Talk to our team for the latest pricing and availability, or ask
                the assistant in the corner anything about the project. We host
                visits every day, including weekends.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" variant="accent">
                  <a href={wa} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <a href={telHref}>
                    <Phone className="size-4" />
                    Call the sales team
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <ContactRow icon={Phone} label="Phone" value={siteConfig.contact.phone} href={telHref} />
              <ContactRow
                icon={Mail}
                label="Email"
                value={siteConfig.contact.email}
                href={`mailto:${siteConfig.contact.email}`}
              />
              <ContactRow
                icon={MapPin}
                label="Site address"
                value={siteConfig.contact.officeAddress}
              />
              <div className="flex items-start gap-3 rounded-xl bg-primary-foreground/10 p-4">
                <CalendarCheck className="mt-0.5 size-5 shrink-0 text-accent" />
                <p className="text-sm text-primary-foreground/80">
                  Visits are confirmed by our team over call or WhatsApp. (This
                  demo doesn&apos;t store bookings.)
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-3 rounded-xl bg-primary-foreground/10 p-4 transition-colors hover:bg-primary-foreground/15">
      <Icon className="mt-0.5 size-5 shrink-0 text-accent" />
      <div>
        <p className="text-xs uppercase tracking-wide text-primary-foreground/60">
          {label}
        </p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/50 rounded-xl">
      {inner}
    </a>
  ) : (
    inner
  );
}
