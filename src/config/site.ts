/**
 * Site + project configuration.
 *
 * IMPORTANT: Every value here is FICTIONAL PLACEHOLDER content for a demo
 * project named "Vanabhoomi Estates". It is not a real development. Prices,
 * approvals, RERA numbers and locations are invented for demonstration only
 * and must never be presented as verified business information.
 *
 * To adapt this app to a real project, replace this file and the seed in
 * `src/config/knowledge-base.ts`, or (preferred) edit the records in the
 * admin dashboard, which read/write the database rather than this file.
 */

export const siteConfig = {
  projectName: "Vanabhoomi Estates",
  developer: "Vanabhoomi Developers LLP",
  tagline: "HMDA-approved residential plots near Hyderabad",
  description:
    "Vanabhoomi Estates is a demo gated-community plotting project of 180 open plots with clubhouse, parks and 40-ft roads. All content is fictional placeholder data for a portfolio demo.",
  // Public site URL — updated after Vercel deployment.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vanabhoomi-estates.vercel.app",

  isPlaceholderData: true,

  // The engineer who built this portfolio demo.
  author: {
    name: "Shiva Naga Vardhini Nalleda",
    portfolio: "https://vardhininalleda.github.io",
  },

  contact: {
    phone: "+91 90000 00000",
    email: "sales@vanabhoomi.example",
    // Used for the post-booking "chat on WhatsApp" button. Configurable.
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919000000000",
    officeAddress:
      "Plot 1, Vanabhoomi Estates, Shadnagar Road, Rangareddy District, Telangana (demo address)",
  },

  location: {
    city: "Hyderabad",
    area: "Shadnagar",
    // Public Google Maps embed. Replace q= with the real location when known.
    mapsEmbedQuery: "Shadnagar, Telangana",
    mapsLink: "https://maps.google.com/?q=Shadnagar,+Telangana",
  },

  social: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(message: string): string {
  const num = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
