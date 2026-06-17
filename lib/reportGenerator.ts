import { LAYER_LABELS, LAYER_ORDER } from "./modules";
import {
  matchCorePortrait,
  matchLayerPortrait,
} from "./portraitMatcher";
import {
  getDefaultReportImage,
  getPortraitImage,
} from "./portraitImages";
import { QUESTIONS } from "./questions";
import {
  buildScopeNotice,
  buildSecondaryTendencies,
  getGenericFallbackTitle,
  getProfileTitleLabel,
  matchCrossLayerTensions,
  matchReflexiveTensions,
  matchSingleLayerTensions,
  PHILOSOPHY_BY_LAYER,
  PRACTICES_BY_LAYER,
  sortTensions,
} from "./reportRules";
import { computeResults } from "./scoring";
import type {
  AnswerValue,
  DimensionResult,
  LayerKey,
  Portrait,
  PortraitSource,
  Report,
  ReportScope,
  UserTestSession,
} from "./types";

const ALL_LAYERS: LayerKey[] = ["value", "cognition", "life", "social"];

function getReportScope(completedCount: number): ReportScope {
  if (completedCount >= 4) return "full";
  if (completedCount >= 2) return "multi_layer";
  return "single_layer";
}

// 单层：精神资源 = 有实际哲学倾向（rawScore >= 4.0 或 < 3.0，即 level 非 moderate）
// 按距中点远近排序，最多取 3 个
function pickLayerResources(layerResults: DimensionResult[]): DimensionResult[] {
  return [...layerResults]
    .filter((r) => r.rawScore >= 4.0 || r.rawScore < 3.0)
    .sort((a, b) => Math.abs(b.rawScore - 3.0) - Math.abs(a.rawScore - 3.0))
    .slice(0, 3);
}

// 单层：未竟之问 = rawScore 在 [2.5, 3.5] 内、排除已入精神资源的维度
function pickLayerUnclear(
  layerResults: DimensionResult[],
  resourceKeys: Set<string>
): DimensionResult[] {
  return [...layerResults]
    .filter((r) => !resourceKeys.has(r.key) && r.rawScore >= 2.5 && r.rawScore <= 3.5)
    .sort((a, b) => Math.abs(a.rawScore - 3.0) - Math.abs(b.rawScore - 3.0))
    .slice(0, 3);
}

// 多层：按已完成层面逐层各取 3 个，拼接成有序列表
function pickResourcesPerLayer(
  completedLayers: LayerKey[],
  allResults: DimensionResult[]
): DimensionResult[] {
  return completedLayers.flatMap((layer) =>
    pickLayerResources(allResults.filter((r) => r.layer === layer))
  );
}

function pickUnclearPerLayer(
  completedLayers: LayerKey[],
  allResults: DimensionResult[],
  resources: DimensionResult[]
): DimensionResult[] {
  const resourceKeys = new Set(resources.map((r) => r.key));
  return completedLayers.flatMap((layer) =>
    pickLayerUnclear(
      allResults.filter((r) => r.layer === layer),
      resourceKeys
    )
  );
}

function collectPhilosophy(
  layers: LayerKey[],
  portraitPhilosophy?: string[]
): string[] {
  if (portraitPhilosophy?.length) {
    return portraitPhilosophy.slice(0, 4);
  }
  const lines: string[] = [];
  for (const layer of layers) {
    lines.push(...(PHILOSOPHY_BY_LAYER[layer] ?? []).slice(0, 1));
  }
  return lines.slice(0, 4);
}

function collectPractices(
  layers: LayerKey[],
  portraitPractices?: string[]
): string[] {
  const valid = portraitPractices?.filter(
    (p) => p && !p.includes("待补充")
  );
  if (valid?.length) {
    return valid.slice(0, 6);
  }
  const lines: string[] = [];
  for (const layer of layers) {
    lines.push(...(PRACTICES_BY_LAYER[layer] ?? []).slice(0, 2));
  }
  return lines.slice(0, 6);
}

function checkSafetyNotice(answers: Record<string, AnswerValue>): boolean {
  return QUESTIONS.some(
    (q) =>
      q.safetyFlag &&
      answers[q.id] !== undefined &&
      answers[q.id] >= 4
  );
}

function resolvePortraitSource(scope: ReportScope): PortraitSource | undefined {
  if (scope === "single_layer") return "layer";
  if (scope === "full") return "core";
  return undefined;
}

function applyPortraitToReport(
  portrait: Portrait,
  scope: ReportScope
): Pick<
  Report,
  | "profileTitle"
  | "profileSummary"
  | "profileImageUrl"
  | "usedPortrait"
  | "isFallbackTitle"
> {
  return {
    profileTitle: portrait.title,
    profileSummary: portrait.shortSummary,
    profileImageUrl: getPortraitImage(portrait.imageKey),
    usedPortrait: true,
    isFallbackTitle: false,
  };
}

export function generateReport(session: UserTestSession): Report | null {
  const completedLayers =
    session.completedLayers.length > 0
      ? session.completedLayers
      : session.selectedLayers;

  if (completedLayers.length === 0) return null;

  const missingLayers = ALL_LAYERS.filter((l) => !completedLayers.includes(l));
  const scope = getReportScope(completedLayers.length);
  // 找到最近测试的层面，用于标签显示（full 时显示「主画像」，其余显示「XX层面画像」）
  const recentLayer =
    [...session.selectedLayers].reverse().find((l) => completedLayers.includes(l)) ??
    completedLayers[0];
  const profileTitleLabel = getProfileTitleLabel(scope, LAYER_LABELS[recentLayer]);
  const focusLayer =
    scope === "single_layer" ? completedLayers[0] : undefined;

  const { dimensionResults, layerResults } = computeResults(
    completedLayers,
    session.answers
  );

  const resources = pickResourcesPerLayer(completedLayers, dimensionResults);
  const unclearDimensions = pickUnclearPerLayer(completedLayers, dimensionResults, resources);

  let coreTensions: ReturnType<typeof matchCrossLayerTensions> = [];

  if (scope === "single_layer") {
    const layer = completedLayers[0];
    coreTensions = matchSingleLayerTensions(layer, dimensionResults);
  } else {
    coreTensions = matchCrossLayerTensions(
      completedLayers,
      dimensionResults,
      layerResults
    );
    if (coreTensions.length === 0 && completedLayers.length === 1) {
      coreTensions = matchSingleLayerTensions(
        completedLayers[0],
        dimensionResults
      );
    }
  }

  coreTensions = sortTensions(coreTensions, dimensionResults).slice(0, 3);

  const reflexiveTensions = sortTensions(
    matchReflexiveTensions(completedLayers, dimensionResults),
    dimensionResults
  ).slice(0, 2);

  // 画像匹配：新设计中规则穷尽（2^N种组合）所以不再有兜底逻辑
  let portrait: Portrait | undefined;
  let layerPortraits: { layer: LayerKey; portrait: Portrait }[] = [];

  // 构建各层面单层画像（full 和 multi_layer 都需要，用于"本次完成" banner）
  const allLayerPortraits = (scope === "full" || scope === "multi_layer")
    ? completedLayers
        .map((layer) => {
          const p = matchLayerPortrait(layer, dimensionResults);
          return p ? { layer, portrait: p } : null;
        })
        .filter((x): x is { layer: LayerKey; portrait: Portrait } => x !== null)
    : [];

  if (scope === "full") {
    portrait = matchCorePortrait({
      scope,
      completedLayers,
      layerResults,
      dimensionResults,
      coreTensions,
    });
    layerPortraits = allLayerPortraits;
  } else if (scope === "multi_layer") {
    layerPortraits = allLayerPortraits;
    const recentLayer = session.selectedLayers.find((l) =>
      layerPortraits.some((lp) => lp.layer === l)
    );
    portrait = layerPortraits.find((lp) => lp.layer === recentLayer)?.portrait
      ?? layerPortraits[0]?.portrait;
  } else {
    // single_layer
    if (completedLayers[0]) {
      portrait = matchLayerPortrait(completedLayers[0], dimensionResults);
    }
  }

  let portraitSource: PortraitSource | undefined;
  let profileTitle: string;
  let profileSummary: string;
  let profileImageUrl: string;
  let usedPortrait = false;
  let isFallbackTitle = false;

  if (portrait) {
    ({ profileTitle, profileSummary, profileImageUrl, usedPortrait, isFallbackTitle } =
      applyPortraitToReport(portrait, scope));
    portraitSource = resolvePortraitSource(scope);
  } else {
    profileTitle = getGenericFallbackTitle(scope, completedLayers[0]);
    profileSummary =
      scope === "full"
        ? "当前作答尚未稳定落入某一固定整合类型。以下次级倾向来自维度分析。"
        : "当前作答尚未稳定落入某一固定局部类型。以下次级倾向来自维度分析。";
    profileImageUrl = getDefaultReportImage(scope, completedLayers);
    usedPortrait = false;
    isFallbackTitle = true;
  }

  const secondaryTendencies = buildSecondaryTendencies(
    dimensionResults,
    focusLayer
  );

  const philosophyLens = collectPhilosophy(
    completedLayers,
    portrait?.philosophyLens
  );
  const practices = collectPractices(
    completedLayers,
    portrait?.practices
  );

  return {
    scope,
    completedLayers: LAYER_ORDER.filter((l) => completedLayers.includes(l)),
    missingLayers: LAYER_ORDER.filter((l) => missingLayers.includes(l)),
    recentLayer,
    portraitId: portrait?.id,
    portrait,
    portraitSource,
    layerPortraits,
    profileImageUrl,
    usedPortrait,
    isFallbackTitle,
    profileTitleLabel,
    profileTitle,
    profileSummary,
    secondaryTendencies,
    scopeNotice: buildScopeNotice(completedLayers, missingLayers),
    layerResults,
    dimensionResults,
    coreTensions,
    reflexiveTensions,
    resources,
    unclearDimensions,
    philosophyLens,
    practices,
    showSafetyNotice: checkSafetyNotice(session.answers),
  };
}
