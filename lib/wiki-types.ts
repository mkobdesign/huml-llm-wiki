export type PageType =
  | "signal"
  | "user-role"
  | "product-surface"
  | "clinical-concept"
  | "analogous-product"
  | "research-finding"
  | "design-insight"
  | "unknown";

export interface WikiPage {
  slug: string[];
  title: string;
  type: PageType;
  tags: string[];
  sources: string[];
  lastUpdated: string;
  summary: string;
  content: string;
  rawContent: string;
  filePath: string;
}

export const TYPE_LABELS: Record<string, string> = {
  signal: "Signal",
  "user-role": "User Role",
  "product-surface": "Product",
  "clinical-concept": "Concept",
  "analogous-product": "Analogous",
  "research-finding": "Research",
  "design-insight": "Design",
  unknown: "Other",
};

export const DIR_LABELS: Record<string, string> = {
  signals: "Signals",
  entities: "Users & Entities",
  product: "Product",
  concepts: "Concepts",
  analogous: "Analogous",
  research: "Research",
  design: "Design",
};

export const DIR_ORDER = ["research", "design", "product", "entities", "signals", "concepts", "analogous"];
