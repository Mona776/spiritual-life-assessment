import { getDimensionMeta, getLayerSummaries } from "./content";
import type { DimensionKey, LayerKey, ResultLevel } from "./types";

export type DimensionMeta = {
  key: DimensionKey;
  label: string;
  layer: LayerKey;
  leftLabel: string;
  rightLabel: string;
  highTrait: string;
  lowTrait: string;
  interpretations: Record<ResultLevel, string>;
  unclearDescription: string;
};

export const DIMENSION_META = getDimensionMeta();
export const LAYER_SUMMARIES = getLayerSummaries();

export const LEVEL_LABELS = {
  strong: "倾向非常显著",
  clear: "倾向较为明显",
  moderate: "倾向略微显现",
  blocked: "倾向偏弱",
  severely_blocked: "倾向极弱",
} as const;
