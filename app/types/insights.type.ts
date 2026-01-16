export type InsightType = "note" | "link" | "idea";

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: InsightType;
  createdAt: string;
}
