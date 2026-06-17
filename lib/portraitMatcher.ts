import {
  getCorePortraits,
  getLayerPortraits,
  getLayerPortraitRules,
} from "./content";
import { evaluateLayerPortraitRule } from "./content/evaluate";
import { isHighForPortrait } from "./scoring";
import type {
  CoreTension,
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
  Portrait,
  ReportScope,
} from "./types";

export type PortraitMatchParams = {
  scope: ReportScope;
  completedLayers: LayerKey[];
  layerResults: LayerResult[];
  dimensionResults: DimensionResult[];
  coreTensions: CoreTension[];
};

/** 核心画像中4个层面的固定顺序 */
const CORE_LAYER_ORDER: LayerKey[] = ["value", "cognition", "life", "social"];

/** 每层3个维度的固定顺序，用于核心画像多数投票 */
const LAYER_DIM_ORDER: Record<LayerKey, DimensionKey[]> = {
  value: ["moral_intuition", "wealth_view", "aesthetic_value"],
  cognition: ["cognitive_integration", "learning_willingness", "knowledge_structure"],
  life: ["creativity", "meaning", "self_identity"],
  social: ["relationship_building", "responsibility", "love_capacity"],
};

/**
 * 单层画像匹配：按优先级依次评估 layer_portrait_rules，返回第一个命中的画像。
 * 规则条件使用 isHigh（rawScore ≥ 4.0）和 isLow（rawScore < 3.0）。
 */
export function matchLayerPortrait(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): Portrait | undefined {
  const layerDims = dimensionResults.filter((d) => d.layer === layer);
  const rules = getLayerPortraitRules()
    .filter((r) => {
      const portraits = getLayerPortraits();
      const p = portraits.find((x) => x.id === r.portraitId);
      return p?.layer === layer;
    })
    .sort((a, b) => b.priority - a.priority);

  for (const rule of rules) {
    if (evaluateLayerPortraitRule(rule, layerDims)) {
      return getLayerPortraits().find((p) => p.id === rule.portraitId);
    }
  }
  return undefined;
}

/**
 * 核心画像匹配（仅在4层全部完成时调用）：
 * 使用多数投票：每层3个维度中 ≥2 个 H → 层面 H，否则 → 层面 L。
 * 例：value层3维度中2个H → "H"，cognition层3维度中1个H → "L"
 */
export function matchCorePortrait(
  params: PortraitMatchParams
): Portrait | undefined {
  const hl = CORE_LAYER_ORDER.map((l) => {
    const dims = LAYER_DIM_ORDER[l];
    const hCount = dims.filter((d) => {
      const r = params.dimensionResults.find((x) => x.key === d);
      return r && isHighForPortrait(r.rawScore);
    }).length;
    return hCount >= 2 ? "H" : "L";
  }).join("");
  const portraitId = `core_${hl}`;
  return getCorePortraits().find((p) => p.id === portraitId);
}

/** 统一入口（reportGenerator 内部使用） */
export function matchPortrait(params: PortraitMatchParams): Portrait | undefined {
  if (params.scope === "full") {
    return matchCorePortrait(params);
  }
  // single_layer 和 multi_layer 均由 reportGenerator 逐层调用 matchLayerPortrait
  if (params.completedLayers[0]) {
    return matchLayerPortrait(params.completedLayers[0], params.dimensionResults);
  }
  return undefined;
}
