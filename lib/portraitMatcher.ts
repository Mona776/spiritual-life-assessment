import {
  evaluateLayerPortraitRule,
} from "./content/evaluate";
import {
  getCorePortraits,
  getLayerPortraitRules,
  getLayerPortraits,
} from "./content";
import { isHigh, isLow } from "./scoring";
import type {
  CoreTension,
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
  Portrait,
  PortraitMatchRule,
  ReportScope,
} from "./types";

export type PortraitMatchParams = {
  scope: ReportScope;
  completedLayers: LayerKey[];
  layerResults: LayerResult[];
  dimensionResults: DimensionResult[];
  coreTensions: CoreTension[];
};

const SCORE_MIN: Record<ReportScope, number> = {
  single_layer: 3,
  multi_layer: 5,
  full: 6,
};

function toDimMap(
  results: DimensionResult[]
): Partial<Record<DimensionKey, DimensionResult>> {
  return Object.fromEntries(results.map((r) => [r.key, r]));
}

function toLayerMap(
  results: LayerResult[]
): Partial<Record<LayerKey, LayerResult>> {
  return Object.fromEntries(results.map((r) => [r.key, r]));
}

function layersPresent(required: LayerKey[], completed: LayerKey[]): boolean {
  return required.every((l) => completed.includes(l));
}

export function matchPortraitRule(
  rule: PortraitMatchRule,
  params: PortraitMatchParams
): boolean {
  const dims = toDimMap(params.dimensionResults);
  const layers = toLayerMap(params.layerResults);

  if (rule.requiredCompletedLayers?.length) {
    if (!layersPresent(rule.requiredCompletedLayers, params.completedLayers)) {
      return false;
    }
  }

  if (rule.highDimensions?.length) {
    const ok = rule.highDimensions.every((d) => {
      const r = dims[d];
      return r && isHigh(r.rawScore);
    });
    if (!ok) return false;
  }

  if (rule.lowDimensions?.length) {
    const ok = rule.lowDimensions.every((d) => {
      const r = dims[d];
      return r && isLow(r.rawScore);
    });
    if (!ok) return false;
  }

  if (rule.highLayers?.length) {
    const ok = rule.highLayers.every((l) => {
      const r = layers[l];
      return r && isHigh(r.rawScore);
    });
    if (!ok) return false;
  }

  if (rule.lowLayers?.length) {
    const ok = rule.lowLayers.every((l) => {
      const r = layers[l];
      return r && isLow(r.rawScore);
    });
    if (!ok) return false;
  }

  if (rule.tensionIds?.length) {
    const ok = rule.tensionIds.some((id) =>
      params.coreTensions.some((t) => t.id === id)
    );
    if (!ok) return false;
  }

  return true;
}

function scoreCoreRule(
  rule: PortraitMatchRule,
  params: PortraitMatchParams,
  lowest?: DimensionKey,
  highest?: DimensionKey
): number {
  if (!matchPortraitRule(rule, params)) return 0;

  let score = 0;
  if (rule.highDimensions?.length) score += rule.highDimensions.length * 3;
  if (rule.lowDimensions?.length) score += rule.lowDimensions.length * 3;
  if (rule.highLayers?.length) score += rule.highLayers.length * 2;
  if (rule.lowLayers?.length) score += rule.lowLayers.length * 2;
  if (rule.tensionIds?.length) score += 4;

  if (lowest && rule.lowDimensions?.includes(lowest)) score += 2;
  if (
    highest &&
    lowest &&
    rule.highDimensions?.includes(highest) &&
    rule.lowDimensions?.includes(lowest)
  ) {
    score += 1;
  }

  return score;
}

function portraitRequiresMissingLayers(
  portrait: Portrait,
  completed: LayerKey[]
): boolean {
  return portrait.matchRules.some((rule) => {
    if (!rule.requiredCompletedLayers?.length) return false;
    return !layersPresent(rule.requiredCompletedLayers, completed);
  });
}

function scoreCorePortrait(
  portrait: Portrait,
  params: PortraitMatchParams
): number {
  if (portraitRequiresMissingLayers(portrait, params.completedLayers)) {
    return -999;
  }

  const lowest = [...params.dimensionResults].sort(
    (a, b) => a.rawScore - b.rawScore
  )[0]?.key;
  const highest = [...params.dimensionResults].sort(
    (a, b) => b.rawScore - a.rawScore
  )[0]?.key;

  const ruleScores = portrait.matchRules.map((r) =>
    scoreCoreRule(r, params, lowest, highest)
  );
  return Math.max(0, ...ruleScores);
}

export function matchCorePortrait(
  params: PortraitMatchParams
): Portrait | undefined {
  const minScore = SCORE_MIN[params.scope];
  const portraits = getCorePortraits();

  const candidates = portraits
    .map((p) => ({ portrait: p, score: scoreCorePortrait(p, params) }))
    .filter((c) => c.score >= minScore);

  if (candidates.length === 0) return undefined;

  const lowest = [...params.dimensionResults].sort(
    (a, b) => a.rawScore - b.rawScore
  )[0]?.key;

  return [...candidates].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const aHasLowest = a.portrait.matchRules.some(
      (r) =>
        matchPortraitRule(r, params) &&
        r.lowDimensions?.includes(lowest!)
    );
    const bHasLowest = b.portrait.matchRules.some(
      (r) =>
        matchPortraitRule(r, params) &&
        r.lowDimensions?.includes(lowest!)
    );
    if (aHasLowest !== bHasLowest) return bHasLowest ? 1 : -1;
    const aPri = Math.max(
      ...a.portrait.matchRules
        .filter((r) => matchPortraitRule(r, params))
        .map((r) => r.priority),
      0
    );
    const bPri = Math.max(
      ...b.portrait.matchRules
        .filter((r) => matchPortraitRule(r, params))
        .map((r) => r.priority),
      0
    );
    return bPri - aPri;
  })[0].portrait;
}

function layerDimSpread(dims: DimensionResult[]): number {
  if (dims.length < 2) return 0;
  const scores = dims.map((d) => d.rawScore);
  return Math.max(...scores) - Math.min(...scores);
}

function ruleIncludesLowest(
  portraitId: string,
  lowestKey: DimensionKey,
  layerDims: DimensionResult[]
): boolean {
  const lows = layerDims.filter((d) => isLow(d.rawScore)).map((d) => d.key);
  const rule = getLayerPortraitRules().find((r) => r.portraitId === portraitId);
  if (!rule) return lows.includes(lowestKey);
  if (rule.lowDimensions.includes(lowestKey)) return true;
  if (rule.minLowCount != null && lows.length >= rule.minLowCount) return true;
  return lows.includes(lowestKey);
}

export function matchLayerPortrait(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): Portrait | undefined {
  const layerDims = dimensionResults.filter((d) => d.layer === layer);
  if (layerDims.length === 0) return undefined;

  const rules = getLayerPortraitRules();
  const portraits = getLayerPortraits().filter((p) => p.layer === layer);
  const portraitById = Object.fromEntries(portraits.map((p) => [p.id, p]));

  const lowest = [...layerDims].sort((a, b) => a.rawScore - b.rawScore)[0];
  const spread = layerDimSpread(layerDims);

  const candidates = rules
    .filter((r) => evaluateLayerPortraitRule(r, layerDims))
    .map((r) => ({
      portrait: portraitById[r.portraitId],
      priority: r.priority,
      includesLowest: lowest
        ? ruleIncludesLowest(r.portraitId, lowest.key, layerDims)
        : false,
      spread,
    }))
    .filter((c) => c.portrait);

  if (candidates.length === 0) return undefined;

  return [...candidates].sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    if (a.includesLowest !== b.includesLowest) {
      return a.includesLowest ? -1 : 1;
    }
    return b.spread - a.spread;
  })[0].portrait;
}

export function matchPortrait(params: PortraitMatchParams): Portrait | undefined {
  if (params.scope === "single_layer" && params.completedLayers[0]) {
    return matchLayerPortrait(
      params.completedLayers[0],
      params.dimensionResults
    );
  }
  return matchCorePortrait(params);
}
