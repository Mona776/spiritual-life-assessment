import { DIMENSION_META, LAYER_SUMMARIES, LEVEL_LABELS } from "./dimensionMeta";
import { getLayerStateModifier } from "./layerStateModifiers";
import { LAYER_LABELS } from "./modules";
import { QUESTIONS } from "./questions";
import type {
  AnswerValue,
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
  LayerState,
  Question,
  ResultLevel,
} from "./types";

export function scoreAnswer(answer: AnswerValue, reverse: boolean): number {
  return reverse ? 6 - answer : answer;
}

export function normalizeScore(rawScore: number): number {
  return ((rawScore - 1) / 4) * 100;
}

export function getLevel(rawScore: number): ResultLevel {
  if (rawScore >= 4.5) return "strong";
  if (rawScore >= 4.0) return "clear";
  if (rawScore >= 3.0) return "moderate";
  if (rawScore >= 2.0) return "blocked";
  return "severely_blocked";
}

export function isHigh(rawScore: number): boolean {
  return rawScore >= 4.0;
}

export function isLow(rawScore: number): boolean {
  return rawScore < 3.0;
}

/** 自反型张力专用阈值：极强 L 倾向（<2.5，扩展自严格的 <2.0） */
export function isVeryLow(rawScore: number): boolean {
  return rawScore < 2.5;
}

/** 画像匹配专用阈值：normalizedScore ≥ 50 即 rawScore ≥ 3.0 */
export function isHighForPortrait(rawScore: number): boolean {
  return rawScore >= 3.0;
}

export function calculateDimensionScore(
  dimension: DimensionKey,
  questions: Question[],
  answers: Record<string, AnswerValue>
): number {
  const dimensionQuestions = questions.filter((q) => q.dimension === dimension);
  const scores = dimensionQuestions.map((q) => {
    const answer = answers[q.id];
    if (!answer) return 0;
    return scoreAnswer(answer, q.reverse);
  });
  const valid = scores.filter((s) => s > 0);
  if (valid.length === 0) return 0;
  return valid.reduce((sum, score) => sum + score, 0) / valid.length;
}

function buildDimensionLevelLabel(
  level: ResultLevel,
  leftLabel: string,
  rightLabel: string
): string {
  switch (level) {
    case "strong":          return `强烈倾向于${rightLabel}`;
    case "clear":           return `明确倾向于${rightLabel}`;
    case "moderate":        return `倾向于${rightLabel}`;
    case "blocked":         return `倾向于${leftLabel}`;
    case "severely_blocked": return `强烈倾向于${leftLabel}`;
  }
}

export function buildDimensionResult(
  dimension: DimensionKey,
  rawScore: number
): DimensionResult {
  const meta = DIMENSION_META[dimension];
  const level = getLevel(rawScore);
  return {
    key: dimension,
    label: meta.label,
    layer: meta.layer,
    rawScore,
    normalizedScore: normalizeScore(rawScore),
    level,
    levelLabel: buildDimensionLevelLabel(level, meta.leftLabel, meta.rightLabel),
    leftLabel: meta.leftLabel,
    rightLabel: meta.rightLabel,
    interpretation: meta.interpretations[level],
    unclearDescription: meta.unclearDescription ?? "",
  };
}

/**
 * 根据层面内3个维度的原始分判断层面哲学状态。
 * 优先级：层内矛盾 > 立场模糊 > 明确/温和 H/L
 */
export function getLayerState(dimScores: number[]): LayerState {
  const hasStrongH = dimScores.some((s) => s >= 4.0);
  const hasStrongL = dimScores.some((s) => s < 2.5);
  const hCount = dimScores.filter((s) => s >= 3.0).length;

  // 层内矛盾：同时存在强 H 和强 L，且不是极端全 H 或全 L
  if (hasStrongH && hasStrongL && hCount !== 3 && hCount !== 0) {
    return "contradiction";
  }

  // 立场模糊：全部维度处于中间地带 [2.5, 3.5]
  if (dimScores.every((s) => s >= 2.5 && s <= 3.5)) {
    return "ambiguous";
  }

  if (hCount === 3) return "clear_h";
  if (hCount === 2) return "mild_h";
  if (hCount === 1) return "mild_l";
  return "clear_l";
}

export function calculateLayerScore(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): number {
  const results = dimensionResults.filter((r) => r.layer === layer);
  if (results.length === 0) return 0;
  return results.reduce((sum, r) => sum + r.rawScore, 0) / results.length;
}

export function buildLayerResult(
  layer: LayerKey,
  dimensionResults: DimensionResult[],
  summary: string
): LayerResult {
  const rawScore = calculateLayerScore(layer, dimensionResults);
  const level = getLevel(rawScore);
  const layerDimScores = dimensionResults
    .filter((r) => r.layer === layer)
    .map((r) => r.rawScore);
  const state = getLayerState(layerDimScores);
  return {
    key: layer,
    label: LAYER_LABELS[layer] ?? layer,
    rawScore,
    normalizedScore: normalizeScore(rawScore),
    level,
    levelLabel: LEVEL_LABELS[level],
    summary,
    state,
    stateModifier: getLayerStateModifier(layer, state),
  };
}

export function computeResults(
  layers: LayerKey[],
  answers: Record<string, AnswerValue>
): { dimensionResults: DimensionResult[]; layerResults: LayerResult[] } {
  const questions = QUESTIONS.filter((q) => layers.includes(q.layer));
  const dimensionKeys = [
    ...new Set(questions.map((q) => q.dimension)),
  ] as DimensionKey[];

  const dimensionResults = dimensionKeys.map((dim) => {
    const raw = calculateDimensionScore(dim, questions, answers);
    return buildDimensionResult(dim, raw);
  });

  const layerResults = layers.map((layer) =>
    buildLayerResult(
      layer,
      dimensionResults,
      LAYER_SUMMARIES[layer]
    )
  );

  return { dimensionResults, layerResults };
}
