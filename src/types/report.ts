export interface ResearchConnection {
  title: string;
  authorOrConcept: string;
  relevance: string;
}

export interface DimensionInsights {
  tendencies: string;
  situations: string;
  emotions: string;
  alignment: string;
}

export interface CoherenceReportPayload {
  headline: string;
  summary: string;
  dimensionInsights: DimensionInsights;
  reflectionPrompt: string;
  researchConnections: ResearchConnection[];
}
