import { LAYER_ORDER } from "./modules";
import { matchLayerPortrait, matchPortrait } from "./portraitMatcher";
import {
  getDefaultReportImage,
  getPortraitImage,
} from "./portraitImages";
import { QUESTIONS } from "./questions";
import {
  buildScopeNotice,
  buildSecondaryTendencies,
  getCoreFallbackPortrait,
  getGenericFallbackTitle,
  getLayerFallbackPortrait,
  getProfileTitleLabel,
  matchCrossLayerTensions,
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

function pickResources(results: DimensionResult[], count = 3): DimensionResult[] {
  return [...results]
    .sort((a, b) => b.rawScore - a.rawScore)
    .slice(0, count);
}

function pickBlocked(results: DimensionResult[], count = 3): DimensionResult[] {
  return [...results]
    .sort((a, b) => a.rawScore - b.rawScore)
    .slice(0, count);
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
  if (portraitPractices?.length) {
    return portraitPractices.slice(0, 6);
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

function resolvePortraitSource(
  scope: ReportScope,
  matched: boolean,
  usedLibraryFallback: boolean
): PortraitSource | undefined {
  if (!matched) return undefined;
  if (usedLibraryFallback) {
    return scope === "single_layer" ? "fallback_layer" : "fallback_core";
  }
  return scope === "single_layer" ? "layer" : "core";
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
  const profileTitleLabel = getProfileTitleLabel(scope);
  const focusLayer =
    scope === "single_layer" ? completedLayers[0] : undefined;

  const { dimensionResults, layerResults } = computeResults(
    completedLayers,
    session.answers
  );

  const resources = pickResources(dimensionResults);
  const blockedAreas = pickBlocked(dimensionResults);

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

  let portrait =
    scope === "single_layer" && completedLayers[0]
      ? matchLayerPortrait(completedLayers[0], dimensionResults)
      : matchPortrait({
          scope,
          completedLayers,
          layerResults,
          dimensionResults,
          coreTensions,
        });

  let portraitSource: PortraitSource | undefined;
  let usedLibraryFallback = false;

  let profileTitle: string;
  let profileSummary: string;
  let profileImageUrl: string;
  let usedPortrait = false;
  let isFallbackTitle = false;

  if (portrait) {
    ({ profileTitle, profileSummary, profileImageUrl, usedPortrait, isFallbackTitle } =
      applyPortraitToReport(portrait, scope));
    portraitSource = resolvePortraitSource(scope, true, false);
  } else if (scope === "single_layer" && completedLayers[0]) {
    const layer = completedLayers[0];
    const fallback = getLayerFallbackPortrait(layer);
    if (fallback) {
      portrait = fallback;
      usedLibraryFallback = true;
      ({ profileTitle, profileSummary, profileImageUrl, usedPortrait, isFallbackTitle } =
        applyPortraitToReport(fallback, scope));
      portraitSource = "fallback_layer";
    } else {
      profileTitle = getGenericFallbackTitle(scope, layer);
      profileSummary =
        "当前作答尚未稳定落入某一固定局部类型。以下次级倾向来自维度分析，完成更多层面后可获得更精准的画像。";
      profileImageUrl = getDefaultReportImage(scope, completedLayers);
      usedPortrait = false;
      isFallbackTitle = true;
    }
  } else {
    const fallback = getCoreFallbackPortrait();
    if (fallback) {
      portrait = fallback;
      usedLibraryFallback = true;
      ({ profileTitle, profileSummary, profileImageUrl, usedPortrait, isFallbackTitle } =
        applyPortraitToReport(fallback, scope));
      portraitSource = "fallback_core";
    } else {
      profileTitle = getGenericFallbackTitle(scope);
      profileSummary =
        "当前作答尚未稳定落入某一固定整体类型。以下次级倾向来自维度分析，补测未完成层面后可获得更完整的主画像。";
      profileImageUrl = getDefaultReportImage(scope, completedLayers);
      usedPortrait = false;
      isFallbackTitle = true;
    }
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
    portraitId: portrait?.id,
    portrait,
    portraitSource,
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
    resources,
    blockedAreas,
    philosophyLens,
    practices,
    showSafetyNotice: checkSafetyNotice(session.answers),
  };
}
