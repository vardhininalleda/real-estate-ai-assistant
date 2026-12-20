import { ExternalLink, Code2 } from "lucide-react";
import { siteConfig } from "@/config/site";

/**
 * Slim top strip crediting the engineer who built this portfolio demo and
 * linking to her portfolio. Sits in normal flow above the sticky navbar.
 */
export function TopBanner() {
  return (
    <div className="relative z-40 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-4 py-2 text-center text-xs sm:text-sm">
        <span className="inline-flex items-center gap-1.5 text-primary-foreground/85">
          <Code2 className="size-3.5" />
          Portfolio demo built by
        </span>
        <a
          href={siteConfig.author.portfolio}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold leading-tight underline decoration-primary-foreground/40 underline-offset-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/50 sm:text-base"
        >
          {siteConfig.author.name}
          <ExternalLink className="size-3" />
        </a>
      </div>
    </div>
  );
}
