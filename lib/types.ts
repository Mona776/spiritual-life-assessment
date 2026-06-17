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
  /** 「未竟之问」区块专用文字 */
  unclearDescription: string;
};

/**
 * 层面内部状态：根据3个维度的 H/L 分布和得分强度判断。
 * clear_h / clear_l: 3:0 绝对多数
 * mild_h / mild_l: 2:1 温和多数
 * ambiguous: 三个维度均在 [2.5, 3.5]，无明确方向
 * contradiction: 同时存在强 H（≥4.0）和强 L（<2.5），内部有真实张力
 */
export type LayerState =
  | "clear_h"
  | "mild_h"
  | "ambiguous"
  | "contradiction"
  | "mild_l"
  | "clear_l";

export type LayerResult = {
  key: LayerKey;
  label: string;
  rawScore: number;
  normalizedScore: number;
  level: ResultLevel;
  levelLabel: string;
  summary: string;
  /** 层面内部哲学状态 */
  state: LayerState;
  /** 对应状态的叙述性修饰语 */
  stateModifier: string;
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
  /** 本次测试中最后完成的层面（用于 multi_layer 时高亮最新完成层） */
  recentLayer: LayerKey;
  portraitId?: string;
  portrait?: Portrait;
  portraitSource?: PortraitSource;
  /**
   * multi_layer 时各已完成层面的独立局部画像列表。
   * single_layer 和 full 时为空数组。
   */
  layerPortraits: { layer: LayerKey; portrait: Portrait }[];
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
  reflexiveTensions: CoreTension[];
  resources: DimensionResult[];
  unclearDimensions: DimensionResult[];
  philosophyLens: string[];
  practices: string[];
  showSafetyNotice: boolean;
};
