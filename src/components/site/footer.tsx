import { Trees } from "lucide-react";
import { siteConfig } from "@/config/site";

// Computed once at build time to stay compatible with Cache Components prerender.
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Trees className="size-5" />
              </span>
              {siteConfig.projectName}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {siteConfig.tagline}. {siteConfig.contact.officeAddress}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <FooterCol
              title="Project"
              links={[
                ["Overview", "#overview"],
                ["Plots & Pricing", "#plots"],
                ["Amenities", "#amenities"],
              ]}
            />
            <FooterCol
              title="Details"
              links={[
                ["Location", "#location"],
                ["Approvals", "#approvals"],
                ["Gallery", "#gallery"],
              ]}
            />
            <FooterCol
              title="Contact"
              links={[
                ["Call us", `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`],
                ["Email", `mailto:${siteConfig.contact.email}`],
                ["Schedule a visit", "#contact"],
              ]}
            />
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">
              Demonstration project.
            </strong>{" "}
            {siteConfig.projectName} is a fictional development built as a
            portfolio showcase. All names, prices, approvals, RERA numbers,
            distances and availability are placeholder data and must not be
            treated as a real offer or verified information.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            © {YEAR} {siteConfig.developer} (demo). Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: Array<[string, string]>;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground">
        {title}
      </p>
      <ul className="space-y-2">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
