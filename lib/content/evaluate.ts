import { isHigh, isLow, isVeryLow } from "../scoring";
import type {
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
} from "../types";
import type { LayerPortraitRule, TensionRuleConfig } from "./types";

type DimMap = Partial<Record<DimensionKey, DimensionResult>>;
type LayMap = Partial<Record<LayerKey, LayerResult>>;

function layersPresent(required: LayerKey[], completed: LayerKey[]): boolean {
  return required.every((l) => completed.includes(l));
}

export function evaluateLayerPortraitRule(
  rule: LayerPortraitRule,
  layerDims: DimensionResult[]
): boolean {
  const highs = layerDims.filter((d) => isHigh(d.rawScore));
  const lows = layerDims.filter((d) => isLow(d.rawScore));
  const highKeys = new Set(highs.map((d) => d.key));
  const lowKeys = new Set(lows.map((d) => d.key));

  for (const d of rule.highDimensions) {
    const r = layerDims.find((x) => x.key === d);
    if (!r || !isHigh(r.rawScore)) return false;
  }

  for (const d of rule.lowDimensions) {
    const r = layerDims.find((x) => x.key === d);
    if (!r || !isLow(r.rawScore)) return false;
  }

  if (rule.highDimensionsAny.length > 0) {
    const anyOk = rule.highDimensionsAny.some((d) => {
      const r = layerDims.find((x) => x.key === d);
      return r && isHigh(r.rawScore);
    });
    if (!anyOk) return false;
  }

  for (const d of rule.excludeLowDimensions) {
    if (lowKeys.has(d)) return false;
  }

  for (const d of rule.excludeHighDimensions) {
    if (highKeys.has(d)) return false;
  }

  if (rule.minLowCount != null && lows.length < rule.minLowCount) {
    return false;
  }

  if (rule.requireNoHigh && highs.length > 0) return false;

  const hasConditions =
    rule.highDimensions.length > 0 ||
    rule.lowDimensions.length > 0 ||
    rule.highDimensionsAny.length > 0 ||
    rule.minLowCount != null ||
    rule.requireNoHigh;

  return hasConditions;
}

export function evaluateTensionRule(
  rule: TensionRuleConfig,
  dims: DimMap,
  layers: LayMap,
  completedLayers: LayerKey[]
): boolean {
  if (!layersPresent(rule.requiredLayers, completedLayers)) return false;

  for (const d of rule.highDimensions) {
    const r = dims[d];
    if (!r || !isHigh(r.rawScore)) return false;
  }

  // 自反型张力使用更严格的 L 阈值（<2.5），矛盾型张力使用标准阈值（<3.0）
  const checkLow = rule.scope === "reflexive" ? isVeryLow : isLow;

  for (const d of rule.lowDimensions) {
    const r = dims[d];
    if (!r || !checkLow(r.rawScore)) return false;
  }

  for (const l of rule.highLayers) {
    const r = layers[l];
    if (!r || !isHigh(r.rawScore)) return false;
  }

  for (const l of rule.lowLayers) {
    const r = layers[l];
    if (!r || !isLow(r.rawScore)) return false;
  }

  const hasConditions =
    rule.highDimensions.length > 0 ||
    rule.lowDimensions.length > 0 ||
    rule.highLayers.length > 0 ||
    rule.lowLayers.length > 0;

  return hasConditions;
}
