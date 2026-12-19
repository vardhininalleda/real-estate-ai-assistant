/**
 * Seed knowledge base for Vanabhoomi Estates (FICTIONAL PLACEHOLDER DATA).
 *
 * This is the single source of truth the chatbot is grounded on. It is used to:
 *  1. Render the marketing website.
 *  2. Seed the database (see `supabase/seed.ts`).
 *  3. Provide retrieval documents for the RAG pipeline.
 *
 * The assistant must only answer from this knowledge (or its DB copy) and must
 * never invent prices, availability, legal approvals or RERA details.
 */

import type {
  Amenity,
  Configuration,
  Faq,
  NearbyPlace,
  ProjectInfo,
} from "@/types";

export const configurations: Configuration[] = [
  {
    id: "cfg-150",
    name: "150 sq. yd. plot",
    sizeSqYd: 150,
    dimensions: "30 x 45 ft",
    pricePerSqYd: 30000,
    totalPrice: 150 * 30000,
    facing: "North",
    totalUnits: 60,
    availableUnits: 18,
    isActive: true,
  },
  {
    id: "cfg-200",
    name: "200 sq. yd. plot",
    sizeSqYd: 200,
    dimensions: "30 x 60 ft",
    pricePerSqYd: 32000,
    totalPrice: 200 * 32000,
    facing: "East",
    totalUnits: 72,
    availableUnits: 25,
    isActive: true,
  },
  {
    id: "cfg-300",
    name: "300 sq. yd. plot",
    sizeSqYd: 300,
    dimensions: "40 x 67.5 ft",
    pricePerSqYd: 34000,
    totalPrice: 300 * 34000,
    facing: "East",
    totalUnits: 36,
    availableUnits: 9,
    isActive: true,
  },
  {
    id: "cfg-400",
    name: "400 sq. yd. plot (corner)",
    sizeSqYd: 400,
    dimensions: "40 x 90 ft",
    pricePerSqYd: 37000,
    totalPrice: 400 * 37000,
    facing: "North-East",
    totalUnits: 12,
    availableUnits: 3,
    isActive: true,
  },
];

export const amenities: Amenity[] = [
  { id: "am-club", name: "Clubhouse", description: "8,000 sq. ft. clubhouse with gym, indoor games and a multipurpose hall.", icon: "Building2" },
  { id: "am-park", name: "Central park", description: "1.5-acre landscaped central park with walking tracks.", icon: "Trees" },
  { id: "am-roads", name: "40-ft BT roads", description: "Internal 40-ft black-top roads with avenue plantation.", icon: "Route" },
  { id: "am-security", name: "Gated security", description: "Compound wall, solar fencing and 24x7 CCTV at the entrance.", icon: "ShieldCheck" },
  { id: "am-water", name: "Underground utilities", description: "Underground drainage, water lines and electricity.", icon: "Droplets" },
  { id: "am-kids", name: "Children's play area", description: "Dedicated children's play zone with safe equipment.", icon: "Baby" },
  { id: "am-sports", name: "Sports courts", description: "Badminton and basketball courts within the community.", icon: "Trophy" },
  { id: "am-power", name: "Street lighting", description: "Solar street lighting across the layout.", icon: "Lightbulb" },
];

export const nearby: NearbyPlace[] = [
  { name: "Shadnagar Railway Station", type: "transport", distanceKm: 6 },
  { name: "ORR Exit (Shamshabad)", type: "transport", distanceKm: 22 },
  { name: "Rajiv Gandhi International Airport", type: "transport", distanceKm: 28 },
  { name: "Delhi Public School (demo)", type: "school", distanceKm: 4 },
  { name: "Government Junior College (demo)", type: "college", distanceKm: 5 },
  { name: "District General Hospital (demo)", type: "hospital", distanceKm: 7 },
  { name: "Proposed Pharma City", type: "landmark", distanceKm: 18 },
];

export const projectInfo: ProjectInfo = {
  id: "proj-1",
  name: "Vanabhoomi Estates",
  developer: "Vanabhoomi Developers LLP",
  overview:
    "Vanabhoomi Estates is a 24-acre gated-community plotting project offering 180 open residential plots in sizes from 150 to 400 sq. yd. The layout features 40-ft internal roads, a clubhouse, a central park and underground utilities. (Demo project — all details are illustrative placeholder content.)",
  aboutDeveloper:
    "Vanabhoomi Developers LLP is a fictional developer created for this portfolio demo. In the demo narrative it has delivered three plotted communities around Hyderabad over the past decade with clear-title, approved layouts.",
  possessionTimeline:
    "Plots are registration-ready. Infrastructure works (roads, drainage, parks) are scheduled for completion within 12 months of launch in this demo scenario.",
  constructionStatus:
    "Layout development in progress: compound wall complete, road laying and underground utilities ongoing.",
  reraNumber: "TS-RERA-DEMO-0000 (placeholder — not a real registration)",
  approvals: [
    "HMDA layout approval (placeholder)",
    "Clear title with legal opinion (placeholder)",
    "Conversion / NALA clearance (placeholder)",
  ],
  paymentPlans: [
    "Outright purchase with registration within 30 days.",
    "Construction-linked plan: 20% booking, balance in 3 instalments over 6 months.",
    "Home-loan support: tie-ups available with leading banks for plot loans (subject to bank eligibility).",
  ],
  nearby,
  updatedAt: "2026-12-19",
};

export const faqs: Faq[] = [
  {
    id: "faq-loan",
    question: "Is a bank loan available for these plots?",
    answer:
      "Yes. In this demo scenario the project has tie-ups with leading banks for plot purchase loans, subject to the bank's eligibility checks and documentation. The sales team can connect you with a loan officer. Please confirm current loan terms with the sales team.",
    category: "Payments",
    isActive: true,
    sortOrder: 10,
  },
  {
    id: "faq-rera",
    question: "Is the project RERA registered?",
    answer:
      "This is a demonstration project, so the RERA number shown (TS-RERA-DEMO-0000) is a placeholder and is not a real registration. For a live project, the sales team can share the official RERA registration certificate.",
    category: "Legal",
    isActive: true,
    sortOrder: 20,
  },
  {
    id: "faq-registration",
    question: "Are the plots registration-ready?",
    answer:
      "Yes, plots in this demo are registration-ready with clear title. Registration is typically completed within 30 days of booking for an outright purchase.",
    category: "Legal",
    isActive: true,
    sortOrder: 30,
  },
  {
    id: "faq-visit",
    question: "Can I visit the site on the weekend?",
    answer:
      "Absolutely. Site visits can be scheduled on any day, including weekends, through the Schedule a Site Visit option. Pick a date and an available time slot and our team will host you.",
    category: "Site visit",
    isActive: true,
    sortOrder: 40,
  },
  {
    id: "faq-emi",
    question: "What payment plans do you offer?",
    answer:
      "Three options in this demo: outright purchase with registration in 30 days; a construction-linked plan with 20% booking and the balance over 6 months; and home-loan support via bank tie-ups. The sales team can confirm the current plans.",
    category: "Payments",
    isActive: true,
    sortOrder: 50,
  },
  {
    id: "faq-amenities",
    question: "What amenities are included?",
    answer:
      "The community includes a clubhouse, a 1.5-acre central park, 40-ft black-top roads, gated security with CCTV, underground utilities, a children's play area, sports courts and solar street lighting.",
    category: "Amenities",
    isActive: true,
    sortOrder: 60,
  },
];

/** A retrieval document: a title, a body, and a category for grounding + citation. */
export interface KbDocument {
  id: string;
  title: string;
  category: string;
  content: string;
}

/**
 * Build the retrieval corpus from the structured data above. Each document is
 * a small, self-contained chunk so retrieval can cite a precise source.
 */
export function buildKnowledgeDocuments(): KbDocument[] {
  const docs: KbDocument[] = [];

  docs.push({
    id: "doc-overview",
    title: "Project overview",
    category: "Overview",
    content: `${projectInfo.name} by ${projectInfo.developer}. ${projectInfo.overview} ${projectInfo.aboutDeveloper}`,
  });

  docs.push({
    id: "doc-location",
    title: "Location and connectivity",
    category: "Location",
    content: `The project is located in Shadnagar, near Hyderabad. Connectivity and nearby landmarks: ${nearby
      .map((n) => `${n.name} (${n.type}) is about ${n.distanceKm} km away`)
      .join("; ")}.`,
  });

  for (const c of configurations) {
    docs.push({
      id: `doc-${c.id}`,
      title: c.name,
      category: "Pricing & availability",
      content: `${c.name}: dimensions ${c.dimensions}, ${c.facing} facing, priced at ₹${c.pricePerSqYd.toLocaleString(
        "en-IN",
      )} per sq. yd., i.e. a total of ₹${c.totalPrice.toLocaleString(
        "en-IN",
      )} for the plot. Currently ${c.availableUnits} of ${c.totalUnits} units are available.`,
    });
  }

  docs.push({
    id: "doc-amenities",
    title: "Amenities and facilities",
    category: "Amenities",
    content: `Amenities: ${amenities
      .map((a) => `${a.name} — ${a.description}`)
      .join(" ")}`,
  });

  docs.push({
    id: "doc-legal",
    title: "Legal approvals and RERA",
    category: "Legal",
    content: `Approvals (placeholder demo values): ${projectInfo.approvals.join(
      ", ",
    )}. RERA number: ${projectInfo.reraNumber}. Possession: ${projectInfo.possessionTimeline} Construction status: ${projectInfo.constructionStatus}`,
  });

  docs.push({
    id: "doc-payments",
    title: "Payment plans and loans",
    category: "Payments",
    content: `Payment plans: ${projectInfo.paymentPlans.join(" ")}`,
  });

  for (const f of faqs.filter((f) => f.isActive)) {
    docs.push({
      id: `doc-${f.id}`,
      title: f.question,
      category: f.category,
      content: `Q: ${f.question} A: ${f.answer}`,
    });
  }

  return docs;
}
