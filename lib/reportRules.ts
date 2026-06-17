import { evaluateTensionRule } from "./content/evaluate";
import {
  getCorePortraits,
  getDimensionMeta,
  getLayerLabels,
  getLayerPortraits,
  getPhilosophyByLayer,
  getPracticesByLayer,
  getProfileSummary,
  getTensionRules,
} from "./content";
import { isHigh, isLow } from "./scoring";
import type {
  CoreTension,
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
  ReportScope,
  Portrait,
} from "./types";

type DimMap = Partial<Record<DimensionKey, DimensionResult>>;
type LayMap = Partial<Record<LayerKey, LayerResult>>;

const DIMENSION_META = getDimensionMeta();
const LAYER_LABELS = getLayerLabels();

/** 单层未命中规则时的库内兜底画像（每层一个） */
export const LAYER_FALLBACK_PORTRAIT_ID: Record<LayerKey, string> = {
  value: "value_coordinate_rebuilder",
  cognition: "cognition_order_seeker",
  life: "life_meaning_seeker",
  social: "social_boundary_editor",
};

/** 跨层未命中规则时的库内兜底画像 */
export const CORE_FALLBACK_PORTRAIT_ID = "meaning_identity_coordinate_seeker";

export function getLayerFallbackPortrait(layer: LayerKey): Portrait | undefined {
  const id = LAYER_FALLBACK_PORTRAIT_ID[layer];
  return getLayerPortraits().find((p) => p.id === id);
}

export function getCoreFallbackPortrait(): Portrait | undefined {
  return getCorePortraits().find((p) => p.id === CORE_FALLBACK_PORTRAIT_ID);
}

export function getProfileTitleLabel(
  scope: ReportScope,
  recentLayerLabel?: string
): string {
  if (scope === "full") return "主画像";
  return recentLayerLabel ? `${recentLayerLabel}画像` : "局部画像";
}

function toDimMap(results: DimensionResult[]): DimMap {
  return Object.fromEntries(results.map((r) => [r.key, r]));
}

function toLayerMap(results: LayerResult[]): LayMap {
  return Object.fromEntries(results.map((r) => [r.key, r]));
}

function layersPresent(
  required: LayerKey[],
  completed: LayerKey[]
): boolean {
  return required.every((l) => completed.includes(l));
}

function ruleToTension(
  rule: ReturnType<typeof getTensionRules>[number]
): CoreTension {
  return {
    id: rule.id,
    title: rule.title,
    description: rule.description,
    relatedDimensions: rule.relatedDimensions,
    relatedLayers: rule.relatedLayers,
    priority: rule.priority,
  };
}

export function matchSingleLayerTensions(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): CoreTension[] {
  const dims = toDimMap(dimensionResults);
  const rules = getTensionRules().filter(
    (r) => r.scope === "single" && r.layerScope === layer
  );
  return rules
    .filter((r) => evaluateTensionRule(r, dims, {}, [layer]))
    .map(ruleToTension);
}

export function matchCrossLayerTensions(
  completedLayers: LayerKey[],
  dimensionResults: DimensionResult[],
  layerResults: LayerResult[]
): CoreTension[] {
  const dims = toDimMap(dimensionResults);
  const layers = toLayerMap(layerResults);
  const rules = getTensionRules().filter((r) => r.scope === "cross");
  return rules
    .filter(
      (r) =>
        layersPresent(r.requiredLayers, completedLayers) &&
        evaluateTensionRule(r, dims, layers, completedLayers)
    )
    .map(ruleToTension);
}

export function matchReflexiveTensions(
  completedLayers: LayerKey[],
  dimensionResults: DimensionResult[]
): CoreTension[] {
  const dims = toDimMap(dimensionResults);
  const rules = getTensionRules().filter((r) => r.scope === "reflexive");
  return rules
    .filter(
      (r) =>
        layersPresent(r.requiredLayers, completedLayers) &&
        evaluateTensionRule(r, dims, {}, completedLayers)
    )
    .map(ruleToTension);
}

export function sortTensions(
  tensions: CoreTension[],
  dimensionResults: DimensionResult[]
): CoreTension[] {
  const lowest = [...dimensionResults].sort(
    (a, b) => a.rawScore - b.rawScore
  )[0]?.key;

  return [...tensions].sort((a, b) => {
    const aHasLowest = lowest && a.relatedDimensions.includes(lowest) ? 1 : 0;
    const bHasLowest = lowest && b.relatedDimensions.includes(lowest) ? 1 : 0;
    if (bHasLowest !== aHasLowest) return bHasLowest - aHasLowest;
    const aCross = (a.relatedLayers?.length ?? 0) > 1 ? 1 : 0;
    const bCross = (b.relatedLayers?.length ?? 0) > 1 ? 1 : 0;
    if (bCross !== aCross) return bCross - aCross;
    return (b.priority ?? 0) - (a.priority ?? 0);
  });
}

/** 由维度高/低倾向生成次级短语（不作主标题） */
export function buildSecondaryTendencies(
  dimensionResults: DimensionResult[],
  scopeLayer?: LayerKey
): string[] {
  const dims = scopeLayer
    ? dimensionResults.filter((d) => d.layer === scopeLayer)
    : dimensionResults;

  const phrases: string[] = [];
  for (const d of dims) {
    const meta = DIMENSION_META[d.key];
    if (!meta) continue;
    if (isHigh(d.rawScore)) phrases.push(meta.highTrait);
    else if (isLow(d.rawScore)) phrases.push(meta.lowTrait);
  }

  return [...new Set(phrases)].slice(0, 4);
}

export function getGenericFallbackTitle(
  scope: ReportScope,
  layer?: LayerKey
): string {
  if (scope === "single_layer" && layer) {
    return `正在辨认${LAYER_LABELS[layer]}状态的人`;
  }
  return "正在整理精神生活结构的人";
}

export const PROFILE_SUMMARY = getProfileSummary();
export const PHILOSOPHY_BY_LAYER = getPhilosophyByLayer();
export const PRACTICES_BY_LAYER = getPracticesByLayer();

export function buildScopeNotice(
  completedLayers: LayerKey[],
  missingLayers: LayerKey[]
): string {
  if (missingLayers.length === 0) {
    return "你已完成价值、认知、生命与社会四个层面的测试。以下报告将从四层结构、十二个维度和跨层张力三个角度，呈现你的精神生活结构画像。";
  }
  if (completedLayers.length === 1) {
    const name = LAYER_LABELS[completedLayers[0]] ?? "";
    return `这是基于「${name}」生成的局部画像。它可以帮助你理解这一层面的当前状态，但不代表你的完整精神生活结构。完成其他层面后，系统可以生成更整体的分析。`;
  }
  const completed = completedLayers.map((l) => LAYER_LABELS[l]).join("、");
  const missing = missingLayers.map((l) => LAYER_LABELS[l]).join("、");
  return `以下分析基于你已完成的 ${completed}。${missing} 尚未纳入，因此当前画像仍是局部版本。`;
}

// 保留导出供测试/调试
export { isHigh, isLow };
