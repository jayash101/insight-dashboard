export type InsightType = "note" | "link" | "idea";

export interface Insight {
  id: number;
  title: string;
  description: string;
  type: InsightType;
  createdAt: string;
}
