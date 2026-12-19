// Shared domain types for the Real Estate AI Assistant (FAQ-bot scope).

export interface Configuration {
  id: string;
  name: string; // e.g. "200 sq. yd. plot"
  sizeSqYd: number;
  dimensions: string; // e.g. "30 x 60 ft"
  pricePerSqYd: number; // INR
  totalPrice: number; // INR
  facing: string; // e.g. "East"
  totalUnits: number;
  availableUnits: number;
  isActive: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon key
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  isActive: boolean;
  sortOrder: number;
}

export interface NearbyPlace {
  name: string;
  type: "school" | "college" | "hospital" | "transport" | "landmark";
  distanceKm: number;
}

export interface ProjectInfo {
  id: string;
  name: string;
  developer: string;
  overview: string;
  aboutDeveloper: string;
  possessionTimeline: string;
  constructionStatus: string;
  reraNumber: string | null;
  approvals: string[];
  paymentPlans: string[];
  nearby: NearbyPlace[];
  updatedAt: string;
}

export interface KbSource {
  title: string;
  snippet: string;
  category: string;
}

export interface ChatMessage {
  id?: string;
  role: "user" | "assistant" | "system";
  content: string;
  sources?: KbSource[];
}
