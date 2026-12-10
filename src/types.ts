export interface Subsidiary {
  id: string;
  name: string;
  tagline: string;
  focus: string[];
  description: string;
  accentColor: string; // 'gold' | 'blue' | 'white'
  iconName: string; // Key for icon registry
}

export interface ServiceDetail {
  title: string;
  description: string;
  category: "management" | "enterprise" | "lending" | "branding" | "analytics";
  tags: string[];
}

export interface OfficeLocation {
  city: string;
  stateCountry: string;
  coords: { x: number; y: number }; // Percentage for custom vector map layout
  address: string;
  timezone: string;
}

export interface WhyReason {
  title: string;
  description: string;
  metric?: string;
}

export interface BusinessArchetype {
  name: string;
  industry: string;
  revenue: string;
  cogs: string;
  challenge: string;
  goal: string;
}

export interface GroundingCitation {
  title: string;
  uri: string;
}

export interface MarketTelemetry {
  treasury10Y: string;
  treasuryDelta: string;
  mortgage30Y: string;
  dscrBenchmark: string;
  fedFundsRate: string;
  dxyIndex: string;
}

export interface MarketInsightArticle {
  id: string;
  category: "macro" | "cre" | "holding" | "multi-asset";
  categoryLabel: string;
  title: string;
  summary: string;
  impact: string;
  sentiment: "bullish" | "neutral" | "cautionary";
  publishedTime: string;
  primarySource: string;
  citations: GroundingCitation[];
}

export interface MarketInsightsResponse {
  timestamp: string;
  channel: string;
  sentiment: string;
  indicators: MarketTelemetry;
  articles: MarketInsightArticle[];
  citations: GroundingCitation[];
  cached: boolean;
  nextRefresh: string;
  sectorQuery?: string;
}

