import type {
  DimensionKey,
  LayerKey,
  Portrait,
  PortraitMatchRule,
  Question,
  ResultLevel,
  TestModule,
} from "../types";

export type ContentDimension = {
  key: DimensionKey;
  label: string;
  layer: LayerKey;
  leftLabel: string;
  rightLabel: string;
  highTrait: string;
  lowTrait: string;
  interpretations: Record<ResultLevel, string>;
  /** 「未竟之问」区块专用文字，解释此维度立场模糊的哲学意涵 */
  unclearDescription: string;
};

export type LayerPortraitRule = {
  portraitId: string;
  priority: number;
  highDimensions: DimensionKey[];
  lowDimensions: DimensionKey[];
  highDimensionsAny: DimensionKey[];
  excludeLowDimensions: DimensionKey[];
  excludeHighDimensions: DimensionKey[];
  minLowCount?: number;
  requireNoHigh: boolean;
};

export type TensionRuleConfig = {
  id: string;
  scope: "single" | "cross" | "reflexive";
  layerScope?: LayerKey;
  title: string;
  description: string;
  priority: number;
  requiredLayers: LayerKey[];
  relatedDimensions: DimensionKey[];
  relatedLayers: LayerKey[];
  highDimensions: DimensionKey[];
  lowDimensions: DimensionKey[];
  highLayers: LayerKey[];
  lowLayers: LayerKey[];
};

export type LayerPortrait = Portrait & { layer: LayerKey };

export type AppContent = {
  version: string;
  generatedAt: string;
  brand: {
    siteName: string;
    assessmentName: string;
    assessmentTagline: string;
  };
  layerOrder: LayerKey[];
  layers: Array<
    TestModule & { summary: string; portraitSuffix: string }
  >;
  dimensions: ContentDimension[];
  questions: Question[];
  layerPortraits: LayerPortrait[];
  layerPortraitRules: LayerPortraitRule[];
  corePortraits: Portrait[];
  tensionRules: TensionRuleConfig[];
  philosophyByLayer: Record<LayerKey, string[]>;
  practicesByLayer: Record<LayerKey, string[]>;
  portraitImages: Record<string, string>;
  fullPortraitSuffixes: string[];
  profileSummary: string;
};

export type { PortraitMatchRule };
