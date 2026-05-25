export type LayerKey = "value" | "cognition" | "life" | "social";

export type DimensionKey =
  | "moral_intuition"
  | "wealth_view"
  | "aesthetic_value"
  | "cognitive_integration"
  | "learning_willingness"
  | "knowledge_structure"
  | "creativity"
  | "meaning"
  | "self_identity"
  | "relationship_building"
  | "responsibility"
  | "love_capacity";

export type TestModule = {
  layer: LayerKey;
  title: string;
  subtitle: string;
  description: string;
  dimensions: DimensionKey[];
  estimatedMinutes: number;
};

export type Question = {
  id: string;
  index: number;
  layer: LayerKey;
  dimension: DimensionKey;
  text: string;
  reverse: boolean;
  safetyFlag?: boolean;
};

export type AnswerValue = 1 | 2 | 3 | 4 | 5;

export type TestMode = "partial" | "full";

export type UserTestSession = {
  selectedLayers: LayerKey[];
  completedLayers: LayerKey[];
  answers: Record<string, AnswerValue>;
  currentQuestionIndex?: number;
  testMode?: TestMode;
  updatedAt?: string;
};

export type ResultLevel =
  | "strong"
  | "clear"
  | "moderate"
  | "blocked"
  | "severely_blocked";

export type DimensionResult = {
  key: DimensionKey;
  label: string;
  layer: LayerKey;
  rawScore: number;
  normalizedScore: number;
  level: ResultLevel;
  levelLabel: string;
  leftLabel: string;
  rightLabel: string;
  interpretation: string;
};

export type LayerResult = {
  key: LayerKey;
  label: string;
  rawScore: number;
  normalizedScore: number;
  level: ResultLevel;
  levelLabel: string;
  summary: string;
};

export type CoreTension = {
  id: string;
  title: string;
  description: string;
  relatedDimensions: DimensionKey[];
  relatedLayers: LayerKey[];
  priority?: number;
};

export type PortraitMatchRule = {
  id: string;
  requiredCompletedLayers?: LayerKey[];
  highDimensions?: DimensionKey[];
  lowDimensions?: DimensionKey[];
  highLayers?: LayerKey[];
  lowLayers?: LayerKey[];
  tensionIds?: string[];
  priority: number;
};

export type Portrait = {
  id: string;
  title: string;
  shortSummary: string;
  longSummary: string;
  imageKey: string;
  imagePrompt: string;
  primaryTension: string;
  resourceDescription: string;
  blockedDescription: string;
  philosophyLens: string[];
  practices: string[];
  matchRules: PortraitMatchRule[];
};

export type ReportScope = "single_layer" | "multi_layer" | "full";

/** 主画像来源：单层库 / 核心库 / 库内兜底 */
export type PortraitSource = "layer" | "core" | "fallback_layer" | "fallback_core";

export type Report = {
  scope: ReportScope;
  completedLayers: LayerKey[];
  missingLayers: LayerKey[];
  portraitId?: string;
  portrait?: Portrait;
  portraitSource?: PortraitSource;
  profileImageUrl: string;
  usedPortrait: boolean;
  /** true = 未命中任何库内画像，主标题为通用概览文案 */
  isFallbackTitle: boolean;
  /** 报告头「局部画像」或「主画像」 */
  profileTitleLabel: string;
  profileTitle: string;
  profileSummary: string;
  /** 维度倾向短语，不作第二套类型名 */
  secondaryTendencies: string[];
  scopeNotice: string;
  layerResults: LayerResult[];
  dimensionResults: DimensionResult[];
  coreTensions: CoreTension[];
  resources: DimensionResult[];
  blockedAreas: DimensionResult[];
  philosophyLens: string[];
  practices: string[];
  showSafetyNotice: boolean;
};
