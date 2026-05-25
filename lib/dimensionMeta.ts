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
};

export const DIMENSION_META = getDimensionMeta();
export const LAYER_SUMMARIES = getLayerSummaries();

export const LEVEL_LABELS = {
  strong: "强烈显现",
  clear: "明显显现",
  moderate: "中度显现",
  blocked: "受阻显现",
  severely_blocked: "明显受阻",
} as const;
